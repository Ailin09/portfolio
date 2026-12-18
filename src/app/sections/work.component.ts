import {
  afterNextRender,
  Component,
  DestroyRef,
  ElementRef,
  inject,
  signal,
  viewChild,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { PROJECTS } from '../core/content';
import { MotionPrefs } from '../core/motion-prefs';

@Component({
  selector: 'app-work',
  imports: [RouterLink],
  template: `
    <section id="work" class="work" data-section="work" aria-labelledby="work-title">
      <header class="section-head">
        <p class="section-index">03 / Proyectos</p>
        <h2 id="work-title">Casos de estudio</h2>
        <p id="work-hint" class="work-hint">
          <span class="wide-only">Deslizá en horizontal o usá los controles. </span>
          Cada proyecto abre su caso.
        </p>
      </header>

      <div
        #track
        class="work-track"
        role="region"
        aria-label="Proyectos destacados"
        aria-describedby="work-hint"
        tabindex="0"
        (scroll)="onTrackScroll()"
        (keydown)="onTrackKey($event)"
      >
        @for (project of projects; track project.slug) {
          <a class="plate" [class]="'plate plate--' + project.composition" [routerLink]="['/work', project.slug]">
            <span class="plate-top">
              <span class="plate-cat">{{ project.category }}</span>
            </span>
            <span class="plate-body">
              <h3 class="plate-title">{{ project.title }}</h3>
              <span class="plate-summary">{{ project.summary }}</span>
              <span class="plate-tech">
                @for (tech of project.technologies.slice(0, 3); track tech) {
                  <span>{{ tech }}</span>
                }
              </span>
            </span>
          </a>
        }
      </div>

      @if (horizontal()) {
        <div class="work-controls">
          <button type="button" (click)="nudge(-1)" [disabled]="atStart()">Anterior</button>
          <p class="work-count">{{ projects.length }} casos</p>
          <button type="button" (click)="nudge(1)" [disabled]="atEnd()">Siguiente</button>
        </div>
      }
    </section>
  `,
})
export class WorkComponent {
  protected readonly projects = PROJECTS;
  protected readonly horizontal = signal(true);
  protected readonly atStart = signal(true);
  protected readonly atEnd = signal(false);
  private readonly track = viewChild<ElementRef<HTMLElement>>('track');
  private readonly motion = inject(MotionPrefs);
  private readonly destroyRef = inject(DestroyRef);

  constructor() {
    afterNextRender(() => {
      const query = window.matchMedia('(min-width: 801px)');
      const apply = () => this.horizontal.set(query.matches);
      apply();
      query.addEventListener('change', apply);
      this.onTrackScroll();
      this.destroyRef.onDestroy(() => query.removeEventListener('change', apply));
    });
  }

  protected nudge(direction: -1 | 1): void {
    const el = this.track()?.nativeElement;
    if (!el) {
      return;
    }
    el.scrollBy({
      left: direction * Math.min(el.clientWidth * 0.86, 920),
      behavior: this.motion.reduced() ? 'auto' : 'smooth',
    });
  }

  protected onTrackScroll(): void {
    const el = this.track()?.nativeElement;
    if (!el) {
      return;
    }
    this.atStart.set(el.scrollLeft <= 4);
    this.atEnd.set(el.scrollLeft + el.clientWidth >= el.scrollWidth - 4);
  }

  protected onTrackKey(event: KeyboardEvent): void {
    if (!this.horizontal()) {
      return;
    }
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      this.nudge(1);
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      this.nudge(-1);
    }
  }
}

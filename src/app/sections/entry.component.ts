import { afterNextRender, Component, DestroyRef, ElementRef, inject, viewChild } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PORTRAIT } from '../core/content';
import { MotionPrefs } from '../core/motion-prefs';

@Component({
  selector: 'app-entry',
  imports: [RouterLink],
  template: `
    <section id="entry" class="entry" data-section="entry" aria-label="Entrada" [class.has-portrait]="portrait">
      <div #bar class="signal-bar" aria-hidden="true"></div>
      <header class="entry-top">
        <span>01 / Entrada</span>
        <span class="entry-edition">Portafolio — 2026</span>
      </header>

      <div class="entry-stage">
        <p class="signature">
          <span>Ailín</span>
          <span>Rutchle</span>
        </p>
        @if (portrait) {
          <figure #portraitFigure class="portrait">
            <img [src]="portrait.src" [alt]="portrait.alt" />
          </figure>
        }
        <h1>
          <span class="line"><span class="line-inner">Desarrollo</span></span>
          <span class="line"><span class="line-inner">experiencias</span></span>
          <span class="line"><span class="line-inner">digitales<span class="period">.</span></span></span>
        </h1>
        <p class="entry-role">Senior Frontend Engineer · Angular · React · TypeScript</p>
      </div>

      <footer class="entry-foot">
        <p>
          <span class="meta-k">Base</span>
          <span class="meta-v">Argentina · Remoto</span>
        </p>
        <p>
          <span class="meta-k">Estado</span>
          <span class="meta-v available"><span class="status-dot" aria-hidden="true"></span>Disponible para nuevas oportunidades</span>
        </p>
        <a class="cta" routerLink="/" fragment="work">Explorar proyectos</a>
      </footer>
    </section>
  `,
})
export class EntryComponent {
  protected readonly portrait = PORTRAIT;
  private readonly host = inject(ElementRef<HTMLElement>);
  private readonly motion = inject(MotionPrefs);
  private readonly destroyRef = inject(DestroyRef);
  private readonly portraitFigure = viewChild<ElementRef<HTMLElement>>('portraitFigure');
  private readonly bar = viewChild<ElementRef<HTMLElement>>('bar');

  constructor() {
    afterNextRender(() => {
      const desktop = window.matchMedia('(min-width: 960px)');
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
      const portrait = this.portraitFigure()?.nativeElement;
      const bar = this.bar()?.nativeElement;
      const clear = () => {
        if (portrait) {
          portrait.style.transform = '';
        }
        if (bar) {
          bar.style.transform = '';
        }
      };
      let frame = 0;
      const onScroll = () => {
        if (!desktop.matches || reduced.matches || this.motion.reduced()) {
          clear();
          return;
        }
        cancelAnimationFrame(frame);
        frame = requestAnimationFrame(() => {
          const section = this.host.nativeElement.querySelector('.entry');
          if (!section) {
            return;
          }
          const rect = section.getBoundingClientRect();
          const distance = Math.min(Math.max(-rect.top, 0), rect.height);
          const shift = Math.min(distance * 0.08, 36);
          if (portrait) {
            portrait.style.transform = `translate3d(0, ${(-shift).toFixed(1)}px, 0)`;
          }
          if (bar) {
            bar.style.transform = `translate3d(0, ${(shift * 0.45).toFixed(1)}px, 0)`;
          }
        });
      };
      onScroll();
      window.addEventListener('scroll', onScroll, { passive: true });
      desktop.addEventListener('change', onScroll);
      reduced.addEventListener('change', onScroll);
      this.destroyRef.onDestroy(() => {
        cancelAnimationFrame(frame);
        window.removeEventListener('scroll', onScroll);
        desktop.removeEventListener('change', onScroll);
        reduced.removeEventListener('change', onScroll);
        clear();
      });
    });
  }
}

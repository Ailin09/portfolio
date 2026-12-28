import { Component, signal } from '@angular/core';
import { EMPLOYERS } from '../core/content';

interface TimelineRow {
  id: string;
  year: string;
  period: string;
  company: string;
  title: string;
  points: readonly string[];
  technologies: readonly string[];
}

@Component({
  selector: 'app-timeline',
  template: `
    <section id="timeline" class="timeline" data-section="timeline" aria-labelledby="timeline-title">
      <header class="section-head">
        <p class="section-index">04 / Trayectoria</p>
        <h2 id="timeline-title">Empresas y roles</h2>
        <p class="section-note">Seguros, salud, logística y plataformas transaccionales.</p>
      </header>

      <ol>
        @for (row of rows; track row.id) {
          <li [class.is-open]="isOpen(row.id)">
            <button
              type="button"
              [attr.aria-expanded]="isOpen(row.id)"
              [attr.aria-controls]="'role-' + row.id"
              (click)="toggle(row.id)"
            >
              <span class="year-figure">{{ row.year }}</span>
              <span class="role-copy">
                <span class="place">{{ row.company }}</span>
                <span class="role">{{ row.title }}</span>
                <span class="role-period">{{ row.period }}</span>
              </span>
            </button>
            @if (isOpen(row.id)) {
              <div class="role-detail" [id]="'role-' + row.id">
                <ul class="role-points">
                  @for (point of row.points; track point) {
                    <li>{{ point }}</li>
                  }
                </ul>
                @if (row.technologies.length) {
                  <p class="role-tech">{{ row.technologies.join(' · ') }}</p>
                }
              </div>
            }
          </li>
        }
      </ol>
    </section>
  `,
})
export class TimelineComponent {
  protected readonly rows: readonly TimelineRow[] = EMPLOYERS.flatMap((company) =>
    company.roles.map((role) => ({
      id: `${company.id}-${role.period}`,
      year: role.period.match(/\d{4}/)?.[0] ?? role.period,
      period: role.period,
      company: company.name,
      title: role.title,
      points: role.points,
      technologies: role.technologies,
    })),
  );
  private readonly openId = signal<string | null>(null);

  protected isOpen(id: string): boolean {
    return this.openId() === id;
  }

  protected toggle(id: string): void {
    this.openId.update((current) => (current === id ? null : id));
  }
}

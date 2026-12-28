import { Component, signal } from '@angular/core';
import { STACK } from '../core/content';

type StackFilter = 'todo' | 'frontend' | 'estado' | 'ui' | 'backend' | 'tools';
type StackWeight = 'core' | 'mid' | 'stone';

interface StackBlock {
  name: string;
  filter: StackFilter;
  weight: StackWeight;
}

const FILTER_OF: Record<string, StackFilter> = {
  Frontend: 'frontend',
  'Arquitectura y estado': 'estado',
  'UI y estilos': 'ui',
  'Backend y datos': 'backend',
  Herramientas: 'tools',
};

const WEIGHT_OF: Record<string, StackWeight> = {
  Angular: 'core',
  TypeScript: 'core',
  RxJS: 'core',
  React: 'core',
  JavaScript: 'mid',
  'Angular Signals': 'mid',
  NgRx: 'mid',
  HTML: 'mid',
  CSS: 'mid',
  SCSS: 'mid',
  Git: 'mid',
  Microfrontends: 'mid',
};

const WALL_ORDER = [
  'Angular',
  'Docker',
  'TypeScript',
  'RxJS',
  'React',
  'Git',
  'JavaScript',
  'NgRx',
  'HTML',
  'CSS',
  'SCSS',
  'Angular Signals',
  'Redux',
  'PrimeNG',
  'Angular Material',
  'Bootstrap',
  'Tailwind CSS',
  'Material UI',
  'Microfrontends',
  'Standalone components',
  'GitLab',
  'Microservicios',
  'APIs REST',
  'Qwik',
  'Node.js',
  'Firebase',
  'MongoDB',
  'Oracle',
  'MySQL',
  'Figma',
  'Jira',
];

function buildWall(): StackBlock[] {
  const byName = new Map<string, StackBlock>();
  for (const group of STACK) {
    for (const name of group.items) {
      byName.set(name, {
        name,
        filter: FILTER_OF[group.title] ?? 'tools',
        weight: WEIGHT_OF[name] ?? 'stone',
      });
    }
  }
  const ordered = WALL_ORDER.map((name) => byName.get(name)).filter((block): block is StackBlock => !!block);
  const used = new Set(WALL_ORDER);
  for (const block of byName.values()) {
    if (!used.has(block.name)) {
      ordered.push(block);
    }
  }
  return ordered;
}

@Component({
  selector: 'app-dna',
  template: `
    <section id="stack" class="stack" data-section="stack" aria-labelledby="stack-title">
      <header class="section-head">
        <p class="section-index">05 / Tecnologías</p>
        <h2 id="stack-title">Tecnologías</h2>
      </header>

      <div class="stack-filters" role="group" aria-label="Filtrar el muro">
        @for (item of filters; track item.id) {
          <button type="button" [attr.aria-pressed]="filter() === item.id" (click)="filter.set(item.id)">
            [{{ item.label }}]
          </button>
        }
      </div>

      <div class="stack-wall">
        @for (block of blocks; track block.name) {
          <span
            class="stack-block"
            [attr.data-weight]="block.weight"
            [attr.data-lit]="lit(block.filter)"
            [attr.aria-hidden]="lit(block.filter) ? null : true"
          >
            {{ block.name }}
          </span>
        }
      </div>
    </section>
  `,
})
export class DnaComponent {
  protected readonly blocks = buildWall();
  protected readonly filter = signal<StackFilter>('todo');
  protected readonly filters: readonly { id: StackFilter; label: string }[] = [
    { id: 'todo', label: 'Todo' },
    { id: 'frontend', label: 'Frontend' },
    { id: 'estado', label: 'Estado' },
    { id: 'ui', label: 'UI' },
    { id: 'backend', label: 'Backend' },
  ];

  protected lit(group: StackFilter): boolean {
    return this.filter() === 'todo' || this.filter() === group;
  }
}

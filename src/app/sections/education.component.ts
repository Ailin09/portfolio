import { Component } from '@angular/core';
import { LANGUAGES, OTHER_STUDIES, TECH_STUDIES } from '../core/content';

@Component({
  selector: 'app-education',
  template: `
    <section id="education" class="education" data-section="education" aria-labelledby="education-title">
      <header class="section-head">
        <p class="section-index">07 / Formación</p>
        <h2 id="education-title">Estudios</h2>
      </header>

      <ol class="studies">
        @for (study of techStudies; track study.title) {
          <li>
            <p class="study-period">{{ study.period }}</p>
            <div>
              <h3>{{ study.title }}</h3>
              <p class="study-place">{{ study.place }}</p>
              @if (study.certificate) {
                <a [href]="study.certificate" target="_blank" rel="noopener noreferrer">Ver certificado</a>
              }
            </div>
          </li>
        }
      </ol>

      <div class="study-base">
        <h3 class="other-studies-title">Otra formación</h3>
        <ol class="studies studies--other">
          @for (study of otherStudies; track study.title) {
            <li>
              <p class="study-period">{{ study.period }}</p>
              <div>
                <h3>{{ study.title }}</h3>
                <p class="study-place">{{ study.place }}</p>
              </div>
            </li>
          }
        </ol>
      </div>

      <div class="study-base">
        <h3 class="other-studies-title">Idiomas</h3>
        <ol class="studies studies--other">
          @for (language of languages; track language.title) {
            <li>
              <p class="study-period">{{ language.period }}</p>
              <div>
                <h3>{{ language.title }}</h3>
                <p class="study-place">{{ language.place }}</p>
              </div>
            </li>
          }
        </ol>
      </div>
    </section>
  `,
})
export class EducationComponent {
  protected readonly techStudies = TECH_STUDIES;
  protected readonly otherStudies = OTHER_STUDIES;
  protected readonly languages = LANGUAGES;
}

import { Component, inject } from '@angular/core';
import { SITE } from '../../core/content';
import { SeoService } from '../../core/seo';
import { ContactComponent } from '../../sections/contact.component';
import { DnaComponent } from '../../sections/dna.component';
import { EducationComponent } from '../../sections/education.component';
import { EntryComponent } from '../../sections/entry.component';
import { ProfileComponent } from '../../sections/profile.component';
import { RecommendationsComponent } from '../../sections/recommendations.component';
import { TimelineComponent } from '../../sections/timeline.component';
import { WorkComponent } from '../../sections/work.component';

@Component({
  selector: 'app-home',
  imports: [
    EntryComponent,
    ProfileComponent,
    WorkComponent,
    TimelineComponent,
    DnaComponent,
    RecommendationsComponent,
    EducationComponent,
    ContactComponent,
  ],
  template: `
    <div class="home">
      <app-entry />
      <app-profile />
      <app-work />
      <app-timeline />
      <app-dna />
      <app-recommendations />
      <app-education />
      <app-contact />
    </div>
  `,
})
export class HomeComponent {
  private readonly seo = inject(SeoService);

  constructor() {
    this.seo.apply({ title: SITE.title, description: SITE.description, path: '/' });
  }
}

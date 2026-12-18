import { Component } from '@angular/core';
import { PROFILE } from '../core/content';

@Component({
  selector: 'app-profile',
  template: `
    <section id="profile" class="profile" data-section="profile" aria-labelledby="profile-title">
      <div class="profile-board">
        <header class="profile-bar">
          <p class="section-index"><span>02</span> / Perfil</p>
        </header>

        <div class="profile-lead">
          <h2 id="profile-title">
            Desarrollo
            <span>frontend<span class="profile-dot" aria-hidden="true"></span></span>
          </h2>
          <p class="profile-kicker">{{ profile.kicker }}</p>
          <div class="profile-stat">
            <p class="profile-years">{{ profile.years }}</p>
            <p class="profile-years-copy">{{ profile.yearsLabel }}</p>
          </div>
        </div>

        <div class="profile-stage">
          <figure class="profile-mark">
            <img src="/images/arquitectura.jpg" alt="" />
            <span class="profile-slab" aria-hidden="true"></span>
          </figure>

          <ol class="profile-notes">
            @for (note of profile.notes; track note.label) {
              <li>
                <p class="profile-note-index">{{ note.label }}</p>
                <h3>{{ note.title }}</h3>
                <p>{{ note.body }}</p>
              </li>
            }
          </ol>
        </div>

        <p class="profile-human">{{ profile.human }}</p>

        <footer class="profile-close">
          <p>The interface is the <em>experience.</em></p>
          <div class="profile-track" aria-hidden="true"><span></span></div>
        </footer>
      </div>
    </section>
  `,
})
export class ProfileComponent {
  protected readonly profile = PROFILE;
}

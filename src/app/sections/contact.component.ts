import { Component } from '@angular/core';
import { CONTACT } from '../core/content';

@Component({
  selector: 'app-contact',
  template: `
    <section id="contact" class="contact" data-section="contact" aria-label="Contacto">
      <h2>
        <span>Construyamos</span>
        <span>algo</span>
        <span>diferente.</span>
      </h2>

      <div class="channels">
        @for (channel of channels; track channel.id) {
          <a
            [href]="channel.href"
            [attr.target]="channel.external ? '_blank' : null"
            [attr.rel]="channel.external ? 'noopener noreferrer' : null"
            [attr.download]="channel.download ? (channel.fileName ?? '') : null"
          >
            <span class="ch-label">{{ channel.label }}</span>
            <span class="ch-value">{{ channel.value }}</span>
          </a>
        }
      </div>
    </section>
  `,
})
export class ContactComponent {
  protected readonly channels = CONTACT;
}

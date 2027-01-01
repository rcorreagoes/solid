import { Component, inject } from '@angular/core';
import { CodeComparison } from '../code-comparison/code-comparison';
import { AFTER, BEFORE } from './d-dependency-inversion.examples';
import { MESSAGE_SERVICES } from './message-service';

@Component({
  selector: 'app-d-dependency-inversion',
  imports: [CodeComparison],
  templateUrl: './d-dependency-inversion.html',
  styleUrl: './d-dependency-inversion.scss',
})
export class DDependencyInversion {
  protected readonly before = BEFORE;
  protected readonly after = AFTER;

  private readonly message = 'Projeto SOLID concluído!';
  private readonly services = inject(MESSAGE_SERVICES);

  protected readonly results = this.services.map((service) => ({
    channel: service.channel,
    text: service.sendMessage(this.message),
  }));
}

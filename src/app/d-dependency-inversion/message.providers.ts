import { Provider } from '@angular/core';
import { EmailService } from './email.service';
import { MESSAGE_SERVICES } from './message-service';
import { SmsService } from './sms.service';

/** Único lugar que conhece as classes concretas. */
export const messageProviders: Provider[] = [
  { provide: MESSAGE_SERVICES, useClass: EmailService, multi: true },
  { provide: MESSAGE_SERVICES, useClass: SmsService, multi: true },
];

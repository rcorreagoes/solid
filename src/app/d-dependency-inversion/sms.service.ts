import { MessageService } from './message-service';

export class SmsService implements MessageService {
  readonly channel = 'SMS';

  sendMessage(message: string): string {
    return `📱 Enviando SMS: ${message}`;
  }
}

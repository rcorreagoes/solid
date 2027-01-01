import { MessageService } from './message-service';

export class EmailService implements MessageService {
  readonly channel = 'E-mail';

  sendMessage(message: string): string {
    return `📧 Enviando e-mail: ${message}`;
  }
}

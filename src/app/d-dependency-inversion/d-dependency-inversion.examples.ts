export const BEFORE = `class NotificationComponent {
  // tipar com a interface não basta: o "new"
  // ainda prende a tela às classes concretas
  email: MessageService = new EmailService();
  sms: MessageService = new SMSService();
}`;

export const AFTER = `class DDependencyInversion {
  // a tela só conhece a abstração
  services = inject(MESSAGE_SERVICES);
  results = this.services.map((service) => ({
    channel: service.channel,
    text: service.sendMessage(this.message),
  }));
}

// message.providers.ts escolhe as implementações
{ provide: MESSAGE_SERVICES, useClass: EmailService, multi: true }
{ provide: MESSAGE_SERVICES, useClass: SmsService, multi: true }`;

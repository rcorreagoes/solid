import { InjectionToken } from '@angular/core';

/** Abstração da qual dependem tanto a tela quanto as implementações. */
export interface MessageService {
  readonly channel: string;
  sendMessage(message: string): string;
}

export const MESSAGE_SERVICES = new InjectionToken<readonly MessageService[]>('MESSAGE_SERVICES');

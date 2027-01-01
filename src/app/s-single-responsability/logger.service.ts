import { Injectable } from '@angular/core';

/** Única responsabilidade: registrar mensagens de log. */
@Injectable()
export class LoggerService {
  log(message: string): void {
    console.log(`[Logger] ${message}`);
  }
}

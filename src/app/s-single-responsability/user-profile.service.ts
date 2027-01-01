import { inject, Injectable } from '@angular/core';
import { LoggerService } from './logger.service';
import { UserFormatterService } from './user-formatter.service';
import { UserService } from './user.service';

/** Única responsabilidade: coordenar os passos para carregar o perfil. */
@Injectable()
export class UserProfileService {
  private readonly users = inject(UserService);
  private readonly formatter = inject(UserFormatterService);
  private readonly logger = inject(LoggerService);

  loadProfile(): string {
    const user = this.users.getUser();
    this.logger.log(`Usuário carregado: ${user.id}`);
    return this.formatter.format(user);
  }
}

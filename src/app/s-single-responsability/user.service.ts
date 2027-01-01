import { Injectable } from '@angular/core';
import { User } from './user';

/** Única responsabilidade: buscar os dados do usuário. */
@Injectable()
export class UserService {
  getUser(): User {
    return {
      id: 1,
      name: 'João Silva',
      email: 'joao.silva@email.com',
    };
  }
}

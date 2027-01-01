import { Injectable } from '@angular/core';
import { User } from './user';

/** Única responsabilidade: decidir como o usuário é apresentado em texto. */
@Injectable()
export class UserFormatterService {
  format(user: User): string {
    return `${user.name} <${user.email}>`;
  }
}

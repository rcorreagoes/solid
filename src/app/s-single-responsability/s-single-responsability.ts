import { Component, inject } from '@angular/core';
import { CodeComparison } from '../code-comparison/code-comparison';
import { LoggerService } from './logger.service';
import { AFTER, BEFORE } from './s-single-responsability.examples';
import { UserFormatterService } from './user-formatter.service';
import { UserProfileService } from './user-profile.service';
import { UserService } from './user.service';

/** Única responsabilidade: exibir o perfil. */
@Component({
  selector: 'app-s-single-responsability',
  imports: [CodeComparison],
  providers: [UserProfileService, UserService, UserFormatterService, LoggerService],
  templateUrl: './s-single-responsability.html',
  styleUrl: './s-single-responsability.scss',
})
export class SSingleResponsability {
  protected readonly before = BEFORE;
  protected readonly after = AFTER;
  protected readonly profile = inject(UserProfileService).loadProfile();
}

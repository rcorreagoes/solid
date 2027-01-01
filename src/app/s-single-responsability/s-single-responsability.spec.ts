import { TestBed } from '@angular/core/testing';
import { LoggerService } from './logger.service';
import { SSingleResponsability } from './s-single-responsability';
import { UserFormatterService } from './user-formatter.service';
import { UserProfileService } from './user-profile.service';
import { UserService } from './user.service';

describe('SRP', () => {
  it('formats a user without fetching or logging', () => {
    const formatter = new UserFormatterService();

    expect(formatter.format({ id: 7, name: 'Ana', email: 'ana@email.com' })).toBe(
      'Ana <ana@email.com>',
    );
  });

  it('coordinates fetching, logging and formatting', () => {
    const log = vi.fn();
    TestBed.configureTestingModule({
      providers: [
        UserProfileService,
        UserFormatterService,
        {
          provide: UserService,
          useValue: { getUser: () => ({ id: 7, name: 'Ana', email: 'ana@email.com' }) },
        },
        { provide: LoggerService, useValue: { log } },
      ],
    });

    expect(TestBed.inject(UserProfileService).loadProfile()).toBe('Ana <ana@email.com>');
    expect(log).toHaveBeenCalledExactlyOnceWith('Usuário carregado: 7');
  });

  it('displays whatever profile it receives', async () => {
    TestBed.overrideComponent(SSingleResponsability, {
      set: {
        providers: [
          { provide: UserProfileService, useValue: { loadProfile: () => 'perfil de teste' } },
        ],
      },
    });
    const fixture = TestBed.createComponent(SSingleResponsability);
    await fixture.whenStable();

    expect(fixture.nativeElement.textContent).toContain('perfil de teste');
  });
});

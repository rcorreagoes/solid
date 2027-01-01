import { Provider } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { DDependencyInversion } from './d-dependency-inversion';
import { MESSAGE_SERVICES } from './message-service';
import { messageProviders } from './message.providers';

async function renderText(providers: Provider[]): Promise<string> {
  TestBed.configureTestingModule({ providers });
  const fixture = TestBed.createComponent(DDependencyInversion);
  await fixture.whenStable();
  return fixture.nativeElement.querySelector('.results').textContent;
}

describe('DIP', () => {
  it('sends through the registered channels', async () => {
    const text = await renderText(messageProviders);

    expect(text).toContain('📧 Enviando e-mail: Projeto SOLID concluído!');
    expect(text).toContain('📱 Enviando SMS: Projeto SOLID concluído!');
  });

  it('works with another implementation without changing the component', async () => {
    const text = await renderText([
      {
        provide: MESSAGE_SERVICES,
        useValue: { channel: 'Falso', sendMessage: (message: string) => `falso: ${message}` },
        multi: true,
      },
    ]);

    expect(text).toContain('falso: Projeto SOLID concluído!');
    expect(text).not.toContain('e-mail');
  });
});

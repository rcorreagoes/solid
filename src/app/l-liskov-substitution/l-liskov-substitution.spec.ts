import { TestBed } from '@angular/core/testing';
import { LLiskovSubstitution } from './l-liskov-substitution';

describe('LLiskovSubstitution', () => {
  it('shows the original and doubled area of every shape', async () => {
    const fixture = TestBed.createComponent(LLiskovSubstitution);
    await fixture.whenStable();
    const items = [...fixture.nativeElement.querySelectorAll('.results li')].map((item) =>
      item.textContent.trim(),
    );

    expect(items).toEqual([
      'Retângulo: área 20.00; com o dobro do tamanho, 80.00',
      'Quadrado: área 36.00; com o dobro do tamanho, 144.00',
      'Círculo: área 12.57; com o dobro do tamanho, 50.27',
    ]);
  });
});

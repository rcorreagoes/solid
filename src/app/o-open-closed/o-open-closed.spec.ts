import { Provider } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { DISCOUNT_STRATEGIES } from './discount-strategy';
import { discountProviders } from './discount.providers';
import { OOpenClosed } from './o-open-closed';

async function render(providers: Provider[]) {
  TestBed.configureTestingModule({ providers });
  const fixture = TestBed.createComponent(OOpenClosed);
  await fixture.whenStable();
  const element: HTMLElement = fixture.nativeElement;
  const select = element.querySelector('select')!;
  const choose = async (index: number) => {
    select.selectedIndex = index;
    select.dispatchEvent(new Event('change'));
    await fixture.whenStable();
  };
  return { element, select, choose };
}

describe('OCP', () => {
  it.each([
    { label: 'Regular (10%)', index: 0, expected: '90.00' },
    { label: 'Premium (25%)', index: 1, expected: '75.00' },
    { label: 'Estudante (50%)', index: 2, expected: '50.00' },
  ])('applies $label', async ({ label, index, expected }) => {
    const { element, select, choose } = await render(discountProviders);
    await choose(index);

    expect(select.options[index].textContent).toContain(label);
    expect(element.querySelector('.final-price')?.textContent).toContain(expected);
  });

  it('accepts a strategy the component has never seen', async () => {
    const { element, choose } = await render([
      ...discountProviders,
      {
        provide: DISCOUNT_STRATEGIES,
        useValue: { label: 'Grátis', apply: () => 0 },
        multi: true,
      },
    ]);
    await choose(3);

    expect(element.querySelector('.final-price')?.textContent).toContain('0.00');
    expect(element.querySelector('select')?.textContent).toContain('Grátis');
  });
});

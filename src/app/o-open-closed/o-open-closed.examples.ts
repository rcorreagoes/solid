export const BEFORE = `class DiscountComponent {
  finalPrice(type: string, price: number) {
    // cada novo desconto obriga a editar esta classe
    if (type === 'regular') return price * 0.9;
    if (type === 'premium') return price * 0.75;
    return price;
  }
}`;

export const AFTER = `// Extensão: classe nova...
class StudentDiscount implements DiscountStrategy {
  readonly label = 'Estudante (50%)';
  apply(price: number) { return price * 0.5; }
}

// ...e uma linha em discount.providers.ts
{ provide: DISCOUNT_STRATEGIES, useClass: StudentDiscount, multi: true }

// A tela não muda:
strategies = inject(DISCOUNT_STRATEGIES);
finalPrice = computed(() => this.selectedStrategy().apply(this.price()));`;

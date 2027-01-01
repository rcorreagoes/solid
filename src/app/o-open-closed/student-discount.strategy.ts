import { DiscountStrategy } from './discount-strategy';

export class StudentDiscount implements DiscountStrategy {
  readonly label = 'Estudante (50%)';

  apply(price: number): number {
    return price * 0.5;
  }
}

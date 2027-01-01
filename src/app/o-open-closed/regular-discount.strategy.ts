import { DiscountStrategy } from './discount-strategy';

export class RegularDiscount implements DiscountStrategy {
  readonly label = 'Regular (10%)';

  apply(price: number): number {
    return price * 0.9;
  }
}

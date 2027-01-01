import { DiscountStrategy } from './discount-strategy';

export class PremiumDiscount implements DiscountStrategy {
  readonly label = 'Premium (25%)';

  apply(price: number): number {
    return price * 0.75;
  }
}

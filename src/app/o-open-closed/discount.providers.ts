import { Provider } from '@angular/core';
import { DISCOUNT_STRATEGIES } from './discount-strategy';
import { PremiumDiscount } from './premium-discount.strategy';
import { RegularDiscount } from './regular-discount.strategy';
import { StudentDiscount } from './student-discount.strategy';

/** Para criar um desconto: nova classe + uma linha aqui. A tela não muda. */
export const discountProviders: Provider[] = [
  { provide: DISCOUNT_STRATEGIES, useClass: RegularDiscount, multi: true },
  { provide: DISCOUNT_STRATEGIES, useClass: PremiumDiscount, multi: true },
  { provide: DISCOUNT_STRATEGIES, useClass: StudentDiscount, multi: true },
];

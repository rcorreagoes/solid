import { InjectionToken } from '@angular/core';

export interface DiscountStrategy {
  readonly label: string;
  /** Devolve o preço já com o desconto. */
  apply(price: number): number;
}

/** Ponto de extensão: a tela recebe todas as estratégias registradas aqui. */
export const DISCOUNT_STRATEGIES = new InjectionToken<readonly DiscountStrategy[]>(
  'DISCOUNT_STRATEGIES',
);

import { CurrencyPipe } from '@angular/common';
import { Component, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CodeComparison } from '../code-comparison/code-comparison';
import { DISCOUNT_STRATEGIES } from './discount-strategy';
import { AFTER, BEFORE } from './o-open-closed.examples';

@Component({
  selector: 'app-o-open-closed',
  imports: [CodeComparison, CurrencyPipe, FormsModule],
  templateUrl: './o-open-closed.html',
  styleUrl: './o-open-closed.scss',
})
export class OOpenClosed {
  protected readonly before = BEFORE;
  protected readonly after = AFTER;

  protected readonly strategies = inject(DISCOUNT_STRATEGIES);
  protected readonly price = signal(100);
  protected readonly selectedStrategy = signal(this.strategies[0]);
  protected readonly finalPrice = computed(() => this.selectedStrategy().apply(this.price()));
}

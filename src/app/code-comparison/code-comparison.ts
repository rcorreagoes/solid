import { Component, input } from '@angular/core';

@Component({
  selector: 'app-code-comparison',
  templateUrl: './code-comparison.html',
  styleUrl: './code-comparison.scss',
})
export class CodeComparison {
  readonly before = input.required<string>();
  readonly after = input.required<string>();
}

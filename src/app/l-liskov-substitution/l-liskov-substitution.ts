import { DecimalPipe } from '@angular/common';
import { Component } from '@angular/core';
import { CodeComparison } from '../code-comparison/code-comparison';
import { AFTER, BEFORE } from './l-liskov-substitution.examples';
import { Circle, Rectangle, Shape, Square } from './shape';

@Component({
  selector: 'app-l-liskov-substitution',
  imports: [CodeComparison, DecimalPipe],
  templateUrl: './l-liskov-substitution.html',
  styleUrl: './l-liskov-substitution.scss',
})
export class LLiskovSubstitution {
  protected readonly before = BEFORE;
  protected readonly after = AFTER;

  private readonly shapes: readonly Shape[] = [
    new Rectangle(4, 5),
    new Square(6),
    new Circle(2),
  ];

  protected readonly results = this.shapes.map((shape) => ({
    name: shape.name,
    area: shape.getArea(),
    doubledArea: shape.scale(2).getArea(),
  }));
}

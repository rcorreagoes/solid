/**
 * Contrato que toda forma deve cumprir:
 * - `getArea()` devolve um número finito e positivo para dimensões positivas;
 * - `scale(f)` devolve uma nova forma com área `f²` vezes maior e não altera a original.
 */
export interface Shape {
  readonly name: string;
  getArea(): number;
  scale(factor: number): Shape;
}

export class Rectangle implements Shape {
  readonly name = 'Retângulo';

  constructor(
    readonly width: number,
    readonly height: number,
  ) {}

  getArea(): number {
    return this.width * this.height;
  }

  scale(factor: number): Rectangle {
    return new Rectangle(this.width * factor, this.height * factor);
  }
}

export class Square implements Shape {
  readonly name = 'Quadrado';

  constructor(readonly side: number) {}

  getArea(): number {
    return this.side ** 2;
  }

  scale(factor: number): Square {
    return new Square(this.side * factor);
  }
}

export class Circle implements Shape {
  readonly name = 'Círculo';

  constructor(readonly radius: number) {}

  getArea(): number {
    return Math.PI * this.radius ** 2;
  }

  scale(factor: number): Circle {
    return new Circle(this.radius * factor);
  }
}

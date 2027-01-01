export const BEFORE = `class Square extends Rectangle {
  override setWidth(value: number) {
    this.width = value;
    this.height = value; // surpresa para quem espera um Rectangle
  }
}

function resize(rectangle: Rectangle) {
  rectangle.setHeight(5);
  rectangle.setWidth(4);
  return rectangle.getArea(); // Rectangle: 20, Square: 16
}`;

export const AFTER = `interface Shape {
  readonly name: string;
  getArea(): number;
  scale(factor: number): Shape; // área × factor², sem alterar a original
}

class Rectangle implements Shape { /* ... */ }
class Square implements Shape { /* ... */ }
class Circle implements Shape { /* ... */ }

// Funciona com qualquer forma, sem perguntar qual é
shapes.map((shape) => shape.scale(2).getArea());`;

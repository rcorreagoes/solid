import { Circle, Rectangle, Shape, Square } from './shape';

// O mesmo contrato roda em todas as formas: é isso que as torna substituíveis.
// Ao criar uma forma nova, inclua-a nesta lista.
const shapes: { shape: Shape; area: number }[] = [
  { shape: new Rectangle(4, 5), area: 20 },
  { shape: new Square(6), area: 36 },
  { shape: new Circle(2), area: 4 * Math.PI },
];

describe.each(shapes)('LSP contract: $shape.name', ({ shape, area }) => {
  it('calculates its area', () => {
    expect(shape.getArea()).toBeCloseTo(area);
  });

  it.each([0.5, 1, 3])('multiplies the area by factor² when scaled by %d', (factor) => {
    expect(shape.scale(factor).getArea()).toBeCloseTo(area * factor ** 2);
  });

  it('is not changed by scaling', () => {
    shape.scale(3);

    expect(shape.getArea()).toBeCloseTo(area);
  });
});

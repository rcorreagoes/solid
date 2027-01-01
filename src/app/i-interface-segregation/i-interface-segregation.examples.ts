export const BEFORE = `interface Machine {
  print(): string;
  scan(): string;
}

class SimplePrinter implements Machine {
  print() { return 'Imprimindo...'; }
  scan(): string {
    // obrigada a implementar o que não sabe fazer
    throw new Error('Não suportado');
  }
}`;

export const AFTER = `interface Printer { print(): string; }
interface Scanner { scan(): string; }

class SimplePrinter implements Printer { /* só imprime */ }
class MultiFunctionPrinter implements Printer, Scanner { /* ... */ }

// Cada função pede só o que usa
function printDocument(printer: Printer) { /* ... */ }
function scanDocument(scanner: Scanner) { /* ... */ }
function copyDocument(device: Printer & Scanner) { /* ... */ }

scanDocument(new SimplePrinter()); // erro de compilação, não em produção`;

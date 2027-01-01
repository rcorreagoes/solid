import { Printer, Scanner } from './devices';

/** Precisa apenas de algo que imprima. */
export function printDocument(printer: Printer): string {
  return printer.print();
}

/** Precisa apenas de algo que escaneie. */
export function scanDocument(scanner: Scanner): string {
  return scanner.scan();
}

/** Precisa das duas capacidades, então combina as interfaces. */
export function copyDocument(device: Printer & Scanner): string {
  return `${device.scan()} ${device.print()}`;
}

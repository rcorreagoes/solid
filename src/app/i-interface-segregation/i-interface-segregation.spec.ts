import { TestBed } from '@angular/core/testing';
import { SimplePrinter } from './devices';
import { IInterfaceSegregation } from './i-interface-segregation';
import { copyDocument, printDocument, scanDocument } from './office';

describe('ISP', () => {
  it('prints with an object that only prints', () => {
    expect(printDocument({ print: () => 'impresso' })).toBe('impresso');
  });

  it('scans with an object that only scans', () => {
    expect(scanDocument({ scan: () => 'escaneado' })).toBe('escaneado');
  });

  it('copies with an object that does both', () => {
    expect(copyDocument({ scan: () => 'escaneado', print: () => 'impresso' })).toBe(
      'escaneado impresso',
    );
  });

  it('rejects a printer without a scanner at compile time', () => {
    // @ts-expect-error SimplePrinter não implementa Scanner
    expect(() => scanDocument(new SimplePrinter())).toThrow();
  });

  it('shows the result of each device', async () => {
    const fixture = TestBed.createComponent(IInterfaceSegregation);
    await fixture.whenStable();

    expect(fixture.nativeElement.textContent).toContain(
      'Imprimindo documento com a impressora simples.',
    );
    expect(fixture.nativeElement.textContent).toContain('Escaneando com a multifuncional.');
  });
});

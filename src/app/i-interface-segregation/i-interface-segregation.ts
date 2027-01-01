import { Component } from '@angular/core';
import { CodeComparison } from '../code-comparison/code-comparison';
import { MultiFunctionPrinter, SimplePrinter } from './devices';
import { AFTER, BEFORE } from './i-interface-segregation.examples';
import { copyDocument, printDocument, scanDocument } from './office';

@Component({
  selector: 'app-i-interface-segregation',
  imports: [CodeComparison],
  templateUrl: './i-interface-segregation.html',
  styleUrl: './i-interface-segregation.scss',
})
export class IInterfaceSegregation {
  protected readonly before = BEFORE;
  protected readonly after = AFTER;

  private readonly simplePrinter = new SimplePrinter();
  private readonly multiFunctionPrinter = new MultiFunctionPrinter();

  protected readonly simplePrint = printDocument(this.simplePrinter);
  protected readonly multiFunctionPrint = printDocument(this.multiFunctionPrinter);
  protected readonly multiFunctionScan = scanDocument(this.multiFunctionPrinter);
  protected readonly multiFunctionCopy = copyDocument(this.multiFunctionPrinter);
}

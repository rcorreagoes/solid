import { Location } from '@angular/common';
import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { App } from './app';
import { routes } from './app.routes';

describe('App', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({ providers: [provideRouter(routes)] });
  });

  async function open(url: string): Promise<HTMLElement> {
    const fixture = TestBed.createComponent(App);
    await TestBed.inject(Router).navigateByUrl(url);
    await fixture.whenStable();
    return fixture.nativeElement;
  }

  it('renders the title and opens SRP by default', async () => {
    const element = await open('/');

    expect(element.querySelector('h1')?.textContent).toContain('SOLID Principle');
    expect(TestBed.inject(Location).path()).toBe('/srp');
  });

  it.each([
    ['/srp', 'Single Responsibility'],
    ['/ocp', 'Open/Closed'],
    ['/lsp', 'Liskov Substitution'],
    ['/isp', 'Interface Segregation'],
    ['/dip', 'Dependency Inversion'],
  ])('opens %s with its dependencies registered', async (url, heading) => {
    const element = await open(url);

    expect(element.querySelector('h2')?.textContent).toContain(heading);
    expect(element.querySelectorAll('app-code-comparison pre')).toHaveLength(2);
  });
});

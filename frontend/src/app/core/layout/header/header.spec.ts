import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideTranslocoForTests } from '../../../../testing/transloco-testing';
import { provideRouter } from '@angular/router';
import { Header } from './header';
import { NAV_ITEMS } from '../navigation';

describe('Header', () => {
  let fixture: ComponentFixture<Header>;
  let compiled: HTMLElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Header, provideTranslocoForTests()],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(Header);
    compiled = fixture.nativeElement as HTMLElement;
    await fixture.whenStable();
  });

  it('should display the brand linking to home', () => {
    const brand = compiled.querySelector('.header__brand');

    expect(brand).not.toBeNull();
    expect(brand!.querySelector('img')!.getAttribute('alt')).toBe('LUCHRIST');
    expect(brand!.getAttribute('href')).toBe('/');
  });

  it('should display one link per navigation item', () => {
    const links = compiled.querySelectorAll('.header__nav a');

    expect(links.length).toBe(NAV_ITEMS.length);
  });

  it('should display the menu inside a glass pill', () => {
    expect(compiled.querySelector('.header__pill.glass')).not.toBeNull();
  });

  it('should keep accessible names on the language, theme and menu buttons', () => {
    const buttons = compiled.querySelectorAll('.header__icon-button');

    expect(buttons.length).toBe(3);
    buttons.forEach((button) => expect(button.getAttribute('aria-label')?.trim()).toBeTruthy());
  });

  it('should link to the six pages in menu order', () => {
    const hrefs = Array.from(compiled.querySelectorAll('.header__nav a')).map((a) =>
      a.getAttribute('href'),
    );

    expect(hrefs).toEqual(['/', '/projets', '/outils', '/a-propos', '/cv', '/contact']);
  });

  it('should open the mobile menu from the hamburger button and close it with Escape', async () => {
    const button = compiled.querySelector<HTMLButtonElement>('.header__menu-button')!;
    expect(button.getAttribute('aria-expanded')).toBe('false');
    expect(compiled.querySelector('.header__menu')).toBeNull();

    button.click();
    await fixture.whenStable();
    expect(button.getAttribute('aria-expanded')).toBe('true');
    expect(compiled.querySelectorAll('.header__menu ul a').length).toBe(NAV_ITEMS.length);

    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));
    await fixture.whenStable();
    expect(compiled.querySelector('.header__menu')).toBeNull();
  });

  it('should close the mobile menu with its close button or a link', async () => {
    const button = compiled.querySelector<HTMLButtonElement>('.header__menu-button')!;
    button.click();
    await fixture.whenStable();
    compiled.querySelector<HTMLButtonElement>('.header__menu-close')!.click();
    await fixture.whenStable();
    expect(compiled.querySelector('.header__menu')).toBeNull();

    button.click();
    await fixture.whenStable();
    compiled.querySelector<HTMLAnchorElement>('.header__menu ul a')!.click();
    await fixture.whenStable();
    expect(compiled.querySelector('.header__menu')).toBeNull();
  });
});

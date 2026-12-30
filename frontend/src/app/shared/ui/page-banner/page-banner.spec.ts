import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideTranslocoForTests } from '../../../../testing/transloco-testing';
import { LanguageService } from '../../../core/i18n/language.service';
import { PageBanner } from './page-banner';

describe('PageBanner', () => {
  let fixture: ComponentFixture<PageBanner>;
  let compiled: HTMLElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PageBanner, provideTranslocoForTests()],
    }).compileComponents();

    TestBed.inject(LanguageService).lang.set('fr');
    fixture = TestBed.createComponent(PageBanner);
    // N'importe quelles clés existantes conviennent : le composant ne fait que les traduire.
    fixture.componentRef.setInput('eyebrowKey', 'nav.home');
    fixture.componentRef.setInput('titleKey', 'projects.title');
    fixture.componentRef.setInput('introKey', 'projects.intro');
    compiled = fixture.nativeElement as HTMLElement;
    await fixture.whenStable();
  });

  it('should display the translated title in the only h1', () => {
    const titles = compiled.querySelectorAll('h1');
    expect(titles.length).toBe(1);
    expect(titles[0].textContent).toContain('Projets');
  });

  it('should display the eyebrow and the intro', () => {
    expect(compiled.querySelector('.page-banner__eyebrow')!.textContent).toContain('Accueil');
    expect(compiled.querySelector('.page-banner__intro')!.textContent).toContain(
      'Les applications que je conçois',
    );
  });

  it('should end with a decorative red line', () => {
    const band = compiled.querySelector('.page-banner__band')!;
    expect(band.getAttribute('aria-hidden')).toBe('true');
    expect(band.textContent!.trim()).toBe('');
  });
});

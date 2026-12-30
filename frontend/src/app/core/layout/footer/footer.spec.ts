import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { of } from 'rxjs';
import { provideTranslocoForTests } from '../../../../testing/transloco-testing';
import { PROFILE_FIXTURE } from '../../../../testing/profile.fixture';
import { ProfileService } from '../../../shared/profile/data-access/profile.service';
import { Footer } from './footer';

describe('Footer', () => {
  let fixture: ComponentFixture<Footer>;
  let compiled: HTMLElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Footer, provideTranslocoForTests()],
      providers: [
        provideRouter([]),
        { provide: ProfileService, useValue: { getProfile: () => of(PROFILE_FIXTURE) } },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(Footer);
    compiled = fixture.nativeElement as HTMLElement;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should display the current year', () => {
    // Arrange
    const currentYear = String(new Date().getFullYear());

    // Assert
    expect(compiled.textContent).toContain(currentYear);
  });

  it('should display the full name and the brand from the profile', () => {
    const copyright = compiled.querySelector('.footer__copyright');

    expect(copyright!.textContent).toContain('Noutchom Noumbiap Christian Luther — LUCHRIST');
  });

  it('should name the filled-in LinkedIn, GitHub and GitLab links in the networks column', () => {
    const names = Array.from(compiled.querySelectorAll('app-social-links a')).map((a) =>
      a.textContent!.trim(),
    );

    // LinkedIn n'a pas d'URL dans le profil de test ; l'e-mail reste réservé à /contact.
    expect(names).toEqual(['GitHub', 'GitLab']);
  });

  it('should invite visitors to get in touch through the contact page', () => {
    expect(compiled.querySelector('.footer__cta h2')!.textContent).toContain('Un projet en tête ?');
    expect(compiled.querySelector('.footer__cta-button')!.getAttribute('href')).toBe('/contact');
  });

  it('should hide the decorative diagonal from assistive technologies', () => {
    const edge = compiled.querySelector('.footer__edge');

    expect(edge!.getAttribute('aria-hidden')).toBe('true');
  });

  it('should repeat every page of the main navigation', () => {
    const hrefs = Array.from(compiled.querySelectorAll('.footer__nav a')).map((a) =>
      a.getAttribute('href'),
    );

    expect(hrefs).toEqual(['/', '/projets', '/outils', '/a-propos', '/cv', '/contact']);
  });
});

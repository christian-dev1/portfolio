import { ApplicationRef } from '@angular/core';
import { failingOnce } from '../../../../../testing/failing-once';
import { TestBed } from '@angular/core/testing';
import { ActivatedRoute, provideRouter } from '@angular/router';
import { BehaviorSubject, NEVER, Observable, of } from 'rxjs';
import { provideTranslocoForTests } from '../../../../../testing/transloco-testing';
import { LanguageService } from '../../../../core/i18n/language.service';
import { ProjectsPage } from './projects-page';
import { ProjectService } from '../../../../shared/projects/data-access/project.service';
import { Project } from '../../../../shared/projects/models/project.model';

const projects: Project[] = [
  {
    id: 'wimo',
    name: 'WIMO',
    summary: { fr: 'Transfert d’argent.', en: 'Money transfer.' },
    highlights: [],
    coverTagline: { fr: 'Accroche', en: 'Tagline' },
    context: 'b-her',
    roles: ['Backend'],
    technologies: ['Spring Boot'],
    status: 'in-progress',
    visible: true,
    featured: false,
  },
  {
    id: 'sekouh',
    name: 'Sekouh',
    summary: { fr: 'Gestion scolaire.', en: 'School management.' },
    highlights: [],
    coverTagline: { fr: 'Accroche', en: 'Tagline' },
    context: 'collaboration',
    roles: ['QA'],
    technologies: [],
    status: 'in-progress',
    visible: true,
    featured: false,
  },
];

async function setup(
  projects$: Observable<Project[]>,
  lang: 'fr' | 'en' = 'fr',
  fragment: string | null = null,
): Promise<HTMLElement> {
  TestBed.configureTestingModule({
    imports: [ProjectsPage, provideTranslocoForTests()],
    providers: [
      provideRouter([]),
      { provide: ActivatedRoute, useValue: { fragment: new BehaviorSubject(fragment) } },
      { provide: ProjectService, useValue: { getPublicProjects: () => projects$ } },
    ],
  });

  TestBed.inject(LanguageService).lang.set(lang);
  const fixture = TestBed.createComponent(ProjectsPage);
  await fixture.whenStable();
  return fixture.nativeElement as HTMLElement;
}

describe('ProjectsPage', () => {
  it('should display one card per project', async () => {
    const compiled = await setup(of(projects));

    expect(compiled.querySelectorAll('app-project-teaser').length).toBe(2);
  });

  it('should display a message when there is no project', async () => {
    const compiled = await setup(of([]));

    expect(compiled.textContent).toContain('Aucun projet à afficher');
  });

  it('should display a loading message while projects are loading', async () => {
    const compiled = await setup(NEVER);

    expect(compiled.textContent).toContain('Chargement des projets');
  });

  it('should display the title and messages in English when the language is English', async () => {
    const compiled = await setup(of([]), 'en');

    expect(compiled.querySelector('h1')!.textContent).toContain('Projects');
    expect(compiled.textContent).toContain('No projects to display yet.');
  });

  it('should have a single h1, in the page banner', async () => {
    const compiled = await setup(of(projects));

    const titles = compiled.querySelectorAll('h1');
    expect(titles.length).toBe(1);
    expect(titles[0].closest('app-page-banner')).not.toBeNull();
  });

  it('should give each card the project id as anchor and a level-2 name', async () => {
    const compiled = await setup(of(projects));

    const cards = compiled.querySelectorAll('app-project-teaser');
    expect([...cards].map((card) => card.id)).toEqual(['wimo', 'sekouh']);
    expect(
      [...compiled.querySelectorAll('app-project-teaser h2')].map((h) => h.textContent),
    ).toEqual(['WIMO', 'Sekouh']);
  });

  it('should keep the details folded until « Voir les détails » is pressed', async () => {
    const compiled = await setup(of(projects));
    const card = compiled.querySelector('#wimo')!;
    const toggle = card.querySelector<HTMLButtonElement>('.teaser__toggle')!;

    expect(toggle.getAttribute('aria-expanded')).toBe('false');
    expect(toggle.textContent).toContain('Voir les détails');
    expect(card.querySelector<HTMLElement>('.teaser__details')!.hidden).toBe(true);

    toggle.click();
    await TestBed.inject(ApplicationRef).whenStable();

    expect(toggle.getAttribute('aria-expanded')).toBe('true');
    expect(toggle.textContent).toContain('Masquer les détails');
    expect(card.querySelector<HTMLElement>('.teaser__details')!.hidden).toBe(false);
    expect(card.querySelector('.teaser__details')!.textContent).toContain('Spring Boot');
  });

  it('should unfold the project targeted from the home page', async () => {
    const compiled = await setup(of(projects), 'fr', 'sekouh');

    expect(compiled.querySelector('#sekouh .teaser__toggle')!.getAttribute('aria-expanded')).toBe(
      'true',
    );
    expect(compiled.querySelector('#wimo .teaser__toggle')!.getAttribute('aria-expanded')).toBe(
      'false',
    );
  });

  it('should offer a retry when projects cannot be loaded, then display them', async () => {
    const { source, calls } = failingOnce(projects);
    const compiled = await setup(source);

    const unavailable = compiled.querySelector('app-content-unavailable [role="status"]');
    expect(unavailable!.textContent).toContain('Ce contenu est momentanément indisponible');

    const callsBeforeRetry = calls();
    unavailable!.querySelector('button')!.click();
    await TestBed.inject(ApplicationRef).whenStable();

    expect(calls()).toBe(callsBeforeRetry + 1);
    expect(compiled.querySelector('app-content-unavailable')).toBeNull();
    expect(compiled.querySelectorAll('app-project-teaser').length).toBe(2);
  });
});

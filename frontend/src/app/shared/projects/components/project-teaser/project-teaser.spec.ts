import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { provideTranslocoForTests } from '../../../../../testing/transloco-testing';
import { LanguageService } from '../../../../core/i18n/language.service';
import { Project } from '../../models/project.model';
import { ProjectTeaser } from './project-teaser';

const PROJECT: Project = {
  id: 'vesty-shop',
  name: 'Vesty Shop',
  summary: { fr: 'Boutique en ligne.', en: 'Online store.' },
  highlights: [],
  coverTagline: { fr: 'Prêt-à-porter', en: 'Ready-to-wear' },
  category: { fr: 'Commerce', en: 'E-commerce' },
  context: 'b-her',
  roles: ['Backend'],
  technologies: [],
  status: 'in-progress',
  logoUrl: '/images/projects/example-logo.png',
  visible: true,
  featured: true,
};

describe('ProjectTeaser', () => {
  let fixture: ComponentFixture<ProjectTeaser>;
  let compiled: HTMLElement;

  async function render(project: Project, lang: 'fr' | 'en' = 'fr'): Promise<void> {
    TestBed.inject(LanguageService).lang.set(lang);
    fixture = TestBed.createComponent(ProjectTeaser);
    fixture.componentRef.setInput('project', project);
    compiled = fixture.nativeElement as HTMLElement;
    await fixture.whenStable();
  }

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProjectTeaser, provideTranslocoForTests()],
      providers: [provideRouter([])],
    }).compileComponents();
  });

  it('should display the category, the name and the summary in the active language', async () => {
    await render(PROJECT, 'en');

    expect(compiled.querySelector('.teaser__category')!.textContent).toContain('E-commerce');
    expect(compiled.querySelector('h3')!.textContent).toContain('Vesty Shop');
    expect(compiled.querySelector('.teaser__summary')!.textContent).toContain('Online store.');
  });

  it('should link to the project on the projects page', async () => {
    await render(PROJECT);

    const link = compiled.querySelector('.teaser__link')!;
    expect(link.getAttribute('href')).toBe('/projets#vesty-shop');
    expect(link.textContent).toContain('Découvrir le projet');
    expect(link.textContent).toContain('Vesty Shop');
  });

  it('should show the logo on a white background when there is no cover', async () => {
    await render(PROJECT);

    const visual = compiled.querySelector('.teaser__visual')!;
    expect(visual.classList).toContain('teaser__visual--logo');
    expect(visual.querySelector('img')!.getAttribute('src')).toBe(PROJECT.logoUrl);
  });

  it('should prefer the cover over the logo', async () => {
    await render({ ...PROJECT, coverUrl: '/images/projects/vesty-shop-cover.jpg' });

    const visual = compiled.querySelector('.teaser__visual')!;
    expect(visual.classList).not.toContain('teaser__visual--logo');
    expect(visual.querySelector('img')!.getAttribute('src')).toBe(
      '/images/projects/vesty-shop-cover.jpg',
    );
  });

  it('should fall back to the project name and omit a missing category', async () => {
    await render({ ...PROJECT, logoUrl: undefined, category: undefined });

    expect(compiled.querySelector('.teaser__visual')!.classList).toContain('teaser__visual--name');
    expect(compiled.querySelector('.teaser__visual-name')!.textContent!.trim()).toBe('Vesty Shop');
    expect(compiled.querySelector('.teaser__category')).toBeNull();
  });

  it('should use a level 2 heading when asked', async () => {
    fixture = TestBed.createComponent(ProjectTeaser);
    fixture.componentRef.setInput('project', PROJECT);
    fixture.componentRef.setInput('headingLevel', 2);
    await fixture.whenStable();

    expect((fixture.nativeElement as HTMLElement).querySelector('h2')).not.toBeNull();
  });

  it('should not show the details panel in link mode', async () => {
    await render(PROJECT);

    expect(compiled.querySelector('.teaser__details')).toBeNull();
    expect(compiled.querySelector('button')).toBeNull();
  });

  describe('in expand mode', () => {
    async function renderExpandable(project: Project): Promise<HTMLButtonElement> {
      TestBed.inject(LanguageService).lang.set('fr');
      fixture = TestBed.createComponent(ProjectTeaser);
      fixture.componentRef.setInput('project', project);
      fixture.componentRef.setInput('mode', 'expand');
      compiled = fixture.nativeElement as HTMLElement;
      await fixture.whenStable();
      return compiled.querySelector<HTMLButtonElement>('.teaser__toggle')!;
    }

    it('should show the one-sentence summary on the card and the full one once unfolded', async () => {
      const toggle = await renderExpandable({
        ...PROJECT,
        cardSummary: { fr: 'Prêt-à-porter et sur mesure.', en: 'Ready-to-wear.' },
      });

      expect(compiled.querySelector('.teaser__summary')!.textContent).toContain(
        'Prêt-à-porter et sur mesure.',
      );
      expect(toggle.textContent).toContain('Voir les détails');

      toggle.click();
      await fixture.whenStable();

      expect(toggle.textContent).toContain('Masquer les détails');
      expect(compiled.querySelector('.teaser__description')!.textContent).toContain(
        'Boutique en ligne.',
      );
    });

    it('should not repeat the summary in the details when there is no card summary', async () => {
      await renderExpandable(PROJECT);

      expect(compiled.querySelector('.teaser__description')).toBeNull();
    });

    it('should toggle a details panel tied to its button', async () => {
      const toggle = await renderExpandable({
        ...PROJECT,
        technologies: ['Angular'],
        highlights: [{ fr: 'Commandes sur mesure', en: 'Made-to-measure orders' }],
        repositoryUrl: 'https://gitlab.com/example/vesty',
      });
      const details = compiled.querySelector<HTMLElement>('.teaser__details')!;

      expect(compiled.querySelector('a[href^="/projets"]')).toBeNull();
      expect(toggle.getAttribute('aria-controls')).toBe(details.id);
      expect(details.hidden).toBe(true);

      toggle.click();
      await fixture.whenStable();

      expect(details.hidden).toBe(false);
      expect(details.textContent).toContain('En développement');
      expect(details.textContent).toContain('Angular');
      expect(details.textContent).toContain('Commandes sur mesure');
      const repository = details.querySelector('a')!;
      expect(repository.getAttribute('href')).toBe('https://gitlab.com/example/vesty');
      expect(repository.getAttribute('rel')).toBe('noopener noreferrer');

      toggle.click();
      await fixture.whenStable();
      expect(details.hidden).toBe(true);
    });

    it('should explain that a team project code is private', async () => {
      const toggle = await renderExpandable({ ...PROJECT, context: 'collaboration' });
      toggle.click();
      await fixture.whenStable();

      expect(compiled.querySelector('.teaser__note')!.textContent).toContain('Code non public');
    });
  });
});

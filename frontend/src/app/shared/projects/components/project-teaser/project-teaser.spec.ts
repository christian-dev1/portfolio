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
  logoUrl: '/images/projects/vesty-shop-logo.png',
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

  it('should fall back to the initials and omit a missing category', async () => {
    await render({ ...PROJECT, logoUrl: undefined, category: undefined });

    expect(compiled.querySelector('.teaser__initials')!.textContent!.trim()).toBe('VS');
    expect(compiled.querySelector('.teaser__category')).toBeNull();
  });

  it('should use a level 2 heading when asked', async () => {
    fixture = TestBed.createComponent(ProjectTeaser);
    fixture.componentRef.setInput('project', PROJECT);
    fixture.componentRef.setInput('headingLevel', 2);
    await fixture.whenStable();

    expect((fixture.nativeElement as HTMLElement).querySelector('h2')).not.toBeNull();
  });
});

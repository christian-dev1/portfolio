import { ApplicationRef } from '@angular/core';
import { failingOnce } from '../../../../../testing/failing-once';
import { TestBed } from '@angular/core/testing';
import { NEVER, Observable, of } from 'rxjs';
import { provideTranslocoForTests } from '../../../../../testing/transloco-testing';
import { LanguageService } from '../../../../core/i18n/language.service';
import { ToolsPage } from './tools-page';
import { ToolService } from '../../../../shared/tools/data-access/tool.service';
import { Tool } from '../../../../shared/tools/models/tool.model';
import { AI_TOOLS_FIXTURE } from '../../../../../testing/catalog.fixture';

function tool(id: string, category: Tool['category']): Tool {
  return {
    id,
    name: { fr: id, en: id },
    category,
    usedIn: [{ fr: 'WIMO', en: 'WIMO' }],
    visible: true,
  };
}

async function setup(tools$: Observable<Tool[]>, lang: 'fr' | 'en' = 'fr'): Promise<HTMLElement> {
  TestBed.configureTestingModule({
    imports: [ToolsPage, provideTranslocoForTests()],
    providers: [{ provide: ToolService, useValue: { getPublicTools: () => tools$ } }],
  });

  TestBed.inject(LanguageService).lang.set(lang);
  const fixture = TestBed.createComponent(ToolsPage);
  await fixture.whenStable();
  return fixture.nativeElement as HTMLElement;
}

describe('ToolsPage', () => {
  it('should append the AI tools in their own last category', async () => {
    const compiled = await setup(of([...AI_TOOLS_FIXTURE, tool('java', 'languages')]));

    const groups = compiled.querySelectorAll('.tools__group');
    const lastGroup = groups[groups.length - 1];
    expect(lastGroup.getAttribute('aria-labelledby')).toBe('tools-ai');
    expect(lastGroup.querySelector('h2')!.textContent).toContain('IA & automatisation');
    expect(
      Array.from(lastGroup.querySelectorAll('.tools__tile')).map((tile) =>
        tile.textContent!.trim(),
      ),
    ).toEqual(AI_TOOLS_FIXTURE.map((item) => item.name.fr));
  });

  it('should translate the categories in English', async () => {
    const compiled = await setup(of(AI_TOOLS_FIXTURE), 'en');

    expect(compiled.querySelector('h2')!.textContent).toContain('AI & Automation');
  });

  it('should display one title per category that has tools', async () => {
    const compiled = await setup(of([tool('java', 'languages'), tool('docker', 'environment')]));

    expect(compiled.querySelectorAll('h2').length).toBe(2);
  });

  it('should display categories in the defined order', async () => {
    const compiled = await setup(of([tool('junit', 'testing'), tool('java', 'languages')]));

    const titles = compiled.querySelectorAll('h2');
    expect(titles[0].textContent).toContain('Langages');
    expect(titles[1].textContent).toContain('Tests & QA');
  });

  it('should not display a category without tools', async () => {
    const compiled = await setup(of([tool('spring-boot', 'backend')]));

    expect(compiled.textContent).not.toContain('Frontend');
  });

  it('should display tool names and categories in English when the language is English', async () => {
    const manualTesting: Tool = {
      id: 'manual-testing',
      name: { fr: 'Tests manuels & cahiers de test', en: 'Manual testing & test plans' },
      category: 'testing',
      usedIn: [{ fr: "Projets d'apprentissage", en: 'Learning projects' }],
      visible: true,
    };

    const compiled = await setup(of([manualTesting]), 'en');

    expect(compiled.querySelector('h1')!.textContent).toContain('Toolbox');
    expect(compiled.querySelector('h2')!.textContent).toContain('Testing & QA');
    expect(compiled.textContent).toContain('Manual testing & test plans');
  });

  it('should display a message when there is no tool', async () => {
    const compiled = await setup(of([]));

    expect(compiled.textContent).toContain('Aucune technologie à afficher');
  });

  it('should display a loading message while tools are loading', async () => {
    const compiled = await setup(NEVER);

    expect(compiled.textContent).toContain('Chargement de la boîte à outils');
  });

  it('should have a single h1, in the page banner', async () => {
    const compiled = await setup(of([tool('java', 'languages'), tool('docker', 'environment')]));

    const titles = compiled.querySelectorAll('h1');
    expect(titles.length).toBe(1);
    expect(titles[0].closest('app-page-banner')).not.toBeNull();
  });

  it('should display one tile per tool with its localized name', async () => {
    const compiled = await setup(of([tool('java', 'languages'), tool('docker', 'environment')]));

    expect(
      Array.from(compiled.querySelectorAll('.tools__tile')).map((tile) => tile.textContent!.trim()),
    ).toEqual(['java', 'docker']);
  });

  it('should offer a retry when tools cannot be loaded, then display them', async () => {
    const { source, calls } = failingOnce(AI_TOOLS_FIXTURE);
    const compiled = await setup(source);

    const unavailable = compiled.querySelector('app-content-unavailable [role="status"]');
    expect(unavailable!.textContent).toContain('Ce contenu est momentanément indisponible');

    const callsBeforeRetry = calls();
    unavailable!.querySelector('button')!.click();
    await TestBed.inject(ApplicationRef).whenStable();

    expect(calls()).toBe(callsBeforeRetry + 1);
    expect(compiled.querySelector('app-content-unavailable')).toBeNull();
    expect(compiled.querySelectorAll('.tools__tile').length).toBe(AI_TOOLS_FIXTURE.length);
  });
});

import { Component, computed, inject } from '@angular/core';
import { TranslocoPipe } from '@jsverse/transloco';
import { LocalizePipe } from '../../../../shared/i18n/localize.pipe';
import { Stagger } from '../../../../shared/ui/stagger/stagger';
import { PageBanner } from '../../../../shared/ui/page-banner/page-banner';
import { ContentUnavailable } from '../../../../shared/ui/content-unavailable/content-unavailable';
import { loadable } from '../../../../shared/ui/content-unavailable/loadable';
import { ToolService } from '../../../../shared/tools/data-access/tool.service';
import { Tool, ToolCategory, TOOL_CATEGORIES } from '../../../../shared/tools/models/tool.model';

interface ToolGroup {
  category: ToolCategory;
  labelKey: string;
  tools: Tool[];
}

/** Boîte à outils (V2) : une section par catégorie, une tuile par outil. */
@Component({
  selector: 'app-tools-page',
  imports: [TranslocoPipe, LocalizePipe, PageBanner, Stagger, ContentUnavailable],
  templateUrl: './tools-page.html',
  styleUrl: './tools-page.scss',
})
export class ToolsPage {
  private readonly toolService = inject(ToolService);
  private readonly toolsLoad = loadable(this.toolService.getPublicTools());
  private readonly tools = this.toolsLoad.value;
  protected readonly failed = this.toolsLoad.failed;

  protected readonly groups = computed<ToolGroup[] | undefined>(() => {
    const tools = this.tools();

    if (!tools) {
      return undefined;
    }

    return TOOL_CATEGORIES.map((category) => ({
      category,
      labelKey: `tools.category.${category}`,
      tools: tools.filter((tool) => tool.category === category),
    })).filter((group) => group.tools.length > 0);
  });
}

import { Component, input } from '@angular/core';
import { TranslocoPipe } from '@jsverse/transloco';

/** Bannière des pages intérieures (V2) : surtitre, h1 et intro sur dégradé bleu, ligne rouge dessous. */
@Component({
  selector: 'app-page-banner',
  imports: [TranslocoPipe],
  templateUrl: './page-banner.html',
  styleUrl: './page-banner.scss',
})
export class PageBanner {
  readonly eyebrowKey = input.required<string>();
  readonly titleKey = input.required<string>();
  readonly introKey = input.required<string>();
}

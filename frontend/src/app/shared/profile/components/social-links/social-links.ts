import { Component, computed, input } from '@angular/core';
import { TranslocoPipe } from '@jsverse/transloco';
import { BrandIcon } from '../../../ui/brand-icon/brand-icon';
import { SocialLink, SocialNetwork } from '../../models/profile.model';
import { toSocialLinkViews } from '../../models/social-link-view';

/**
 * Liens vers les réseaux, posés sur un aplat de marque (zone bleue, footer) :
 * logos ronds (`icons`) ou noms en texte (`text`).
 */
@Component({
  selector: 'app-social-links',
  imports: [TranslocoPipe, BrandIcon],
  templateUrl: './social-links.html',
  styleUrl: './social-links.scss',
})
export class SocialLinks {
  readonly links = input.required<SocialLink[]>();
  /** Limite l'affichage à ces réseaux (ex. la zone bleue de l'accueil) ; tous par défaut. */
  readonly only = input<readonly SocialNetwork[]>();
  readonly variant = input<'icons' | 'text'>('icons');
  /** Variante texte : sépare les noms par « · » (footer). */
  readonly separated = input(false);

  /** Un réseau sans URL n'est pas affiché. */
  protected readonly items = computed(() => toSocialLinkViews(this.links(), this.only()));
}

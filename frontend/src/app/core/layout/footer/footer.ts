import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslocoPipe } from '@jsverse/transloco';
import { ProfileService } from '../../../shared/profile/data-access/profile.service';
import { SocialLinks } from '../../../shared/profile/components/social-links/social-links';
import { loadable } from '../../../shared/ui/content-unavailable/loadable';
import { SocialNetwork } from '../../../shared/profile/models/profile.model';
import { NAV_ITEMS } from '../navigation';

/** Réseaux rappelés dans le footer ; la liste complète reste sur /contact. */
const FOOTER_NETWORKS: readonly SocialNetwork[] = ['linkedin', 'github', 'gitlab'];

@Component({
  selector: 'app-footer',
  imports: [RouterLink, TranslocoPipe, SocialLinks],
  templateUrl: './footer.html',
  styleUrl: './footer.scss',
})
export class Footer {
  private readonly profileService = inject(ProfileService);

  protected readonly links = NAV_ITEMS;
  protected readonly networks = FOOTER_NETWORKS;
  protected readonly year = new Date().getFullYear();
  protected readonly profile = loadable(this.profileService.getProfile()).value;
}

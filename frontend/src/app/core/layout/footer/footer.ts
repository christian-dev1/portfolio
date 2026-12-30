import { Component, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router, RouterLink } from '@angular/router';
import { filter, map } from 'rxjs';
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

  private readonly router = inject(Router);
  /** Sur /contact, le bandeau remercie au lieu de renvoyer vers la page déjà ouverte. */
  protected readonly onContactPage = toSignal(
    this.router.events.pipe(
      filter((event) => event instanceof NavigationEnd),
      map(() => this.isContact()),
    ),
    { initialValue: this.isContact() },
  );

  private isContact(): boolean {
    return this.router.url.split(/[?#]/)[0] === '/contact';
  }
}

import { Component, computed, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslocoPipe } from '@jsverse/transloco';
import { LocalizePipe } from '../../../i18n/localize.pipe';
import { Project, projectInitials } from '../../models/project.model';

/**
 * Carte éditoriale d'un projet (refonte V2) : visuel, catégorie, nom, résumé et lien vers le détail.
 * Le visuel est la couverture si elle existe, sinon le logo sur fond blanc, sinon les initiales.
 */
@Component({
  selector: 'app-project-teaser',
  imports: [RouterLink, TranslocoPipe, LocalizePipe],
  templateUrl: './project-teaser.html',
  styleUrl: './project-teaser.scss',
})
export class ProjectTeaser {
  readonly project = input.required<Project>();
  /** Niveau du titre, selon la page qui affiche la carte. */
  readonly headingLevel = input<2 | 3>(3);

  protected readonly initials = computed(() => projectInitials(this.project().name));
}

import { Component, computed, effect, input, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslocoPipe } from '@jsverse/transloco';
import { LocalizePipe } from '../../../i18n/localize.pipe';
import { Project } from '../../models/project.model';

let nextId = 0;

/**
 * Carte éditoriale d'un projet (refonte V2) : visuel, catégorie, nom, résumé et « Découvrir le projet ».
 * Le visuel est la couverture si elle existe, sinon le logo sur fond blanc, sinon le nom du projet.
 *
 * - `link` (accueil) : toute la carte mène à la carte du projet sur la page Projets.
 * - `expand` (page Projets) : le bouton déplie le détail (rôle, stack, points forts, code).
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
  readonly mode = input<'link' | 'expand'>('link');
  /** Détail déplié à l'arrivée (lien « Découvrir le projet » de l'accueil). */
  readonly initiallyExpanded = input(false);

  protected readonly expanded = signal(false);
  protected readonly detailsId = `project-teaser-details-${nextId++}`;
  protected readonly statusKey = computed(() => `projects.status.${this.project().status}`);

  constructor() {
    effect(() => {
      if (this.initiallyExpanded()) {
        this.expanded.set(true);
      }
    });
  }

  protected toggle(): void {
    this.expanded.update((value) => !value);
  }
}

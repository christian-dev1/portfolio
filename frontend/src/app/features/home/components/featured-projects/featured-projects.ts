import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslocoPipe } from '@jsverse/transloco';
import { ProjectTeaser } from '../../../../shared/projects/components/project-teaser/project-teaser';
import { Project } from '../../../../shared/projects/models/project.model';
import { ContentUnavailable } from '../../../../shared/ui/content-unavailable/content-unavailable';

/** « Projets sélectionnés » : titre et lien « Tous les projets » au-dessus d'une grille de cartes. */
@Component({
  selector: 'app-featured-projects',
  imports: [RouterLink, TranslocoPipe, ProjectTeaser, ContentUnavailable],
  templateUrl: './featured-projects.html',
  styleUrl: './featured-projects.scss',
})
export class FeaturedProjects {
  /** `undefined` pendant le chargement. */
  readonly projects = input<Project[]>();
  /** `true` si les projets n'ont pas pu être chargés. */
  readonly failed = input(false);
}

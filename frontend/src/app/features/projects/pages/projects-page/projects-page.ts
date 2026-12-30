import { Component, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute } from '@angular/router';
import { TranslocoPipe } from '@jsverse/transloco';
import { ProjectService } from '../../../../shared/projects/data-access/project.service';
import { ProjectTeaser } from '../../../../shared/projects/components/project-teaser/project-teaser';
import { PageBanner } from '../../../../shared/ui/page-banner/page-banner';
import { ContentUnavailable } from '../../../../shared/ui/content-unavailable/content-unavailable';
import { loadable } from '../../../../shared/ui/content-unavailable/loadable';

@Component({
  selector: 'app-projects-page',
  imports: [PageBanner, ProjectTeaser, TranslocoPipe, ContentUnavailable],
  templateUrl: './projects-page.html',
  styleUrl: './projects-page.scss',
})
export class ProjectsPage {
  private readonly projectService = inject(ProjectService);

  private readonly projectsLoad = loadable(this.projectService.getPublicProjects());
  protected readonly projects = this.projectsLoad.value;
  protected readonly failed = this.projectsLoad.failed;

  /** Projet visé par « Découvrir le projet » depuis l'accueil (#identifiant) : déplié à l'arrivée. */
  protected readonly target = toSignal(inject(ActivatedRoute).fragment);
}

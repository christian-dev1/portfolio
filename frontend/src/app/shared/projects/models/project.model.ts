import { LocalizedText } from '../../i18n/localized-text';

export const PROJECT_CONTEXTS = ['b-her', 'collaboration'] as const;
export type ProjectContext = (typeof PROJECT_CONTEXTS)[number];

export const PROJECT_STATUSES = ['in-progress', 'pilot', 'completed', 'concept'] as const;
export type ProjectStatus = (typeof PROJECT_STATUSES)[number];

export interface Project {
  id: string;
  name: string;
  /** Description complète : dépliage de la carte et CV. */
  summary: LocalizedText;
  /** Phrase unique affichée sur la carte ; à défaut, la description complète. */
  cardSummary?: LocalizedText;
  /** Points forts affichés en liste à puces dans la carte et dans le CV. */
  highlights: LocalizedText[];
  context: ProjectContext;
  roles: string[];
  technologies: string[];
  status: ProjectStatus;
  repositoryUrl?: string;
  coverTagline: LocalizedText;
  /** Secteur affiché au-dessus du nom sur les cartes (ex. « Fintech »). */
  category?: LocalizedText;
  /** Image de couverture ; sinon une couverture est générée (nom + accroche). */
  coverUrl?: string;
  /** Logo affiché dans l'emblème ; sinon les initiales. */
  logoUrl?: string;
  visible: boolean;
  featured: boolean;
}

/** Initiales affichées à défaut de logo : « Vesty Shop » → « VS ». */
export function projectInitials(name: string): string {
  return name
    .split(' ')
    .slice(0, 2)
    .map((word) => word.charAt(0))
    .join('')
    .toUpperCase();
}

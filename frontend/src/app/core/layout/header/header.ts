import {
  Component,
  ElementRef,
  Injector,
  afterNextRender,
  computed,
  inject,
  signal,
  viewChild,
} from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { TranslocoPipe } from '@jsverse/transloco';
import { NAV_ITEMS } from '../navigation';
import { ThemeService } from '../../theme/theme.service';
import { LanguageService } from '../../i18n/language.service';

@Component({
  selector: 'app-header',
  imports: [RouterLink, RouterLinkActive, TranslocoPipe],
  templateUrl: './header.html',
  styleUrl: './header.scss',
  host: {
    '(document:keydown.escape)': 'closeMenu(true)',
    '(document:click)': 'closeOnOutsideClick($event)',
  },
})
export class Header {
  private readonly themeService = inject(ThemeService);
  private readonly languageService = inject(LanguageService);
  private readonly injector = inject(Injector);
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly menuButton = viewChild<ElementRef<HTMLButtonElement>>('menuButton');
  private readonly menu = viewChild<ElementRef<HTMLElement>>('menu');

  /** Menu mobile (moins de 900 px) ouvert par le bouton hamburger. */
  protected readonly menuOpen = signal(false);

  protected readonly navItems = NAV_ITEMS;
  protected readonly isDark = computed(() => this.themeService.theme() === 'dark');
  protected readonly themeLabelKey = computed(() =>
    this.isDark() ? 'theme.toLight' : 'theme.toDark',
  );

  protected toggleTheme(): void {
    this.themeService.toggle();
  }

  protected toggleLanguage(): void {
    this.languageService.toggle();
  }

  protected toggleMenu(): void {
    if (this.menuOpen()) {
      this.closeMenu(true);
      return;
    }
    this.menuOpen.set(true);
    // Le focus entre dans le panneau, sur le premier lien.
    afterNextRender(() => this.menu()?.nativeElement.querySelector<HTMLElement>('ul a')?.focus(), {
      injector: this.injector,
    });
  }

  /** Ferme le menu ; `restoreFocus` rend le focus au bouton hamburger (× ou Échap). */
  protected closeMenu(restoreFocus = false): void {
    if (!this.menuOpen()) {
      return;
    }
    this.menuOpen.set(false);
    if (restoreFocus) {
      this.menuButton()?.nativeElement.focus();
    }
  }

  protected closeOnOutsideClick(event: MouseEvent): void {
    if (this.menuOpen() && !this.host.nativeElement.contains(event.target as Node)) {
      this.closeMenu();
    }
  }
}

import { Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { GifsService } from '../../../services/gifs.service';
import { DomSanitizer } from '@angular/platform-browser';

interface MenuOption {
  label: string;
  subLabel: string;
  route: string;
  icon: any;
}

@Component({
  selector: 'gifs-side-menu-options',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './gifs-side-menu-options.component.html',
})
export class SideMenuOptionsComponent {
  gifsService = inject(GifsService);
  sanitizer = inject(DomSanitizer);

  menuOptions: MenuOption[] = [
    {
      label: 'Trending',
      subLabel: "See what's popular",
      route: '/dashboard/trending',
      icon: this.sanitizer.bypassSecurityTrustHtml(`<svg fill="none" stroke="currentColor" stroke-width="1.5" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M2.25 18L9 11.25l4.306 4.307a11.95 11.95 0 015.814-5.519l2.74-1.22m0 0l-5.94-2.28m5.94 2.28l-2.28 5.941"></path></svg>`),
    },
    {
      label: 'Buscador',
      subLabel: 'Find your favorite GIFs',
      route: '/dashboard/search',
      icon: this.sanitizer.bypassSecurityTrustHtml(`<svg fill="none" stroke="currentColor" stroke-width="1.5" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z"></path></svg>`),
    },
  ];
}

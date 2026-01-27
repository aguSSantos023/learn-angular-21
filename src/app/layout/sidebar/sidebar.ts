import { Component, inject, signal } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { ThemeManager } from '../../services/theme-manager';

@Component({
  selector: 'app-sidebar',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './sidebar.html',
  styleUrl: './sidebar.css',
})
export class Sidebar {
  protected theme = inject(ThemeManager);

  isOpen = signal<boolean>(true);

  toggle() {
    this.isOpen.update((v) => !v);
  }
}

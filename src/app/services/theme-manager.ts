import { effect, Injectable, signal } from '@angular/core';

export type Theme = 'light' | 'dark';

@Injectable({
  providedIn: 'root',
})
export class ThemeManager {
  private currentTheme = signal<Theme>((localStorage.getItem('theme') as Theme) || 'light');

  public readonly mode = this.currentTheme.asReadonly();

  constructor() {
    effect(() => {
      const theme = this.currentTheme();

      //Seleccion de la etiqueta html para agregar o quitar la clase dark
      document.documentElement.classList.toggle('dark', theme === 'dark');
      localStorage.setItem('theme', theme);
    });
  }

  toggle(): void {
    this.currentTheme.update((prev) => (prev === 'light' ? 'dark' : 'light'));
  }
}

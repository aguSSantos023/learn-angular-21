import { Component, input, signal } from '@angular/core';

@Component({
  selector: 'app-code-view',
  imports: [],
  templateUrl: './code-view.html',
  styleUrl: './code-view.css',
})
export class CodeView {
  code = input.required<string>();

  isCopied = signal<boolean>(false);

  async copyCode() {
    try {
      if (this.isCopied()) return;

      // Usamos la API nativa del navegador
      await navigator.clipboard.writeText(this.code());

      // Feedback visual cambiamos el estado por 5 segundos
      this.isCopied.set(true);

      setTimeout(() => {
        this.isCopied.set(false);
      }, 5000);
    } catch (e) {
      console.error('Error al copiar: ', e);
    }
  }
}

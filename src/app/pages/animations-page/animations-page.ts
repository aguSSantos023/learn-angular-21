import { Component, signal } from '@angular/core';
import { CodeView } from '../../shared/components/code-view/code-view';

@Component({
  selector: 'app-animations-page',
  imports: [CodeView],
  templateUrl: './animations-page.html',
  styleUrl: './animations-page.css',
})
export class AnimationsPage {
  isEnterVisible = signal(false);
  isLeaveVisible = signal(true);

  toggleEnter() {
    this.isEnterVisible.set(!this.isEnterVisible());
  }

  toggleLeave() {
    this.isLeaveVisible.set(!this.isLeaveVisible());
  }

  readonly enterCodeExample = `--code--

  import { Component, signal } from '@angular/core';

  @Component({
    selector: 'app-root',
    standalone: true,
    template: '
      <button (click)="toggle()">Mostrar Elemento</button>

      @if (isVisible()) {
        <div [animate.enter]="'entrada'">
          ¡He aparecido!
        </div>
      }
    ',
    styles: '
    .entrada {
      animation: aparecer 0.8s forwards;
    }


    @keyframes aparecer {
      from { opacity: 0; scale: 0.5; }
      to { opacity: 1; scale: 1; }
    }
  '
  })
  export class App {
    // Usamos un Signal para controlar la presencia en el DOM
    isVisible = signal(false);

    toggle() {
      this.isVisible.set(!this.isVisible());
    }
  }
  `.trim();

  readonly leaveCodeExample = `--code--

  import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-root',
  standalone: true,
  template: '
    <button (click)="toggle()">Alternar Elemento</button>

    @if (isVisible()) {
      <div
        [animate.enter]="'entrada'"
        [animate.leave]="'salida'"
        class="caja">
        ¡Ahora me ves, ahora no!
      </div>
    }
  ',
  styles: '
    .salida {
      animation: desaparecer 0.5s ease-in;
    }

    @keyframes desaparecer {
      from { opacity: 1; scale: 1; }
      to { opacity: 0; scale: 0.5; }
    }
  '
})
export class App {
  isVisible = signal(false);

  toggle() {
    this.isVisible.update(v => !v);
  }
}
  `.trim();
}

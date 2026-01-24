import { Component, signal } from '@angular/core';
import { FormControl, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { CodeView } from '../../shared/components/code-view/code-view';

@Component({
  selector: 'app-forms-page',
  imports: [CodeView, ReactiveFormsModule, FormsModule],
  templateUrl: './forms-page.html',
  styleUrl: './forms-page.css',
})
export class FormsPage {
  nameControl = new FormControl('', { validators: [Validators.required] });
  favoriteColor = signal('');
  manualValue = signal('');

  readonly reactiveCodeExample = `--code--

  import { Component } from '@angular/core';
  import { FormControl, ReactiveFormsModule, Validators } from '@angular/forms';

  @Component({
    imports: [ReactiveFormsModule],
    template: \`
      <input [formControl]="nameControl" />
      @if (nameControl.invalid && nameControl.dirty) {
        <span>El nombre es obligatorio</span>
      }
    \`
  })
  export class ReactiveComponent {
    nameControl = new FormControl('', [Validators.required]);
  }
  `.trim();

  readonly templateCodeExample = `--code--

  import { Component, signal } from '@angular/core';
  import { FormsModule } from '@angular/forms';

  @Component({
    imports: [FormsModule],
    template: \`
      <input [(ngModel)]="favoriteColor"/>
      <p>Tu color es: <span class="font-mono">{{ favoriteColor() }}</span></p>
    \`
  })
  export class TemplateComponent {
    favoriteColor = signal(''); // Angular 21 permite enlazar ngModel a un Signal
  }
  `.trim();

  readonly referenceCodeExample = `--code--

  import { Component, signal } from '@angular/core';

  @Component({
    template: \`
      <input #inputRef type="text" />

      <button (click)="capture(inputRef.value)">Capturar</button>

      <p>Valor capturado: {{ value() }}</p>
    \`
  })
  export class ReferenceComponent {
    value = signal('');

    capture(val: string) {
      this.value.set(val);
    }
  }
`;

  updateManualValue(val: string) {
    this.manualValue.set(val);
  }
}

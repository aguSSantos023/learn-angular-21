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
    standalone: true,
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
}

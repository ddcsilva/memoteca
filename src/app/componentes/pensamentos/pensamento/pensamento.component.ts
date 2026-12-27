import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Rascunho } from '../pensamento';

@Component({
  selector: 'app-pensamento',
  imports: [RouterLink],
  templateUrl: './pensamento.component.html',
  styleUrl: './pensamento.component.css',
})
export class PensamentoComponent {
  readonly pensamento = input.required<Rascunho>();
  readonly idPensamento = input<string>();
}

import { HttpErrorResponse } from '@angular/common/http';
import { Component, computed, DestroyRef, inject, linkedSignal, signal } from '@angular/core';
import { rxResource, takeUntilDestroyed, toSignal } from '@angular/core/rxjs-interop';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { map, Observable, of } from 'rxjs';
import { idValido, modelos, Rascunho } from '../pensamento';
import { PensamentoService } from '../pensamento.service';
import { PensamentoComponent } from '../pensamento/pensamento.component';

@Component({
  selector: 'app-editor',
  imports: [FormsModule, RouterLink, PensamentoComponent],
  styleUrl: './editor.component.css',
  templateUrl: './editor.component.html',
})
export class EditorComponent {
  private readonly destroyRef = inject(DestroyRef);
  private readonly service = inject(PensamentoService);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  protected readonly modelos = modelos;
  protected readonly excluir = this.route.snapshot.data['excluir'] === true;
  protected readonly id = toSignal(this.route.paramMap.pipe(map((params) => params.get('id'))), {
    requireSync: true,
  });
  protected readonly registro = rxResource({
    params: () => this.id() ?? undefined,
    stream: ({ params }) => (idValido(params) ? this.service.buscarPorId(params) : of(null)),
  });
  protected readonly naoEncontrado = computed(() => {
    const erro = this.registro.error();
    return erro instanceof HttpErrorResponse
      ? erro.status === 404
      : !erro && this.registro.value() === null;
  });

  protected readonly conteudo = linkedSignal(() => this.registro.value()?.conteudo ?? '');
  protected readonly autoria = linkedSignal(() => this.registro.value()?.autoria ?? '');
  protected readonly modelo = linkedSignal(() => this.registro.value()?.modelo ?? modelos[0]);
  protected readonly dados = computed<Rascunho>(() => ({
    conteudo: this.conteudo().trim(),
    autoria: this.autoria().trim(),
    modelo: this.modelo(),
  }));
  protected readonly ocupado = signal(false);
  protected readonly erro = signal('');

  protected confirmar(): void {
    const id = this.id();
    if (this.ocupado() || (id && !this.registro.value())) return;
    const dados = this.dados();
    if (!this.excluir && (!dados.conteudo || !dados.autoria)) return;

    const pedido: Observable<unknown> =
      this.excluir && id
        ? this.service.excluir(id)
        : id
          ? this.service.editar(id, dados)
          : this.service.criar(dados);

    this.ocupado.set(true);
    this.erro.set('');
    pedido.pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: () => this.router.navigate(['/listarPensamento']),
      error: () => {
        this.ocupado.set(false);
        this.erro.set('Não foi possível concluir a operação. Tente novamente.');
      },
    });
  }
}

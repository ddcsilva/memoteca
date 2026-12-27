import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { map } from 'rxjs';
import { Rascunho, validarPensamento } from './pensamento';

@Injectable({ providedIn: 'root' })
export class PensamentoService {
  private readonly http = inject(HttpClient);
  private readonly url = '/api/pensamentos';

  listar() {
    return this.http.get<unknown[]>(this.url).pipe(map((lista) => lista.map(validarPensamento)));
  }

  buscarPorId(id: string) {
    return this.http.get<unknown>(`${this.url}/${id}`).pipe(
      map(validarPensamento),
      map((item) => {
        if (item.id !== id) throw new Error('Identificador inesperado.');
        return item;
      }),
    );
  }

  criar(dados: Rascunho) {
    return this.http.post<unknown>(this.url, dados).pipe(map(validarPensamento));
  }

  editar(id: string, dados: Rascunho) {
    return this.http.put<unknown>(`${this.url}/${id}`, dados).pipe(map(validarPensamento));
  }

  excluir(id: string) {
    return this.http.delete<void>(`${this.url}/${id}`);
  }
}

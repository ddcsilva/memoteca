import { Routes } from '@angular/router';
import { EditorComponent } from './componentes/pensamentos/editor/editor.component';
import { ListarPensamentoComponent } from './componentes/pensamentos/listar-pensamento/listar-pensamento.component';

export const routes: Routes = [
  { path: '', redirectTo: 'listarPensamento', pathMatch: 'full' },
  { path: 'listarPensamento', component: ListarPensamentoComponent, title: 'Meu mural | Memoteca' },
  { path: 'criarPensamento', component: EditorComponent, title: 'Novo pensamento | Memoteca' },
  {
    path: 'pensamentos/editarPensamento/:id',
    component: EditorComponent,
    title: 'Editar pensamento | Memoteca',
  },
  {
    path: 'pensamentos/excluirPensamento/:id',
    component: EditorComponent,
    data: { excluir: true },
    title: 'Excluir pensamento | Memoteca',
  },
  { path: '**', redirectTo: 'listarPensamento' },
];

export const modelos = ['modelo1', 'modelo2', 'modelo3'] as const;

export interface Rascunho {
  conteudo: string;
  autoria: string;
  modelo: (typeof modelos)[number];
}

export interface Pensamento extends Rascunho {
  id: string;
}

export function idValido(id: string): boolean {
  return /^[A-Za-z0-9_-]+$/.test(id);
}

export function validarPensamento(valor: unknown): Pensamento {
  if (!valor || typeof valor !== 'object') throw new Error('Pensamento inválido.');

  const { id, conteudo, autoria, modelo } = valor as Partial<Pensamento>;
  if (
    typeof id !== 'string' ||
    !idValido(id) ||
    typeof conteudo !== 'string' ||
    !conteudo.trim() ||
    typeof autoria !== 'string' ||
    !autoria.trim() ||
    typeof modelo !== 'string' ||
    !modelos.includes(modelo)
  ) {
    throw new Error('Pensamento inválido.');
  }
  return { id, conteudo, autoria, modelo };
}

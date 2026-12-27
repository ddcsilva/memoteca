import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { firstValueFrom } from 'rxjs';
import { PensamentoService } from './pensamento.service';

describe('PensamentoService', () => {
  const url = '/api/pensamentos';
  const dados = { conteudo: 'Ideia', autoria: 'Teste', modelo: 'modelo1' } as const;
  const item = { id: 'a_Z-9', ...dados };
  let http: HttpTestingController;
  let service: PensamentoService;

  beforeEach(() => {
    TestBed.configureTestingModule({ providers: [provideHttpClientTesting()] });
    http = TestBed.inject(HttpTestingController);
    service = TestBed.inject(PensamentoService);
  });

  afterEach(() => http.verify());

  it('lista os cartões da API', async () => {
    const resposta = firstValueFrom(service.listar());
    http.expectOne({ method: 'GET', url }).flush([item]);
    await expect(resposta).resolves.toEqual([item]);
  });

  it('recusa um modelo de cartão desconhecido', async () => {
    const resposta = firstValueFrom(service.listar());
    http.expectOne(url).flush([{ ...item, modelo: 'outro' }]);
    await expect(resposta).rejects.toThrow('Pensamento inválido');
  });

  it('recusa a resposta de um registro diferente do solicitado', async () => {
    const resposta = firstValueFrom(service.buscarPorId('1'));
    http.expectOne(url + '/1').flush(item);
    await expect(resposta).rejects.toThrow('Identificador inesperado');
  });

  it('deixa a criação do identificador a cargo da API', async () => {
    const resposta = firstValueFrom(service.criar(dados));
    const req = http.expectOne({ method: 'POST', url });
    expect(req.request.body).toEqual(dados);
    req.flush(item);
    await expect(resposta).resolves.toEqual(item);
  });

  it('atualiza o cartão pelo identificador completo', async () => {
    const resposta = firstValueFrom(service.editar(item.id, dados));
    const req = http.expectOne({ method: 'PUT', url: url + '/' + item.id });
    expect(req.request.body).toEqual(dados);
    req.flush(item);
    await expect(resposta).resolves.toEqual(item);
  });

  it('propaga uma falha na exclusão', async () => {
    const resposta = firstValueFrom(service.excluir(item.id));
    http
      .expectOne({ method: 'DELETE', url: url + '/' + item.id })
      .flush(null, { status: 404, statusText: 'Not Found' });
    await expect(resposta).rejects.toMatchObject({ status: 404 });
  });
});

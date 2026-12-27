import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { PensamentoComponent } from './pensamento.component';

describe('PensamentoComponent', () => {
  it('exibe o conteúdo como texto e omite ações na prévia', async () => {
    TestBed.configureTestingModule({ providers: [provideRouter([])] });
    const fixture = TestBed.createComponent(PensamentoComponent);
    const conteudo = '<em>Ideia</em>';
    fixture.componentRef.setInput('pensamento', { conteudo, autoria: 'Teste', modelo: 'modelo2' });
    await fixture.whenStable();
    const card: HTMLElement = fixture.nativeElement;
    expect(card.querySelector('blockquote')?.textContent).toBe(conteudo);
    expect(card.querySelector('em')).toBeNull();
    expect(card.querySelector('a')).toBeNull();
    expect(card.querySelector('article')?.classList.contains('modelo2')).toBe(true);
  });
});

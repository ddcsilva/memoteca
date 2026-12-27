# Memoteca

[![CI](https://github.com/ddcsilva/memoteca-angular-crud/actions/workflows/ci.yml/badge.svg)](https://github.com/ddcsilva/memoteca-angular-crud/actions/workflows/ci.yml)

Mural de pensamentos em Angular. Escreva uma ideia ou citação, indique a autoria e escolha um dos três modelos de cartão. A prévia acompanha a digitação e mostra como o texto ficará no mural.

Projeto de estudo desenvolvido a partir do curso **Angular 14: aplique os conceitos e desenvolva seu primeiro CRUD**, da Alura, com Nayanne Batista. A [versão de fevereiro de 2023](https://github.com/ddcsilva/memoteca-angular-crud/tree/005f1a03e2ab2b4921dc969b19101f1d4907cd9f) usava Angular 15.1.4. Esta revisão atualiza o projeto para Angular 22 e mantém a proposta do curso.

![Mural com três cartões de pensamentos e ações para editar e excluir](docs/mural.png)

## Funcionalidades

- Criar e editar pensamentos com quebras de linha, autoria obrigatória e prévia em tempo real.
- Consultar os cartões em um mural responsivo e recuperar os dados ao recarregar a página.
- Conferir o cartão antes de confirmar ou cancelar a exclusão.
- Repetir a consulta quando a API falhar e manter o texto digitado se o salvamento falhar.

![Formulário de edição e prévia do cartão lado a lado](docs/editor.png)

[Ver o editor em tela de celular](docs/mobile.png)

## Execução local

Use **Node.js 24** a partir da versão **24.15.0**, com npm. A CLI do Angular é instalada com o projeto.

```bash
git clone https://github.com/ddcsilva/memoteca-angular-crud.git
cd memoteca-angular-crud
npm ci
npm start
```

Abra [localhost:4200](http://localhost:4200). O comando inicia a interface e a [API local](http://127.0.0.1:3000/pensamentos). Para encerrar ambas, use Ctrl+C.

Na primeira execução, a API copia [os exemplos](backend/seed.json) para `backend/db.json`. O Git ignora esse arquivo. Para restaurar os exemplos, pare a aplicação, mova o arquivo para uma pasta de backup e execute `npm start` novamente.

> A API usa JSON Server para desenvolvimento local. Não há autenticação ou controle de acesso. Use dados de demonstração e mantenha a API fora da internet.

## Como funciona

| Camada | Implementação |
| --- | --- |
| Interface | Angular 22, TypeScript 6 e CSS responsivo. O mural e a prévia reutilizam o [mesmo cartão](src/app/componentes/pensamentos/pensamento). |
| Formulário | O [editor](src/app/componentes/pensamentos/editor) usa Angular Forms e signals para manter os campos e a prévia sincronizados. |
| Dados | O [serviço HTTP](src/app/componentes/pensamentos/pensamento.service.ts) usa HttpClient e RxJS. O proxy de desenvolvimento encaminha `/api/pensamentos` ao JSON Server 1.0.0-beta.15. |
| Testes | Vitest verifica o serviço e o cartão. Playwright percorre o CRUD no Chromium, incluindo falhas da API e uso em tela pequena. |

## Testes e build

Execute os comandos na raiz do repositório após `npm ci`.

```bash
npm test
npx playwright install --only-shell chromium
npm run test:e2e
npm run build
npm audit
```

Os testes de navegador iniciam servidores próprios nas portas 4201 e 3100 e recriam apenas `backend/db.e2e.json`. O [GitHub Actions](.github/workflows/ci.yml) executa as verificações em pull requests e a cada envio para `main`.

O build gera os arquivos da interface em `dist/memoteca/browser/`. Para servi-los fora do ambiente de desenvolvimento, configure o servidor para encaminhar as rotas do Angular a `index.html` e disponibilize uma API compatível em `/api/pensamentos`.

## Créditos e licença

- **Danilo Silva** ([ddcsilva](https://github.com/ddcsilva)) consta como autor dos 14 commits da etapa original do curso.
- **Alura e Nayanne Batista** são os créditos registrados no [README original](https://github.com/ddcsilva/memoteca-angular-crud/blob/005f1a03e2ab2b4921dc969b19101f1d4907cd9f/README.md). A interface preserva o aviso © 2022 Grupo Alura. Todos os direitos reservados.
- O repositório original não declarava licença geral. O [pacote da API](backend/package.json) mantém a declaração ISC original. A fonte Inter é distribuída sob a SIL Open Font License 1.1.

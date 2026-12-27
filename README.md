# Memoteca

![Angular 22](https://img.shields.io/badge/Angular%2022-57606A?style=flat)
![TypeScript 6](https://img.shields.io/badge/TypeScript%206-57606A?style=flat)
![JSON Server](https://img.shields.io/badge/JSON%20Server-57606A?style=flat)
[![CI](https://github.com/ddcsilva/memoteca-angular-crud/actions/workflows/ci.yml/badge.svg)](https://github.com/ddcsilva/memoteca-angular-crud/actions/workflows/ci.yml)

Memoteca is a personal board for ideas and quotes. Write a note, credit its source, and preview three card styles before saving it to the board.

[Getting started](#getting-started) · [Try it](#usage) · [Tests](#tests) · [Course and credits](#origin-and-credits)

![Memoteca board with three sample cards, each with edit and delete controls](docs/mural.png)

## Features

- Create and edit multiline notes with a required author or source.
- Browse saved cards on desktop or mobile and keep changes across page reloads.
- Review the selected card before confirming or canceling deletion.
- Retry a failed board request or keep editing your draft if saving fails.

## Tech stack

| Component | Technology | Role |
| --- | --- | --- |
| Board | Angular 22, TypeScript 6, CSS | Arrange cards in a responsive grid. |
| [Editor](src/app/componentes/pensamentos/editor) | Angular Forms and signals | Validate the fields and update the preview as you type. |
| [Data service](src/app/componentes/pensamentos/pensamento.service.ts) | HttpClient and RxJS | Fetch and validate cards, then send changes to the API. |
| Local API | JSON Server 1.0.0-beta.15 | Store cards in a local JSON file. |
| Tests | Vitest and Playwright | Check individual components and exercise the full workflow in Chromium. |

## Getting started

Use **Node.js 24.15.0 or later in the 24.x series** with npm. The project includes the Angular CLI.

```sh
git clone https://github.com/ddcsilva/memoteca-angular-crud.git
cd memoteca-angular-crud
npm ci
npm start
```

Open [localhost:4200](http://localhost:4200). The first run shows three sample cards. `npm start` also starts the [local API](http://127.0.0.1:3000/pensamentos). Press Ctrl+C to stop both servers.

If port 4200 is in use, run `npm run api` in one terminal and `npm run ng -- serve --port 4210` in another, both from the project root. Open [localhost:4210](http://localhost:4210).

> JSON Server provides a local development API without authentication or access controls. Use sample data and keep the API off the public internet.

## Usage

The interface is in Brazilian Portuguese. To try the full workflow, start on **Meu mural**.

1. Select **Adicionar pensamento**. Enter `A small idea` in **Pensamento** and `My notebook` in **Autoria ou fonte**.
2. Choose **Modelo 3** and check the green accents in **Prévia**. Select **Salvar**.
3. Reload the board. The new card should still be there. Use the pencil icon to change its text or style.
4. Select the trash icon. Choose **Cancelar** to keep the card or **Excluir** to delete it.

![Edit form beside a live preview of the selected blue card style](docs/editor.png)

[View the editor on a phone](docs/mobile.png)

## Technical decisions

**One card component for both views.** The board and the editor render the [same component](src/app/componentes/pensamentos/pensamento). This keeps line breaks and colors consistent. Only saved cards on the board receive an ID for the edit and delete links.

**Separate sample and local data.** On first launch, the API copies [the sample cards](backend/seed.json) to `backend/db.json`. Git ignores the local file, so editing cards leaves the sample data intact. To restore the samples, stop the servers, move `backend/db.json` to a backup folder, and run `npm start` again.

**API routing.** The [development proxy](proxy.conf.json) forwards `/api/pensamentos` to JSON Server. The production build writes the frontend to `dist/memoteca/browser/`. To serve it elsewhere, route Angular navigation requests to `index.html` and provide a compatible API at `/api/pensamentos`.

## Tests

Run these commands from the repository root after `npm ci`.

```sh
npm test
npx playwright install --only-shell chromium
npm run test:e2e
npm run build
npm audit
```

Vitest checks the HTTP service and card rendering. The [Playwright tests](e2e/mural.spec.ts) cover creating, reloading, editing and deleting cards, API failures, invalid IDs, and narrow screens. They start separate servers on ports 4201 and 3100 and reset only `backend/db.e2e.json`.

[GitHub Actions](.github/workflows/ci.yml) runs the checks on pull requests and pushes to `main`.

## Origin and credits

Memoteca began as a study project for Alura’s **Angular 14: aplique os conceitos e desenvolva seu primeiro CRUD**, taught by Nayanne Batista. The [original README](https://github.com/ddcsilva/memoteca-angular-crud/blob/005f1a03e2ab2b4921dc969b19101f1d4907cd9f/README.md) credits the course and instructor.

[Danilo Silva](https://github.com/ddcsilva) authored the 14 commits in the [February 2023 course project](https://github.com/ddcsilva/memoteca-angular-crud/tree/005f1a03e2ab2b4921dc969b19101f1d4907cd9f), which used Angular 15.1.4. The later [Angular 22 update](https://github.com/ddcsilva/memoteca-angular-crud/commit/3e4cba3077fa8020ef34eb1bfe431e589929f6b8) consolidated the forms and added validation. A [separate change](https://github.com/ddcsilva/memoteca-angular-crud/commit/4a0b3f4a1ea080e79e6f7ea524a54815e86a7b27) added Vitest and Playwright tests and configured GitHub Actions.

The original repository specified no project-wide license. The [backend package](backend/package.json) retains its ISC declaration. The Inter typeface uses the SIL Open Font License 1.1. The interface retains the original notice “© 2022 Grupo Alura. Todos os direitos reservados.”

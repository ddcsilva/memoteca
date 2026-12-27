import { expect, test } from '@playwright/test';

test('cria, persiste, edita e exclui somente após confirmação', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('link', { name: 'Adicionar pensamento' }).click();
  const texto = page.getByLabel('Pensamento', { exact: true });
  const salvar = page.getByRole('button', { name: 'Salvar' });
  await expect(salvar).toBeDisabled();
  await page.getByLabel('Autoria ou fonte').fill('  Teste E2E  ');
  await texto.fill('   ');
  await expect(salvar).toBeDisabled();
  await texto.fill('  Uma ideia\nem duas linhas.  ');
  await page.getByLabel('Modelo 3').check();
  await expect(page.locator('article.modelo3 blockquote')).toHaveText('Uma ideia em duas linhas.');
  await salvar.click();
  await expect(page).toHaveURL(/\/listarPensamento$/);
  const cartao = page.getByRole('article').filter({ hasText: 'Teste E2E' });
  await expect(cartao).toBeVisible();
  await page.reload();
  await cartao.getByRole('link', { name: /Editar/ }).click();
  await expect(texto).toHaveValue('Uma ideia\nem duas linhas.');
  await expect(page.getByLabel('Modelo 3')).toBeChecked();
  await texto.fill('Ideia revisada.');
  await page.getByLabel('Modelo 1').check();
  await salvar.click();
  await expect(page).toHaveURL(/\/listarPensamento$/);
  await expect(cartao).toHaveClass(/modelo1/);
  await expect(cartao).toContainText('Ideia revisada.');
  await cartao.getByRole('link', { name: /Excluir/ }).click();
  await page.getByRole('link', { name: 'Cancelar' }).click();
  await cartao.getByRole('link', { name: /Excluir/ }).click();
  await expect(page.locator('blockquote')).toHaveText('Ideia revisada.');
  await page.getByRole('button', { name: 'Excluir' }).click();
  await expect(page.getByRole('heading', { name: 'Meu mural' })).toBeVisible();
  await expect(page.getByRole('article')).toHaveCount(3);
  await expect(cartao).toHaveCount(0);
});

test('diferencia indisponibilidade e mural vazio e permite tentar de novo', async ({ page }) => {
  await page.route('**/api/pensamentos', (route) => route.fulfill({ json: [] }));
  await page.route('**/api/pensamentos', (route) => route.fulfill({ status: 503 }), { times: 1 });
  await page.goto('/');
  await expect(page.getByRole('alert')).toContainText('Não foi possível carregar');
  await page.getByRole('button', { name: 'Tentar novamente' }).click();
  await expect(page.getByText(/Seu mural está vazio/)).toBeVisible();
});

test('bloqueia operações com identificadores inválidos ou inexistentes', async ({ page }) => {
  for (const rota of ['editarPensamento/1!', 'excluirPensamento/inexistente']) {
    await page.goto('/pensamentos/' + rota);
    await expect(page.getByRole('alert')).toHaveText('Pensamento não encontrado.');
    await expect(page.getByRole('button')).toHaveCount(0);
  }
});

test('preserva o rascunho após falha e acomoda texto longo em tela pequena', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 640 });
  await page.route('**/api/pensamentos', (route) => route.fulfill({ status: 500 }));
  await page.goto('/criarPensamento');
  const conteudo = 'x'.repeat(300);
  await page.getByLabel('Pensamento', { exact: true }).fill(conteudo);
  await page.getByLabel('Autoria ou fonte').fill('Teste');
  await page.getByRole('button', { name: 'Salvar' }).click();
  await expect(page.getByRole('alert')).toContainText('Tente novamente');
  await expect(page.locator('textarea')).toHaveValue(conteudo);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
});

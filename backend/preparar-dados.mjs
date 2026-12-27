import { constants, copyFileSync } from 'node:fs';

const teste = process.argv.includes('--e2e');
const origem = new URL('./seed.json', import.meta.url);
const destino = new URL(teste ? './db.e2e.json' : './db.json', import.meta.url);

try {
  // Somente a base de testes é restaurada a cada execução.
  copyFileSync(origem, destino, teste ? 0 : constants.COPYFILE_EXCL);
} catch (error) {
  if (error.code !== 'EEXIST' || teste) throw error;
}

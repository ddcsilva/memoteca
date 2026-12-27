import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './e2e',
  use: { baseURL: 'http://127.0.0.1:4201' },
  webServer: [
    {
      command:
        'node backend/preparar-dados.mjs --e2e && json-server backend/db.e2e.json --host 127.0.0.1 --port 3100',
      url: 'http://127.0.0.1:3100/pensamentos',
    },
    {
      command: 'ng serve --host 127.0.0.1 --port 4201 --proxy-config e2e/proxy.conf.json',
      url: 'http://127.0.0.1:4201',
    },
  ],
});

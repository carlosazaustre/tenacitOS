import test from 'node:test';
import assert from 'node:assert/strict';

import { sanitizePm2Jlist } from './pm2-safe-status.mjs';

test('sanitizePm2Jlist emits only non-secret process status fields', () => {
  const raw = JSON.stringify([
    {
      name: 'brain',
      pid: 12345,
      pm2_env: {
        status: 'online',
        restart_time: 2,
        pm_uptime: 1_720_000_000_000,
        env: {
          OPENROUTER_API_KEY: 'sk-or-should-never-print',
          DATABASE_URL: 'postgres://user:pass@example/db',
        },
        axm_options: { secret: 'nested-secret' },
      },
      monit: { cpu: 1.5, memory: 42_000_000 },
    },
    {
      name: 'missing',
      pid: null,
      pm2_env: {
        status: 'stopped',
        restart_time: 0,
      },
    },
  ]);

  const result = sanitizePm2Jlist(raw, ['brain'], { nowMs: 1_720_000_060_000 });

  assert.deepEqual(result, [
    {
      name: 'brain',
      pid: 12345,
      status: 'online',
      restarts: 2,
      uptimeMs: 60_000,
      cpu: 1.5,
      memoryBytes: 42_000_000,
    },
  ]);

  const rendered = JSON.stringify(result);
  assert(!rendered.includes('sk-or-should-never-print'));
  assert(!rendered.includes('postgres://user:pass@example/db'));
  assert(!rendered.includes('nested-secret'));
  assert(!rendered.includes('pm2_env'));
});

test('sanitizePm2Jlist returns explicit not_found rows without raw PM2 JSON', () => {
  const result = sanitizePm2Jlist('[]', ['classvault']);
  assert.deepEqual(result, [{ name: 'classvault', pid: null, status: 'not_found', restarts: 0, uptimeMs: null, cpu: null, memoryBytes: null }]);
});

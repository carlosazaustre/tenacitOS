#!/usr/bin/env node
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';

const execFileAsync = promisify(execFile);

function numberOrNull(value) {
  return typeof value === 'number' && Number.isFinite(value) ? value : null;
}

function stringOrUnknown(value) {
  return typeof value === 'string' && value.length > 0 ? value : 'unknown';
}

export function sanitizePm2Jlist(rawJson, wantedNames = [], options = {}) {
  const nowMs = typeof options.nowMs === 'number' ? options.nowMs : Date.now();
  const wanted = new Set((wantedNames || []).filter(Boolean));
  const parsed = JSON.parse(rawJson || '[]');
  if (!Array.isArray(parsed)) {
    throw new Error('pm2 jlist did not return an array');
  }

  const summaries = parsed.map((proc) => {
    const name = stringOrUnknown(proc?.name);
    const pm2Env = proc?.pm2_env && typeof proc.pm2_env === 'object' ? proc.pm2_env : {};
    const monit = proc?.monit && typeof proc.monit === 'object' ? proc.monit : pm2Env.monit || {};
    const uptimeStart = numberOrNull(pm2Env.pm_uptime);
    const uptimeMs = uptimeStart === null || stringOrUnknown(pm2Env.status) !== 'online'
      ? null
      : Math.max(0, nowMs - uptimeStart);

    return {
      name,
      pid: numberOrNull(proc?.pid),
      status: stringOrUnknown(pm2Env.status),
      restarts: numberOrNull(pm2Env.restart_time) ?? 0,
      uptimeMs,
      cpu: numberOrNull(monit?.cpu),
      memoryBytes: numberOrNull(monit?.memory),
    };
  });

  if (wanted.size === 0) {
    return summaries;
  }

  const byName = new Map(summaries.map((summary) => [summary.name, summary]));
  return [...wanted].map((name) => byName.get(name) ?? {
    name,
    pid: null,
    status: 'not_found',
    restarts: 0,
    uptimeMs: null,
    cpu: null,
    memoryBytes: null,
  });
}

export async function readSafePm2Status(wantedNames = []) {
  const { stdout } = await execFileAsync('pm2', ['jlist'], {
    maxBuffer: 10 * 1024 * 1024,
    windowsHide: true,
  });
  return sanitizePm2Jlist(stdout, wantedNames);
}

function parseArgs(argv) {
  const args = { names: [] };
  for (let index = 0; index < argv.length; index += 1) {
    const arg = argv[index];
    if (arg === '--names') {
      args.names = (argv[index + 1] || '').split(',').map((name) => name.trim()).filter(Boolean);
      index += 1;
    }
  }
  return args;
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const { names } = parseArgs(process.argv.slice(2));
  try {
    const summaries = await readSafePm2Status(names);
    process.stdout.write(`${JSON.stringify(summaries, null, 2)}\n`);
  } catch {
    process.stderr.write('PM2 status unavailable or unparsable; no raw process environment was printed.\n');
    process.exitCode = 1;
  }
}

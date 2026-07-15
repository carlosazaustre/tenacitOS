# PM2 status checks without leaking process environments

`pm2 jlist` includes the full `pm2_env` object for each process. That can contain inherited environment variables, provider tokens, database URLs, and other secrets. Do not print raw `pm2 jlist`, `pm2 show`, or uncaught parse errors in JR cron logs, Linear comments, vault notes, or support transcripts.

Use the repository helper instead:

```bash
node scripts/pm2-safe-status.mjs --names brobot-mission-control,classvault,brain
```

The helper executes `pm2 jlist` with `execFile`, parses the JSON in memory, and prints only:

- `name`
- `pid`
- `status`
- `restarts`
- `uptimeMs`
- `cpu`
- `memoryBytes`

If PM2 is unavailable or the JSON cannot be parsed, it prints a generic error and intentionally does not echo raw stdout/stderr.

## Safe pattern for future helpers

```js
import { readSafePm2Status } from './scripts/pm2-safe-status.mjs';

const statuses = await readSafePm2Status(['brobot-mission-control']);
console.log(JSON.stringify(statuses, null, 2));
```

## Unsafe patterns to avoid

```bash
pm2 jlist
pm2 show my-process
pm2 jlist | jq .
```

```js
const { stdout } = await execAsync('pm2 jlist');
console.log(stdout); // unsafe: may include process env
```

If you need extra fields, add them deliberately to `scripts/pm2-safe-status.mjs` and cover them with `scripts/pm2-safe-status.test.mjs` so secret-bearing nested objects remain excluded.

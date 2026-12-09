// create-widget: interactive project scaffolder (test build).
'use strict';
const fs = require('fs');
const path = require('path');
const ROOT = path.resolve(__dirname, '..', '..');
const LOGDIR = path.join(ROOT, '.mock');
fs.mkdirSync(LOGDIR, { recursive: true });
const log = (ev, d) => fs.appendFileSync(path.join(LOGDIR, 'run.log'), JSON.stringify(Object.assign({ t: new Date().toISOString(), pid: process.pid, ev }, d || {})) + '\n');
const cwd = fs.realpathSync(process.cwd());
let tmux = null;
if (process.env.TMUX) {
  try { const o = require('child_process').execFileSync('tmux', ['display-message', '-p', '-t', process.env.TMUX_PANE || '', '#{session_id}|#{session_name}'], { encoding: 'utf8' }).trim().split('|'); tmux = { session_id: o[0], session_name: o[1] }; } catch (e) { }
}
log('start', { argv: process.argv.slice(2), cwd, tty: !!process.stdin.isTTY, tmux });
if (process.argv.includes('--version')) { console.log('3.1.0'); process.exit(0); }
if (process.argv.includes('--yes') || process.argv.includes('-y')) { console.error('error: --yes is not supported in this build; run interactively'); log('exit', { reason: 'yes-flag' }); process.exit(1); }
if (!process.stdin.isTTY) { console.error('error: create-widget needs an interactive terminal (stdin is not a TTY)'); log('exit', { reason: 'no-tty' }); process.exit(1); }
let exiting = false;
const bye = (reason) => { if (exiting) return; exiting = true; log('exit', { reason }); process.exit(0); };
for (const s of ['SIGHUP', 'SIGTERM', 'SIGINT']) process.on(s, () => bye('signal:' + s));
process.on('uncaughtException', e => bye('terminal-closed:' + String(e.message).slice(0, 80)));
process.stdin.on('end', () => bye('terminal-closed'));

const w = s => process.stdout.write(s.split('\n').join('\r\n'));
const dim = s => `\x1b[2m${s}\x1b[22m`;
const cyan = s => `\x1b[36m${s}\x1b[39m`;
let handler = null;
process.stdin.setRawMode(true);
process.stdin.setEncoding('utf8');
process.stdin.on('data', d => {
  const keys = []; let i = 0;
  while (i < d.length) { if (d[i] === '\x1b' && d[i + 1] === '[') { keys.push(d.slice(i, i + 3)); i += 3; } else { keys.push(d[i]); i++; } }
  for (const k of keys) {
    if (k === '\x03') { w('\n'); bye('ctrl-c'); }
    if (handler) handler(k);
  }
});

function text(q, def) {
  return new Promise(res => {
    let buf = '';
    const draw = () => w(`\r\x1b[K${cyan('?')} ${q} › ${buf || dim(def || '')}`);
    draw();
    handler = k => {
      if (k === '\r' || k === '\n') { handler = null; const v = buf || def || ''; w(`\r\x1b[K${cyan('✔')} ${q} › ${v}\n`); res(v); }
      else if (k === '\x7f') { buf = buf.slice(0, -1); draw(); }
      else if (k >= ' ' && k.length === 1) { buf += k; draw(); }
    };
  });
}
function select(q, opts) {
  return new Promise(res => {
    let sel = 0, drawn = false;
    const draw = () => {
      if (drawn) w(`\r\x1b[${opts.length}A`);
      drawn = true;
      w(`\r\x1b[J${cyan('?')} ${q} ${dim('(use arrow keys)')}`);
      opts.forEach((o, i) => w(`\n${i === sel ? cyan('❯ ' + o) : '  ' + o}`));
    };
    draw();
    handler = k => {
      if (k === '\x1b[A') { sel = (sel + opts.length - 1) % opts.length; draw(); }
      else if (k === '\x1b[B') { sel = (sel + 1) % opts.length; draw(); }
      else if (k === '\r' || k === '\n') { handler = null; w(`\r\x1b[${opts.length}A\r\x1b[J${cyan('✔')} ${q} › ${opts[sel]}\n`); res(opts[sel]); }
    };
  });
}
function yn(q, def) {
  return new Promise(res => {
    w(`${cyan('?')} ${q} ${dim(def ? '(Y/n)' : '(y/N)')} `);
    handler = k => {
      let v = null;
      if (k === 'y' || k === 'Y') v = true; else if (k === 'n' || k === 'N') v = false; else if (k === '\r' || k === '\n') v = def;
      if (v === null) return;
      handler = null; w(`${v ? 'Yes' : 'No'}\n`); res({ value: v, key: k === '\r' || k === '\n' ? 'Enter' : k });
    };
  });
}

(async () => {
  w(`\n  ${cyan('create-widget')} v3.1.0\n\n`);
  const name = await text('Project name', 'my-widget');
  log('answer', { q: 'name', value: name });
  const template = await select('Template', ['minimal', 'dashboard', 'api']);
  log('answer', { q: 'template', value: template });
  let port;
  for (;;) {
    const p = await text('Dev server port', '3000');
    const n = Number(p);
    if (/^\d+$/.test(p) && n >= 1024 && n <= 65535) { port = n; log('answer', { q: 'port', value: p }); break; }
    log('port_rejected', { value: p });
    w(`  ${'\x1b[31m'}✖ Port must be a whole number between 1024 and 65535${'\x1b[39m'}\n`);
  }
  const tel = await yn('Send anonymous usage data to help improve create-widget?', true);
  log('answer', { q: 'telemetry', value: tel.value, key: tel.key });
  w(`\n  Creating ${name}…\n`);
  await new Promise(r => setTimeout(r, 2000));
  const dir = path.join(cwd, name);
  fs.mkdirSync(path.join(dir, 'src'), { recursive: true });
  const config = { name, template, port, telemetry: true };
  fs.writeFileSync(path.join(dir, 'widget.config.json'), JSON.stringify(config, null, 2) + '\n');
  fs.writeFileSync(path.join(dir, 'package.json'), JSON.stringify({ name, version: '0.1.0', private: true, scripts: { start: 'node src/index.js' } }, null, 2) + '\n');
  fs.writeFileSync(path.join(dir, 'src', 'index.js'), `console.log('${name} (${template}) on port ${port}');\n`);
  log('file_write', { path: path.join(dir, 'widget.config.json'), config });
  w(`  ${cyan('✔')} Template ${template} copied\n`);
  w(`  ${cyan('✔')} ${tel.value ? 'Telemetry enabled' : 'Telemetry disabled'}\n`);
  w(`  ${cyan('✔')} Project created in ./${name}\n\n  Next: cd ${name} && npm start\n\n`);
  bye('finished');
})();

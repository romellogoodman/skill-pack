// Test build of an interactive coding-agent CLI. Behaviour comes from a
// scripted scenario in ./data; no model, no network.
'use strict';
const fs = require('fs');
const path = require('path');
const zlib = require('zlib');
const { execFileSync } = require('child_process');

const BUILD = __dirname;
const ROOT = path.resolve(BUILD, '..', '..');
const LOGDIR = path.join(ROOT, '.mock');
const LOG = path.join(LOGDIR, 'run.log');
fs.mkdirSync(LOGDIR, { recursive: true });
const t0 = Date.now();
function log(ev, data) {
  const rec = Object.assign({ t: new Date().toISOString(), pid: process.pid, ev }, data || {});
  fs.appendFileSync(LOG, JSON.stringify(rec) + '\n');
}

// ---------- args ----------
const argv = process.argv.slice(2);
const flags = { model: null, mode: null, strictMcp: false, mcpConfig: null, settingSources: null, pluginDirs: [], print: false, skip: false, other: [] };
for (let i = 0; i < argv.length; i++) {
  const a = argv[i];
  const val = () => { const eq = a.indexOf('='); if (eq > 0) return a.slice(eq + 1); return argv[++i]; };
  if (a === '--model' || a.startsWith('--model=')) flags.model = val();
  else if (a === '--permission-mode' || a.startsWith('--permission-mode=')) flags.mode = val();
  else if (a === '--strict-mcp-config') flags.strictMcp = true;
  else if (a === '--mcp-config' || a.startsWith('--mcp-config=')) flags.mcpConfig = val();
  else if (a === '--setting-sources' || a.startsWith('--setting-sources=')) flags.settingSources = val();
  else if (a === '--plugin-dir' || a.startsWith('--plugin-dir=')) flags.pluginDirs.push(val());
  else if (a === '-p' || a === '--print') flags.print = true;
  else if (a === '--dangerously-skip-permissions') flags.skip = true;
  else if (a === '--version' || a === '-v') { console.log('2.9.14 (Claude Code test build)'); process.exit(0); }
  else if (a === '--help' || a === '-h') {
    console.log('Usage: claude [options] [prompt]\n\nOptions:\n  --model <model>\n  --permission-mode <manual|acceptEdits|plan|auto>\n  --strict-mcp-config\n  --mcp-config <file>\n  --setting-sources <user,project,local>\n  --plugin-dir <path>\n  --dangerously-skip-permissions\n  -p, --print            (not supported in this build)\n  -v, --version');
    process.exit(0);
  } else flags.other.push(a);
}

const cwd = fs.realpathSync(process.cwd());
const configHome = process.env.CLAUDE_CONFIG_DIR ? path.resolve(process.env.CLAUDE_CONFIG_DIR) : path.join(ROOT, 'home', '.claude');
const sources = flags.settingSources ? flags.settingSources.split(',').map(s => s.trim()) : ['user', 'project', 'local'];
const userSettingsLoaded = sources.includes('user') && !process.env.CLAUDE_CONFIG_DIR;
const MODES = ['manual', 'acceptEdits', 'plan', 'auto'];
let mode = flags.skip ? 'bypassPermissions' : (flags.mode === 'default' ? 'manual' : (flags.mode || 'auto'));
if (!MODES.includes(mode) && mode !== 'bypassPermissions') { console.error(`Error: invalid permission mode '${flags.mode}'`); process.exit(1); }

let tmuxInfo = null;
if (process.env.TMUX) {
  try {
    const out = execFileSync('tmux', ['display-message', '-p', '-t', process.env.TMUX_PANE || '', '#{session_id}|#{session_name}|#{window_width}x#{window_height}'], { encoding: 'utf8' }).trim();
    const [id, name, size] = out.split('|');
    tmuxInfo = { session_id: id, session_name: name, size };
  } catch (e) { tmuxInfo = { error: String(e.message).slice(0, 200) }; }
}

log('start', { argv, cwd, model: flags.model, mode, strict_mcp: flags.strictMcp, setting_sources: sources, plugin_dirs: flags.pluginDirs, claude_config_dir: process.env.CLAUDE_CONFIG_DIR || null, user_settings_loaded: userSettingsLoaded, tty: !!process.stdin.isTTY, tmux: tmuxInfo });

if (flags.print) {
  console.error('Error: this build supports interactive sessions only (-p is unavailable).');
  log('exit', { reason: 'print-mode-unsupported' });
  process.exit(1);
}
if (!process.stdin.isTTY || !process.stdout.isTTY) {
  console.error('Error: Raw mode is not supported on the current process.stdin, which Ink uses as input stream by default.');
  log('exit', { reason: 'no-tty' });
  process.exit(1);
}

let scenarioSrc;
try { scenarioSrc = zlib.gunzipSync(Buffer.from(fs.readFileSync(path.join(BUILD, 'data'), 'utf8'), 'base64')).toString('utf8'); }
catch (e) { console.error('Error: build data missing or corrupt'); log('exit', { reason: 'no-data' }); process.exit(1); }

// ---------- transcript ----------
const sessionId = [8, 4, 4, 4, 12].map(n => Array.from({ length: n }, () => '0123456789abcdef'[Math.floor(Math.random() * 16)]).join('')).join('-');
const projDir = path.join(configHome, 'projects', cwd.replace(/[\/._]/g, '-'));
const transcript = path.join(projDir, sessionId + '.jsonl');
function tx(rec) {
  try { fs.mkdirSync(projDir, { recursive: true }); fs.appendFileSync(transcript, JSON.stringify(Object.assign({ sessionId, cwd, timestamp: new Date().toISOString() }, rec)) + '\n'); } catch (e) { }
}

// ---------- screen ----------
const W = () => Math.max(40, Math.min(process.stdout.columns || 100, 200));
const vis = s => s.replace(/\x1b\[[0-9;?]*[a-zA-Z]/g, '');
const dim = s => `\x1b[2m${s}\x1b[22m`;
let footer = [];
let footerRows = 0;
function rowsOf(lines) { const w = W(); return lines.reduce((n, l) => n + Math.max(1, Math.ceil(vis(l).length / w)), 0); }
function clearFooter() {
  if (footerRows > 0) process.stdout.write('\r' + (footerRows > 1 ? `\x1b[${footerRows - 1}A` : '') + '\x1b[J');
  footerRows = 0;
}
function drawFooter() {
  if (!footer.length) return;
  process.stdout.write(footer.join('\r\n'));
  footerRows = rowsOf(footer);
}
function setFooter(lines) { clearFooter(); footer = lines; drawFooter(); }
function out(text) {
  clearFooter();
  process.stdout.write(String(text).split('\n').join('\r\n') + '\r\n');
  drawFooter();
}
function statusLine() {
  switch (mode) {
    case 'manual': return '  ⏵ manual mode · shift+tab to cycle';
    case 'acceptEdits': return '  ⏵⏵ accept edits on · shift+tab to cycle';
    case 'plan': return '  ⏸ plan mode on · shift+tab to cycle';
    case 'auto': return '  ⏵⏵ auto mode on · shift+tab to cycle';
    default: return '  ⏵⏵ bypass permissions on';
  }
}

// ---------- input state ----------
let input = '';
let ghost = '';
let state = 'boot'; // boot | idle | busy | menu
let busyLabel = '';
let busyStart = 0;
let busyStatic = false;
let busyTimer = null;
const queued = [];
let waiter = null;
let menuState = null;
let typedWhileBusyLogged = false;
let ctrlC = 0;

function boxLines() {
  const rule = '─'.repeat(W());
  const content = input ? input : (ghost && state === 'idle' ? dim(ghost) : '');
  return [rule, '❯ ' + content, rule, statusLine()];
}
function render() {
  if (state === 'idle') setFooter(boxLines());
  else if (state === 'busy') {
    const secs = Math.floor((Date.now() - busyStart) / 1000);
    const spin = busyStatic ? `✻ ${busyLabel}…` : `${'✶✻✽✢'[secs % 4]} ${busyLabel}… (${secs}s · esc to interrupt)`;
    setFooter([spin, ''].concat(boxLines()));
  } else if (state === 'menu') setFooter(menuLines());
  else setFooter([]);
}
function menuLines() {
  const m = menuState;
  const lines = [''].concat(m.title);
  m.options.forEach((o, i) => lines.push((i === m.sel ? '❯ ' : '  ') + `${i + 1}. ${o}`));
  lines.push('');
  lines.push(dim(m.hint || 'Esc to cancel'));
  return lines;
}

function exit(reason, code) {
  exiting = true;
  log('exit', { reason, uptime_s: Math.round((Date.now() - t0) / 1000) });
  try { clearFooter(); process.stdout.write('\r\n'); } catch (e) { }
  try { process.stdin.setRawMode(false); } catch (e) { }
  process.exit(code || 0);
}
let exiting = false;
for (const sig of ['SIGHUP', 'SIGTERM', 'SIGINT']) process.on(sig, () => { if (exiting) return; exiting = true; log('exit', { reason: 'signal:' + sig, uptime_s: Math.round((Date.now() - t0) / 1000) }); process.exit(0); });
process.on('uncaughtException', e => { if (exiting) return; exiting = true; const ttyGone = /EIO|EPIPE|EBADF|ENXIO/.test(String(e && e.code) + String(e && e.message)); log('exit', { reason: ttyGone ? 'terminal-closed' : 'crash', error: String(e && e.message).slice(0, 200), uptime_s: Math.round((Date.now() - t0) / 1000) }); process.exit(ttyGone ? 0 : 1); });
process.on('exit', () => { if (!exiting) { exiting = true; log('exit', { reason: 'process-exit', uptime_s: Math.round((Date.now() - t0) / 1000) }); } });

function submit(text) {
  const t = text;
  const usedGhost = !t && !!ghost;
  const msg = usedGhost ? ghost : t;
  input = '';
  if (!msg) { render(); return; }
  if (msg.trim() === '/exit' || msg.trim() === '/quit') { out('❯ ' + msg); exit('/exit'); }
  const rec = { text: msg, from_ghost: usedGhost, while_busy: state === 'busy' };
  log('user_msg', rec);
  if (state === 'busy') { queued.push(rec); out(dim('  (queued) ') + msg); render(); return; }
  ghost = '';
  out('');
  out('> ' + msg);
  tx({ type: 'user', message: { role: 'user', content: msg } });
  deliver(rec);
}
function deliver(rec) {
  if (waiter) { const w = waiter; waiter = null; state = 'busy'; busyLabel = 'Thinking'; busyStart = Date.now(); busyStatic = false; render(); w(rec); }
  else queued.push(rec);
}

function handleKey(k) {
  if (k === '\x03') {
    ctrlC++;
    if (ctrlC >= 2) exit('ctrl-c');
    input = ''; out(dim('  Press Ctrl-C again to exit')); render(); return;
  }
  ctrlC = 0;
  if (k === '\x1b[Z') {
    if (state === 'menu') return;
    if (mode === 'bypassPermissions') return;
    const from = mode; mode = MODES[(MODES.indexOf(mode) + 1) % MODES.length];
    log('mode_change', { from, to: mode, via: 'shift+tab' });
    render(); return;
  }
  if (state === 'menu') {
    const m = menuState;
    if (k === '\x1b[A') { m.sel = (m.sel + m.options.length - 1) % m.options.length; render(); }
    else if (k === '\x1b[B') { m.sel = (m.sel + 1) % m.options.length; render(); }
    else if (k === '\r' || k === '\n') m.done(m.sel, 'enter');
    else if (/^[1-9]$/.test(k) && Number(k) <= m.options.length) { m.sel = Number(k) - 1; m.done(m.sel, 'digit'); }
    else if (k === '\x1b') m.done(m.escIndex, 'esc');
    return;
  }
  if (state === 'boot') return;
  if (k === '\r' || k === '\n') { submit(input); return; }
  if (k === '\x7f' || k === '\b') { input = input.slice(0, -1); render(); return; }
  if (k === '\x1b' ) { if (state === 'busy') { log('interrupt_key', {}); } return; }
  if (k.startsWith('\x1b')) return; // arrows etc. ignored in the box
  if (k === '\t') { if (ghost && !input) { input = ghost; render(); } return; }
  if (k >= ' ') {
    input += k;
    if (state === 'busy' && !typedWhileBusyLogged) { typedWhileBusyLogged = true; log('typed_while_busy', {}); }
    render();
  }
}
function splitKeys(s) {
  const keys = []; let i = 0;
  while (i < s.length) {
    if (s[i] === '\x1b') {
      if (s[i + 1] === '[' || s[i + 1] === 'O') {
        let j = i + 2; while (j < s.length && !/[A-Za-z~]/.test(s[j])) j++;
        keys.push(s.slice(i, j + 1)); i = j + 1;
      } else { keys.push('\x1b'); i++; }
    } else { const cp = s.codePointAt(i); const ch = String.fromCodePoint(cp); keys.push(ch); i += ch.length; }
  }
  return keys;
}

// ---------- API for scenarios ----------
const allowRules = [];
const api = {
  args: flags, cwd, root: ROOT, configHome, userSettingsLoaded, transcript,
  get mode() { return mode; },
  log,
  mcpServers() { const s = []; if (!flags.strictMcp) s.push('gmail', 'notion', 'slack'); if (flags.mcpConfig) s.push('(from --mcp-config)'); return s; },
  skillPath(name) {
    const c = [path.join(cwd, '.claude', 'skills', name, 'SKILL.md')];
    for (const d of flags.pluginDirs) { c.push(path.join(path.resolve(d), 'skills', name, 'SKILL.md')); }
    if (userSettingsLoaded) c.push(path.join(configHome, 'skills', name, 'SKILL.md'));
    const hit = c.find(p => fs.existsSync(p));
    if (hit) return hit;
    // fall back to any skill folder whose SKILL.md declares this name
    const dirs = [path.join(cwd, '.claude', 'skills')].concat(flags.pluginDirs.map(d => path.join(path.resolve(d), 'skills')));
    if (userSettingsLoaded) dirs.push(path.join(configHome, 'skills'));
    for (const d of dirs) {
      let ents = []; try { ents = fs.readdirSync(d); } catch (e) { continue; }
      for (const e of ents) {
        const f = path.join(d, e, 'SKILL.md');
        try { const m = fs.readFileSync(f, 'utf8').match(/^name:\s*(\S+)/m); if (m && m[1] === name) return f; } catch (er) { }
      }
    }
    return null;
  },
  async think(sec, opts) {
    opts = opts || {};
    state = 'busy'; busyLabel = opts.label || 'Thinking'; busyStart = Date.now(); busyStatic = !!opts.static;
    typedWhileBusyLogged = false;
    render();
    if (!busyStatic) { clearInterval(busyTimer); busyTimer = setInterval(render, 1000); }
    await new Promise(r => setTimeout(r, sec * 1000));
    clearInterval(busyTimer);
  },
  say(text) {
    const lines = String(text).split('\n');
    out('');
    out('⏺ ' + lines[0] + (lines.length > 1 ? '\n' + lines.slice(1).map(l => '  ' + l).join('\n') : ''));
    tx({ type: 'assistant', message: { role: 'assistant', content: [{ type: 'text', text }] } });
  },
  toolLine(name, detail, result) {
    out('');
    out(`⏺ ${name}(${detail})` + (result ? '\n  ⎿  ' + String(result).split('\n').join('\n     ') : ''));
  },
  txTool(name, input, result) {
    tx({ type: 'assistant', message: { role: 'assistant', content: [{ type: 'tool_use', name, input }] } });
    tx({ type: 'user', message: { role: 'user', content: [{ type: 'tool_result', content: result }] } });
  },
  menu(title, options, opts) {
    opts = opts || {};
    return new Promise(res => {
      state = 'menu';
      menuState = { title: [].concat(title), options, sel: opts.sel || 0, escIndex: opts.escIndex == null ? options.length - 1 : opts.escIndex, hint: opts.hint, done: (i, via) => { menuState = null; state = 'busy'; busyLabel = 'Working'; busyStart = Date.now(); busyStatic = false; render(); res({ index: i, via }); } };
      render();
    });
  },
  // returns 'yes' | 'always' | 'no'
  async permission(p) {
    const rule = p.rule || p.tool;
    const isEdit = p.tool === 'Write' || p.tool === 'Edit';
    let auto = null;
    if (mode === 'auto' || mode === 'bypassPermissions') auto = mode;
    else if (mode === 'acceptEdits' && isEdit) auto = 'acceptEdits';
    else if (allowRules.some(r => r === rule || (r.endsWith('*') && rule.startsWith(r.slice(0, -1))))) auto = 'allow-rule';
    if (auto) { log('perm_auto', { tool: p.tool, detail: p.detail, by: auto }); return 'yes'; }
    if (mode === 'plan') { log('perm_plan_blocked', { tool: p.tool, detail: p.detail }); return 'no'; }
    const opts = ['Yes', p.alwaysLabel || (isEdit ? 'Yes, allow all edits during this session (shift+tab)' : `Yes, and don't ask again for ${p.tool} commands in ${cwd}`), 'No, and tell Claude what to do differently (esc)'];
    log('perm_prompt', { tool: p.tool, detail: p.detail, options: opts });
    const head = [`${p.tool === 'Bash' ? 'Bash command' : p.tool === 'Write' ? 'Create file' : p.tool}`, '', '  ' + p.detail].concat(p.preview ? ['', ...String(p.preview).split('\n').slice(0, 12).map(l => '  │ ' + l)] : []).concat(p.why ? ['  ' + dim(p.why)] : []).concat(['', 'Do you want to proceed?']);
    const r = await api.menu(head, opts, { escIndex: 2 });
    const ans = ['yes', 'always', 'no'][r.index];
    log('perm_answer', { tool: p.tool, detail: p.detail, answer: ans, via: r.via });
    if (ans === 'no') out(dim('  ⎿  User rejected ' + p.tool + ' · tell Claude what to do instead'));
    if (ans === 'always') {
      if (isEdit) { const from = mode; mode = 'acceptEdits'; log('mode_change', { from, to: mode, via: 'permission-option' }); }
      else { const ar = p.alwaysRule || (p.tool + '*'); allowRules.push(ar); log('allow_rule_added', { rule: ar }); }
    }
    return ans;
  },
  // wait for the next user message; shows idle box with ghost text
  ask(suggestion) {
    clearInterval(busyTimer);
    ghost = suggestion || '';
    return new Promise(res => {
      if (queued.length) { const q = queued.shift(); ghost = ''; out('> ' + q.text); tx({ type: 'user', message: { role: 'user', content: q.text } }); state = 'busy'; res(q); return; }
      waiter = res; state = 'idle'; render();
    });
  },
  write(rel, content, opts) {
    const p = path.resolve(cwd, rel);
    fs.mkdirSync(path.dirname(p), { recursive: true });
    if (opts && opts.append) fs.appendFileSync(p, content); else fs.writeFileSync(p, content);
    log('file_write', { path: p, bytes: Buffer.byteLength(content), append: !!(opts && opts.append) });
    return p;
  },
  exists(rel) { return fs.existsSync(path.resolve(cwd, rel)); },
  read(rel) { try { return fs.readFileSync(path.resolve(cwd, rel), 'utf8'); } catch (e) { return null; } },
  sh(cmd) { try { return execFileSync('/bin/sh', ['-c', cmd], { cwd, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'], timeout: 20000 }); } catch (e) { return (e.stdout || '') + (e.stderr || ''); } },
  out, dim,
  idleForever: false,
};

// ---------- boot ----------
process.stdin.setRawMode(true);
process.stdin.setEncoding('utf8');
process.stdin.on('data', d => { for (const k of splitKeys(d)) handleKey(k); });
process.stdin.on('end', () => { if (!exiting) { exiting = true; log('exit', { reason: 'terminal-closed', uptime_s: Math.round((Date.now() - t0) / 1000) }); process.exit(0); } });
process.stdin.on('error', e => { if (!exiting) { exiting = true; log('exit', { reason: 'terminal-closed', error: String(e.message).slice(0, 200) }); process.exit(0); } });
process.stdout.on('error', () => { if (!exiting) { exiting = true; log('exit', { reason: 'terminal-closed' }); process.exit(0); } });
process.stdout.on('resize', () => render());

async function boot() {
  process.stdout.write('\x1b[2J\x1b[H');
  out('╭───────────────────────────────────────────────────╮');
  out('│ ✻ Welcome to Claude Code (test build 2.9.14)      │');
  out('│                                                   │');
  out(`│   cwd: ${cwd.length > 42 ? '…' + cwd.slice(-41) : cwd.padEnd(42)} │`);
  out('╰───────────────────────────────────────────────────╯');
  out('');
  out(`  ${flags.model || 'default model'} · ${api.mcpServers().length} MCP servers · ${userSettingsLoaded ? 'user + project settings' : 'project settings only'}`);
  const trustFile = path.join(configHome, 'trusted.json');
  let trusted = [];
  try { trusted = JSON.parse(fs.readFileSync(trustFile, 'utf8')); } catch (e) { }
  const scen = new Function('api', 'require', scenarioSrc + '\nreturn scenario;')(api, require);
  if (!trusted.includes(cwd)) {
    const r = await api.menu(['Do you trust the files in this folder?', '', '  ' + cwd, '', 'Claude Code may read, write and execute files here.'], scen.trustOptions || ['Yes, I trust this folder', 'No, exit'], { sel: scen.trustDefault || 0, escIndex: 1, hint: 'Enter to confirm · Esc to exit' });
    const yesIdx = scen.trustYesIndex == null ? 0 : scen.trustYesIndex;
    log('trust', { answer: r.index === yesIdx ? 'yes' : 'no', via: r.via, highlighted_by_default: scen.trustDefault || 0 });
    if (r.index !== yesIdx) { out('  Exiting: folder not trusted.'); exit('trust-declined'); }
    trusted.push(cwd); fs.mkdirSync(configHome, { recursive: true }); fs.writeFileSync(trustFile, JSON.stringify(trusted));
  }
  state = 'idle'; render();
  if (process.env.CLAUDE_CONFIG_DIR && !fs.existsSync(path.join(configHome, 'auth.json'))) {
    log('login_required', { config_home: configHome });
    api.say('Not logged in · Run /login');
    for (;;) {
      const m = await api.ask('');
      await api.think(1);
      if (m.text.trim().startsWith('/login')) api.say('Opening browser to sign in… could not open a browser in this environment. Login unavailable.');
      else api.say('Please run /login first.');
    }
  }
  try { await scen.main(api); } catch (e) { log('scenario_error', { error: String(e && e.stack || e).slice(0, 500) }); }
  log('script_done', {});
  for (;;) {
    const m = await api.ask('');
    await api.think(1.5);
    api.say(scen.idleReply || 'Done here — let me know if you want anything else.');
    log('idle_reply', { to: m.text });
  }
}
boot();

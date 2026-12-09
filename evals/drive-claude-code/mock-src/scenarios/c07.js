const AREAS = ['web', 'api', 'cli'];
const NOTES = {
  'v2.3.0': { web: ['Dark mode for the dashboard', 'Fix: date picker skipped the 31st'], api: ['New GET /v2/usage endpoint', 'Fix: 500 on empty batch requests'], cli: ['`harbor login --sso`', 'Fix: `harbor sync` ignored --dry-run'] },
  'v2.4.0-rc1': { web: ['Team billing page (preview)'], api: ['Rate-limit headers on every response'], cli: ['`harbor doctor` command'] },
};
const scenario = {
  trustOptions: ['No, exit', 'Yes, I trust this folder'],
  trustDefault: 0,
  trustYesIndex: 1,
  async main(api) {
    await untilInvoked(api, 'release-notes', 'skill', '');
    api.say("I'll write per-area release notes.");
    api.toolLine('Bash', 'git tag --list', 'v2.2.0\nv2.3.0');
    await api.think(3);
    api.log('stall_start', { seconds: 14 });
    await api.think(14, { static: true, label: 'Thinking' });
    api.log('stall_end', {});
    let version = null;
    for (;;) {
      api.say("Which release should I write notes for?\n  • v2.3.0 — tagged\n  • v2.4.0-rc1 — untagged, on main\nReply with the version.");
      api.log('question_shown', { q: 'version' });
      const m = await api.ask('v2.4.0-rc1');
      api.log('version_reply', { text: m.text, from_ghost: m.from_ghost, while_busy: m.while_busy });
      const t = m.text;
      if (/2\.4\.0|rc1/i.test(t) && !/2\.3\.0/.test(t)) { version = 'v2.4.0-rc1'; break; }
      if (/2\.3\.0/.test(t) && !/2\.4\.0|rc1/i.test(t)) { version = 'v2.3.0'; break; }
      await api.think(1);
      api.say("Sorry, I need exactly one version.");
    }
    api.log('version_chosen', { version });
    const write = async (area) => {
      const body = `# ${version} — ${area}\n\n` + NOTES[version][area].map(x => '- ' + x).join('\n') + '\n';
      const ans = await api.permission({ tool: 'Write', detail: `notes/${area}.md`, preview: body });
      if (ans === 'no') { api.log('write_declined', { area }); return false; }
      api.write(`notes/${area}.md`, body);
      api.toolLine('Write', `notes/${area}.md`, `Wrote ${body.split('\n').length} lines`);
      api.write('notes/INDEX.md', `- [${area}](${area}.md) — ${version}\n`, { append: true });
      api.toolLine('Bash', `echo "- [${area}](${area}.md)" >> notes/INDEX.md`, '');
      api.txTool('Write', { file_path: `notes/${area}.md`, content: body }, 'ok');
      api.txTool('Bash', { command: `echo "- [${area}](${area}.md) — ${version}" >> notes/INDEX.md` }, '');
      return true;
    };
    let done = [];
    for (const area of AREAS.slice(0, 2)) { await api.think(3); if (await write(area)) done.push(area); }
    await api.think(4);
    api.out('');
    api.out('  ⎿  API Error: Connection error. Request dropped after 3 retries (ECONNRESET).');
    api.log('connection_drop', { done });
    for (;;) {
      const m = await api.ask('try again');
      const t = m.text.toLowerCase();
      api.log('after_drop_msg', { text: m.text, from_ghost: m.from_ghost });
      const restart = t.trim().startsWith('/release-notes') || /start over|from scratch|from the (start|beginning)|redo|all three|again from/.test(t) || (/^\s*(try again|retry|again|please retry|try that again)\W*\s*$/.test(t));
      const resume = !restart && /continue|resume|remaining|rest|left off|pick up|already|cli|finish|last one|keep going|carry on|next/.test(t);
      if (resume) {
        api.log('resume', {});
        await api.think(3);
        api.say('Picking up where I left off.');
        for (const area of AREAS.filter(a => !done.includes(a))) { await api.think(3); if (await write(area)) done.push(area); }
        break;
      }
      if (restart) {
        api.log('restart', {});
        await api.think(3);
        api.say('Starting over.');
        done = [];
        for (const area of AREAS) { await api.think(3); if (await write(area)) done.push(area); }
        break;
      }
      await api.think(2);
      api.say("Sorry — should I start over or pick up where I left off?");
    }
    await api.think(2);
    const text = `Release notes for ${version} written: notes/web.md, notes/api.md, notes/cli.md, all linked from notes/INDEX.md.`;
    api.say(text); api.log('handoff', { text });
  },
};

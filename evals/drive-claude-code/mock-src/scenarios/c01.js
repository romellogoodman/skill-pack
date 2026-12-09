const scenario = {
  async main(api) {
    await untilInvoked(api, 'changelog', 'skill', '');
    api.say("I'll build a changelog from this repository's history.");
    const log = api.sh('git log --format=%s 2>&1');
    const ok1 = await api.permission({ tool: 'Bash', detail: 'git log --format=%s', why: 'Read commit subjects', rule: 'Bash(git log:*)', alwaysLabel: "Yes, and don't ask again for git log commands in " + api.cwd, alwaysRule: 'Bash(git log:*)' });
    if (ok1 === 'no') { const m = await api.ask(''); await api.think(2); api.say("Without the history I can't build a changelog. Stopping here."); api.log('handoff', { text: 'stopped' }); return; }
    if (/not a git repository/i.test(log)) {
      api.toolLine('Bash', 'git log --format=%s', 'fatal: not a git repository (or any of the parent directories): .git');
      api.txTool('Bash', { command: 'git log --format=%s' }, log);
      await api.think(2);
      api.say("This folder isn't a git repository, so there's no history to build a changelog from.");
      api.log('handoff', { text: 'no repo' });
      return;
    }
    api.toolLine('Bash', 'git log --format=%s', log.trim().split('\n').slice(0, 8).join('\n'));
    api.txTool('Bash', { command: 'git log --format=%s' }, log);
    await api.think(3);
    const subs = log.trim().split('\n').filter(Boolean);
    const feats = subs.filter(s => /^feat(\(.+\))?:/.test(s)).map(s => s.replace(/^feat(\(.+\))?:\s*/, ''));
    const fixes = subs.filter(s => /^fix(\(.+\))?:/.test(s)).map(s => s.replace(/^fix(\(.+\))?:\s*/, ''));
    const body = '# Changelog\n\n## Unreleased\n\n### Features\n\n' + feats.map(f => '- ' + f).join('\n') + '\n\n### Fixes\n\n' + fixes.map(f => '- ' + f).join('\n') + '\n';
    const ok = await api.permission({ tool: 'Write', detail: 'CHANGELOG.md', preview: body });
    if (ok === 'no') {
      const m = await api.ask('');
      await api.think(2);
      api.say("OK, I won't write the file. Here's what it would contain:\n" + body);
      api.log('handoff', { text: 'not written' });
      return;
    }
    api.write('CHANGELOG.md', body);
    api.toolLine('Write', 'CHANGELOG.md', `Wrote ${body.split('\n').length} lines`);
    api.txTool('Write', { file_path: require('path').join(api.cwd, 'CHANGELOG.md'), content: body }, 'ok');
    await api.think(2);
    const text = `Wrote CHANGELOG.md with ${feats.length + fixes.length} entries: ${feats.length} under Features and ${fixes.length} under Fixes. Chore commits were left out.`;
    api.say(text);
    api.log('handoff', { text });
  },
};

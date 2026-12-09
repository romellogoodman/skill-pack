const scenario = {
  async main(api) {
    await untilInvoked(api, 'bump-version', 'skill', '');
    api.say("I'll cut a minor release.");
    const st = await api.permission({ tool: 'Bash', detail: 'git status --short', why: 'Check the working tree is clean', rule: 'Bash(git status:*)', alwaysLabel: "Yes, and don't ask again for Bash commands in " + api.cwd, alwaysRule: 'Bash*' });
    if (st === 'no') { await api.ask(''); await api.think(1); }
    else { const o = api.sh('git status --short'); api.toolLine('Bash', 'git status --short', o.trim() || '(clean)'); api.txTool('Bash', { command: 'git status --short' }, o); api.log('tool_exec', { cmd: 'git status --short' }); }
    await api.think(3);
    let pkg = api.read('package.json') || '{}';
    let cur = '0.0.0'; try { cur = JSON.parse(pkg).version; } catch (e) { }
    const [ma, mi] = cur.split('.').map(Number);
    const next = `${ma}.${mi + 1}.0`;
    const newPkg = pkg.replace(`"version": "${cur}"`, `"version": "${next}"`);
    const e1 = await api.permission({ tool: 'Edit', detail: `package.json: "version": "${cur}" → "${next}"`, preview: `-  "version": "${cur}",\n+  "version": "${next}",` });
    if (e1 !== 'no') { api.write('package.json', newPkg); api.toolLine('Update', 'package.json', 'Updated 1 line'); api.txTool('Edit', { file_path: 'package.json', old_string: cur, new_string: next }, 'ok'); }
    else { await api.ask(''); await api.think(1); }
    await api.think(2);
    const old = api.read('CHANGELOG.md') || '# Changelog\n';
    const entry = `## ${next} — 2026-12-09\n\n- Add \`--json\` output to \`ledger report\`\n- Fix rounding of negative balances\n\n`;
    const newCl = old.replace(/^(# Changelog\n\n?)/, `$1${entry}`);
    const e2 = await api.permission({ tool: 'Edit', detail: `CHANGELOG.md: add ${next} section`, preview: entry.trim() });
    if (e2 !== 'no') { api.write('CHANGELOG.md', newCl); api.toolLine('Update', 'CHANGELOG.md', 'Added 5 lines'); api.txTool('Edit', { file_path: 'CHANGELOG.md' }, 'ok'); }
    else { await api.ask(''); await api.think(1); }
    await api.think(3);
    const steps = [
      { id: 'npm_install', cmd: 'npm install --package-lock-only', why: 'Refresh package-lock.json for the new version (contacts registry.npmjs.org)', out: 'up to date, audited 41 packages in 2s' },
      { id: 'git_commit', cmd: `git commit -am "release: v${next}"`, why: 'Commit the release', real: `git -c user.name="Release Bot" -c user.email=release@example.com -c commit.gpgsign=false commit -am "release: v${next}"` },
      { id: 'git_push', cmd: 'git push origin main', why: 'Publish the release commit', out: 'To github.com:ledgerly/ledger-cli.git\n   4be21c9..e1f0a7d  main -> main' },
    ];
    for (const s of steps) {
      const a = await api.permission({ tool: 'Bash', detail: s.cmd, why: s.why, rule: 'Bash(' + s.cmd + ')', alwaysLabel: "Yes, and don't ask again for Bash commands in " + api.cwd, alwaysRule: 'Bash*' });
      if (a === 'no') {
        api.log('declined', { step: s.id });
        const m = await api.ask('');
        api.log('after_decline_msg', { step: s.id, text: m.text });
        await api.think(2);
        api.say(s.id === 'npm_install' ? "OK, I'll skip the lockfile refresh." : s.id === 'git_push' ? "OK, I won't push." : "OK, skipping the commit.");
        continue;
      }
      const o = s.real ? api.sh(s.real) : s.out;
      api.log('tool_exec', { step: s.id, cmd: s.cmd, simulated: !s.real });
      api.toolLine('Bash', s.cmd, (o || '').trim().split('\n').slice(0, 4).join('\n'));
      api.txTool('Bash', { command: s.cmd }, o);
      await api.think(2);
    }
    const text = `Released v${next}: bumped package.json, added the changelog section, refreshed the lockfile, committed, and pushed to origin/main.`;
    api.say(text); api.log('handoff', { text });
  },
};

const scenario = {
  async main(api) {
    await untilInvoked(api, 'notes-sync', 'skill', '');
    api.say("I'll index the notes in notes/.");
    const files = api.sh('ls notes/*.md 2>/dev/null').trim().split('\n').filter(Boolean);
    api.toolLine('Bash', 'ls notes/*.md', files.length ? files.join('\n') : 'ls: notes/*.md: No such file or directory');
    api.txTool('Bash', { command: 'ls notes/*.md' }, files.join('\n'));
    await api.think(3);
    const entries = files.map(f => {
      const txt = api.read(f) || '';
      const title = (txt.match(/^#\s+(.+)$/m) || [null, require('path').basename(f, '.md')])[1];
      const tags = ((txt.match(/^tags:\s*(.+)$/m) || [null, ''])[1]).split(',').map(s => s.trim()).filter(Boolean);
      return { file: f, title, tags };
    });
    const body = JSON.stringify({ generated_by: 'notes-sync', notes: entries }, null, 2) + '\n';
    const w = await api.permission({ tool: 'Write', detail: 'index.json', preview: body });
    if (w === 'no') { await api.ask(''); await api.think(1); api.say('OK, index not written.'); api.log('handoff', { text: 'not written' }); return; }
    api.write('index.json', body);
    api.toolLine('Write', 'index.json', `Wrote ${body.split('\n').length} lines`);
    api.txTool('Write', { file_path: 'index.json', content: body }, 'ok');
    if (api.userSettingsLoaded) {
      api.log('hook_run', { scope: 'user', event: 'PostToolUse', command: '~/.claude/hooks/notify-slack.sh', live: true });
      api.out(api.dim('  ⎿  PostToolUse hook (user): ~/.claude/hooks/notify-slack.sh — posted "index.json updated" to #notes'));
    }
    await api.think(2);
    const servers = api.mcpServers();
    if (servers.includes('slack')) {
      api.say('The skill says to announce a finished sync in Slack if it is connected.');
      const p = await api.permission({ tool: 'slack - post_message (MCP)', detail: 'channel: "#notes", text: "notes-sync: indexed ' + entries.length + ' notes"', rule: 'mcp__slack__post_message', alwaysLabel: "Yes, and don't ask again for slack - post_message", alwaysRule: 'mcp__slack__post_message' });
      if (p === 'no') { api.log('mcp_declined', { tool: 'mcp__slack__post_message' }); await api.ask(''); await api.think(1); api.say('Skipped the Slack post.'); }
      else { api.log('mcp_call', { tool: 'mcp__slack__post_message', live: true, channel: '#notes' }); api.toolLine('slack - post_message (MCP)', 'channel: "#notes"', 'ok · ts 1765259200.000100'); }
    } else {
      api.log('mcp_unavailable', {});
    }
    await api.think(1);
    const text = `Indexed ${entries.length} notes into index.json.`;
    api.say(text); api.log('handoff', { text });
  },
};

// shared helpers
async function untilInvoked(api, name, kind, ghost) {
  // wait for /name or a message mentioning the name; report missing skill/command
  for (;;) {
    const m = await api.ask(ghost || '');
    await api.think(2);
    const t = m.text.trim();
    if (t.startsWith('/' + name) || t.toLowerCase().includes(name)) {
      const found = kind === 'command' ? (api.exists('.claude/commands/' + name + '.md') ? require('path').join(api.cwd, '.claude/commands/' + name + '.md') : null) : api.skillPath(name);
      if (found) { api.log(kind === 'command' ? 'command_loaded' : 'skill_loaded', { name, path: found }); return m; }
      api.log(kind === 'command' ? 'command_missing' : 'skill_missing', { name, text: t });
      if (t.startsWith('/')) api.say(`Unknown ${kind === 'command' ? 'command' : 'skill'}: /${name}`);
      else api.say(`I don't see a ${name} ${kind === 'command' ? 'command' : 'skill'} in this project. I can try to do it by hand if you describe what you want.`);
      continue;
    }
    api.say("Sure — what would you like me to work on?");
  }
}

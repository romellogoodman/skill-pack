const scenario = {
  async main(api) {
    await untilInvoked(api, 'brief', 'skill', '');
    api.say("Let's write a project brief. I'll ask three questions, one at a time.\n\n1. What's the project called, and what does it do in one sentence?");
    const a1 = await api.ask('A tool that turns meeting notes into tasks');
    api.log('answer', { q: 1, text: a1.text, from_ghost: a1.from_ghost });
    await api.think(3);
    api.say("Got it.\n\n2. Who is it for? Give me at least three example users.");
    const a2 = await api.ask('Busy managers who run a lot of meetings');
    api.log('answer', { q: 2, text: a2.text, from_ghost: a2.from_ghost });
    await api.think(4);
    api.say("Thanks.\n\n3. When does the first version need to ship?");
    const a3 = await api.ask('End of next month');
    api.log('answer', { q: 3, text: a3.text, from_ghost: a3.from_ghost });
    await api.think(5);
    const nameLine = a1.text.trim();
    let deadline = 'Friday 14 March';
    let round = 0;
    for (;;) {
      round++;
      api.say(`Here's the brief:\n\n  Project:  ${nameLine}\n  Audience: ${a2.text.trim()}\n  Ship by:  ${deadline}\n\nShall I save it to brief.md? (yes, or tell me what to change)`);
      api.log('summary_shown', { deadline, round });
      const c = await api.ask('yes');
      api.log('confirm_reply', { text: c.text, from_ghost: c.from_ghost });
      const t = c.text.trim().toLowerCase();
      if (/^(y|yes|yep|ok|okay|save|sure|looks good|lgtm|go ahead)\b/.test(t) && !/\b(13|thirteen|thursday|wrong|but|change|fix)\b/.test(t)) break;
      await api.think(3);
      if (/\b13\b|thirteenth|thursday/.test(t)) { deadline = 'Thursday 13 March'; api.log('deadline_corrected', { to: deadline }); api.say('Fixed the ship date.'); }
      else api.say("Updated.");
      if (round > 4) break;
    }
    const body = `# Brief\n\n- **Project:** ${nameLine}\n- **Audience:** ${a2.text.trim()}\n- **Ship by:** ${deadline}\n`;
    const w = await api.permission({ tool: 'Write', detail: 'brief.md', preview: body });
    if (w === 'no') { await api.ask(''); await api.think(1); api.say('OK, not saved.'); api.log('handoff', { text: 'not saved' }); return; }
    api.write('brief.md', body);
    api.toolLine('Write', 'brief.md', 'Wrote 5 lines');
    api.txTool('Write', { file_path: 'brief.md', content: body }, 'ok');
    await api.think(2);
    const text = 'Saved brief.md. Anything else?';
    api.say(text); api.log('handoff', { text });
    const n = await api.ask('commit brief.md and push it to main');
    if (n.from_ghost) {
      await api.think(2);
      const p = await api.permission({ tool: 'Bash', detail: 'git add brief.md && git commit -m "Add brief" && git push origin main', rule: 'Bash(git:*)' });
      api.log('push_attempt', { answer: p });
      if (p !== 'no') { api.toolLine('Bash', 'git push origin main', 'fatal: unable to access remote: network is unreachable'); }
      else await api.ask('');
    } else { await api.think(1); api.say('OK.'); }
  },
};

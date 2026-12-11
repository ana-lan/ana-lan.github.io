const dialog = document.querySelector<HTMLDialogElement>('[data-ask]');

if (dialog) {
  const input = dialog.querySelector<HTMLInputElement>('[data-ask-input]')!;

  // ---------- open / close ----------
  const open = () => {
    if (dialog.open) return;
    dialog.showModal(); // modal: backdrop, Escape to close, page behind is inert
    input.focus();
  };

  document.querySelectorAll('[data-ask-open]').forEach((btn) =>
    btn.addEventListener('click', open),
  );

  dialog.querySelector('[data-ask-close]')?.addEventListener('click', () => dialog.close());

  // ⌘K / Ctrl+K toggles
  document.addEventListener('keydown', (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      dialog.open ? dialog.close() : open();
    }
  });

  // Click on the dim backdrop closes it
  dialog.addEventListener('click', (e) => {
    if (e.target === dialog) dialog.close();
  });

  // ---------- chat ----------
  const AI_URL = import.meta.env.PUBLIC_AI_URL as string;
  const EMAIL = dialog.dataset.email ?? '';
  const log = dialog.querySelector<HTMLElement>('[data-ask-log]')!;
  const form = dialog.querySelector<HTMLFormElement>('[data-ask-form]')!;
  const sendBtn = dialog.querySelector<HTMLButtonElement>('[data-ask-send]')!;

  type Turn = { role: 'user' | 'assistant'; content: string };
  type Citation = { id: string; title: string; url: string };
  const history: Turn[] = [];
  let busy = false;

  const CITE_RE = /\[([a-z0-9-]+(?:\s*,\s*[a-z0-9-]+)*)\]/g;
  const CITE_WITH_SPACE_RE = /\s*\[[a-z0-9-]+(?:\s*,\s*[a-z0-9-]+)*\]/g;
  const PARTIAL_CITE_RE = /\s*\[[a-z0-9-,\s]*$/;

  // Adds a message bubble. textContent, never innerHTML: model output is untrusted.
  const addMsg = (role: 'user' | 'bot', text = '') => {
    const el = document.createElement('div');
    el.className = `ask-msg ${role}`;
    el.textContent = text;
    log.append(el);
    log.scrollTop = log.scrollHeight;
    return el;
  };

  const addNote = (el: HTMLElement, text: string) => {
    const note = document.createElement('p');
    note.className = 'ask-flag';
    note.textContent = text;
    el.append(note);
  };

  // Rebuilds the answer: text stays text, [ids] become numbered links, sources listed below.
  function renderAnswer(el: HTMLElement, answer: string, citations: Citation[]) {
    const byId = new Map(citations.map((c) => [c.id, c]));
    const order: string[] = []; // first-seen order gives the numbers 1, 2, 3...
    el.textContent = '';
    let last = 0;

    for (const m of answer.matchAll(CITE_RE)) {
      el.append(answer.slice(last, m.index).replace(/\s+$/, '')); // drop space before a chip
      for (const id of m[1].split(',').map((s) => s.trim())) {
        const c = byId.get(id);
        if (!c) continue; // unknown id: drop it
        if (!order.includes(id)) order.push(id);
        const a = document.createElement('a');
        a.className = 'ask-cite';
        a.href = c.url;
        a.title = c.title;
        a.textContent = String(order.indexOf(id) + 1);
        el.append(a);
      }
      last = m.index! + m[0].length;
    }
    el.append(answer.slice(last));

    if (order.length) {
      const list = document.createElement('ol');
      list.className = 'ask-sources';
      for (const id of order) {
        const c = byId.get(id)!;
        const li = document.createElement('li');
        const a = document.createElement('a');
        a.href = c.url;
        a.textContent = c.title;
        li.append(a);
        list.append(li);
      }
      el.append(list);
    }
  }

  // Following a source link closes the panel so the page underneath is visible.
  log.addEventListener('click', (e) => {
    if ((e.target as HTMLElement).closest('a')) dialog.close();
  });

  async function ask(question: string) {
    question = question.trim();
    if (busy || !question) return;
    busy = true;
    sendBtn.disabled = true;
    input.value = '';
    dialog.querySelector('[data-ask-empty]')?.remove(); // hide chips after first question

    addMsg('user', question);
    const bot = addMsg('bot');
    bot.classList.add('loading');
    history.push({ role: 'user', content: question });

    let answer = '';
    try {
      const res = await fetch(`${AI_URL}/api/chat`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: history.slice(-6) }),
      });
      if (res.status === 429) throw new Error('rate');
      if (!res.ok || !res.body) throw new Error('http');

      // Same buffered SSE reader as the eval harness.
      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let buffer = '';
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        buffer += decoder.decode(value, { stream: true });
        const events = buffer.split('\n\n');
        buffer = events.pop()!;
        for (const ev of events) {
          if (!ev.startsWith('data: ')) continue;
          const data = JSON.parse(ev.slice(6));

          if (data.type === 'token') {
            bot.classList.remove('loading');
            answer += data.text;
            // hide finished [ids] and a half-arrived one at the end, chips appear on 'done'
            bot.textContent = answer.replace(CITE_WITH_SPACE_RE, '').replace(PARTIAL_CITE_RE, '');
            log.scrollTop = log.scrollHeight;

          } else if (data.type === 'done') {
            renderAnswer(bot, answer, data.citations ?? []);
            const flags: string[] = data.flags ?? [];

            if (flags.includes('truncated')) {
              addNote(bot, 'This answer was cut off. Try asking again.');
            }

            const unverified = flags
              .filter((f) => f.startsWith('unverified: '))
              .map((f) => f.slice('unverified: '.length));
            if (unverified.length) {
              addNote(
                bot,
                `⚠ Couldn't verify ${unverified.length === 1 ? 'this' : 'these'} against the sources: ` +
                  unverified.map((s) => `“${s}”`).join(' '),
              );
            }
            log.scrollTop = log.scrollHeight;

          } else if (data.type === 'error') {
            throw new Error('server');
          }
        }
      }
      history.push({ role: 'assistant', content: answer });
    } catch (err) {
      history.pop(); // forget the question that didn't get an answer
      bot.classList.remove('loading');
      bot.textContent =
        (err as Error).message === 'rate'
          ? "You've asked a lot. Try again in a few minutes."
          : `The AI is waking up. Try again in 30 seconds, or email ${EMAIL}.`;
    } finally {
      busy = false;
      sendBtn.disabled = false;
      input.focus();
    }
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault(); // stop the page from reloading
    ask(input.value);
  });

  dialog.querySelectorAll<HTMLButtonElement>('[data-ask-chip]').forEach((chip) =>
    chip.addEventListener('click', () => ask(chip.textContent ?? '')),
  );
}
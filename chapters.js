const renderChapters = (() => {
  const drawings = {
    community: '<circle cx="12" cy="7" r="3"/><path d="M6 21v-2a6 6 0 0 1 12 0v2M5 6a3 3 0 0 0 0 6m14-6a3 3 0 0 1 0 6M2 19a5 5 0 0 1 3-4m17 4a5 5 0 0 0-3-4"/>',
    place: '<path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>',
    music: '<path d="M9 17V5l12-3v12M9 9l12-3"/><ellipse cx="5.5" cy="18" rx="3.5" ry="3"/><ellipse cx="17.5" cy="15" rx="3.5" ry="3"/>',
    sports: '<circle cx="12" cy="12" r="10"/><path d="M2 11a10 10 0 0 0 9-9M13 22a10 10 0 0 1 9-9"/>',
    arts: '<path d="M3 21 6 14 18 2l4 4-12 12-7 3Zm3-7 4 4m5-13 4 4M3 21l3-3M14 19h7"/>',
    service: '<path d="M12 21 3.6 12.4A5.8 5.8 0 0 1 12 4.6a5.8 5.8 0 0 1 8.4 7.8Z"/><path d="M8 11h8m-4-4v8"/>',
    project: '<path d="m12 2 10 5-10 5L2 7zM2 12l10 5 10-5M2 17l10 5 10-5"/>',
    research: '<path d="M9 3h6v9H9zM7 3h10M12 12v3m-6 1h10m-1-9a7 7 0 0 1 0 14H4m4-5v1a4 4 0 0 0 4 4"/>',
    code: '<path d="m7 7-5 5 5 5m10-10 5 5-5 5M14 4l-4 16"/>',
    energy: '<path d="M2 13h4l3-10 5 18 3-12 2 4h3"/>',
    leaf: '<path d="M14 19c-2-3-8-3-11-5C0 12 2 7 4 7 4 4 8 3 10 4l2 6V4c1-3 6-2 7 1 4-1 5 6 2 7-3 2-6 4-7 7Zm0 0 2 4M5 8l9 11m4-13-4 13"/>',
    copy: '<rect x="8" y="8" width="13" height="13" rx="2"/><path d="M15 5V3H3v12h2"/>',
    done: '<path d="m4 12 5 5L20 6"/>'
  };
  function icon(name) {
    const svg = document.createElementNS('http://www.w3.org/2000/svg','svg');
    svg.setAttribute('viewBox','0 0 24 24');
    svg.setAttribute('class','chapter-icon');
    svg.setAttribute('aria-hidden','true');
    svg.innerHTML = drawings[name] || drawings.leaf;
    return svg;
  }

  // Keep the semester's open state across sorting and language changes.
  const closed = new Set();
  function semesters(list, ui) {
    const groups = new Map();
    for (const course of [...list.children]) {
      const term = course.querySelector('.teaching-term');
      const title = term.textContent;
      if (!groups.has(title)) {
        const id = ui.teaching.items.findIndex(entry => entry.term === title);
        const block = document.createElement('details');
        block.className = 'semester';
        block.open = !closed.has(id);
        const summary = document.createElement('summary');
        summary.textContent = title;
        block.append(summary);
        block.addEventListener('toggle', () => {
          if (!block.isConnected) return;
          if (block.open) closed.delete(id);
          else closed.add(id);
        });
        groups.set(title,block);
      }
      term.remove();
      course.classList.remove('reveal');
      groups.get(title).append(course);
    }
    list.replaceChildren(...groups.values());
  }

  function papers(list, items) {
    [...list.children].forEach((paper,i) => {
      const item = items[i];
      const year = document.createElement('time');
      year.className = 'paper-year';
      year.textContent = item.year;
      const kind = paper.querySelector('.paper-type');
      const meta = document.createElement('div');
      meta.className = 'paper-meta';
      meta.append(year,kind);
      if (item.doi) {
        paper.classList.add('featured-paper');
        kind.prepend(icon('leaf'));
      }
      const body = document.createElement('div');
      body.className = 'paper-body';
      body.append(...paper.children);
      paper.replaceChildren(meta,body);
    });
  }

  let feedback;
  function contact(email,lang) {
    const [label, copied, fallback] = {
      zh: ['複製信箱','已複製','請手動複製'],
      en: ['Copy email','Copied','Copy selected address'],
      ja: ['アドレスをコピー','コピーしました','選択したアドレスをコピーしてください']
    }[lang];
    let button = document.querySelector('.copy-mail');
    if (!button) {
      button = document.createElement('button');
      button.type = 'button';
      button.className = 'copy-mail';
      button.setAttribute('aria-live','polite');
      email.after(button);
    }
    clearTimeout(feedback);
    const reset = () => button.replaceChildren(icon('copy'),label);
    reset();
    button.onclick = async () => {
      try {
        await navigator.clipboard.writeText(email.textContent);
        button.replaceChildren(icon('done'),copied);
      } catch {
        const range = document.createRange();
        range.selectNodeContents(email);
        const selection = window.getSelection();
        selection.removeAllRanges();
        selection.addRange(range);
        button.textContent = fallback;
      }
      clearTimeout(feedback);
      feedback = setTimeout(reset,2400);
    };
  }

  return function renderChapters(lang, ui) {
    const byId = id => document.getElementById(id);
    if (byId('education-list')) {
      const list = byId('education-list');
      const current = ui.education.items.at(-1);
      const position = getOrderedItems(ui.education.items, 'education').indexOf(current);
      list.children[position].classList.add('current');
    }
    if (byId('teaching-list')) semesters(byId('teaching-list'),ui);
    if (byId('publications-list')) papers(byId('publications-list'),getOrderedItems(ui.publications.items,'publications'));
    if (byId('experience-list')) {
      const emblems = ['project','research','code','energy'];
      const entries = getOrderedItems(ui.experience.items,'experience');
      [...byId('experience-list').children].forEach((row,i) => {
        const index = ui.experience.items.indexOf(entries[i]);
        row.prepend(icon(emblems[index]));
      });
    }
    if (byId('activities-list')) {
      const categories = ['community','place','music','sports','arts','service'];
      document.querySelectorAll('.club-group h4').forEach((label,i) => label.prepend(icon(categories[i])));
    }
    if (byId('contact-email')) contact(byId('contact-email'),lang);
  };
})();

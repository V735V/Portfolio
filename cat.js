/* The chat cat. It answers from content.js, by matching words: nothing typed here leaves the page. */
{
  const $ = s => document.querySelector(s),
    voice = () => (inGerman ? { ...SITE.cat, ...GERMAN.cat } : SITE.cat);
  let C = voice();
  const items = [...SITE.projects, ...SITE.work, ...SITE.studies],
    skills = SITE.skills.flatMap(s => s.books);
  const pick = a => a[Math.floor(Math.random() * a.length)];
  const has = (q, w) =>
    new RegExp(`(?<![a-z0-9])${w.toLowerCase().replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(s|es|ing)?(?![a-z0-9+#])`).test(
      q
    );
  const list = a =>
    a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + (inGerman ? GERMAN.and : ' and ') + a.at(-1);

  function answer(text) {
    const q = text
      .toLowerCase()
      .replace(/[’']/g, "'")
      .replace(/[^\p{L}\p{N}+#.' ]/gu, ' ')
      .replace(/\.(?= |$)/g, ' ');
    // 1. a skill by name
    const known = skills.filter(s => [s, ...(C.nicknames[s] || [])].some(w => has(q, w)));
    // 2. whichever topic matches the most letters
    let best = null,
      top = 0;
    for (const t of [
      ...items.map(p => ({
        words: [...(p.ask || [p.title]), ...(inGerman ? GERMAN.items[p.id]?.ask || [] : [])],
        item: p
      })),
      ...C.answers
    ]) {
      const hits = t.words.reduce((n, w) => n + (has(q, w) ? w.length : 0), 0);
      // a named project beats a general topic; a "fallback" topic only wins when nothing else matches
      const score = t.fallback ? hits && 0.5 : hits && t.item ? hits + 8 : hits;
      if (score > top) {
        top = score;
        best = t;
      }
    }
    // "is he looking for an internship" is about the next one, not the one that is done
    if (best?.item && SITE.work.includes(best.item))
      best = C.answers.find(t => t.wanted && t.words.some(w => has(q, w))) || best;
    if (best?.item) {
      const p = local(best.item);
      if (inGerman) return { say: GERMAN.item(p.title, p.intro), links: [[GERMAN.open(p.title), '#' + p.id]] };
      return {
        say: `${p.title}! In Hassan's words: “${p.intro} ${p.story[0]}”`,
        links: [[`open ${p.title}`, '#' + p.id]]
      };
    }
    if (known.length) {
      const used = items.filter(p => p.did.some(d => known.includes(d)));
      if (inGerman)
        return {
          say: GERMAN.shelf(list(known), known.length > 1, list(used.map(p => local(p).title))),
          links: used.length ? used.slice(0, 3).map(p => [local(p).title, '#' + p.id]) : [[GERMAN.seeShelf, '#skills']]
        };
      return {
        say:
          `Yes, ${list(known)} ${known.length > 1 ? 'are' : 'is'} on Hassan's shelf. I nap on it.` +
          (used.length ? ` Used in: ${list(used.map(p => p.title))}.` : ''),
        links: used.length ? used.slice(0, 3).map(p => [p.title, '#' + p.id]) : [['see the shelf', '#skills']]
      };
    }
    const other = C.notOnShelf.find(w => has(q, w));
    if (other && inGerman)
      return {
        say: GERMAN.missing(other),
        links: [
          [GERMAN.seeShelf, '#skills'],
          [GERMAN.toContact, '#contact']
        ]
      };
    if (other)
      return {
        say: `I sniffed the whole shelf and ${other} isn't there. You could ask Hassan about it directly.`,
        links: [
          ['see the shelf', '#skills'],
          ['contact', '#contact']
        ]
      };
    if (best) return { say: pick(best.say), links: best.links || [], purr: best.purr };
    return { say: pick(C.lost), links: [[inGerman ? GERMAN.write : 'contact Hassan', '#contact']] };
  }

  const face = `<svg viewBox="0 0 120 100" aria-hidden="true">
    <g stroke="#fffaf0" stroke-width="3" stroke-linejoin="round">
      <path class="body" d="M24 62 L97 60 L104 210 L18 210 Z" fill="#1b2329"/>
<g class="head">
  <path d="M20 62 L16 8 L41 25 L79 23 L104 6 L102 61 Q97 89 60 91 Q24 89 20 62 Z" fill="#1b2329"/>
  <g stroke="none">
    <path d="M23 19 L35 28 L24 36 Z M97 17 L86 27 L97 34 Z" fill="#46525c"/>
<g class="eyes">
  <ellipse cx="43" cy="54" rx="12" ry="13" fill="#f9c62f"/>
  <ellipse cx="78" cy="53" rx="12" ry="13" fill="#f9c62f"/>
  <g class="look">
    <ellipse cx="43" cy="54" rx="3.600" ry="9" fill="#1b2329"/>
    <ellipse cx="78" cy="53" rx="3.600" ry="9" fill="#1b2329"/>
  </g>
</g>
<path d="M56 69 L65 69 L60.500 74 Z" fill="#8b979f"/>
</g>
<path d="M60.500 74 Q55 81 49 77 M60.500 74 Q66 81 72 77 M26 66 L6 62 M27 73 L8 77 M95 65 L114 60 M94 72 L113 75" fill="none" stroke-width="2" stroke-linecap="round"/>
</g>
<path d="M20 101 Q17 82 31 81 Q45 82 43 101 Z M77 101 Q75 82 89 81 Q103 82 100 101 Z" fill="#1b2329"/>
<path d="M28 91 L28 99 M35 91 L35 99 M85 91 L85 99 M92 91 L92 99" stroke-width="2" stroke-linecap="round"/>
</g></svg>`;
  document.body.insertAdjacentHTML(
    'beforeend',
    `<aside id="pet">
  <section id="chat" role="dialog" aria-labelledby="catname" hidden>
    <div class="bar">
      <h2 id="catname"></h2><button type="button" id="shoo" aria-label="Close the chat"><svg viewBox="0 0 20 20" width="20" aria-hidden="true"><path d="M3 3 L17 17 M17 3 L3 17" stroke="currentColor" stroke-width="2.500" stroke-linecap="round"/></svg></button></div>
    <div id="talk" role="log" aria-live="polite"></div>
    <div id="hints"></div>
    <form id="meow"><label for="say" class="sr">Ask the cat</label><input id="say" autocomplete="off" maxlength="200" enterkeyhint="send"><button>send</button></form>
  </section>
  <button type="button" id="catbtn" hidden aria-expanded="false" aria-controls="chat">${face}</button></aside>`
  );
  const chat = $('#chat'),
    btn = $('#catbtn'),
    talk = $('#talk'),
    say = $('#say');
  $('#catname').textContent = C.name;
  say.placeholder = C.placeholder;
  btn.setAttribute('aria-label', 'Close the chat');

  function bubble(t, who, links = []) {
    const d = document.createElement('div');
    d.className = who;
    d.textContent = t;
    if (links.length) {
      const p = document.createElement('p');
      for (const [label, href] of links) {
        const a = document.createElement('a');
        a.href = href;
        a.textContent = label;
        p.append(a);
      }
      d.append(p);
    }
    talk.append(d);
    talk.scrollTop = 1e6;
    return d;
  }
  let queue = Promise.resolve();
  const wait = ms => new Promise(r => setTimeout(r, ms));
  function ask(t) {
    t = t.trim();
    if (!t) return;
    bubble(t, 'me');
    queue = queue.then(async () => {
      const dots = bubble('…', 'cat');
      await wait(450);
      dots.remove();
      const a = answer(t);
      bubble(a.say, 'cat', a.links);
      if (a.purr) {
        btn.classList.add('purr');
        setTimeout(() => btn.classList.remove('purr'), 1600);
      }
    });
  }

  /* ---- where Yoruichi lives: one perch per page. ----
   at: what the cat is on, x: how far along its top edge, u: cat size as a share of that thing's width (or null for the usual size) */
  const PERCHES = [
    { on: '#home', at: '#rug', x: 0.5, y: 0.74, u: 0.21, pose: 'nap' }, // asleep on the floor
    { on: '#projects', at: '.card:last-child div', x: 0.78, pose: 'pat' },
    { on: '#about', at: 'figure', x: 0.84, pose: 'wave' },
    { on: '#work', at: '.card div', x: 0.2, pose: 'laptop' },
    { on: '#studies', at: '.card:first-child div', x: 0.25, pose: 'study' },
    { on: '#skills', at: '#books', x: 0.9, pose: 'sit' },
    { on: '#terminal', at: '#crt', x: 0.86, pose: 'lie' },
    { on: '#contact', at: '#ledge', x: 0.065, u: 0.12, pose: 'sad', says: SITE.asks },
    { on: '#view', at: '#deck', x: 0.82, u: 0.3, pose: 'sit' }
  ];
  const line = (d, w) =>
    `<path d="${d}" fill="none" stroke-width="${w + 6}" stroke-linecap="round"/>
    <path d="${d}" fill="none" stroke="#1b2329" stroke-width="${w}" stroke-linecap="round"/>`;
  const head = face.slice(face.indexOf('<g class="head">'), face.indexOf('<path d="M20 101'));
  const ink = 'fill="#1b2329"',
    g = '<g stroke="#fffaf0" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">';
  // poses she holds, one per section: the same cat as "sit", with something to do
  const lids = `<path d="M29 39 L57 39 L57 48 Q43 44 29 48 Z M64 39 L92 39 L92 48 Q78 44 64 48 Z" ${ink} stroke="none"/>`;
  const lookDown = (extra = '') =>
    head
      .replace('class="look"', 'class="read"')
      .replaceAll('cy="54" rx="3.600" ry="9"', 'cy="58" rx="3.600" ry="7"')
      .replaceAll('cy="53" rx="3.600" ry="9"', 'cy="58" rx="3.600" ry="7"')
      .replace('<path d="M56 69', lids + '<path d="M56 69')
      .replace(/<\/g>$/, extra + '</g>');
  // big wet eyes, worried brows and a wobbly mouth: she is about to cry
  const eye = x =>
    `<ellipse cx="${x}" cy="56" rx="15.500" ry="16.500" fill="#f9c62f"/>
    <ellipse cx="${x}" cy="56" rx="11.500" ry="13.500" fill="#1b2329"/>
    <path d="M${x - 11} 62 Q${x} 72 ${x + 11} 62 Q${x + 8} 71 ${x} 71 Q${x - 8} 71 ${x - 11} 62 Z" fill="#9fd3f2"/>
    <g class="glint">
      <circle cx="${x - 4}" cy="49" r="4.500" fill="#fffaf0"/>
      <circle cx="${x + 5}" cy="59" r="2.400" fill="#fffaf0"/>
    </g>`;
  const teary = head
    .replace(/<g class="eyes">.*?<\/g>\s*<\/g>/s, eye(41) + eye(80))
    .replace(
      /<path d="M60.500 74 Q55 81 49 77 M60.500 74 Q66 81 72 77/,
      '<path d="M54 82 Q57.500 78 60.500 80.500 Q64 83 67.500 79.500 M28 36 L43 30 M93 36 L78 30'
    )
    .replace('M56 69 L65 69 L60.500 74 Z', 'M56.500 71 L64.500 71 L60.500 75.500 Z')
    .replace(
      /<\/g>$/,
      '<path class="tear" d="M27 71 Q21.500 80 27 82.500 Q32.500 80 27 71 Z" fill="#9fd3f2" stroke-width="1.500"/></g>'
    );
  const trunk = `<g class="tail">
    ${line('M90 143 Q126 146 119 176 Q113 196 126 206', 10)}
  </g>
  <path d="M34 78 Q10 112 19 150 L101 150 Q110 112 86 78 Z" ${ink}/>`;
  const foot = x =>
    `<path d="M${x} 151 Q${x - 2} 133 ${x + 13} 133 Q${x + 28} 134 ${x + 26} 151 Z" ${ink}/>
    <path d="M${x + 9} 143 L${x + 9} 150 M${x + 17} 143 L${x + 17} 150" stroke-width="2"/>`;
  const paw = (x, y, size = 11, cls = '') =>
    `<g class="${cls}">
      <ellipse cx="${x}" cy="${y}" rx="${size}" ry="${size - 1}" ${ink}/>
      <path d="M${x - 3} ${y - 5} L${x - 3} ${y} M${x + 3} ${y - 5} L${x + 3} ${y}" stroke-width="2"/>
    </g>`;
  const arm = w => `<path class="arm" d="M88 116 Q112 108 116 92" fill="none" stroke-width="${w}"`;
  const pose = (name, inside) =>
    `<svg class="held ${name}" viewBox="0 0 120 150" aria-hidden="true">${g}${trunk}${inside}</g></svg>`;
  const held =
    pose(
      'pat',
      `${foot(65)}
      <g class="arm">
        <path d="M29 160 Q27 133 42 133 Q57 134 55 160 Q42 170 29 160 Z" ${ink}/>
        <path d="M38 154 L38 161 M46 154 L46 161" stroke-width="2"/>
      </g>
      ${lookDown()}`
    ) +
    pose(
      'laptop',
      `${lookDown()}
      <path d="M20 106 L100 106 L105 147 L15 147 Z" fill="#c3cdd4"/>
      <path d="M8 146 L112 146 L112 152 L8 152 Z" fill="#8a97a1"/>
      <circle cx="60" cy="127" r="6" fill="#2f6fd0" stroke="none"/>
      ${paw(24, 142, 11, 'tapl')}
      ${paw(96, 142, 11, 'tapr')}`
    ) +
    pose(
      'study',
      `${lookDown('<g fill="none" stroke="#d9a866" stroke-width="3.500"><circle cx="43" cy="54" r="15.500"/><circle cx="78" cy="54" r="15.500"/><path d="M58.500 52 L62.500 52"/></g>')}
      <path d="M14 106 Q40 99 60 109 Q80 99 106 106 L106 146 L14 146 Z" fill="#fffaf0"/>
      <path d="M9 111 Q40 105 60 115 L60 152 Q40 144 9 149 Z" fill="#c4362a"/>
      <path d="M111 111 Q80 105 60 115 L60 152 Q80 144 111 149 Z" fill="#d93a2b"/>
      ${paw(12, 133, 10)}
      ${paw(108, 133, 10)}`
    ) +
    pose(
      'wave',
      `${arm(25)}/>
      <path d="M35.500 79 Q12 112 20.500 148.500 L99.500 148.500 Q108 112 84.500 79 Z" ${ink} stroke="none"/>
      ${foot(29)}
      ${arm(19)} stroke="#1b2329"/>
      ${paw(117, 86, 12, 'arm')}
      ${head}`
    ) +
    pose('sad', `${foot(29)}${foot(65)}${teary}`);
  const POSES = `<svg class="sit" viewBox="0 0 120 150" aria-hidden="true">
    ${g}
    <g class="tail">
      ${line('M90 143 Q126 146 119 176 Q113 196 126 206', 10)}
    </g>
<path d="M34 78 Q10 112 19 150 L101 150 Q110 112 86 78 Z" ${ink}/>
<path d="M29 151 Q27 133 42 133 Q57 134 55 151 Z M65 151 Q63 133 78 133 Q93 134 91 151 Z" ${ink}/>
<path d="M38 143 L38 150 M46 143 L46 150 M74 143 L74 150 M82 143 L82 150" stroke-width="2"/>
${head}
</g></svg>
<svg class="lie" viewBox="340 384 152 66" aria-hidden="true">
  ${g.replace('3"', '2.500"')}
  <path class="tail" d="M462 440 Q498 452 484 494 Q478 502 472 492 Q480 460 454 444 Z" ${ink}/>
  <path class="breath" d="M352 450 Q350 408 402 404 Q462 402 474 450 Z" ${ink}/>
  <path d="M352 442 Q340 408 350 388 L364 400 L380 400 L394 386 Q404 416 390 440 Z" ${ink}/>
<path d="M358 414 Q363 419 368 414 M378 414 Q383 419 388 414 M370 424 L374 427 L378 424" fill="none" stroke-width="2"/></g></svg>
<svg class="nap" viewBox="340 384 152 66" aria-hidden="true">
  <text x="376" y="387">z</text>
  <text x="392" y="371">z</text>
  ${g.replace('3"', '2.500"')}
  <path class="breath" d="M352 450 Q354 412 406 405 Q470 402 482 450 Z" ${ink}/>
  <path d="M348 449 Q338 418 350 396 L364 408 L380 408 L394 394 Q406 424 392 447 Q370 453 348 449 Z" ${ink}/>
<path d="M358 424 Q363 429 368 424 M378 424 Q383 429 388 424 M370 434 L374 437 L378 434" fill="none" stroke-width="2"/>
${line('M474 440 Q470 450 440 448 L408 446', 9)}
</g></svg>
${held}`;
  const calm = matchMedia('(prefers-reduced-motion:reduce)'),
    cats = [];
  let opener = null;

  // her small movements run when you arrive at her section
  const seen = new IntersectionObserver(es => es.forEach(e => e.target.classList.toggle('live', e.isIntersecting)), {
    threshold: 0.9
  });

  function adopt(p) {
    const host = $(p.on),
      k = document.createElement('button');
    k.type = 'button';
    k.className = 'kitty';
    k.dataset.pose = p.pose;
    k.innerHTML = POSES;
    k.setAttribute('aria-label', tr(`${p.says ? p.says + ' ' : ''}Chat with ${C.name} the cat`));
    k.setAttribute('aria-controls', 'chat');
    host.append(k);
    const cat = { ...p, host, k, target: host.querySelector(p.at) };
    k.addEventListener('click', e => {
      e.stopPropagation();
      open(true, k);
    });
    // the rug is part of her bed: a click on it opens the chat too
    if (p.on === '#home') cat.target.addEventListener('click', () => open(true, k));
    if (p.says)
      k.insertAdjacentHTML(
        'beforeend',
        `<span class="says"><svg viewBox="0 0 140 106" aria-hidden="true"><path d="M32 78 C8 80 2 56 20 48 C12 28 38 16 50 26 C58 6 92 6 96 24 C116 14 134 34 122 48 C138 58 128 80 106 76 C98 88 78 88 70 78 C60 88 40 88 32 78 Z"/><g><circle cx="114" cy="90" r="5.500"/><circle cx="125" cy="101" r="3.500"/></g></svg><i>${p.says}</i></span>`
      );
    cats.push(cat);
    seen.observe(k);
    watch.observe(host);
    watch.observe(cat.target);
    seat(cat);
    return cat;
  }
  // put the cat's paws on the top edge, also when the thing hangs at an angle
  function seat(cat) {
    const r = cat.target.getBoundingClientRect(),
      h = cat.host.getBoundingClientRect();
    if (!r.width) return;
    const tilt = e => {
      const m = new DOMMatrix(getComputedStyle(e).transform);
      return Math.atan2(m.b, m.a);
    };
    const html = cat.target instanceof HTMLElement,
      a = html ? tilt(cat.target) + tilt(cat.target.parentElement) : 0;
    const w = html ? cat.target.offsetWidth : r.width,
      t = html ? cat.target.offsetHeight : r.height;
    const px = (cat.x - 0.5) * w,
      py = ((cat.y || 0) - 0.5) * t,
      s = cat.k.style;
    const x = r.x + r.width / 2 + px * Math.cos(a) - py * Math.sin(a) - h.x;
    s.left = x + 'px';
    s.top = r.y + r.height / 2 + px * Math.sin(a) + py * Math.cos(a) - h.y + 3 + 'px';
    s.setProperty('--u', (cat.u ? w * cat.u : innerWidth < 700 ? 50 : 84) + 'px');
    cat.k.classList.toggle('left', x > h.width * 0.6);
  }
  const watch = new ResizeObserver(() => cats.forEach(seat));
  document.fonts?.ready.then(() => cats.forEach(seat));

  PERCHES.forEach(adopt);
  // project pages and the resume are drawn fresh each time, so the cat moves in again
  let guest = null;
  function visit() {
    if (guest) {
      seen.unobserve(guest.k);
      guest.k.remove();
      cats.splice(cats.indexOf(guest), 1);
      guest = null;
    }
    cats.forEach(seat);
    if ($('#project').hidden) return;
    // on the privacy page she lies on the edge of the footer, away from the text
    if ($('#project .bed')) {
      guest = adopt({ on: '#project', at: '.bed', x: 0.8, pose: 'lie' });
      return;
    }
    const cv = $('#project .sheet'),
      small = innerWidth < 700,
      i = items.findIndex(p => '#' + p.id === location.hash);
    guest = adopt({
      on: '#project',
      at: cv ? '.sheet' : '.big',
      x: cv ? (small ? 0.86 : 0.5) : small ? 0.8 : 0.2,
      pose: !cv && !small && i % 2 ? 'sit' : 'lie'
    });
  }
  addEventListener('hashchange', visit);
  visit();
  addEventListener('landed', () => cats.forEach(seat));

  function open(on, from) {
    chat.hidden = !on;
    btn.hidden = !on;
    btn.setAttribute('aria-expanded', on);
    document.body.classList.toggle('chatting', on);
    if (on) {
      opener = from || opener;
      if (!talk.children.length) bubble(C.hello, 'cat');
      if (matchMedia('(hover:hover)').matches) say.focus();
    } else if (opener?.isConnected) opener.focus({ preventScroll: true });
  }
  btn.addEventListener('click', () => open(false));
  $('#shoo').addEventListener('click', () => open(false));
  chat.addEventListener('keydown', e => {
    if (e.key === 'Escape') open(false);
  });
  $('#meow').addEventListener('submit', e => {
    e.preventDefault();
    ask(say.value);
    say.value = '';
  });
  $('#hints').innerHTML = C.hints.map(() => '<button type="button"></button>').join('');
  C.hints.forEach((h, i) => ($('#hints').children[i].textContent = h));
  $('#hints').addEventListener('click', e => {
    if (e.target.matches('button')) ask(e.target.textContent);
  });
  talk.addEventListener('click', e => {
    if (e.target.matches('a') && innerWidth < 700) open(false);
  });
  // eyes follow the pointer
  addEventListener(
    'pointermove',
    e => {
      for (const el of [btn, ...cats.map(c => c.k)]) {
        const r = el.getBoundingClientRect();
        if (!r.width || r.bottom < 0 || r.top > innerHeight) continue;
        const x = e.clientX - r.x - r.width / 2,
          y = e.clientY - r.y - r.height * 0.35,
          d = Math.hypot(x, y) || 1,
          m = Math.min(1, d / 60);
        el.querySelectorAll('.look').forEach(l =>
          l.setAttribute('transform', `translate(${((x / d) * 6 * m).toFixed(1)} ${((y / d) * 4 * m).toFixed(1)})`)
        );
      }
    },
    { passive: true }
  );
  addEventListener('lang', () => {
    C = voice();
    say.placeholder = C.placeholder;
    if (talk.children.length === 1) {
      talk.textContent = '';
      bubble(C.hello, 'cat');
    }
    cats.forEach(seat);
  });
  // the last script: everything is on the page now, so the german visitor gets the german words
  if (document.documentElement.lang === 'de') speak(true);
}

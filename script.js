{
  const $ = s => document.querySelector(s),
    root = document.documentElement;
  const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);

  /* ---------- scissors: turn tidy SVG shapes into wobbly cut paper ---------- */
  let seed = 7;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647 - 0.5;
  function snip(scope) {
    scope.querySelectorAll('.cut,.pen').forEach(el => {
      const pen = el.classList.contains('pen');
      // a pen drawing may hold several strokes: roughen each one alone
      const parts = pen ? el.getAttribute('d').split(/(?=M)/) : [null];
      const d = parts
        .map(part => {
          const g = part ? el.cloneNode() : el;
          if (part) g.setAttribute('d', part);
          const len = g.getTotalLength(),
            n = Math.max(pen ? 3 : 18, Math.round(len / (pen ? 7 : 9))),
            amp = pen ? 1.6 : Math.min(2.4, len / 90);
          let out = '';
          for (let i = 0; i <= (pen ? n : n - 1); i++) {
            const p = g.getPointAtLength((len * i) / n);
            out += (i ? 'L' : 'M') + (p.x + rnd() * amp).toFixed(1) + ' ' + (p.y + rnd() * amp).toFixed(1);
          }
          return out + (pen ? '' : 'Z');
        })
        .join('');
      const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
      for (const a of ['id', 'fill']) if (el.hasAttribute(a)) path.setAttribute(a, el.getAttribute(a));
      path.setAttribute('d', d);
      if (pen) path.setAttribute('class', 'pen');
      else {
        const sh = path.cloneNode();
        sh.removeAttribute('id');
        sh.setAttribute('fill', '#1a1424');
        sh.setAttribute('opacity', '.32');
        sh.setAttribute('transform', 'translate(1.5 2.5)');
        el.before(sh);
      }
      el.replaceWith(path);
    });
  }

  /* ---------- drawings ---------- */
  const cut = (d, fill) => `<path class="cut" d="${d}" fill="${fill}"/>`,
    pen = d => `<path class="pen" d="${d}"/>`;
  const dot = (x, y, r, fill) => `<circle class="cut" cx="${x}" cy="${y}" r="${r}" fill="${fill}"/>`;
  const ART = {
    campus: [
      '#9fd3f2',
      cut('M22 176 L22 96 L178 94 L178 176 Z', '#e9dcc0') +
        cut('M76 176 L78 48 L122 47 L124 176 Z', '#fbe0a0') +
        cut('M72 52 L100 18 L128 52 Z', '#2f6fd0') +
        cut('M18 98 L30 80 L76 80 L76 98 Z', '#d93a2b') +
        cut('M124 98 L124 80 L170 80 L182 98 Z', '#d93a2b') +
        dot(100, 74, 13, '#fffaf0') +
        pen('M100 74 L100 65 M100 74 L107 78') +
        cut('M88 176 L88 134 Q100 120 112 134 L112 176 Z', '#38241a') +
        [34, 54, 134, 154].map(x => cut(`M${x} 114 L${x + 12} 114 L${x + 12} 142 L${x} 142 Z`, '#2f6fd0')).join('') +
        cut('M0 174 L200 172 L200 200 L0 200 Z', '#2f8f4e')
    ],
    files: [
      '#fbe0a0',
      cut('M30 72 L76 70 L86 82 L172 80 L166 166 L34 168 Z', '#7a4a2b') +
        cut('M52 40 L132 36 L138 130 L58 134 Z', '#fffaf0') +
        '<path d="M66 58 L118 55 M67 72 L122 69 M68 86 L104 84" fill="none" stroke="#2f6fd0" stroke-width="5" stroke-linecap="round"/>' +
        cut('M26 100 L176 96 L166 168 L36 170 Z', '#ee8a1d') +
        dot(152, 58, 24, '#d93a2b') +
        pen('M140 58 L149 67 L165 48 M52 118 L112 116')
    ],
    cap: [
      '#8fd0b4',
      cut('M58 96 L58 138 Q100 164 142 138 L142 96 Z', '#2459ad') +
        cut('M14 88 L100 48 L186 86 L100 126 Z', '#1b2329') +
        dot(100, 86, 6, '#f2b61f') +
        '<path d="M100 86 L164 100 L164 138" fill="none" stroke="#f2b61f" stroke-width="4"/>' +
        cut('M157 136 L171 136 L175 164 L153 164 Z', '#f2b61f') +
        pen('M34 88 L98 60')
    ],
    ticket: [
      '#ffd36b',
      cut('M36 58 L166 44 L172 124 L44 138 Z', '#fffaf0') +
        cut('M36 58 L166 44 L106 100 Z', '#e6dcc8') +
        cut('M64 108 L158 116 Q150 128 156 140 L152 172 L58 164 Q66 152 60 138 Z', '#d93a2b') +
        pen('M128 118 L124 168 M76 126 L112 129 M74 140 L110 143 M73 154 L98 156') +
        dot(168, 46, 13, '#2f8f4e')
    ],
    shield: [
      '#9fd3f2',
      cut('M100 26 Q130 46 164 46 Q172 130 100 176 Q28 130 36 46 Q70 46 100 26 Z', '#2f6fd0') +
        cut('M64 78 L136 78 L136 126 L112 126 L98 142 L94 126 L64 126 Z', '#fffaf0') +
        dot(84, 100, 7, '#1b2329') +
        dot(116, 100, 7, '#1b2329') +
        pen('M100 38 Q74 54 48 57 M152 57 Q154 112 116 150')
    ],
    key: [
      '#ffc163',
      cut('M40 30 L128 26 L134 176 L36 176 Z', '#2f8f4e') +
        cut('M54 44 L78 43 L78 70 L54 71 Z', '#ffe9a8') +
        cut('M92 43 L116 42 L117 69 L92 70 Z', '#ffe9a8') +
        cut('M54 86 L78 85 L78 112 L54 113 Z', '#ffe9a8') +
        cut('M92 85 L117 84 L118 111 L92 112 Z', '#ffe9a8') +
        cut('M70 130 L102 130 L102 176 L70 176 Z', '#38241a') +
        dot(156, 84, 22, '#f2b61f') +
        dot(156, 84, 9, '#ffc163') +
        cut('M148 100 L164 100 L164 170 L148 170 Z', '#f2b61f') +
        cut('M160 146 L182 146 L182 166 L160 166 Z', '#f2b61f')
    ],
    boat: [
      '#9fd3f2',
      dot(156, 44, 17, '#f2b61f') +
        cut('M100 40 L142 118 L58 118 Z', '#fffaf0') +
        cut('M100 40 L100 118 L58 118 Z', '#e6dcc8') +
        cut('M28 112 L172 112 L142 152 L58 152 Z', '#d93a2b') +
        cut('M0 146 Q25 132 50 146 T100 146 T150 146 T200 146 L200 200 L0 200 Z', '#2f6fd0') +
        pen('M12 168 Q30 158 48 168 T84 168 M100 184 Q118 174 136 184 T172 184')
    ],
    lantern: [
      '#1b2c5c',
      pen('M0 30 Q100 58 200 26') +
        cut('M62 66 Q100 52 138 66 Q164 104 138 144 Q100 158 62 144 Q36 104 62 66 Z', '#d93a2b') +
        cut('M74 52 L126 52 L126 66 L74 66 Z', '#f2b61f') +
        cut('M76 146 L124 146 L124 158 L76 158 Z', '#f2b61f') +
        pen(
          'M82 70 Q62 104 82 142 M100 68 L100 144 M118 70 Q138 104 118 142 M92 160 L92 184 M100 160 L100 190 M108 160 L108 184'
        ) +
        dot(24, 62, 12, '#ee8a1d') +
        dot(178, 60, 12, '#ee8a1d')
    ],
    radio: [
      '#fbe0a0',
      cut('M34 74 L168 72 L170 158 L32 160 Z', '#2f8f4e') +
        pen('M150 72 L176 24') +
        dot(74, 116, 28, '#fffaf0') +
        dot(74, 116, 10, '#1b2329') +
        cut('M114 90 L156 90 L156 108 L114 108 Z', '#f2b61f') +
        dot(136, 134, 12, '#d93a2b') +
        pen('M136 134 L142 126 M120 99 L150 99 M42 84 L42 150') +
        cut('M46 160 L60 160 L58 170 L48 170 Z', '#6b3f22') +
        cut('M142 160 L156 160 L154 170 L144 170 Z', '#6b3f22')
    ],
    leaf: [
      '#f7efda',
      cut('M48 34 L158 30 L162 172 L44 174 Z', '#ee8a1d') +
        cut('M58 42 L150 40 L153 164 L56 165 Z', '#fffaf0') +
        cut('M104 152 Q56 122 74 84 Q86 60 108 50 Q140 76 138 108 Q134 138 104 152 Z', '#2f8f4e') +
        pen(
          'M106 58 L104 160 M105 84 L88 74 M105 84 L124 78 M105 106 L82 98 M105 106 L130 98 M104 126 L86 120 M104 126 L126 120'
        )
    ],
    planet: [
      '#ffc163',
      cut('M14 128 Q8 108 96 84 Q186 62 188 78 Q192 98 106 122 Q24 144 14 128 Z', '#f2b61f') +
        dot(100, 102, 46, '#16877f') +
        cut('M52 116 Q98 118 146 90 L148 102 Q104 130 56 128 Z', '#f2b61f') +
        pen('M72 84 Q92 72 112 78 M84 140 Q106 142 122 130') +
        dot(38, 42, 8, '#fffaf0') +
        dot(164, 156, 12, '#2f6fd0') +
        dot(160, 34, 5, '#fffaf0')
    ],
    lemon: [
      '#8fd0b4',
      cut('M22 108 Q34 62 88 58 Q136 56 156 92 L176 102 L158 118 Q138 158 88 156 Q34 154 22 108 Z', '#f2c81f') +
        dot(92, 107, 38, '#fff3b0') +
        pen('M92 72 L92 142 M58 107 L126 107 M68 83 L116 131 M116 83 L68 131') +
        cut('M112 56 Q126 22 166 30 Q156 60 112 56 Z', '#2f8f4e') +
        pen('M118 52 Q138 42 158 34')
    ]
  };
  const picture = p =>
    p.image
      ? `<img src="${esc(p.image)}" alt="${esc(p.title)}">`
      : `<svg viewBox="0 0 200 200" role="img" aria-label="${esc(p.title)}">
        <rect width="200" height="200" fill="${(ART[p.art] || ART.boat)[0]}"/>
        ${(ART[p.art] || ART.boat)[1]}
      </svg>`;

  const books = ['#f2b61f', '#2f6fd0', '#fffaf0', '#2f8f4e', '#ee8a1d', '#ee8a1d'];
  $('#shelf').innerHTML =
    [
      [282, 1],
      [408, 2]
    ]
      .map(([y, s]) => {
        let x = 70,
          h = `<path class="cut" d="M66 ${y} L224 ${y} L224 ${y + 112} L66 ${y + 112} Z" fill="#38241a"/>`;
        for (let i = 0; x < (s === 1 ? 156 : 200); i++) {
          const w = 15 + ((i * 7 + s * 5) % 11),
            t = 66 + ((i * 17 + s * 23) % 34);
          h += cut(
            `M${x} ${y + 110 - t} L${x + w} ${y + 110 - t} L${x + w} ${y + 110} L${x} ${y + 110} Z`,
            books[(i + s * 2) % 6]
          );
          x += w + 2;
        }
        return h;
      })
      .join('') +
    dot(196, 372, 20, '#9fd3f2') +
    pen('M180 366 Q196 358 212 368 M190 354 Q202 372 192 390');

  const person = `<rect width="320" height="400" fill="#f2b61f"/>
${cut('M0 300 L320 290 L320 400 L0 400 Z', '#ee8a1d')}${dot(254, 78, 34, '#fffaf0')}
${cut('M46 400 Q50 292 122 276 L200 276 Q272 292 276 400 Z', '#2f8f4e')}${cut('M136 238 L186 238 L190 284 Q162 308 132 284 Z', '#a3613c')}
${cut('M98 168 Q98 96 161 94 Q224 96 224 168 Q222 256 161 260 Q100 256 98 168 Z', '#b8724a')}
${cut('M88 176 Q72 74 160 66 Q250 72 234 176 Q224 126 190 124 Q150 136 116 122 Q96 138 88 176 Z', '#1b2329')}
${pen('M124 180 Q134 188 144 180 M178 180 Q188 188 198 180 M161 184 L155 208 L165 209 M140 228 Q161 244 182 228 M96 322 L96 392 M226 322 L226 392 M130 300 Q161 326 192 300')}`;
  $('#portrait').innerHTML = SITE.photo
    ? `<img src="${esc(SITE.photo)}" alt="${esc(SITE.name)}">`
    : `<svg viewBox="0 0 320 400" role="img" aria-label="Cut-paper portrait">${person}</svg>`;

  /* ---------- words ---------- */
  $('#welcome').textContent = SITE.welcome;
  $('#what').textContent = SITE.what;
  $('#hello').textContent = SITE.contact;
  $('#foot').innerHTML = `<p>${esc(SITE.bye)}</p><a href="#privacy">privacy</a>`;
  $('#bio').innerHTML = SITE.about.map(t => `<p>${esc(t)}</p>`).join('');
  const ICON = {
    resume:
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 2.500 L15 2.500 L19.500 7 L19.500 21.500 L5 21.500 Z M8.500 11 L16 11 M8.500 14.500 L16 14.500 M8.500 18 L13 18"/></svg>',
    mail: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 5 L21 5 L21 19 L3 19 Z M3 6 L12 13 L21 6"/></svg>',
    linkedin:
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 3 L21 3 L21 21 L3 21 Z M8 11 L8 17 M8 7.4 L8 7.5 M12 17 L12 11 M12 13.5 Q12.5 11 14.5 11 Q17 11 17 14 L17 17"/></svg>',
    github:
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 21 L9 17.5 Q4.500 16.500 4.500 11.500 Q4.500 9.500 5.700 8 Q5.200 6 6 4 Q8 4 9.600 5.300 Q12 4.700 14.400 5.300 Q16 4 18 4 Q18.800 6 18.300 8 Q19.500 9.500 19.500 11.500 Q19.500 16.500 15 17.500 L15 21 M9 19.500 Q6 20.300 4 17.500"/></svg>'
  };
  $('#links').innerHTML =
    SITE.links
      .map(
        l =>
          `<a href="${esc(l.url + (l.subject ? '?subject=' + encodeURIComponent(l.subject) : ''))}">${ICON[l.label] || ''}${esc(l.label)}</a>`
      )
      .join('') + (SITE.resume ? `<a href="#resume">${ICON.resume}resume</a>` : '');
  const cards = list =>
    list
      .map(
        (p, i) =>
          `<a class="card" href="#${esc(p.id)}" style="--r:${[-2, 1.5, -1, 2, -1.5, 1][i % 6]}deg">
          <div>${picture(p)}</div>
          <p><b>${esc(p.title)}</b><span>${esc(p.when || p.kind)}</span></p></a>`
      )
      .join('');
  const jobs = list =>
    list
      .map(
        (
          p,
          i
        ) => `<article><a class="card" href="#${esc(p.id)}" aria-label="${esc(p.title)}" style="--r:${i % 2 ? 1.5 : -2}deg">
          <div>${picture(p)}</div></a>
  <div>
    <h3>${esc(p.title)}</h3>
    <p>${esc(p.where)}</p>
    <p class="at">${esc(p.when)}</p>
    <p>${esc(p.intro)}</p><a class="more" href="#${esc(p.id)}">what i did there</a></div></article>`
      )
      .join('');
  $('#cards').innerHTML = cards(SITE.projects);
  $('#jobs').innerHTML = jobs(SITE.work);
  $('#steps').innerHTML = cards(SITE.studies);
  const spines = [
    ['#f2b61f', '#1b2329'],
    ['#2459ad', '#fff'],
    ['#fffaf0', '#1b2329'],
    ['#1f7040', '#fff'],
    ['#ffb347', '#1b2329'],
    ['#ee8a1d', '#1b2329'],
    ['#9fd3f2', '#1b2329']
  ];
  let bk = 0;
  $('#books').innerHTML = SITE.skills
    .map(
      s =>
        `<div class="shelf"><h3>${esc(s.shelf)}</h3><ul>${s.books
          .map(b => {
            const [bg, fg] = spines[bk % 7],
              i = bk++;
            return `<li style="background:${bg};color:${fg};--h:${130 + ((i * 37) % 36)}px;--w:${42 + ((i * 5) % 13)}px">${esc(b)}</li>`;
          })
          .join('')}</ul></div>`
    )
    .join('');

  /* ---------- the view: Dresden, on the far side of the window ---------- */
  const lit = d => `<path class="lit" d="${d}"/>`;
  const arch = (x, y, w, h) =>
    `M${x} ${y} L${x} ${y - h + w / 2} Q${x} ${y - h} ${x + w / 2} ${y - h} Q${x + w} ${y - h} ${x + w} ${y - h + w / 2} L${x + w} ${y} Z`;
  const house = (x, w, y, wall, roof) =>
    cut(`M${x} 770 L${x} ${y} L${x + w} ${y} L${x + w} 770 Z`, wall) +
    cut(`M${x - 6} ${y} L${x + 14} ${y - 38} L${x + w - 14} ${y - 38} L${x + w + 6} ${y} Z`, roof) +
    lit(
      [0, 1, 2]
        .flatMap(r =>
          [...Array(Math.floor(w / 28)).keys()].map(c => `M${x + 11 + c * 28} ${y + 14 + r * 34} h13 v19 h-13 Z`)
        )
        .filter((_, n) => 770 > y + 14 + Math.floor(n / Math.floor(w / 28)) * 34 + 24)
        .join(' ')
    );
  $('#scene svg').innerHTML =
    `<rect id="dsky" y="-40" width="1160" height="1440"/><circle id="dsun" cx="800" cy="452" r="42"/>
<g id="clouds" fill="#fffaf0">
  <path d="M300 470 Q306 440 340 446 Q356 418 390 434 Q424 426 430 458 Q452 462 446 480 L304 482 Q290 480 300 470 Z"/>
  <path d="M880 560 Q886 538 912 542 Q930 520 956 536 Q984 532 986 556 Q1004 562 998 574 L884 576 Q872 570 880 560 Z"/>
</g>
<path id="stars" d="M290 420 h.1 M400 370 h.1 M455 500 h.1 M330 520 h.1 M690 380 h.1 M720 520 h.1 M880 400 h.1 M900 510 h.1 M150 440 h.1 M1010 430 h.1 M210 560 h.1 M560 350 h.1"/>
${cut('M-20 780 L-20 690 Q120 640 280 676 Q460 640 640 668 Q860 630 1000 672 Q1100 650 1180 690 L1180 780 Z', '#2f8f4e')}
${house(-14, 86, 664, '#e8c98a', '#b8452f')}
${cut('M84 770 L84 668 Q170 628 256 668 L256 770 Z', '#d9b27a')}
${cut('M112 660 L112 634 Q170 606 228 634 L228 660 Q170 632 112 660 Z', '#5fae92')}
${lit([100, 126, 152, 178, 204, 230].map(x => arch(x - 4, 752, 17, 52)).join(' '))}
${cut('M286 770 L286 610 L326 610 L326 770 Z', '#c99a5b')}
${cut('M280 612 L290 584 L322 584 L332 612 Z', '#5fae92')}
${cut('M296 584 Q290 556 303 544 L304 478 L309 478 L310 544 Q322 556 316 584 Z', '#5fae92')}
${lit(arch(299, 660, 14, 30) + arch(299, 720, 14, 30))}
${house(334, 92, 676, '#f3e2bd', '#b8452f')}${house(716, 76, 684, '#e8c98a', '#b8452f')}
${cut('M800 770 L800 668 L920 668 L920 770 Z', '#d9b27a')}
${cut('M818 668 Q822 610 860 594 Q898 610 902 668 Z', '#4f93c4')}
${pen('M860 596 L860 666 M842 606 L836 666 M878 606 L884 666')}
${cut('M856 594 L856 566 L864 566 L864 594 Z', '#f2b61f')}
${lit([812, 838, 864, 890].map(x => arch(x, 750, 17, 48)).join(' '))}
${house(932, 96, 670, '#f3e2bd', '#7a4a2b')}${house(1040, 130, 690, '#e8c98a', '#b8452f')}
${cut('M446 772 L446 622 L714 622 L714 772 Z', '#dcb87f')}
${cut('M440 624 L440 548 L482 548 L482 624 Z', '#cfa568')}
${cut('M678 624 L678 548 L720 548 L720 624 Z', '#cfa568')}
${cut('M438 550 Q440 524 461 512 Q482 524 484 550 Z', '#b98d52')}
${cut('M676 550 Q678 524 699 512 Q720 524 722 550 Z', '#b98d52')}
${cut('M484 624 Q474 566 512 516 Q540 486 546 452 L614 452 Q620 486 648 516 Q686 566 676 624 Z', '#dcb87f')}
${cut('M552 452 L552 412 L608 412 L608 452 Z', '#cfa568')}
${cut('M548 414 Q554 384 580 376 Q606 384 612 414 Z', '#b98d52')}
<path d="M580 378 L580 344 M570 356 L590 356" stroke="#f2b61f" stroke-width="5" stroke-linecap="round" fill="none"/>
${cut('M520 624 L580 584 L640 624 Z', '#cfa568')}
<path fill="#5a4636" d="M456 640 h20 v14 h-20 Z M690 700 h18 v16 h-18 Z M470 730 h22 v13 h-22 Z M530 540 h20 v13 h-20 Z M618 574 h22 v13 h-22 Z M600 490 h15 v11 h-15 Z M664 650 h20 v12 h-20 Z M446 580 h14 v12 h-14 Z M704 590 h12 v14 h-12 Z M500 590 h16 v11 h-16 Z"/>
${lit(arch(562, 772, 36, 108) + arch(506, 744, 28, 82) + arch(626, 744, 28, 82) + arch(560, 446, 12, 26) + arch(588, 446, 12, 26) + arch(454, 606, 14, 36) + arch(692, 606, 14, 36) + 'M570 556 q10 -16 20 0 q-10 12 -20 0 Z')}
${pen('M520 610 Q518 560 548 520 M640 610 Q642 560 612 520 M580 540 L580 470')}
${cut('M-20 764 L1180 762 L1180 808 L-20 810 Z', '#b98d52')}${pen('M-10 778 L1170 776')}
<rect id="river" x="-10" y="800" width="1180" height="620"/>
${pen('M60 880 Q90 870 120 880 T180 880 M250 905 Q280 895 310 905 T370 905 M800 915 Q830 905 860 915 T920 915 M900 960 Q930 950 960 960 T1020 960 M120 1010 Q150 1000 180 1010 T240 1010 M280 1050 Q310 1040 340 1050 T400 1050 M740 1040 Q770 1030 800 1040 T860 1040')}
${cut('M-20 846 L-20 792 L420 798 L440 812 L440 856 L418 856 Q412 822 376 822 Q340 822 334 856 L306 856 Q300 820 262 820 Q224 820 218 856 L190 856 Q184 818 144 818 Q104 818 98 856 L70 856 Q62 818 24 818 Q-10 818 -20 846 Z', '#d9b27a')}
<g id="boat">
  ${cut('M660 836 L884 832 L862 866 L684 868 Z', '#fffaf0')}
  <g id="deck">
    ${cut('M700 836 L700 808 L840 806 L840 834 Z', '#f7f1e3')}
  </g>
  ${cut('M744 808 L744 776 L762 776 L762 808 Z', '#1b2329')}
  ${cut('M744 788 L744 780 L762 780 L762 788 Z', '#d93a2b')}
  ${lit('M712 816 h12 v10 h-12 Z M734 816 h12 v10 h-12 Z M770 815 h12 v10 h-12 Z M792 815 h12 v10 h-12 Z M814 815 h12 v10 h-12 Z')}
  <path d="M676 852 L872 849" stroke="#2f8f4e" stroke-width="5"/>
  <g id="smoke" fill="#fffaf0">
    <circle cx="752" cy="762" r="8"/>
    <circle cx="742" cy="742" r="11"/>
    <circle cx="726" cy="722" r="14"/>
  </g>
</g>
<ellipse id="splash" cx="770" cy="884" rx="80" ry="10" fill="none" stroke="#fffaf0" stroke-width="2.500"/>`;
  $('#now').textContent = SITE.place.now;
  $('#city').textContent = SITE.place.city;
  $('#mine').textContent = SITE.place.time;
  snip(document);
  $('#view').hidden = $('#dial').hidden = true;

  /* ---------- lamp and portrait ---------- */
  const press = (el, fn) => {
    el.addEventListener('click', fn);
    el.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        fn();
      }
    });
  };
  const lamp = $('.lamp');
  let night = root.classList.contains('night');
  lamp.setAttribute('aria-pressed', night);
  function lights() {
    night = !night;
    const set = () => {
      root.classList.toggle('night', night);
      lamp.setAttribute('aria-pressed', night);
    };
    try {
      localStorage.setItem('lights', night ? 'off' : 'on');
    } catch {
      /* private window: just don't remember it */
    }
    if (!document.startViewTransition || matchMedia('(prefers-reduced-motion:reduce)').matches) return set();
    // the change starts at the lamp, or mid-screen when the lamp is out of sight
    const r = lamp.getBoundingClientRect(),
      seen = r.width && r.bottom > 0 && r.top < innerHeight;
    const x = seen ? r.x + r.width / 2 : innerWidth / 2,
      y = seen ? r.y + r.height * 0.2 : innerHeight / 2;
    root.style.setProperty('--lx', x + 'px');
    root.style.setProperty('--ly', y + 'px');
    root.style.setProperty('--lr', Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y)) + 'px');
    root.classList.add('flip');
    document.startViewTransition(set).finished.finally(() => root.classList.remove('flip'));
  }
  press(lamp, lights);

  /* ---------- terminal ---------- */
  const out = $('#out'),
    cmd = $('#cmd'),
    typed = [];
  let back = 0;
  const say = (t, cls) => {
    const d = document.createElement('div');
    if (cls) d.className = cls;
    d.textContent = t;
    out.append(d);
  };
  const mail = SITE.links.map(l => `${l.label}: ${l.url.replace('mailto:', '')}`).join('\n');
  const dated = list =>
    list
      .map(local)
      .map(s => `${s.when}\n  ${s.title}, ${s.where}`)
      .join('\n');
  const CMDS = {
    help: () =>
      tr('try: ') +
      'whoami, ls projects, open vanity, skills, experience, education, resume, contact, where, lights, cat, clear',
    whoami: () => `${SITE.name}, ${tr(SITE.what)}`,
    ls: () =>
      SITE.projects.map(p => `${p.id.padEnd(12)}${local(p).title}`).join('\n') +
      '\n\n' +
      tr('open one with: ') +
      'open ' +
      SITE.projects[0].id,
    open: a => {
      const p = [...SITE.projects, ...SITE.work, ...SITE.studies].find(p => p.id === a || p.title.toLowerCase() === a);
      if (!p) return tr('which one? ') + [...SITE.projects, ...SITE.work, ...SITE.studies].map(p => p.id).join(', ');
      location.hash = p.id;
      return tr('opening ') + local(p).title;
    },
    skills: () => SITE.skills.map(s => `${tr(s.shelf)}: ${s.books.join(', ')}`).join('\n'),
    experience: () => dated(SITE.work),
    education: () => dated(SITE.studies),
    contact: () => mail,
    resume: () => {
      if (!SITE.resume) return tr('no resume here yet');
      location.hash = 'resume';
      return tr('opening the resume');
    },
    lights: () => {
      lights();
      return tr(night ? 'lights off' : 'lights on');
    },
    where: () => {
      location.hash = VIEW;
      return tr(SITE.place.now) + ': ' + tr(SITE.place.city);
    },
    cat: () => ' /\\_/\\\n( -.- )  zzz\n > ^ <',
    sudo: () => tr('nice try. tea is a better way in:') + '\n' + mail
  };
  CMDS.projects = CMDS.ls;
  CMDS.cv = CMDS.resume;
  function run(line) {
    line = line.trim();
    if (!line) return;
    typed.push(line);
    back = typed.length;
    const [c, ...rest] = line.toLowerCase().split(/\s+/);
    if (c === 'clear') {
      out.textContent = '';
      return;
    }
    say('$ ' + line, 'you');
    say(Object.hasOwn(CMDS, c) ? CMDS[c](rest.join(' ')) : `${c}: ${tr('command not found. try help')}`);
    $('#screen').scrollTop = 1e6;
  }
  $('#ask').addEventListener('submit', e => {
    e.preventDefault();
    run(cmd.value);
    cmd.value = '';
  });
  cmd.addEventListener('keydown', e => {
    const step = { ArrowUp: -1, ArrowDown: 1 }[e.key];
    if (!step) return;
    e.preventDefault();
    back = Math.max(0, Math.min(typed.length, back + step));
    cmd.value = typed[back] || '';
  });
  $('#keys').innerHTML = ['whoami', 'ls projects', 'skills', 'experience', 'education', 'cat', 'lights']
    .map(k => `<button type="button">${k}</button>`)
    .join('');
  $('#keys').addEventListener('click', e => {
    if (e.target.matches('button')) run(e.target.textContent);
  });
  const greet = () => {
    out.textContent = '';
    run('whoami');
    say(CMDS.help());
    $('#screen').scrollTop = 1e6;
    typed.length = back = 0;
  };
  greet();
  const greetAgain = () => {
    if (out.children.length < 4 && !typed.length) greet();
  };
  addEventListener('lang', greetAgain);

  /* ---------- tea: drag the kettle to the cup, or just press it ---------- */
  const tea = $('#tea'),
    kettle = $('#kettle'),
    rest = [440, 274];
  let cups = 0,
    busy = false,
    grab = null,
    moved = false;
  const place = (x, y, r = 0) => (kettle.style.transform = `translate(${x}px,${y}px) rotate(${r}deg)`);
  const show = () => {
    $('#level').style.transform = `translateY(${80 - cups * 25}px)`;
    tea.classList.toggle('full', cups === 3);
    $('#teaLine').textContent = tr(['pour us some tea', 'a little more', 'nearly there', 'perfect. let’s talk'][cups]);
  };
  function pour() {
    if (busy) return;
    if (cups === 3) {
      place(...rest);
      return;
    }
    busy = true;
    place(290, 184, -32);
    setTimeout(() => {
      tea.classList.add('pouring');
      cups++;
      show();
    }, 550);
    setTimeout(() => {
      tea.classList.remove('pouring');
      place(...rest);
      busy = false;
    }, 1500);
  }
  const at = e => new DOMPoint(e.clientX, e.clientY).matrixTransform(tea.getScreenCTM().inverse());
  kettle.addEventListener('pointerdown', e => {
    if (busy) return;
    const p = at(e);
    grab = [p.x - rest[0], p.y - rest[1], p.x, p.y];
    moved = false;
    kettle.setPointerCapture(e.pointerId);
  });
  kettle.addEventListener('pointermove', e => {
    if (!grab) return;
    const p = at(e);
    if (Math.hypot(p.x - grab[2], p.y - grab[3]) > 6) moved = true;
    if (moved) {
      kettle.classList.add('held');
      place(p.x - grab[0], p.y - grab[1], -8);
    }
  });
  const drop = e => {
    if (!grab) return;
    const x = at(e).x - grab[0];
    grab = null;
    kettle.classList.remove('held');
    e.type === 'pointerup' && (!moved || x < 350) ? pour() : place(...rest);
  };
  kettle.addEventListener('pointerup', drop);
  kettle.addEventListener('pointercancel', drop);
  kettle.addEventListener('keydown', e => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      pour();
    }
  });
  press($('#cup'), () => {
    if (!busy) {
      cups = 0;
      show();
    }
  });

  /* ---------- project pages, one per #id ---------- */
  const dark = c => {
    const n = parseInt(c.slice(1), 16);
    return ((n >> 16) * 299 + ((n >> 8) & 255) * 587 + (n & 255) * 114) / 1000 < 140;
  };
  $('#project').lang = 'en'; // these pages are not translated yet
  const named = () => {
    const id = decodeURIComponent(location.hash.slice(1)),
      p = [...SITE.projects, ...SITE.work, ...SITE.studies].find(p => p.id === id);
    const on = p
      ? p.name || p.title
      : id === 'resume' && SITE.resume
        ? 'Resume'
        : id === 'privacy'
          ? 'Privacy'
          : { [VIEW]: tr('Where I am'), [TIME]: tr('My time') }['#' + id];
    document.title = (on ? on + ' | ' : '') + SITE.name;
  };
  function route() {
    const id = decodeURIComponent(location.hash.slice(1)),
      life = [...SITE.work, ...SITE.studies],
      list = life.some(p => p.id === id) ? life : SITE.projects,
      i = list.findIndex(p => p.id === id),
      p = list[i];
    const cv = id === 'resume' && SITE.resume,
      legal = id === 'privacy',
      page = !!(p || cv || legal);
    named();
    const was = $('#main').hidden;
    $('#main').hidden = page;
    $('#project').hidden = !page;
    document.body.classList.toggle('reading', page);
    if (legal) {
      const parts = SITE.privacy.parts.map(([h, t]) => `<h2>${esc(h)}</h2><p>${t}</p>`).join('');
      $('#project').innerHTML = `<div class="legal">
        <h1>privacy</h1>
        ${parts}
        <p class="at">Last changed: ${esc(SITE.privacy.updated)}</p>
        <a class="backto" href="#home">back to the room</a><i class="bed"></i>
      </div>`;
      const mail = $('#links a[href^="mailto:"]');
      document.querySelectorAll('.legal a[href="mail"]').forEach(a => {
        a.href = mail.href;
      });
      scrollTo({ top: 0, behavior: 'instant' });
      return;
    }
    if (cv) {
      const sheet = (src, n) => {
        const label = `Resume, page ${n + 1}`;
        const alt = `${esc(SITE.name)}'s resume, page ${n + 1}. The same details are on this site under projects, studies and skills.`;
        return `<div class="sheet" tabindex="0" role="group" aria-label="${label}"><img src="${esc(src)}" alt="${alt}"></div>`;
      };
      $('#project').innerHTML = `<div class="cv">
        <div class="cvbar">
          <h1>resume</h1>
          <a class="get" href="${esc(cv.file)}" download><svg viewBox="0 0 24 24" width="22" aria-hidden="true">
            <path d="M12 3 L12 15 M6.500 10 L12 15.500 L17.500 10 M4 20 L20 20"/>
          </svg>download</a>
        </div>
        <p class="tap">Tap the page to zoom in or out.</p>
        ${cv.pages.map(sheet).join('')}
        <a class="backto" href="#contact">back to contact</a>
      </div>`;
      document.querySelectorAll('.sheet').forEach(s => {
        s.onclick = () => s.classList.toggle('zoom');
        s.onkeydown = e => {
          if (e.key === 'Enter') s.onclick();
        };
      });
      scrollTo({ top: 0, behavior: 'instant' });
      return;
    }
    if (!p) {
      if (was)
        document
          .getElementById(id && ![VIEW, TIME].includes('#' + id) ? id : 'home')
          ?.scrollIntoView({ behavior: 'instant' });
      return;
    }
    const next = list[(i + 1) % list.length];
    document.body.style.setProperty('--p', p.color);
    document.body.style.setProperty('--t', dark(p.color) ? '#fff' : '#1b2329');
    const when = p.when ? `<p class="at">${esc(p.when)}</p><p class="at">${esc(p.where)}</p>` : '';
    const links = [
      [p.site, 'visit website'],
      [p.code, 'view code'],
      [p.demo, 'try the demo server']
    ]
      .filter(([url]) => url)
      .map(([url, text]) => `<p><a class="more" href="${esc(url)}" target="_blank" rel="noopener">${text}</a></p>`)
      .join('');
    const grade = p.grade ? `<p><b>${esc(p.grade)}</b></p>` : '';
    const did = p.learned ? '' : `<ul>${p.did.map(d => `<li>${esc(d)}</li>`).join('')}</ul>`;
    const story = p.story.map(t => `<p>${esc(t)}</p>`).join('');
    const course = ([c, t]) => `<div><dt>${esc(c)}</dt><dd>${esc(t)}</dd></div>`;
    const learned = p.learned ? `<h2>what i learned</h2><dl>${p.learned.map(course).join('')}</dl>` : '';
    const steps = p.steps ? `<ol class="flow">${p.steps.map(x => `<li>${esc(x)}</li>`).join('')}</ol>` : '';
    const photo = g => `<img src="${esc(g)}" alt="${esc(p.title)}" loading="lazy">`;
    const gallery = p.gallery ? `<div class="gal">${p.gallery.map(photo).join('')}</div>` : '';
    const back =
      list === SITE.projects
        ? '<a href="#projects">all projects</a>'
        : SITE.work.includes(p)
          ? '<a href="#work">work experience</a>'
          : '<a href="#studies">studies</a>';
    $('#project').innerHTML = `<div class="top">
      <div>
        <div>
          <h1>${esc(p.name || p.title)}</h1>
          <p>${esc(p.intro)}</p>
        </div>
        <div class="big">${picture(p)}</div>
      </div>
    </div>
    <div class="body">
      <div><h2>${esc(p.kind)}</h2>${when}${links}${grade}${did}</div>
      <div>${story}${learned}</div>
      ${steps}${gallery}
    </div>
    <div class="go">${back}<a href="#${esc(next.id)}">next: <b>${esc(next.title)}</b></a></div>`;
    snip($('#project'));
    scrollTo({ top: 0, behavior: 'instant' });
  }
  /* ---------- the trip: fly through the window and back. Its address is #dresden, so the back button works ---------- */
  const view = $('#view'),
    scene = $('#scene'),
    home = $('#home'),
    pane = $('#sky'),
    VIEW = '#dresden';
  let away = false,
    told = false,
    flying = false;
  async function fly() {
    const go = location.hash === VIEW;
    if (flying || go === away || (go && told)) return;
    flying = true;
    root.classList.add('flying');
    root.classList.remove('landed');
    if (go) {
      opener = document.activeElement;
      scrollTo({ top: 0, behavior: 'instant' });
    }
    view.hidden = false;
    // the scene is fixed behind the window pane, at the size it will have once the pane fills the screen
    const p = pane.getBoundingClientRect(),
      h = home.getBoundingClientRect(),
      s = Math.max(innerWidth / p.width, innerHeight / p.height) * 1.03;
    const cx = p.x + p.width / 2,
      cy = p.y + p.height / 2,
      dx = innerWidth / 2 - cx,
      dy = innerHeight / 2 - cy;
    scene.style.setProperty('--w', p.width * s + 'px');
    scene.style.setProperty('--h', p.height * s + 'px');
    scene.style.setProperty('--bar', p.width * s * 0.069 + 'px');
    home.style.transformOrigin = `${cx - h.x}px ${cy - h.y}px`;
    if (!matchMedia('(prefers-reduced-motion:reduce)').matches) {
      const o = {
        duration: go ? 1500 : 1150,
        easing: 'cubic-bezier(.65,0,.2,1)',
        fill: 'both',
        direction: go ? 'normal' : 'reverse'
      };
      const all = [
        home.animate({ transform: ['none', `translate(${dx}px,${dy}px) scale(${s})`] }, o),
        scene.animate({ transform: [`translate(${-dx}px,${-dy}px) scale(${1 / s})`, 'none'] }, o),
        scene.animate([{ opacity: 0 }, { opacity: 1, offset: 0.12 }, { opacity: 1 }], o),
        scene.querySelector('i').animate([{ opacity: 1 }, { opacity: 1, offset: 0.6 }, { opacity: 0 }], o)
      ];
      await Promise.all(all.map(a => a.finished));
      all.forEach(a => a.cancel());
    }
    away = go;
    flying = false;
    root.classList.toggle('landed', go);
    root.classList.toggle('flying', go);
    $('#main').inert = $('header').inert = go;
    view.hidden = !go;
    if (go) $('#inside').focus({ preventScroll: true });
    else (opener?.isConnected && opener !== document.body ? opener : $('#window')).focus({ preventScroll: true });
    dispatchEvent(new Event('landed'));
    fly();
    tell();
  }
  let opener = null;
  press($('#window'), () => (location.hash = VIEW));
  const goInside = () => goHome();
  $('#inside').addEventListener('click', goInside);
  addEventListener('keydown', e => {
    if (e.key === 'Escape' && away && !document.body.classList.contains('chatting')) goInside();
  });
  addEventListener('resize', () => {
    if (!away || flying) return;
    const s = Math.max(innerWidth / 116, innerHeight / 140) * 1.03;
    scene.style.setProperty('--w', 116 * s + 'px');
    scene.style.setProperty('--h', 140 * s + 'px');
  });

  /* ---------- the clock: Hassan's time, on the wall and big at #time. It follows day and night in Dresden, not the lamp ---------- */
  const dial = $('#dial'),
    TIME = '#time';
  function tick() {
    const now = new Date(),
      p = Object.fromEntries(
        new Intl.DateTimeFormat('en-GB', {
          timeZone: SITE.place.zone,
          month: 'numeric',
          day: 'numeric',
          hour: '2-digit',
          minute: '2-digit',
          hourCycle: 'h23',
          timeZoneName: 'longOffset'
        })
          .formatToParts(now)
          .map(x => [x.type, x.value])
      );
    const h = +p.hour,
      m = +p.minute,
      summer = /2/.test(p.timeZoneName);
    // roughly how long the sun is up in Dresden: about 8 hours in december, 16 in june, around midday
    const half = 6.2 + 2.1 * Math.cos((((p.month - 6) * 30.4 + +p.day - 21) / 365) * 2 * Math.PI),
      noon = summer ? 13.1 : 12.1;
    root.classList.toggle('late', Math.abs(h + m / 60 - noon) > half);
    $('#clock').textContent = `${p.hour}:${p.minute}`;
    document.querySelectorAll('.hour').forEach(e => e.setAttribute('transform', `rotate(${(h % 12) * 30 + m / 2})`));
    document.querySelectorAll('.min').forEach(e => e.setAttribute('transform', `rotate(${m * 6})`));
  }
  setInterval(tick, 5000);
  tick();
  // fly into the clock: the small one grows into the big one, and its sky spreads out from behind it
  async function tell() {
    const go = location.hash === TIME;
    if (flying || go === told || (go && away)) return;
    flying = true;
    root.classList.add('telling');
    root.classList.remove('told');
    if (go) {
      opener = document.activeElement;
      scrollTo({ top: 0, behavior: 'instant' });
    }
    dial.hidden = false;
    tick();
    if (!matchMedia('(prefers-reduced-motion:reduce)').matches) {
      const a = $('#watch .face').getBoundingClientRect(),
        b = $('#big .face').getBoundingClientRect(),
        h = home.getBoundingClientRect(),
        s = b.width / a.width;
      const ax = a.x + a.width / 2,
        ay = a.y + a.height / 2,
        bx = b.x + b.width / 2,
        by = b.y + b.height / 2;
      const o = {
        duration: go ? 1500 : 1150,
        easing: 'cubic-bezier(.65,0,.2,1)',
        fill: 'both',
        direction: go ? 'normal' : 'reverse'
      };
      home.style.transformOrigin = `${ax - h.x}px ${ay - h.y}px`;
      dial.style.transformOrigin = '0 0';
      const all = [
        home.animate({ transform: ['none', `translate(${bx - ax}px,${by - ay}px) scale(${s})`] }, o),
        dial.animate(
          {
            transform: [`translate(${ax - bx / s}px,${ay - by / s}px) scale(${1 / s})`, 'none'],
            clipPath: [
              `circle(${b.width * 0.62}px at ${bx}px ${by}px)`,
              `circle(${Math.hypot(Math.max(bx, innerWidth - bx), Math.max(by, innerHeight - by)) + 4}px at ${bx}px ${by}px)`
            ]
          },
          o
        )
      ];
      await Promise.all(all.map(x => x.finished));
      all.forEach(x => x.cancel());
    }
    told = go;
    flying = false;
    root.classList.toggle('told', go);
    root.classList.toggle('telling', go);
    $('#main').inert = $('header').inert = go;
    dial.hidden = !go;
    if (go) $('#shut').focus({ preventScroll: true });
    else (opener?.isConnected && opener !== document.body ? opener : $('#watch')).focus({ preventScroll: true });
    dispatchEvent(new Event('landed'));
    fly();
    tell();
  }
  press($('#watch'), () => (location.hash = TIME));
  $('#shut').addEventListener('click', goInside);
  addEventListener('keydown', e => {
    if (e.key === 'Escape' && told) goInside();
  });

  /* ---------- the first page has the plain address, without #home. Old links with #home still work ---------- */
  const plain = () => location.pathname + location.search;
  function goHome() {
    const reading = $('#main').hidden;
    if (location.hash) {
      history.pushState(null, '', plain());
      dispatchEvent(new Event('hashchange'));
    }
    if (!reading) home.scrollIntoView(); // from a sub page, route() has already done it
  }
  document.addEventListener('click', e => {
    if (
      e.defaultPrevented ||
      e.button ||
      e.ctrlKey ||
      e.metaKey ||
      e.shiftKey ||
      e.altKey ||
      !e.target.closest?.('a[href="#home"]')
    )
      return;
    e.preventDefault();
    goHome();
  });
  const tidy = () => {
    if (location.hash === '#home') history.replaceState(null, '', plain());
  };

  addEventListener('hashchange', () => {
    tidy();
    route();
    fly();
    tell();
  });
  tidy();
  route();
  fly();
  tell();

  /* ---------- the signpost next to the house shows the language you can switch to. Its board swings around the post, and the words on the page turn over in a wave that starts there ---------- */
  const sign = $('#lang');
  const hang = de => {
    sign.classList.toggle('de', de);
    sign.lang = de ? 'en' : 'de';
    sign.querySelector('text').textContent = sign.lang;
    sign.setAttribute('aria-label', de ? 'en: switch to English' : 'de: auf Deutsch wechseln');
  };
  hang(false);
  addEventListener('lang', () => {
    hang(inGerman);
    named();
    document.querySelectorAll('#links a[href^="mailto:"],.legal a[href^="mailto:"]').forEach(a => {
      const l = SITE.links.find(l => a.href.startsWith(l.url));
      if (l?.subject) a.href = l.url + '?subject=' + encodeURIComponent(inGerman ? GERMAN.site.subject : l.subject);
    });
  });
  const wordy =
    '#room text,#welcome,#what,nav a,main h2,.card p,#jobs h3,#jobs article>div>p,.more,.shelf h3,#bio p,#hello,#links a,#out,#foot p,#foot a,.says i';
  let turning = false;
  async function turn() {
    if (turning) return;
    turning = true;
    const to = !inGerman;
    try {
      localStorage.setItem('lang', to ? 'de' : 'en');
    } catch {
      /* private window: just don't remember it */
    }
    try {
      const u = new URL(location.href);
      if (u.searchParams.has('lang')) {
        u.searchParams.delete('lang');
        history.replaceState(history.state, '', u);
      }
    } catch {
      /* some previews don't allow it */
    }
    if (matchMedia('(prefers-reduced-motion:reduce)').matches) {
      speak(to);
      turning = false;
      return;
    }
    const from = sign.getBoundingClientRect(),
      far = Math.hypot(innerWidth, innerHeight);
    // half a turn until only the edge is visible, then the other side comes round and swings until it is still
    const board = sign.querySelector('.board'),
      at = x => ({ transform: `scaleX(${x})` });
    board.animate([at(1), at(0)], { duration: 200, easing: 'cubic-bezier(.5,0,.9,.6)' }).finished.then(() => {
      hang(to);
      board.animate(
        [
          { ...at(0), easing: 'ease-out' },
          { ...at(1), offset: 0.22 },
          { ...at(0.62), offset: 0.42 },
          { ...at(1), offset: 0.6 },
          { ...at(0.86), offset: 0.78 },
          at(1)
        ],
        { duration: 1300, easing: 'ease-in-out' }
      );
    });
    // german lines can be longer: keep the section you are reading where it is
    const steady = change => {
      const here = [...document.querySelectorAll('main>section')].find(
          s => s.getBoundingClientRect().bottom > innerHeight / 2
        ),
        y = here?.getBoundingClientRect().top;
      change();
      if (here) scrollBy({ top: here.getBoundingClientRect().top - y, behavior: 'instant' });
    };
    // only what is on screen moves. Short lines turn over like a paper tag, long texts fade, because a squashed paragraph looks odd
    const seen = [...document.querySelectorAll(wordy)]
      .map(el => [el, el.getBoundingClientRect()])
      .filter(([, r]) => r.width && r.bottom > 0 && r.top < innerHeight);
    steady(() => choose(to));
    await Promise.all(
      seen.map(async ([el, r]) => {
        const own = getComputedStyle(el).transform,
          base = own === 'none' ? '' : own + ' ',
          long = r.height > 70;
        const flat = { opacity: 1, transform: base || 'none' },
          edge = y => ({ opacity: 0, transform: base + (long ? `translateY(${y}px)` : 'scaleY(.05)') });
        const delay = (Math.hypot(r.x + r.width / 2 - from.x, r.y + r.height / 2 - from.y) / far) * 520;
        const off = el.animate([flat, edge(-6)], {
          duration: 190,
          delay,
          easing: 'cubic-bezier(.5,0,.9,.5)',
          fill: 'both'
        });
        await off.finished;
        el.id === 'out' ? greetAgain() : translate(el);
        const on = el.animate([edge(6), flat], { duration: 380, easing: 'cubic-bezier(.2,.9,.3,1.15)' });
        off.cancel();
        await on.finished;
      })
    );
    steady(() => speak(to)); // and the rest of the page
    dispatchEvent(new Event('landed'));
    turning = false;
  }
  sign.addEventListener('click', turn);

  /* ---------- header: see-through, but the page fades out softly just before it reaches the links ---------- */
  const head = $('header'),
    veil = $('#veil'),
    links = [...document.querySelectorAll('nav a')];
  const under = { projects: '#projects', work: '#work', studies: '#work', contact: '#contact' };
  // the veil copies the plain backgrounds behind it, so there is no edge to see, even where two sections meet
  function tint() {
    const paper = getComputedStyle(document.body).backgroundColor,
      bands = [];
    document.querySelectorAll('main>section,.top,.cv,.legal,.go,#foot').forEach(e => {
      const r = e.getBoundingClientRect(),
        c = getComputedStyle(e).backgroundColor;
      if (r.height && r.bottom > 0 && r.top < veil.offsetHeight && /^rgb\(/.test(c)) bands.push([r.top, r.bottom, c]);
    });
    const at0 = y => (bands.find(b => b[0] <= y && b[1] > y) || [0, 0, paper])[2];
    const cuts = [
      0,
      ...bands.flatMap(b => [b[0], b[1]]).filter(y => y > 0 && y < veil.offsetHeight),
      veil.offsetHeight
    ].sort((a, b) => a - b);
    veil.style.background = `linear-gradient(${cuts
      .slice(1)
      .map((y, i) => `${at0((cuts[i] + y) / 2)} ${cuts[i]}px ${y}px`)
      .join(',')})`;
    veil.style.opacity = Math.min(1, scrollY / 60);
    const [R, G, B] = at0(head.offsetHeight / 2)
      .match(/[\d.]+/g)
      .map(Number);
    head.style.setProperty('--ink', R * 0.3 + G * 0.59 + B * 0.11 < 140 ? '#fff' : '#1b2329');
    const at = document
      .elementsFromPoint(innerWidth / 2, innerHeight / 2)
      .map(x => x.closest('main>section'))
      .find(Boolean);
    links.forEach(l =>
      at && l.getAttribute('href') === under[at.id]
        ? l.setAttribute('aria-current', 'true')
        : l.removeAttribute('aria-current')
    );
  }
  // slides away while you read down, comes back when you scroll up, at the top, and at the end
  let lastY = scrollY;
  addEventListener(
    'scroll',
    () => {
      const y = Math.max(0, scrollY),
        end = document.documentElement.scrollHeight - innerHeight;
      const c = $('#contact').getBoundingClientRect(),
        atContact = c.height && c.top < innerHeight * 0.4;
      if (y < 80 || y > end - 60 || atContact) head.classList.remove('away');
      else if (y > lastY + 6) head.classList.add('away');
      else if (y < lastY - 6) head.classList.remove('away');
      else {
        tint();
        return;
      }
      lastY = y;
      tint();
    },
    { passive: true }
  );
  addEventListener('resize', tint);
  addEventListener('hashchange', tint);
  new MutationObserver(() => {
    tint();
    setTimeout(tint, 450);
  }).observe(root, { attributes: true, attributeFilter: ['class'] });
  tint();
}

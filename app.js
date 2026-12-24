'use strict';
const $ = (id) => document.getElementById(id);
const paths = {
  phone: 'M7 3 4 4q-2 1 0 6a22 22 0 0 0 10 10q5 2 6 0l1-3-5-3-2 2q-4-2-6-6l2-2z',
  home: 'M3 10 12 3l9 7v10H15v-6H9v6H3Z',
  pin: 'M20 10q0 5-8 12Q4 15 4 10a8 8 0 1 1 16 0M15 10a3 3 0 1 1-6 0 3 3 0 0 1 6 0',
  up: 'M5 19 19 5M5 5h14v14',
  left: 'M20 12H4m7-7-7 7 7 7',
  right: 'M4 12h16m-7-7 7 7-7 7',
  wallet: 'M4 5h14v3M4 5q-2 0-2 2v11q0 2 2 2h16V8H4Q1 7 4 5ZM21 12h-6v4h6Z',
  mouse: 'M5 9a7 7 0 0 1 14 0v6a7 7 0 0 1-14 0ZM12 6v4',
  box: 'm12 2 9 5v10l-9 5-9-5V7zm0 20V12l9-5M3 7l9 5',
  reset: 'M3 4v6h6M4 9a8.5 8.5 0 1 1 1 9',
  next: 'm9 6 6 6-6 6',
  close: 'm6 6 12 12M6 18 18 6',
  menu: 'M3 8h18M3 16h18',
  bed: 'M2 20v-6l2-3V6h16v5l2 3v6M2 17h20M4 11h16M7 11V9h4v2m2 0V9h4v2',
  single: 'M2 20h20M4 20V9h16v11M2 9h20M7 20v-7h5v7m3-7h2v3h-2z',
  double: 'M2 20h20M4 20V4h16v16M2 4h20M3 11h18M8 7v1m4-1v1m4-1v1M7 20v-6h4v6m4-6h2v3h-2z',
  split: 'M2 20h20M3 20V9h8V5h10v15M6 20v-7h3v7m5-11h4m-4 4h4m-4 4h4',
  pool: 'M3 15q3-2 6 0t6 0 6 0M3 20q3-2 6 0t6 0 6 0M7 14V6a2 2 0 0 1 4 0m3 8V6a2 2 0 0 1 4 0M7 9h7m-7 3h7',
  tree: 'M8 20v-9m-4 9h17m-4 0v-5M8 3c-6 0-8 14 0 12C16 17 14 3 8 3ZM17 9c-4 0-5 10 0 8 6 2 4-8 0-8Z',
  deck: 'M2 5h20M4 8h16M5 8v12m14-12v12M8 14h8m-4 0v6',
};
function icon(name) {
  return (
    '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="' +
    paths[name] +
    '"/></svg>'
  );
}
const stars =
  '<svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor"><path d="m12 1 3.3 6.9 7.7 1.2-5.6 5.4 1.3 7.6-6.7-3.6-6.7 3.6 1.3-7.6L1 9.1l7.7-1.2z"/></svg>'.repeat(
    5,
  );
document.querySelectorAll('[data-icon]').forEach((el) => (el.innerHTML = icon(el.dataset.icon)));
document.querySelectorAll('.stars').forEach((el) => (el.innerHTML = stars));
document.addEventListener('click', (e) => {
  const show = $('menu').contains(e.target) && !$('navigation').classList.contains('open');
  $('menu').setAttribute('aria-expanded', String(show));
  $('navigation').classList.toggle('open', show);
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    $('navigation').classList.remove('open');
    $('menu').setAttribute('aria-expanded', 'false');
  }
});
const observer = new IntersectionObserver(
  (items) =>
    items.forEach((item) => {
      if (item.isIntersecting) {
        item.target.classList.remove('waiting');
        observer.unobserve(item.target);
      }
    }),
  { rootMargin: '0px 0px 5% 0px' },
);
document.querySelectorAll('.block,.planner').forEach((el) => {
  el.classList.add('reveal', 'waiting');
  observer.observe(el);
});
const questions = [
  {
    name: 'Home type',
    title: 'What kind of home?',
    options: ['Single storey', 'Double storey', 'Split level'],
    icons: ['single', 'double', 'split'],
  },
  {
    name: 'Bedrooms',
    title: 'How many bedrooms?',
    options: ['3 bedrooms', '4 bedrooms', '5 bedrooms'],
    icons: ['bed', 'bed', 'bed'],
    note: 'The model shows the overall form. We’ll plan the rooms with you.',
  },
  {
    name: 'Exterior',
    title: 'Which exterior<br>feels right?',
    options: ['Limestone', 'White render', 'Charcoal timber'],
    colors: [
      'linear-gradient(145deg,#9a5a26,#e4bf8b)',
      '#f0ebe3',
      'linear-gradient(145deg,#161517,#554a42)',
    ],
  },
  {
    name: 'Backyard',
    title: 'What’s out the back?',
    options: ['Pool', 'Garden', 'Alfresco'],
    icons: ['pool', 'tree', 'deck'],
  },
  {
    name: 'Build location',
    title: 'Where are<br>you building?',
    options: [
      'Cottesloe',
      'Scarborough',
      'City Beach',
      'North Fremantle',
      'Claremont',
      'Mosman Park',
    ],
  },
  {
    name: 'Build budget',
    title: 'What’s your<br>build budget?',
    options: ['Under $1m', '$1m to $2m', '$2m to $3m', '$3m to $5m', '$5m or more'],
    note: 'Allow for the home and site works, excluding land.',
  },
];
const answers = Array(6).fill(''),
  quickFields = { suburb: 4, type: 0, budget: 5 };
let step = 0,
  historySteps = [],
  editing = false,
  details = {};
function changeModel(rotate = false) {
  window.velaModel?.update(
    answers.slice(0, 4).map((a, i) => Math.max(0, questions[i].options.indexOf(a))),
    rotate,
  );
}
for (const [id, i] of Object.entries(quickFields)) {
  $(id).add(new Option('Select ' + id, ''));
  questions[i].options.forEach((item) => $(id).add(new Option(item, item)));
  $(id).onchange = () => {
    answers[i] = $(id).value;
    changeModel();
    step = answers.findIndex((a) => !a);
    if (step === -1) step = 6;
    editing = false;
    historySteps = [];
    render();
  };
}
function sync() {
  for (const [id, i] of Object.entries(quickFields)) {
    if (id === 'suburb' && answers[i] && !questions[i].options.includes(answers[i])) {
      if ($(id).options.length > 7) $(id).remove(7);
      $(id).add(new Option(answers[i], answers[i]));
    }
    $(id).value = answers[i];
  }
}
function goToPlan() {
  document.querySelector('dialog').close();
  $('planner').scrollIntoView({ block: 'center' });
}
$('quick').onsubmit = (e) => {
  e.preventDefault();
  goToPlan();
};
document.querySelectorAll('a[href="#planner"]').forEach(
  (a) =>
    (a.onclick = (e) => {
      e.preventDefault();
      goToPlan();
    }),
);
function choose(value) {
  answers[step] = value;
  sync();
  changeModel(step < 4);
  if (!editing) historySteps.push(step);
  const next = answers.findIndex((a, i) => i > step && !a);
  step = editing ? 7 : next < 0 ? 6 : next;
  editing = false;
  render();
}
$('back').onclick = () => {
  if (editing) {
    step = 7;
    editing = false;
  } else if (step === 7) {
    step = 6;
    if (historySteps.at(-1) === 6) historySteps.pop();
  } else if (historySteps.length) step = historySteps.pop();
  else if (step > 0) step--;
  else {
    $('home').scrollIntoView();
    return;
  }
  render();
};
$('restart').onclick = () => {
  answers.fill('');
  step = 0;
  historySteps = [];
  details = {};
  editing = false;
  sync();
  changeModel();
  window.velaModel?.reset();
  render();
};
function render() {
  const q = questions[step],
    panel = $('question');
  $('counter').textContent = step < 7 ? '0' + (step + 1) + ' / 07' : 'Complete';
  if (!q) {
    if (step === 6) contactForm(panel);
    else summary(panel);
    return;
  }
  panel.innerHTML =
    '<h2>' +
    q.title +
    '</h2>' +
    (q.note ? '<p>' + q.note + '</p>' : '') +
    '<div class="choices ' +
    (step > 3 ? 'two' : '') +
    '"></div>';
  q.options.forEach((opt, i) => {
    const btn = document.createElement('button');
    btn.className = 'choice' + (answers[step] === opt ? ' chosen' : '');
    btn.innerHTML =
      (q.icons
        ? icon(q.icons[i])
        : q.colors
          ? '<span class="swatch" style="background:' + q.colors[i] + '"></span>'
          : '') +
      opt +
      icon('next');
    btn.onclick = () => choose(opt);
    panel.lastChild.append(btn);
  });
  if (step === 4) {
    const form = document.createElement('form');
    form.className = 'custom';
    form.innerHTML =
      '<input aria-label="Other suburb" required maxlength="60" pattern=".*\\S.*" placeholder="Other suburb"><button>Use suburb</button>';
    if (!q.options.includes(answers[4])) form.firstChild.value = answers[4];
    form.onsubmit = (e) => {
      e.preventDefault();
      if (form.firstChild.value.trim()) choose(form.firstChild.value.trim());
    };
    panel.append(form);
  }
}
function contactForm(panel) {
  panel.innerHTML =
    '<h2>How can we<br>reach you?</h2><p>Optional details for your download. Nothing is sent.</p><form class="fields"><label>Name<input name="name" autocomplete="name" maxlength="80"></label><label>Phone<input name="phone" type="tel" autocomplete="tel" maxlength="28"></label><label>Email<input name="email" type="email" autocomplete="email" maxlength="100"></label><label>Anything else you’d like us to know?<textarea rows="2" name="notes" maxlength="600"></textarea></label><button class="pill">Create my design brief ' +
    icon('up') +
    '</button></form>';
  const form = panel.querySelector('form');
  for (const k of Object.keys(details)) form.elements.namedItem(k).value = details[k];
  form.oninput = () => (details = Object.fromEntries(new FormData(form)));
  form.onsubmit = (e) => {
    e.preventDefault();
    form.oninput();
    historySteps.push(6);
    step = 7;
    render();
  };
}
function summary(panel) {
  panel.innerHTML =
    '<h2>Your home concept.</h2><p>Select any detail to edit your brief.</p><div class="summary"></div><button class="pill" id="download">Download brief ' +
    icon('up') +
    '</button>';
  questions.forEach((q, i) => {
    const btn = document.createElement('button');
    btn.innerHTML = '<small>' + q.name + '</small>';
    btn.append(answers[i]);
    btn.onclick = () => {
      step = i;
      editing = true;
      render();
    };
    panel.querySelector('.summary').append(btn);
  });
  $('download').onclick = download;
}
function escapeText(s) {
  const div = document.createElement('div');
  div.textContent = s;
  return div.innerHTML;
}
function download() {
  const img = window.velaModel?.snapshot();
  const rows = questions
    .map((q, i) => [q.name, answers[i]])
    .concat(Object.entries(details).filter(([, v]) => v));
  const html =
    '<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Marea Homes — Your design brief</title><style>body{max-width:670px;margin:4% auto;padding:0 6%;font:16px/1.5 sans-serif;color:#15171b}img{display:block;width:100%;max-height:37vh;object-fit:contain;background:#f5f5f1;border-radius:20px}p{display:grid;grid-template-columns:35% 1fr;border-bottom:1px solid #ddd;padding-bottom:9px;overflow-wrap:anywhere;white-space:pre-wrap}b{text-transform:capitalize}</style><h1>Marea Homes / Design brief</h1>' +
    (img ? '<img alt="Home concept" src="' + img + '">' : '') +
    rows.map(([key, v]) => '<p><b>' + key + '</b>' + escapeText(v) + '</p>').join('') +
    '<small>Concept only. Your budget is in AUD and excludes land. No consultation has been booked.</small></html>';
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([html], { type: 'text/html' }));
  a.download = 'Marea-Homes-design-brief.html';
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 30000);
}
const pictures = {
  cottesloe: 'cottesloe.jpg',
  scarborough: 'scarborough.jpg',
  'city-beach': 'city-beach.jpg',
};
const projects = [
  [
    'Cottesloe',
    'cottesloe',
    'Ocean House',
    'A single roof reaches out over a pool terrace. Full-height sliding doors open the kitchen and living room to the Indian Ocean.',
  ],
  [
    'Scarborough',
    'scarborough',
    'Dune House',
    'Pale masonry follows the curve of the approach. Timber screens shade the bedrooms above a sheltered entrance garden.',
  ],
  [
    'City Beach',
    'city-beach',
    'Olive House',
    'An old olive tree anchors the courtyard. The kitchen, dining room and lap pool share its dappled afternoon light.',
  ],
];
$('gallery').innerHTML = projects
  .map(
    ([place, file, name], i) =>
      '<button class="project" data-project="' +
      i +
      '"><div><img loading="lazy" src="' +
      pictures[file] +
      '" alt="' +
      name +
      ' in ' +
      place +
      '"></div><h3>' +
      name +
      icon('up') +
      '</h3><span>' +
      place +
      ', WA</span></button>',
  )
  .join('');
const dialog = document.querySelector('dialog');
function openModal(content) {
  $('modal').innerHTML = content;
  dialog.showModal();
  dialog.scrollTop = 0;
}
dialog.querySelector('.close').onclick = () => dialog.close();
dialog.onclick = (e) => {
  if (e.target === dialog) dialog.close();
};
document.querySelectorAll('[data-project]').forEach(
  (btn) =>
    (btn.onclick = () => {
      const i = +btn.dataset.project,
        [place, file, name, desc] = projects[i];
      openModal(
        '<img src="' +
          pictures[file] +
          '" alt="' +
          name +
          '"><div class="tag">' +
          place +
          ', WA</div><h2>' +
          name +
          '</h2><p>' +
          desc +
          '</p><button class="pill">Plan a similar home ' +
          icon('up') +
          '</button>',
      );
      $('modal').querySelector('button').onclick = () => {
        answers[4] = place;
        answers[0] = questions[0].options[i === 1 ? 1 : 0];
        step = 1;
        historySteps = [0];
        editing = false;
        sync();
        changeModel(true);
        render();
        goToPlan();
      };
    }),
);
document.querySelectorAll('[data-reviews]').forEach(
  (btn) =>
    (btn.onclick = () => {
      openModal(
        '<div class="tag">Sample reviews</div><h2>Homeowner stories.</h2>' +
          [
            'We can see the ocean from the kitchen.',
            'The timber screens keep our upstairs rooms cool in the afternoon.',
            'We sit under the olive tree for breakfast almost every day.',
          ]
            .map(
              (text, i) =>
                '<div class="review"><span class="stars">' +
                stars +
                '</span><p>“' +
                text +
                '”</p><small>' +
                projects[i][2] +
                ' · ' +
                projects[i][0] +
                '</small></div>',
            )
            .join(''),
      );
    }),
);
document.querySelectorAll('[data-contact]').forEach(
  (btn) =>
    (btn.onclick = () => {
      openModal(
        '<div class="tag">Design consultation</div><h2>Let’s talk about your home.</h2><p>Make a brief to share with your builder. This demo keeps your information on your device. You can download your plan and take it to a consultation.</p><button class="pill">Continue to planner ' +
          icon('right') +
          '</button>',
      );
      $('modal').querySelector('button').onclick = goToPlan;
    }),
);
render();

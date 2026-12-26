// Shared controls and decorative artwork for the catalog and product pages.
const controls = {
  en: ['All apps', 'Previous screenshot', 'Next screenshot', 'Language', 'Categories'],
  de: ['Alle Apps', 'Vorheriger Screenshot', 'Nächster Screenshot', 'Sprache', 'Kategorien'],
  es: ['Todas las apps', 'Captura anterior', 'Captura siguiente', 'Idioma', 'Categorías'],
  ja: ['すべてのアプリ', '前のスクリーンショット', '次のスクリーンショット', '言語', 'カテゴリー'],
  sv: ['Alla appar', 'Föregående skärmbild', 'Nästa skärmbild', 'Språk', 'Kategorier']
};

function updateShowcaseLanguage(lang) {
  const [all, previous, next, language, categories] = controls[lang];
  const select = document.querySelector('.picker select');
  select.value = lang;
  document.querySelector('.menu').setAttribute('aria-label',
    {en: 'Menu', de: 'Menü', es: 'Menú', ja: 'メニュー', sv: 'Meny'}[lang]);
  select.setAttribute('aria-label', language);
  document.querySelector('.filters')?.setAttribute('aria-label', categories);
  document.querySelector('[data-step="-1"]')?.setAttribute('aria-label', previous);
  document.querySelector('[data-step="1"]')?.setAttribute('aria-label', next);
  const brand = document.querySelector('.product .brand');
  if (brand) brand.setAttribute('aria-label', brand.textContent.trim() + ' – ' + all);
  document.querySelectorAll('.phone img[data-sv]').forEach(img => {
    img.dataset.en ??= img.getAttribute('src');
    img.src = lang === 'sv' ? img.dataset.sv : img.dataset.en;
  });
}

function initMenu() {
  const menu = document.querySelector('.menu');
  const links = document.getElementById('site-links');
  const close = () => menu.setAttribute('aria-expanded', 'false');
  menu.hidden = false;
  menu.addEventListener('click', () => {
    if (menu.getAttribute('aria-expanded') === 'true') return close();
    menu.setAttribute('aria-expanded', 'true');
    links.querySelector('a').focus();
  });
  document.addEventListener('click', event => {
    if (!menu.contains(event.target)) close();
  });
  document.addEventListener('focusin', event => {
    if (event.target !== menu && !links.contains(event.target)) close();
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
      close();
      menu.focus();
    }
  });
}

function initPreview(figure) {
  const phone = figure.querySelector('.phone');
  const shots = phone.querySelectorAll('img');
  const captions = figure.querySelectorAll('figcaption span');
  let current = 0;
  function step(delta) {
    shots[current].hidden = captions[current].hidden = true;
    current = (current + delta + shots.length) % shots.length;
    shots[current].hidden = captions[current].hidden = false;
  }
  figure.querySelector('figcaption').hidden = false;
  figure.querySelectorAll('button').forEach(button => {
    button.addEventListener('click', () => step(Number(button.dataset.step)));
  });
  figure.addEventListener('keydown', event => {
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      step(event.key === 'ArrowLeft' ? -1 : 1);
    }
  });
  let start;
  phone.addEventListener('pointerdown', event => {
    if (event.pointerType === 'mouse') return;
    start = event.clientX;
    phone.setPointerCapture(event.pointerId);
  });
  phone.addEventListener('pointercancel', () => { start = undefined; });
  phone.addEventListener('pointerup', event => {
    if (start !== undefined && Math.abs(event.clientX - start) > 40) {
      step(event.clientX < start ? 1 : -1);
    }
    start = undefined;
  });
}

function initFilters(filters) {
  filters.hidden = false;
  filters.addEventListener('click', event => {
    const choice = event.target.closest('button');
    if (!choice) return;
    filters.querySelectorAll('button').forEach(button => {
      button.setAttribute('aria-pressed', button === choice);
    });
    const category = choice.dataset.filter;
    document.querySelectorAll('.tile').forEach(tile => {
      tile.hidden = category !== 'all' && category !== tile.dataset.category;
    });
  });
}

document.addEventListener('DOMContentLoaded', () => {
  const picker = document.querySelector('.picker');
  picker.hidden = false;
  initMenu();
  updateShowcaseLanguage(currentLang);
  picker.querySelector('select').addEventListener('change', event => {
    setLanguage(event.target.value);
    updateShowcaseLanguage(currentLang);
  });
  document.querySelectorAll('.preview').forEach(initPreview);
  document.querySelectorAll('.filters').forEach(initFilters);
  document.querySelectorAll('.art').forEach(drawArtwork);
});

// The hero and its portfolio tile use the same print at different scales.
// All coordinates are in the same 1440 × 900 viewBox.
function drawArtwork(container) {
  const app = container.closest('[data-app]').dataset.app;
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('viewBox', '0 0 1440 900');
  svg.setAttribute('fill', 'none');
  container.append(svg);

  function add(tag, attributes) {
    const element = document.createElementNS(svg.namespaceURI, tag);
    for (const [key, value] of Object.entries(attributes)) element.setAttribute(key, value);
    svg.append(element);
    return element;
  }
  const line = (d, opacity, width = 1, stroke = 'currentColor') =>
    add('path', {d, opacity, stroke, 'stroke-width': width});

  switch (app) {
    case 'probepad': {
      for (let i = 0; i < 42; i++) {
        const t = i / 41;
        const wire = line(`M-10 ${732 + t*288} C430 ${922 - t*243} 548 ${884 - t*66}
          812 ${560 + t*169} S1200 ${639 - t*430} 1510 ${128 + t*460}`,
          .25 + .55 * Math.sin(t*5)**2, i % 9 === 0 ? 1.55 : .88);
        if (i % 9 === 0) {
          const length = wire.getTotalLength();
          for (const position of [.46 + .003*i, .89 + .002*i]) {
            const {x, y} = wire.getPointAtLength(length * position);
            add('circle', {cx: x, cy: y, r: 4, fill: '#fff3b1', class: 'signal'});
          }
        }
      }
      break;
    }
    case 'ironwing': {
      for (const [x, y, scale] of [[1245, 335, .76], [1360, 330, .76], [1310, 208, 1]]) {
        for (const offset of [-9, 9]) {
          line(`M180 825 Q${x - 340} 950 ${x + offset * scale} ${y}`, .55, 2 * scale);
        }
        add('path', {
          d: 'M0 -33 Q5 -33 5 -10 L36 3 V9 L4 6 L3 23 L12 28 V31 L0 29 L-12 31 V28 L-3 23 L-4 6 L-36 9 V3 L-5 -10 Q-5 -33 0 -33Z',
          transform: `translate(${x} ${y}) rotate(27) scale(${scale})`,
          fill: 'currentColor'
        });
      }
      break;
    }
    case 'voltline':
      for (let i = 0; i < 21; i++) {
        const y = 345 + i*11;
        const radius = Math.sqrt(232**2 - (y-345)**2);
        line(`M${1060-radius} ${y} h${2*radius}`, .85 - i*.03, 10 - i*.4);
      }
      add('path', {d: 'M828 339 A232 232 0 0 1 1292 339Z', fill: 'currentColor', opacity: .8});
      for (let i = -12; i <= 12; i++) {
        line(`M${1050+i*26} 560 L${1050+i*225} 900`, .7, 1.6, '#2ecfff');
      }
      for (let i = 0; i < 15; i++) line(`M0 ${560 + i*i*2}h1440`, .6, 1.4);
      break;
    case 'technobuddy':
      for (let i = 0; i < 90; i++) {
        const height = 22 + 240 * Math.sin(i*.14)**2 + 72 * Math.cos(i*.72)**2;
        const bar = line(`M${i*17} 742v-${height}`, .62, 12);
        bar.setAttribute('stroke-dasharray', '6 4');
      }
      break;
    case 'singivo':
      for (let i = 0; i < 46; i++) {
        line(`M100 640 Q420 ${940-i*9} 730 555 T1230 440 T1590 ${220+i*13}`, .5, 1.5, i < 23 ? '#bbafff' : 'currentColor');
      }
      break;
    case 'kiloverk':
      for (let i = 0; i < 6; i++) {
        add('rect', {x: 842 + i*160, y: 680 - i*122, width: 130, height: 920, rx: 65,
          transform: 'skewX(-15)', fill: 'currentColor', opacity: .1 + i*.075});
      }
      break;
    case 'guardpad':
      for (let i = 0; i < 24; i++) {
        const r = 145 + i*15;
        line(`M1050 ${445-r} l${r} ${r*.4} q0 ${r*1.35} ${-r} ${r*1.6} q${-r} ${-r*.25} ${-r} ${-r*1.6} Z`, .75-i*.03, 1.6);
      }
      break;
    case 'deltapad':
      for (let i = 0; i < 32; i++) {
        line(`M${440+i*17} 915 l364 -650 h520 l150 295`, .6-i*.015, 1.5);
      }
      break;
    case 'beaconpad':
      for (let i = 0; i < 28; i++) {
        line(`M100 ${680+i*3} h500 l55 -55 45 45 85 ${-260+i*6} 58 ${340-i*5} 90 -125 h210 l95 -150 55 95 120 -170 h160`, .62-i*.016, 1.7);
      }
  }
}

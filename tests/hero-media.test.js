// Hero (медиа-фон + живые данные): файлы velsvisual-output, разметка #overview,
// CSS размытого фона и стеклянных карточек, JS-политика heroMediaAllowed/initHeroMedia,
// отсутствие технических надписей, deploy.yml и бандл.
// Стиль проекта: node:test + node:assert/strict, без DOM-фреймворков.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync, statSync } from 'node:fs';
import path from 'node:path';
import { DICTS } from '../js/i18n.js';

const ROOT = path.resolve(import.meta.dirname, '..');
const read = (rel) => readFileSync(path.join(ROOT, rel), 'utf8');

function overviewHtml() {
  const html = read('index.html');
  const start = html.indexOf('<section id="overview"');
  const end = html.indexOf('</section>', start);
  assert.ok(start > -1 && end > start, 'index.html: секция #overview не найдена');
  return html.slice(start, end + '</section>'.length);
}

function heroMediaCss() {
  const css = read('css/styles.css');
  const start = css.indexOf('/* ---------- Hero media ---------- */');
  assert.ok(start > -1, 'css/styles.css: нет блока /* ---------- Hero media ---------- */');
  const next = css.indexOf('\n/* ----------', start + 1);
  return { css, block: css.slice(start, next === -1 ? css.length : next), start };
}

async function withFakeDom(matchMedia, fn) {
  const prevDoc = Object.getOwnPropertyDescriptor(globalThis, 'document');
  const prevWin = Object.getOwnPropertyDescriptor(globalThis, 'window');
  globalThis.document = {};
  globalThis.window = { matchMedia };
  try {
    return await fn();
  } finally {
    if (prevDoc) Object.defineProperty(globalThis, 'document', prevDoc);
    else delete globalThis.document;
    if (prevWin) Object.defineProperty(globalThis, 'window', prevWin);
    else delete globalThis.window;
  }
}

test('velsvisual-output: mp4 и png на месте, обрезаны без встроенной шапки, сигнатуры совпадают', () => {
  const mp4 = path.join(ROOT, 'velsvisual-output', 'variant-A-final-motion.mp4');
  const png = path.join(ROOT, 'velsvisual-output', 'variant-A-final.png');
  assert.ok(existsSync(mp4), 'нет velsvisual-output/variant-A-final-motion.mp4');
  assert.ok(existsSync(png), 'нет velsvisual-output/variant-A-final.png');
  // Размеры обрезанных версий (без верхней полосы с шапкой макета = дублем меню).
  assert.equal(statSync(mp4).size, 1470846, 'mp4: размер обрезанного файла (1920×990, h264, 5 с)');
  assert.equal(statSync(png).size, 1446841, 'png: размер обрезанного постера (2560×1320)');
  const mb = readFileSync(mp4).subarray(0, 12);
  const pb = readFileSync(png).subarray(0, 8);
  assert.equal(mb.subarray(4, 8).toString('latin1'), 'ftyp', 'mp4: нет ftyp-сигнатуры');
  assert.deepEqual([...pb], [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a], 'png: нет PNG-сигнатуры');
});

test('index.html: #overview — нативный hero с живыми данными и размытым видео-фоном', () => {
  const html = read('index.html');
  const overview = overviewHtml();

  // Видимый заголовок и живые блоки индекса/региона — не заглушки из видео.
  assert.match(overview, /<h1 id="hero-title" data-i18n="hero\.title">/, 'нужен видимый h1#hero-title (не sr-only)');
  assert.ok(!/<h1[^>]*class="sr-only"/.test(overview), 'h1 не должен быть sr-only');
  for (const marker of [
    'class="subtitle"',
    'class="meta"',
    'data-role="meta-published"',
    'data-role="meta-through"',
    'class="hero-numbers"',
    'data-role="global-index"',
    'data-role="global-status"',
    'data-role="global-delta"',
    'data-role="global-scale-tick"',
    'data-role="region-card"',
    'data-role="region-index"',
    'data-role="region-status"',
    'data-role="region-change"',
    'data-role="region-cta"',
    'data-role="share-btn"',
    'data-i18n="disclaimer.full"',
    'data-role="a11y-live"',
  ]) {
    assert.ok(overview.includes(marker), `в #overview нет ${marker}`);
  }

  // Фон hero: размытое видео + постер, оба декоративные.
  assert.match(overview, /<div class="hero-bg" data-role="hero-bg" aria-hidden="true">/);
  assert.match(overview, /<video class="hero-bg__video" data-role="hero-video"/);
  assert.match(overview, /<img class="hero-bg__poster" src="velsvisual-output\/variant-A-final\.png"/);

  // Технических надписей и старого дубля-макета в hero нет.
  for (const banned of ['<figcaption', 'hero.media.caption', 'Макет оформления', 'class="hero-media"', 'data-role="hero-media"', 'id="region-picker"']) {
    assert.ok(!overview.includes(banned), `в #overview не должно быть ${banned}`);
  }
  assert.equal(Object.hasOwn(DICTS.ru, 'hero.media.caption'), false, 'техническая подпись hero.media.caption удалена из словаря');

  const ov = html.indexOf('id="overview"');
  const prec = html.indexOf('data-section="precursor"');
  const trust = html.indexOf('class="section trust-section"');
  assert.ok(ov > -1 && prec > ov && trust > prec, 'порядок #overview → #precursor → .trust-section сохранён');
});

test('index.html: фоновое видео, источник и постер — атрибуты по спецификации', () => {
  const overview = overviewHtml();
  const video = overview.match(/<video\b[^>]*data-role="hero-video"[^>]*>/);
  assert.ok(video, 'нет <video data-role="hero-video">');
  const tag = video[0];
  assert.match(tag, /class="hero-bg__video"/);
  for (const attr of ['muted', 'loop', 'playsinline']) {
    assert.match(tag, new RegExp(`\\s${attr}(?=[\\s>])`), `у video нет атрибута ${attr}`);
  }
  for (const attr of [
    'preload="none"',
    'poster="velsvisual-output/variant-A-final.png"',
    'tabindex="-1"',
  ]) {
    assert.ok(tag.includes(attr), `у video нет атрибута ${attr}`);
  }
  assert.ok(!/\scontrols(?=[\s>])/.test(tag), 'у видео не должно быть controls');
  assert.match(overview, /<div class="hero-bg"[^>]*aria-hidden="true"/, 'фон hero должен быть скрыт от скринридеров');

  assert.match(
    overview,
    /<source\s+src="velsvisual-output\/variant-A-final-motion\.mp4"\s+type="video\/mp4"\s*\/?>/,
    'нет <source> на velsvisual-output/variant-A-final-motion.mp4',
  );

  const img = overview.match(/<img\b[^>]*class="hero-bg__poster"[^>]*>/);
  assert.ok(img, 'нет <img class="hero-bg__poster">');
  for (const attr of [
    'src="velsvisual-output/variant-A-final.png"',
    'alt=""',
    'width="2560"',
    'height="1320"',
    'loading="lazy"',
    'decoding="async"',
  ]) {
    assert.ok(img[0].includes(attr), `у постера нет атрибута ${attr}`);
  }
});

test('css/styles.css: блок Hero media — размытый фон, стеклянные карточки, шкала, reduced-motion', () => {
  const { css, block, start } = heroMediaCss();
  const prec = css.indexOf('.precursor-section {');
  assert.ok(prec === -1 || start < prec, 'блок Hero media не должен быть внутри precursor-скоупа');

  for (const sel of [
    '.hero-bg {', '.hero-bg__video', '.hero-bg__poster', '.hero .global-index', '.hero .region-card',
    '.hero-scale__track', '.hero-scale__tick',
  ]) {
    assert.ok(block.includes(sel), `в блоке Hero media нет правила ${sel}`);
  }
  const bgRule = block.match(/\.hero-bg\s*\{([^}]*)\}/);
  assert.ok(bgRule, 'нет правила .hero-bg');
  assert.match(bgRule[1], /mask-image\s*:/, 'края фона должны растворяться маской в фоне страницы');
  assert.match(block, /filter:\s*blur\(/, 'фоновое видео должно быть размыто (без читаемого текста и меню)');
  assert.match(block, /object-fit:\s*cover/);
  assert.ok((block.match(/pointer-events:\s*none/g) || []).length >= 2, 'pointer-events: none нужен фону');
  assert.ok(!/#[0-9a-fA-F]{3,8}\b/.test(block), 'в блоке Hero media не должно быть сырых hex-цветов');
  assert.match(block, /\.hero\s+\.global-index\s*\{[^}]*backdrop-filter:\s*blur\(/, 'стеклянная карточка индекса');
  assert.match(block, /\.hero\s+\.region-card\s*\{[^}]*backdrop-filter:\s*blur\(/, 'стеклянная карточка региона');
  assert.match(
    block,
    /@media\s*\(prefers-reduced-motion:\s*reduce\)\s*\{[\s\S]*?\.hero-bg__video\s*\{[^}]*display:\s*none;[\s\S]*?\.hero-bg__poster\s*\{[^}]*display:\s*block;/,
    '@media (prefers-reduced-motion: reduce) должен скрывать видео и показывать постер',
  );
});

test('heroMediaAllowed: reduced motion запрещает запуск, иначе разрешает', async () => {
  const { heroMediaAllowed } = await import('../js/sections/hero-media.js');
  assert.equal(typeof heroMediaAllowed, 'function');
  assert.equal(heroMediaAllowed(true), false);
  assert.equal(heroMediaAllowed(false), true);
  assert.equal(heroMediaAllowed(undefined), true);
});

test('hero-media.js: нет innerHTML, export default и top-level обращений к document/window', async () => {
  const src = read('js/sections/hero-media.js');
  assert.ok(!src.includes('innerHTML'), 'innerHTML в новом модуле запрещён');
  assert.ok(!/export\s+default/.test(src), 'export default не поддерживается build.js');
  assert.equal(typeof globalThis.document, 'undefined');
  assert.equal(typeof globalThis.window, 'undefined');
  const mod = await import('../js/sections/hero-media.js');
  assert.equal(typeof mod.heroMediaAllowed, 'function');
  assert.equal(typeof mod.initHeroMedia, 'function');
});

test('hero.js: импортирует initHeroMedia и вызывает её в render', () => {
  const src = read('js/sections/hero.js');
  assert.match(src, /^import \{ initHeroMedia \} from '\.\/hero-media\.js';$/m);
  assert.match(src, /\binitHeroMedia\(root\);/);
});

test('initHeroMedia: при обычном движении запускает видео один раз и не дублирует подписку', async () => {
  const { initHeroMedia } = await import('../js/sections/hero-media.js');
  const calls = { play: 0, pause: 0, queries: [], listeners: 0 };
  const mq = {
    matches: false,
    addEventListener(type) {
      if (type === 'change') calls.listeners++;
    },
  };
  const video = {
    play() {
      calls.play++;
      return Promise.resolve();
    },
    pause() {
      calls.pause++;
    },
  };
  const root = {
    dataset: {},
    querySelector(sel) {
      return sel === '[data-role="hero-video"]' ? video : null;
    },
  };
  await withFakeDom((q) => {
    calls.queries.push(q);
    return mq;
  }, async () => {
    initHeroMedia(root);
    assert.equal(root.dataset.heroMediaBound, '1');
    assert.equal(calls.play, 1);
    assert.equal(calls.pause, 0);
    initHeroMedia(root);
    assert.equal(calls.play, 1, 'повторный вызов не должен перезапускать видео');
    assert.equal(calls.listeners, 1, 'подписка на смену режима — один раз');
    assert.deepEqual(calls.queries, ['(prefers-reduced-motion: reduce)']);
    await new Promise((resolve) => setTimeout(resolve, 0));
  });
});

test('initHeroMedia: reduced motion ставит паузу, смена режима запускает и останавливает видео', async () => {
  const { initHeroMedia } = await import('../js/sections/hero-media.js');
  const calls = { play: 0, pause: 0 };
  let handler = null;
  const mq = {
    matches: true,
    addEventListener(type, fn) {
      if (type === 'change') handler = fn;
    },
  };
  const video = {
    play() {
      calls.play++;
      return Promise.resolve();
    },
    pause() {
      calls.pause++;
    },
  };
  const root = {
    dataset: {},
    querySelector(sel) {
      return sel === '[data-role="hero-video"]' ? video : null;
    },
  };
  await withFakeDom(() => mq, async () => {
    initHeroMedia(root);
    assert.equal(calls.play, 0, 'при reduce видео не запускается');
    assert.equal(calls.pause, 1, 'при reduce видео ставится на паузу');
    assert.equal(typeof handler, 'function', 'нужна подписка на change медиа-запроса');
    mq.matches = false;
    handler();
    assert.equal(calls.play, 1);
    mq.matches = true;
    handler();
    assert.equal(calls.pause, 2);
  });
});

test('initHeroMedia: отклонённый play() гасится через .catch и не роняет страницу', async () => {
  const { initHeroMedia } = await import('../js/sections/hero-media.js');
  let unhandled = null;
  const onUnhandled = (reason) => {
    unhandled = reason;
  };
  process.on('unhandledRejection', onUnhandled);
  try {
    let played = 0;
    const video = {
      play() {
        played++;
        return Promise.reject(new Error('autoplay blocked'));
      },
      pause() {},
    };
    const root = {
      dataset: {},
      querySelector(sel) {
        return sel === '[data-role="hero-video"]' ? video : null;
      },
    };
    await withFakeDom(() => ({ matches: false, addEventListener() {} }), async () => {
      initHeroMedia(root);
      await new Promise((resolve) => setTimeout(resolve, 10));
    });
    assert.equal(played, 1);
    assert.equal(unhandled, null, 'отказ play() должен быть пойман через .catch');
  } finally {
    process.off('unhandledRejection', onUnhandled);
  }
});

test('deploy.yml: velsvisual-output копируется в _site отдельной строкой после blog', () => {
  const yml = read('.github/workflows/deploy.yml');
  const start = yml.indexOf('Stage site files');
  const end = yml.indexOf('Upload Pages artifact', start);
  assert.ok(start > -1 && end > start, 'deploy.yml: шаг «Stage site files» не найден');
  const stage = yml.slice(start, end);
  assert.match(stage, /^\s*cp -r velsvisual-output _site\/\s*$/m);
  const blog = stage.indexOf('cp -r blog _site/');
  const media = stage.indexOf('cp -r velsvisual-output _site/');
  assert.ok(blog > -1 && media > blog, 'velsvisual-output должен копироваться после blog');
  assert.match(stage, /^\s*cp -r css js data _site\/\s*$/m, 'строку cp -r css js data _site/ менять нельзя');
});

test('js/bundle.js: собранный бандл содержит heroMediaAllowed и initHeroMedia', () => {
  const bundle = read('js/bundle.js');
  assert.ok(bundle.includes('heroMediaAllowed'), 'js/bundle.js должен содержать heroMediaAllowed — выполните node build.js');
  assert.ok(bundle.includes('initHeroMedia'), 'js/bundle.js должен содержать initHeroMedia — выполните node build.js');
  assert.ok(bundle.includes('hero-media.js'), 'модуль js/sections/hero-media.js должен попасть в бандл');
});

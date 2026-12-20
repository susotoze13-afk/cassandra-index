// Медиа-блок hero (таск 01): файлы velsvisual-output, разметка #overview, CSS,
// JS-политика heroMediaAllowed/initHeroMedia, i18n, deploy.yml и бандл.
// Стиль проекта: node:test + node:assert/strict, без DOM-фреймворков.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync, statSync } from 'node:fs';
import path from 'node:path';
import { DICTS, t } from '../js/i18n.js';

const ROOT = path.resolve(import.meta.dirname, '..');
const read = (rel) => readFileSync(path.join(ROOT, rel), 'utf8');
const CAPTION = 'Макет оформления · числа иллюстративные';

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

test('velsvisual-output: mp4 и png на месте, размеры и сигнатуры совпадают с исходниками', () => {
  const mp4 = path.join(ROOT, 'velsvisual-output', 'variant-A-final-motion.mp4');
  const png = path.join(ROOT, 'velsvisual-output', 'variant-A-final.png');
  assert.ok(existsSync(mp4), 'нет velsvisual-output/variant-A-final-motion.mp4');
  assert.ok(existsSync(png), 'нет velsvisual-output/variant-A-final.png');
  assert.equal(statSync(mp4).size, 3165292, 'mp4: размер должен совпадать с исходником');
  assert.equal(statSync(png).size, 1685352, 'png: размер должен совпадать с исходником');
  const mb = readFileSync(mp4).subarray(0, 12);
  const pb = readFileSync(png).subarray(0, 8);
  assert.equal(mb.subarray(4, 8).toString('latin1'), 'ftyp', 'mp4: нет ftyp-сигнатуры');
  assert.deepEqual([...pb], [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a], 'png: нет PNG-сигнатуры');
});

test('index.html: #overview — только моушен-hero, без статичного дубля', () => {
  const html = read('index.html');
  const overview = overviewHtml();
  assert.ok(overview.includes('data-role="hero-media"'), 'в #overview нет [data-role="hero-media"]');
  assert.match(overview, /<figure class="hero-media" data-role="hero-media">/);
  assert.match(overview, /<figcaption class="hero-media__caption" data-i18n="hero\.media\.caption">/);

  // Статичная вёрстка hero убрана: заголовок и карточки не дублируют видео.
  for (const banned of [
    'class="hero-numbers"',
    'class="subtitle"',
    'class="meta"',
    'class="global-index"',
    'class="region-card"',
    'class="cta-btn"',
    'data-role="global-index"',
    'data-role="region-cta"',
    'data-role="region-card"',
    'data-role="history-banner"',
    'id="region-picker"',
    'data-role="region-picker"',
  ]) {
    assert.ok(!overview.includes(banned), `статичный hero-элемент ${banned} должен быть убран из #overview`);
  }

  // Видимый h1 убран из потока (заголовок есть в видео); sr-only h1 остаётся для SEO/скринридеров.
  const h1 = overview.match(/<h1\b[^>]*id="hero-title"[^>]*>/);
  assert.ok(h1, 'в #overview должен остаться h1#hero-title (sr-only)');
  assert.match(h1[0], /class="sr-only"/, 'h1#hero-title должен быть sr-only');

  // Служебные элементы, нужные другим модулям и тестам приватности/доступности.
  for (const role of ['share-btn', 'a11y-live']) {
    assert.ok(overview.includes(`data-role="${role}"`), `data-role="${role}" в hero должен остаться`);
  }
  assert.ok(overview.includes('data-i18n="disclaimer.full"'), 'дисклеймер §17 должен остаться');

  const ov = html.indexOf('id="overview"');
  const prec = html.indexOf('data-section="precursor"');
  const trust = html.indexOf('class="section trust-section"');
  assert.ok(ov > -1 && prec > ov && trust > prec, 'порядок #overview → #precursor → .trust-section сохранён');
});

test('index.html: видео, источник, постер и подпись — атрибуты по спецификации', () => {
  const overview = overviewHtml();
  const video = overview.match(/<video\b[^>]*data-role="hero-video"[^>]*>/);
  assert.ok(video, 'нет <video data-role="hero-video">');
  const tag = video[0];
  assert.match(tag, /class="hero-media__video"/);
  for (const attr of ['muted', 'loop', 'playsinline']) {
    assert.match(tag, new RegExp(`\\s${attr}(?=[\\s>])`), `у video нет атрибута ${attr}`);
  }
  for (const attr of [
    'preload="none"',
    'poster="velsvisual-output/variant-A-final.png"',
    'aria-hidden="true"',
    'tabindex="-1"',
  ]) {
    assert.ok(tag.includes(attr), `у video нет атрибута ${attr}`);
  }
  assert.ok(!/\scontrols(?=[\s>])/.test(tag), 'у видео не должно быть controls');

  assert.match(
    overview,
    /<source\s+src="velsvisual-output\/variant-A-final-motion\.mp4"\s+type="video\/mp4"\s*\/?>/,
    'нет <source> на velsvisual-output/variant-A-final-motion.mp4',
  );

  const img = overview.match(/<img\b[^>]*class="hero-media__poster"[^>]*>/);
  assert.ok(img, 'нет <img class="hero-media__poster">');
  for (const attr of [
    'src="velsvisual-output/variant-A-final.png"',
    'alt=""',
    'width="2560"',
    'height="1440"',
    'loading="lazy"',
    'decoding="async"',
  ]) {
    assert.ok(img[0].includes(attr), `у постера нет атрибута ${attr}`);
  }
});

test('css/styles.css: блок Hero media с токенами, 16/9 и reduced-motion', () => {
  const { css, block, start } = heroMediaCss();
  const prec = css.indexOf('.precursor-section {');
  assert.ok(prec === -1 || start < prec, 'блок Hero media не должен быть внутри precursor-скоупа');

  for (const sel of ['.hero-media {', '.hero-media__video', '.hero-media__poster', '.hero-media__caption']) {
    assert.ok(block.includes(sel), `в блоке Hero media нет правила ${sel}`);
  }
  assert.match(block, /aspect-ratio:\s*16\s*\/\s*9/);
  assert.match(block, /max-width:\s*100%/);
  assert.match(block, /border:\s*1px solid var\(--border\)/);
  assert.match(block, /border-radius:\s*12px/);
  assert.match(block, /background:\s*var\(--surface\)/);
  assert.match(block, /object-fit:\s*cover/);
  assert.ok((block.match(/pointer-events:\s*none/g) || []).length >= 2, 'pointer-events: none нужен видео и постеру');
  assert.ok(block.includes('var(--text-secondary)'), 'подпись должна использовать --text-secondary');
  assert.ok(!/#[0-9a-fA-F]{3,8}\b/.test(block), 'в блоке Hero media не должно быть сырых hex-цветов');
  assert.match(block, /\.hero-media__poster\s*\{[^}]*display:\s*none;/, 'постер скрыт по умолчанию');
  assert.match(
    block,
    /@media\s*\(prefers-reduced-motion:\s*reduce\)\s*\{[\s\S]*?\.hero-media__video\s*\{[^}]*display:\s*none;[\s\S]*?\.hero-media__poster\s*\{[^}]*display:\s*block;/,
    '@media (prefers-reduced-motion: reduce) должен скрывать видео и показывать постер',
  );
});

test('css/styles.css: .hero-media__poster и .hero-media__video имеют height: auto (атрибут height="1440" не растягивает блок)', () => {
  const { block } = heroMediaCss();
  for (const sel of ['.hero-media__video', '.hero-media__poster']) {
    const rule = block.match(new RegExp(`\\${sel}\\s*\\{([^}]*)\\}`));
    assert.ok(rule, `в блоке Hero media нет правила ${sel}`);
    assert.match(
      rule[1],
      /(?:^|[;\s])height:\s*auto\s*(?:;|$)/,
      `${sel} должен иметь height: auto: иначе HTML-атрибут height="1440" задаёт высоту 1440px`,
    );
  }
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

test('i18n: hero.media.caption в DICTS.ru совпадает с подписью в разметке', () => {
  assert.equal(DICTS.ru['hero.media.caption'], CAPTION);
  assert.equal(t('ru', 'hero.media.caption'), CAPTION);
  const overview = overviewHtml();
  const cap = overview.match(/<figcaption\b[^>]*data-i18n="hero\.media\.caption"[^>]*>([^<]*)<\/figcaption>/);
  assert.ok(cap, 'нет figcaption[data-i18n="hero.media.caption"]');
  assert.equal(cap[1], DICTS.ru['hero.media.caption']);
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

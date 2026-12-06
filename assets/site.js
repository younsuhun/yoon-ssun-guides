const archiveLink = document.querySelector('.hero .cta[href="#archive"]');
const archive = document.getElementById('archive');

if (archiveLink && archive) {
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
  let activeScroll;

  archiveLink.addEventListener('click', event => {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey ||
        event.shiftKey || event.altKey || reduceMotion.matches) return;

    const startY = window.scrollY;
    const margin = parseFloat(getComputedStyle(archive).scrollMarginTop) || 0;
    const maxY = document.scrollingElement.scrollHeight - window.innerHeight;
    const endY = Math.max(0, Math.min(startY + archive.getBoundingClientRect().top - margin, maxY));
    if (Math.abs(endY - startY) < 2) return;

    event.preventDefault();
    activeScroll?.abort();
    const controller = new AbortController();
    activeScroll = controller;
    const options = { signal: controller.signal, passive: true };
    const stop = () => controller.abort();
    for (const type of ['wheel', 'touchstart', 'pointerdown', 'keydown', 'popstate']) {
      window.addEventListener(type, stop, options);
    }
    reduceMotion.addEventListener('change', stop, options);
    if (location.hash !== archiveLink.hash) history.pushState(null, '', archiveLink.hash);
    archive.setAttribute('tabindex', '-1');
    archive.focus({ preventScroll: true });

    const started = performance.now();
    function step(now) {
      if (controller.signal.aborted) return;
      const progress = Math.min(1, Math.max(0, (now - started) / 600));
      const eased = progress * progress * (3 - 2 * progress);
      window.scrollTo({ top: startY + (endY - startY) * eased, behavior: 'instant' });
      if (progress < 1) requestAnimationFrame(step);
      else stop();
    }
    requestAnimationFrame(step);
  });
}

const search = document.querySelector('#search');
if (search) {
  const filters = [...document.querySelectorAll('[data-filter]')];
  const normalize = text => text.normalize('NFKC').toLowerCase().replace(/\s+/g, '');
  const guides = [...document.querySelectorAll('#cards .card')].map(card => ({
    card,
    ai: JSON.parse(card.dataset.ai),
    topic: JSON.parse(card.dataset.topic),
    text: normalize(card.dataset.search)
  }));
  const selected = { ai: '', topic: '' };
  const matches = (guide, dimension, value) => !value || guide[dimension].includes(value);

  function refresh() {
    const words = search.value.trim().split(/\s+/).map(normalize);
    const found = guides.filter(guide => words.every(word => guide.text.includes(word)));
    let total = 0;
    for (const guide of guides) {
      const visible = found.includes(guide) && matches(guide, 'ai', selected.ai)
        && matches(guide, 'topic', selected.topic);
      guide.card.hidden = !visible;
      if (visible) total++;
    }
    for (const button of filters) {
      const {filter, value} = button.dataset;
      const other = filter === 'ai' ? 'topic' : 'ai';
      const count = found.filter(guide => matches(guide, other, selected[other])
        && matches(guide, filter, value)).length;
      button.querySelector('em').textContent = count;
      button.setAttribute('aria-pressed', String(selected[filter] === value));
    }
    document.querySelector('#total').textContent = total;
    document.querySelector('#empty').hidden = total > 0;
  }

  filters.forEach(button => button.addEventListener('click', () => {
    selected[button.dataset.filter] = button.dataset.value;
    refresh();
  }));
  search.addEventListener('input', refresh);
  document.querySelector('#reset').addEventListener('click', () => {
    selected.ai = '';
    selected.topic = '';
    search.value = '';
    refresh();
  });
  refresh();
}

for (const b of document.querySelectorAll('[data-copy]')) {
  const label = b.textContent;
  b.addEventListener('click', async () => {
    const target = b.closest('.cmd,.prompt').querySelector('code,pre');
    try {
      await navigator.clipboard.writeText(target.textContent);
      b.textContent = '복사됨';
    } catch {
      const details = target.closest('details');
      if (details) details.open = true;
      const sel = window.getSelection();
      const range = document.createRange();
      range.selectNodeContents(target);
      sel.removeAllRanges();
      sel.addRange(range);
      b.textContent = '선택됨 · 길게 눌러 복사';
    }
    setTimeout(() => {b.textContent = label}, 2400);
  });
}

const contents = document.querySelector('.contents');
if (contents) {
  const compact = matchMedia('(max-width: 800px)');
  const setLayout = () => { contents.open = !compact.matches; };
  setLayout();
  compact.addEventListener('change', setLayout);
  contents.addEventListener('click', event => {
    if (compact.matches && event.target.closest('a')) contents.open = false;
  });
  function markDestination() {
    for (const link of contents.querySelectorAll('a')) {
      if (link.hash === location.hash) {
        link.setAttribute('aria-current', 'location');
        const group = link.closest('.toc-group');
        if (group) group.open = true;
      } else {
        link.removeAttribute('aria-current');
      }
    }
  }
  markDestination();
  window.addEventListener('hashchange', markDestination);
}

// 예시 사이트 칸: 칸 너비에 맞춰 1440px 화면을 줄인다
for (const frame of document.querySelectorAll('.demo-frame')) {
  new ResizeObserver(([entry]) => frame.style.setProperty('--s', entry.contentRect.width / 1440)).observe(frame);
}

// 효과 칸과 예시 사이트: 화면 가까이 왔을 때만 켜고, 멀어지면 끈다(휴대폰 부담 줄이기)
const fxSource = new URL('web-effects/demo/effects/fx.js', document.currentScript.src).href;
const lazyVisuals = document.querySelectorAll('[data-fx-lazy], iframe[data-src]');
if (lazyVisuals.length) {
  let fxModule;
  const watcher = new IntersectionObserver(entries => {
    for (const { target, isIntersecting } of entries) {
      if (target.tagName === 'IFRAME') {
        if (isIntersecting === (target.dataset.on === '1')) continue;
        target.dataset.on = isIntersecting ? '1' : '';
        target.src = isIntersecting ? target.dataset.src : 'about:blank';
      } else if (isIntersecting) {
        target.dataset.fx = target.dataset.fxLazy;
        (fxModule ||= import(fxSource)).then(module => target.dataset.fx && module.default.mountAll(target));
      } else {
        target.__fx?.destroy();
        delete target.dataset.fx;
      }
    }
  }, { rootMargin: '400px 0px' });
  lazyVisuals.forEach(element => watcher.observe(element));
}

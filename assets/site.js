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

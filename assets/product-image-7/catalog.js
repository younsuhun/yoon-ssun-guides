const filter = document.querySelector('#prompt-filter');
const groups = [...document.querySelectorAll('#prompt-catalog .catalog-group')];
const count = document.querySelector('#prompt-count');
const normalize = text => text.toLowerCase().replace(/\s+/g, '');
let previousOpen;
filter.addEventListener('input', () => {
  const term = normalize(filter.value);
  if (term && !previousOpen) previousOpen = groups.map(group => group.open);
  let total = 0;
  groups.forEach((group, index) => {
    const category = group.querySelector('summary').textContent;
    let matches = 0;
    group.querySelectorAll('.catalog-row').forEach(row => {
      row.hidden = !normalize(category + row.textContent).includes(term);
      if (!row.hidden) matches += 1;
    });
    group.hidden = matches === 0;
    group.open = term ? matches > 0 : Boolean(previousOpen?.[index]);
    total += matches;
  });
  if (!term) previousOpen = undefined;
  count.textContent = total ? total + '개' : '검색 결과가 없어요. 짧은 단어로 다시 찾아보세요.';
});

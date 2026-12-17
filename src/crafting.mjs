import { parse } from 'yaml';
import { entryIcon, escape as e, icon } from './icons.js';

function layout(data) {
  const { grid, ingredients } = data;
  if ((grid === undefined) === (ingredients === undefined)) {
    throw new Error('请用 grid 指定摆放方式，或用 ingredients 列出无序配方的材料');
  }
  if (grid !== undefined) {
    if (!Array.isArray(grid) || ![2, 3].includes(grid.length) ||
        grid.some(row => !Array.isArray(row) || row.length !== grid.length)) {
      throw new Error('grid 必须是 2×2 或 3×3 的方阵，空格填 null');
    }
    return { size: grid.length, slots: grid.flat(), kind: '有序合成' };
  }
  if (!Array.isArray(ingredients) || !ingredients.length || ingredients.length > 9 || ingredients.includes(null)) {
    throw new Error('ingredients 需要 1 至 9 个物品，每个物品占一格');
  }
  const size = ingredients.length <= 4 ? 2 : 3;
  const slots = Array.from({ length: size ** 2 }, (_, i) => ingredients[i] ?? null);
  return { size, slots, kind: '无序合成' };
}

export function renderCrafting(source, entry, lookup, base) {
  const data = parse(source);
  if (!data || typeof data !== 'object' || Array.isArray(data)) throw new Error('请使用 YAML 键值表');
  const { size, slots, kind } = layout(data);
  const { result = entry.slug, count = 1 } = data;
  if (!entry.slug && !result) throw new Error('独立页面中的合成表需用 result 指定产物词条');
  if (!Number.isSafeInteger(count) || count < 1) throw new Error('count 必须是正整数');

  function resolve(key) {
    if (typeof key !== 'string' || !key.trim()) throw new Error('物品名必须是非空字符串');
    const item = lookup.get(key.trim().toLocaleLowerCase());
    if (!item) throw new Error(`找不到已发布的物品「${key}」`);
    if (item !== entry) entry._wikiLinks.add(item.slug);
    entry._searchTerms.add(item.title);
    return item;
  }

  const totals = new Map();
  const cells = slots.map((key, index) => {
    if (key === null) return '<span class="mc-slot" aria-hidden="true"></span>';
    const item = resolve(key);
    totals.set(item.slug, (totals.get(item.slug) ?? 0) + 1);
    const position = `第 ${Math.floor(index / size) + 1} 行第 ${index % size + 1} 列`;
    const image = entryIcon(item, base, { lazy: true });
    return `<a class="mc-slot" href="${e(item.url)}" data-item="${e(item.slug)}" aria-label="${position}，${e(item.title)}">${image || `<span>${e(item.title)}</span>`}</a>`;
  }).join('');
  if (!totals.size) throw new Error('合成格不能全部为空');
  const output = resolve(result);
  // The first recipe for this page can also drive the existing batch calculator.
  if (output === entry && !entry.recipe.length) {
    entry.recipe = Array.from(totals, ([item, count]) => ({ item, count }));
  }
  return `<figure class="mc-crafting" aria-label="${kind}，${size} × ${size}，产出 ${count} 个${e(output.title)}">
    <div class="mc-grid mc-grid-${size}">${cells}</div>
    <div class="mc-arrow">${icon('arrow-right', '', 24)}<span>${kind}</span></div>
    <a class="mc-result" href="${e(output.url)}" data-item="${e(output.slug)}">
      <span class="mc-slot">${entryIcon(output, base, { size: 48, fallback: 'package', fallbackSize: 32, lazy: true })}
        ${count > 1 ? `<span class="mc-quantity">×${count}</span>` : ''}</span>
      <span>${e(output.title)}</span>
    </a>
  </figure>\n`;
}

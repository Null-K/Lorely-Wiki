const javaColors = {
  0: '#000000', 1: '#0000aa', 2: '#00aa00', 3: '#00aaaa',
  4: '#aa0000', 5: '#aa00aa', 6: '#ffaa00', 7: '#aaaaaa',
  8: '#555555', 9: '#5555ff', a: '#55ff55', b: '#55ffff',
  c: '#ff5555', d: '#ff55ff', e: '#ffff55', f: '#ffffff',
};
const bedrockColors = {
  ...javaColors, g: '#ddd605', h: '#e3d4d1', i: '#cecaca', j: '#443a3b',
  m: '#971607', n: '#b4684d', p: '#deb12d', q: '#47a036', s: '#2cbaa8',
  t: '#21497b', u: '#9a5cc6', v: '#eb7114',
};
const effects = { l: 'bold', m: 'strike', n: 'underline', o: 'italic' };

// Match a complete RGB sequence before its individual digits can become colors.
const codes = /([§&])(?:x(?:\1[\da-f]){6}|#[\da-f]{6}|[\da-v])/gi;

export function parseMotd(text, edition) {
  const bedrock = edition === 'bedrock';
  const colors = bedrock ? bedrockColors : javaColors;
  const runs = [];
  let style = {};
  let start = 0;
  let ampersand = false;
  for (const { 0: token, 1: marker, index } of text.matchAll(codes)) {
    const code = token[1].toLowerCase();
    const color = code === 'x' ? '#' + token.slice(2).replaceAll(marker, '') :
      code === '#' ? token.slice(1) : colors[code];
    if (!color && !effects[code] && code !== 'r' && code !== 'k') continue;
    if (marker === '&') {
      // Keep ordinary text such as R&D, HTML entities and URL parameters intact.
      const inWord = /[a-z0-9]/i.test(text[index - 1] || '');
      if (inWord && (!ampersand || !/\S/.test(text[index + token.length] || ''))) continue;
      if (/^&[\w-]+[;=]/.test(text.slice(index))) continue;
      ampersand = true;
    }
    if (index > start) runs.push({ text: text.slice(start, index), ...style });
    start = index + token.length;
    if (color) style = bedrock ? { ...style, color } : { color };
    else if (code === 'r') style = {};
    else if (effects[code]) style[effects[code]] = true;
    // Keep obfuscated (§k) characters readable without flashing.
  }
  if (start < text.length) runs.push({ text: text.slice(start), ...style });
  return runs;
}

export function renderMotd(element, text, edition) {
  const runs = parseMotd(text, edition);
  element.hidden = !runs.some(run => run.text.trim());
  element.classList.toggle('is-colored', runs.some(run => run.color));
  // The server controls the message. Only emit text nodes and known styles.
  const fragment = document.createDocumentFragment();
  for (const run of runs) {
    const span = document.createElement('span');
    span.textContent = run.text;
    if (run.color) span.style.setProperty('--motd-color', run.color);
    if (run.bold) span.style.fontWeight = 'bold';
    if (run.italic) span.style.fontStyle = 'italic';
    if (run.underline || run.strike) {
      span.style.textDecorationLine = [run.underline && 'underline', run.strike && 'line-through'].filter(Boolean).join(' ');
    }
    fragment.append(span);
  }
  element.replaceChildren(fragment);
}

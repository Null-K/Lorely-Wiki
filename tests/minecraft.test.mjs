import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { test } from 'node:test';
import { loadContent } from '../src/content.mjs';
import { getServerStatus } from '../src/server-status.js';
import { parseMotd } from '../src/motd.js';

function wiki(page, minecraft = true, servers = {}) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'lorely-mc-'));
  try {
    fs.mkdirSync(path.join(dir, 'items'));
    const files = {
      gem: '---\ntitle: 宝石\naliases: [晶体]\nsprite: sprites/gem.png\nlore: [星光]\nenchantments: [耐久 III]\n---',
      stick: '# 木棍',
      result: '# 成品',
      page,
    };
    for (const [slug, text] of Object.entries(files)) fs.writeFileSync(path.join(dir, 'items', slug + '.md'), text);
    const entries = loadContent({ dir, categories: [{ id: 'items' }], base: '/manual/', minecraft, servers });
    return Object.fromEntries(entries.map(entry => [entry.slug, entry]));
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
}

const fence = (type, body) => ['~~~' + type, body, '~~~'].join('\n');

test('disabling Minecraft preserves ordinary Markdown and wiki links', () => {
  const { page } = wiki([':item[gem] [[宝石]]', fence('command', 'example'), fence('crafting', 'example')].join('\n\n'), false);
  assert.doesNotMatch(page.html, /mc-command|mc-crafting|data-item=/);
  assert.match(page.html, /:item\[gem\]/);
  assert.match(page.html, /language-command/);
  assert.deepEqual(page.links, ['gem']);
});

test('item labels become searchable plain text and do not create nested links or alt text backlinks', () => {
  const { page, stick } = wiki('拿到 :item[gem]。\n\n![手持 :item[stick]](/art.png)\n\n[:item[stick]](result.md)');
  assert.equal(page.summary, '拿到 宝石。');
  assert.match(page.text, /宝石/);
  assert.match(page.html, /alt="手持 木棍"/);
  assert.deepEqual(stick.backlinks, []);
  assert.equal(page.html.match(/<a\b/g)?.length, 2);
});

test('items resolve slugs and aliases, retain tooltip fields and share backlinks with wiki links', () => {
  const { page, gem } = wiki(':item[gem] :item[晶体|<稀有>] [[宝石]] :item[未发布]');
  assert.equal(page.html.match(/<a\b[^>]*data-item="gem"/g)?.length, 2);
  assert.match(page.html, /href="\/manual\/wiki\/gem\/"/);
  assert.match(page.html, /src="\/manual\/sprites\/gem\.png"/);
  assert.match(page.html, /&lt;稀有&gt;/);
  assert.match(page.html, /wiki-link/);
  assert.match(page.html, /wiki-missing/);
  assert.deepEqual(page.links, ['gem']);
  assert.deepEqual(gem.backlinks, ['page']);
  assert.deepEqual(gem.lore, ['星光']);
  assert.deepEqual(gem.enchantments, ['耐久 III']);
});

test('code and unrelated fences preserve literal component examples', () => {
  const { page } = wiki('`:item[gem]`\n\n' + fence('yaml', 'command: /help\nitem: :item[stick]'));
  assert.match(page.html, /:item\[gem\]/);
  assert.match(page.html, /:item\[stick\]/);
  assert.doesNotMatch(page.html, /data-item=|mc-command/);
  assert.deepEqual(page.links, []);
});

test('command cards render shorthand and escape YAML text including argument descriptions', () => {
  const command = fence('command', [
    'command: /tpa <玩家>', 'description: "<script>示例</script>"',
    'permission: server.tpa', 'cooldown: 30s', 'args:', '  玩家: "<对方>"',
  ].join('\n'));
  const { page } = wiki(command + '\n\n' + fence('command', '/help'));
  assert.equal(page.html.match(/class="mc-command"/g)?.length, 2);
  for (const value of ['/help', '/tpa', '&lt;玩家&gt;', '&lt;对方&gt;', 'server.tpa', '30s', '&lt;script&gt;']) {
    assert.ok(page.html.includes(value), value);
  }
  assert.doesNotMatch(page.html, /<script>/);
});

test('shaped crafting aggregates duplicate slots and avoids a backlink to the current article', () => {
  const grid = 'grid:\n  - [gem, gem, gem]\n  - [null, stick, null]\n  - [null, stick, null]';
  const { page, gem, stick } = wiki(fence('crafting', grid));
  assert.deepEqual(page.recipe, [{ item: 'gem', count: 3 }, { item: 'stick', count: 2 }]);
  assert.deepEqual(gem.backlinks, ['page']);
  assert.deepEqual(stick.backlinks, ['page']);
  assert.deepEqual(page.backlinks, []);
  assert.match(page.html, /data-item="gem"/);
  assert.match(page.html, /data-item="stick"/);
});

test('shapeless crafting links ingredients and the named output without changing the host recipe', () => {
  const { page, gem, result } = wiki(fence('crafting', 'ingredients: [gem]\nresult: result\ncount: 4'));
  assert.deepEqual(page.recipe, []);
  assert.deepEqual(gem.backlinks, ['page']);
  assert.deepEqual(result.backlinks, ['page']);
  assert.match(page.html, /href="\/manual\/wiki\/result\/"/);
  assert.match(page.html, /×4/);
});

test('an explicit recipe takes priority over the first 2x2 grid and later alternatives', () => {
  const grid = fence('crafting', 'grid: [[gem, gem], [null, null]]');
  const alternatives = grid + '\n\n' + fence('crafting', 'ingredients: [stick]');
  assert.deepEqual(wiki(alternatives).page.recipe, [{ item: 'gem', count: 2 }]);
  const result = wiki('---\nrecipe: [{item: stick, count: 3}]\n---\n' + alternatives);
  assert.deepEqual(result.page.recipe, [{ item: 'stick', count: 3 }]);
});

test('component diagnostics report the original line even after frontmatter and a heading', () => {
  const body = ['---', 'title: 示例', '---', '# 示例', '', '普通段落', '', '```crafting', 'ingredients: [missing]', '```'];
  assert.throws(() => wiki(body.join('\r\n')), /page\.md: 第 8 行 .*missing/);
});

test('invalid metadata, commands and recipes identify the offending file', () => {
  for (const field of ['lore: wrong', 'enchantments: [2]']) {
    assert.throws(() => wiki('---\n' + field + '\n---'), /page\.md/);
  }
  for (const body of ['command: help', '/help\n/tpa', 'command: /tpa\nargs: [player]']) {
    assert.throws(() => wiki(fence('command', body)), /page\.md/);
  }
  for (const body of [
    'ingredients: [missing]', 'ingredients: [gem]\nresult: missing',
    'ingredients: []', 'ingredients: [gem]\ncount: 0', 'ingredients: [gem]\ncount: 1.5',
    'grid: [[gem, stick], [null]]',
  ]) {
    assert.throws(() => wiki(fence('crafting', body)), /page\.md/);
  }
});

test('a configured server is searchable and safely rendered without polling by default', () => {
  const demo = {
    name: '星河生存', address: 'play.example.org:25566', icon: 'sprites/gem.png',
    description: '<script>示例</script>', version: '1.21.4',
  };
  const { page } = wiki(fence('server', 'id: demo'), true, { demo });
  for (const text of [demo.name, demo.address]) {
    assert.ok(page.text.includes(text), text);
    assert.ok(page.html.includes(text), text);
  }
  for (const text of ['class="mc-server"', 'aria-label="复制服务器地址"', '/manual/sprites/gem.png', '&lt;script&gt;', demo.version]) {
    assert.ok(page.html.includes(text), text);
  }
  assert.doesNotMatch(page.html, /<script>|data-server=/);
});

test('only opt-in server cards expose status query parameters for their edition', () => {
  const java = wiki(fence('server', 'address: play.example.org\nport: 25566\nstatus: true')).page;
  assert.match(java.html, /data-server="play\.example\.org:25566"/);
  assert.match(java.html, /data-edition="java"/);
  const bedrock = wiki(fence('server', 'address: be.example.org:19133\nedition: bedrock\nstatus: true')).page;
  assert.match(bedrock.html, /data-server="be\.example\.org:19133"/);
  assert.match(bedrock.html, /data-edition="bedrock"/);
  const literal = wiki(fence('server', 'id: unknown'), false).page;
  assert.match(literal.html, /language-server/);
  assert.doesNotMatch(literal.html, /mc-server|data-server=/);
});

test('invalid server cards identify the source file and fence line', () => {
  const address = 'address: play.example.org';
  for (const body of [
    'id: unknown', 'id: demo\n' + address, 'name: missing-address', 'address: https://example.org/path',
    address + ':25565\nport: 25566', address + ':65536',
    ...['port: 0', 'port: 65536', 'port: 1.5', 'edition: other', 'version: 123', 'status: "true"', 'icon: ../icon.png']
      .map(field => address + '\n' + field),
  ]) {
    const source = '# 示例\n\n' + fence('server', body);
    assert.throws(() => wiki(source, true, { demo: { address: 'demo.example.org' } }), /page\.md: 第 3 行/, body);
  }
});

test('status requests share in-flight work, cache results and refresh without trusting HTML', async t => {
  const address = 'play.example.org:25566';
  const responses = [
    { online: true, version: { name_clean: '1.21' }, players: { online: 0, max: 64 }, motd: { clean: ' 欢迎 ', html: '<b>html</b>' } },
    { online: false, players: { online: 12 } },
    { online: true, version: { name: '1.21.20' }, players: { online: 3, max: null } },
  ];
  const fetch = t.mock.method(globalThis, 'fetch', async () => Response.json(responses.shift()));
  const java = () => getServerStatus('java', address);
  const expected = { state: 'online', version: '1.21', players: '0 / 64', motd: '欢迎' };
  assert.deepEqual(await Promise.all([java(), java()]), [expected, expected]);
  assert.deepEqual(await java(), expected);
  assert.equal(fetch.mock.callCount(), 1);
  assert.equal(fetch.mock.calls[0].arguments[0], 'https://api.mcstatus.io/v2/status/java/play.example.org:25566?query=false');
  assert.deepEqual(await getServerStatus('java', address, true), { state: 'offline' });
  assert.deepEqual(await getServerStatus('bedrock', address), { state: 'online', version: '1.21.20', players: '3', motd: '' });
  assert.equal(fetch.mock.calls[2].arguments[0], 'https://api.mcstatus.io/v2/status/bedrock/play.example.org:25566');
});

test('failed queries remain retryable and never report an offline server', async t => {
  const responses = [
    new Response(null, { status: 503 }), Response.json({ online: 'false' }),
    new Response('invalid JSON'), Response.json({ online: false }),
  ];
  t.mock.method(globalThis, 'fetch', async () => responses.shift());
  const request = () => getServerStatus('java', 'retry.example.org');
  await assert.rejects(request(), /503/);
  await assert.rejects(request(), /格式/);
  await assert.rejects(request(), SyntaxError);
  assert.deepEqual(await request(), { state: 'offline' });
});

test('server announcements prefer raw codes, fall back to clean text and ignore HTML', async t => {
  const messages = [
    { raw: '§a欢迎\n§b旅行者', clean: '欢迎\n旅行者' },
    { raw: ' ', clean: '纯文本' }, { raw: 42 },
  ];
  t.mock.method(globalThis, 'fetch', async () => Response.json({
    online: true, motd: { ...messages.shift(), html: '<b>html</b>' },
  }));
  for (const expected of ['§a欢迎\n§b旅行者', '纯文本', '']) {
    const status = await getServerStatus('java', 'motd.example.org', true);
    assert.equal(status.motd, expected);
  }
});

test('Java MOTD handles the full palette, stacked styles, color changes and reset', () => {
  const palette = parseMotd([...('0123456789abcdef')].map(code => '§' + code + '字').join(''), 'java');
  assert.equal(new Set(palette.map(run => run.color)).size, 16);
  assert.deepEqual(parseMotd('§A§l绿§m§n§o字\n§b青§r默认§k文本', 'java'), [
    { text: '绿', color: '#55ff55', bold: true },
    { text: '字\n', color: '#55ff55', bold: true, strike: true, underline: true, italic: true },
    { text: '青', color: '#55ffff' }, { text: '默认' }, { text: '文本' },
  ]);
  assert.deepEqual(parseMotd('§a§r', 'java'), []);
});

test('Bedrock material colors keep decorations and override Java m/n effects', () => {
  assert.deepEqual(parseMotd('§l§m红石§n铜§r重置', 'bedrock'), [
    { text: '红石', color: '#971607', bold: true },
    { text: '铜', color: '#b4684d', bold: true },
    { text: '重置' },
  ]);
});

test('MOTD accepts both RGB encodings and leaves unrelated text and unknown codes alone', () => {
  for (const marker of ['§', '&']) {
    assert.deepEqual(parseMotd('§#12ab56甲§x§a§b§1§2§3§4乙§c丙'.replaceAll('§', marker), 'java'), [
      { text: '甲', color: '#12ab56' }, { text: '乙', color: '#ab1234' }, { text: '丙', color: '#ff5555' },
    ]);
  }
  const plain = 'R&D &amp; ?a=1&b=2 §z §#zzzzzz <b>欢迎</b>';
  assert.deepEqual(parseMotd(plain, 'java'), [{ text: plain }]);
  assert.deepEqual(parseMotd('&aHello&bWorld R&D', 'java'), [
    { text: 'Hello', color: '#55ff55' }, { text: 'World R&D', color: '#55ffff' },
  ]);
});

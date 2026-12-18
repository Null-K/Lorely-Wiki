export const site = {
  title: 'Lorely',
  author: 'PuddingKC',
  game: 'Minecraft',
  description: 'Minecraft Java 版生存资料，收录方块、物品、生物、工具与装备、生物群系和生存指南。',
  accent: '#b8ef77',
  theme: 'auto',    // 'auto' 跟随系统，允许手动切换 | 'light' 强制亮色 | 'dark' 强制暗色
  animations: 'on', // 'on' 强制启用 | 'off' 强制禁用 | 'system' 跟随系统
  backToTop: true,  // 向下滚动 300px 后显示返回顶部按钮，设为 false 可关闭
  protectImages: true, // 自动混淆 public/ 下的内容图片，无需改写路径。公开仓库中的原图仍可下载
  minecraft: true,  // 启用彩色文本、物品提示与来源、用途，以及 command / crafting / trade / server / permissions / skin / team 代码块
  githubUrl: 'https://github.com/Null-K/Lorely-Wiki',
  journeyLabel: '第一天生存指南',
  journeyDescription: '从采集第一块原木起步，备齐物资撑过第一个夜晚。',
  searchHint: '搜索词条、标签或正文…',
  demoNotice: '本示例为非官方 Minecraft 项目，与 Mojang 或 Microsoft 无关，且未经其批准。',
  version: 'Java Edition',
  about: {
    title: '关于文档', // 侧栏、面包屑和页面标题，正文在 content/about.md
    // label: '关于', // 可选，仅修改侧栏文字
    icon: 'book-open',
  },
  home: {
    heroImage: 'scenes/valley.webp',
    heroImageSmall: 'scenes/valley-small.webp', // 可选的小屏横幅，留空时使用 heroImage
    heroAlt: '睡在泥土小屋中的狐狸',
    startSlug: 'first-night',
    startLabel: '度过第一晚',
  },
};

export function aboutTitle() {
  return site.about?.title?.trim() || '关于文档';
}

// 用 server 代码块的 id 引用。仅 status: true 时，访客浏览器会向 MCStatus.io 查询该地址。
export const servers = {
  demo: {
    name: 'MCStatus 演示服',
    address: 'demo.mcstatus.io', // 可带端口，如 play.example.com:25566
    edition: 'java',             // 'java' 或 'bedrock'
    icon: 'sprites/grass-block.png',
    status: true,
  },
};

export const categories = [
  { id: 'blocks', title: '方块图鉴', icon: 'box', image: 'sprites/grass-block.png', description: '方块的采集、合成与用途' },
  { id: 'items', title: '物品图鉴', icon: 'gem', image: 'sprites/diamond.png', description: '材料、燃料与食物' },
  { id: 'mobs', title: '生物图鉴', icon: 'paw-print', image: 'sprites/pig.png', description: '动物的习性、繁殖与掉落物' },
  { id: 'equipment', title: '工具与装备', icon: 'pickaxe', image: 'sprites/diamond-sword.png', description: '工具与武器的合成配方和耐久度' },
  { id: 'biomes', title: '生物群系', icon: 'trees', image: 'sprites/forest.png', description: '地形特征与自然资源' },
  { id: 'guides', title: '生存指南', icon: 'book-open', image: 'sprites/first-night.png', description: '从搭建庇护所到地下采矿' },
];

export const storageKeys = {
  saved: 'lorely:minecraft:saved:v1',
  progress: 'lorely:minecraft:progress:v1',
  theme: 'lorely:theme:v1',
};

// Read existing installations until a preference is saved under its new key.
export const legacyKeys = {
  'lorely:minecraft:saved:v1': 'mistfall:minecraft:saved:v1',
  'lorely:minecraft:progress:v1': 'mistfall:minecraft:progress:v1',
  'lorely:theme:v1': 'mistfall:theme:v1',
};

export const journeyTasks = [
  { id: 'collect-logs', title: '收集 4 块原木', detail: '用 3 块原木做木板与木棍，留 1 块烧成木炭。', slug: 'oak-log' },
  { id: 'craft-table', title: '合成工作台', detail: '用 4 块木板填满物品栏里的合成格。', slug: 'crafting-table' },
  { id: 'craft-pickaxe', title: '制作石镐', detail: '先用木镐挖出 3 块圆石，再搭配 2 根木棍合成石镐。', slug: 'stone-pickaxe' },
  { id: 'first-shelter', title: '点亮第一间庇护所', detail: '天黑前封好入口并插上火把，安心熬过第一晚。', slug: 'first-night' },
];

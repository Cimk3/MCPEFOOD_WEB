/**
 * 站点内容数据源
 * 所有版本、文件、校验值、命令与统计均来自 A-Bite-of-Time 仓库的
 * README.md / docs / build-report.json / validation-report.json / v1.2.0 Release 页面，请勿臆造。
 * 文案面向普通玩家：先说“能做什么、怎么做”，术语尽量换成大白话。
 */

export const REPO = 'https://github.com/Cimk3/A-Bite-of-Time'
export const REPO_RELEASES = `${REPO}/releases`
export const REPO_LATEST = `${REPO}/releases/latest`
export const REPO_DOCS = `${REPO}/blob/main/docs`
export const REPO_LICENSE = `${REPO}/blob/main/LICENSE`
export const REPO_ISSUES = `${REPO}/issues`

export const SITE = {
  name: '方寸街区',
  enName: 'Fangcun District',
  formerName: '方寸食光',
  repoTitle: 'A Bite of Time',
  tagline: '从一桌好菜，到一整条街。',
  description:
    '给 Minecraft 基岩版创造模式用的装饰附加包：106 道能吃的菜，再加上超市、便利店、餐厅、邮局、医院、学校、机场、消防站、洗衣店、维修店等 530+ 件摆件，帮你把空荡荡的建筑，变成有人生活的街区。',
  version: '1.2.0',
  buildId: '1.2.0-release.1',
  releaseDate: '2026-12-12',
  target: '基岩版 26.70',
  targetFull: 'Minecraft 基岩版（国际版）26.70',
  platforms: 'Windows · 安卓',
  license: 'MIT',
} as const

/** public/previews 下的离线预览图 */
export function preview(file: string): string {
  return `${import.meta.env.BASE_URL}previews/${file}`
}

export interface Stat {
  value: string
  unit: string
  label: string
  note: string
}

export const STATS: Stat[] = [
  { value: '106', unit: '道', label: '能吃的菜', note: '中餐、西餐、日料、甜品、饮品' },
  { value: '533', unit: '件', label: '物品', note: '菜品、餐具、设备、摆件全都算上' },
  { value: '35+', unit: '类', label: '生活场景', note: '超市、学校、机场、医院、消防站…' },
  { value: '0', unit: '个', label: '实验开关', note: '不用开任何实验性玩法' },
]

export interface Feature {
  icon: string
  title: string
  body: string
}

export const FEATURES: Feature[] = [
  {
    icon: 'bowl',
    title: '一桌好菜，真的能吃',
    body: '106 道菜覆盖中餐、西餐、日料、甜品和饮品，配上碗、盘、杯、托盘，还有饺子和小笼包展示蒸笼，摆盘自由组合。',
  },
  {
    icon: 'shop',
    title: '一整座城，什么店都有',
    body: '超市、便利店、学校、机场、消防站、洗衣店、维修店、邮局、医院、健身房……533 件摆件，搭一整片街区都够用。',
  },
  {
    icon: 'screen',
    title: '大多好看，有的能玩',
    body: '大部分电器和屏幕是固定画面的装饰；也有能打开桌面和文件的 Linux 模拟电脑，台灯与路灯会常亮发光，六种工作台柜面还能接着摆物件。',
  },
  {
    icon: 'shield',
    title: '不改原版，放心装',
    body: '不会替换游戏原有的方块、贴图和光照，原版世界该是什么样还是什么样。',
  },
  {
    icon: 'chest',
    title: '老存档照样能用',
    body: '从旧版本或「方寸食光」升级过来，已经摆好的东西都会保留，新内容只做“加法”。保险起见，升级前先复制一份世界。',
  },
  {
    icon: 'phone',
    title: '电脑手机都能玩',
    body: '支持 Windows 和安卓版。导入后在世界里打开就行，光影（灵动视效）下也有专门的材质。',
  },
]

export interface GalleryImage {
  file: string
  label: string
  en: string
  wide?: boolean
}

export interface GalleryGroup {
  key: string
  label: string
  note: string
  images: GalleryImage[]
}

export const GALLERY: GalleryGroup[] = [
  {
    key: 'district',
    label: '街区新店',
    note: '便利店 · 酒店 · 书店 · 邮局 · 街道',
    images: [
      { file: 'patch_100_district_store.png', label: '便利店', en: 'STORE', wide: true },
      { file: 'patch_100_district_hotel.png', label: '酒店与家电', en: 'HOTEL' },
      { file: 'patch_100_district_books.png', label: '书店', en: 'BOOKS' },
      { file: 'patch_100_district_street.png', label: '街道小件', en: 'STREET' },
      { file: 'patch_099_post_countertop.png', label: '社区邮局 · 柜台', en: 'POST' },
      { file: 'patch_099_post_fixtures.png', label: '社区邮局 · 邮筒与自提柜', en: 'POST' },
    ],
  },
  {
    key: 'dishes',
    label: '菜品与餐具',
    note: '106 道菜 · 15 种餐具 · 随意搭配',
    images: [
      { file: 'menu.png', label: '全部菜品一览', en: 'MEALS', wide: true },
      { file: 'category_chinese.png', label: '中餐 46 道', en: 'CHINESE' },
      { file: 'category_japanese.png', label: '日料 13 道', en: 'JAPANESE' },
      { file: 'category_dessert.png', label: '甜品 13 道', en: 'DESSERT' },
      { file: 'category_drink.png', label: '饮品 11 款', en: 'DRINK' },
      { file: 'tableware.png', label: '碗盘餐具', en: 'TABLEWARE' },
    ],
  },
  {
    key: 'leisure',
    label: '休闲娱乐',
    note: '健身房 · 电影院 · 音乐工作室 · 咖啡店',
    images: [
      { file: 'patch_095_gym.png', label: '健身房', en: 'GYM', wide: true },
      { file: 'patch_095_cinema.png', label: '电影院', en: 'CINEMA' },
      { file: 'patch_095_music_studio.png', label: '音乐工作室', en: 'STUDIO' },
      { file: 'patch_096_cafe.png', label: '咖啡店', en: 'CAFE' },
      { file: 'patch_096_pastry_full.png', label: '西点柜（能放食物）', en: 'PASTRY' },
      { file: 'kitchen.png', label: '厨房设备', en: 'KITCHEN' },
    ],
  },
  {
    key: 'medical',
    label: '医院与实验室',
    note: 'CT、核磁共振、ICU 病床、化验仪器……',
    images: [
      { file: 'patch_085_medical.png', label: '医院设备全家福', en: 'HOSPITAL', wide: true },
      { file: 'patch_086_medical_front.png', label: 'ICU 设备', en: 'ICU' },
      { file: 'patch_097_devices.png', label: '核磁共振与 Linux 电脑', en: 'MRI' },
      { file: 'medical_equipment.png', label: '医疗器械', en: 'MEDICAL' },
      { file: 'patch_080_laboratory.png', label: '实验室设备', en: 'LAB' },
      { file: 'patch_086_medical_rear.png', label: 'ICU 设备 · 背面', en: 'ICU REAR' },
    ],
  },
  {
    key: 'devices',
    label: '电器与屏幕',
    note: '电脑、笔记本、冰箱、广告屏',
    images: [
      { file: 'electronics.png', label: '电子设备', en: 'ELECTRONICS', wide: true },
      { file: 'office_laptops.png', label: '笔记本电脑', en: 'LAPTOPS' },
      { file: 'patch_091_computers.png', label: '台式电脑', en: 'COMPUTERS' },
      { file: 'home_appliances.png', label: '家电', en: 'APPLIANCES' },
      { file: 'details_fridges.png', label: '冰箱冷柜', en: 'FRIDGES' },
      { file: 'digital_ad_screens.png', label: '电子广告屏', en: 'AD SCREENS' },
    ],
  },
  {
    key: 'city',
    label: '城市与海报',
    note: '服装店 · 办事大厅 · 警务 · 新闻 · 美食海报',
    images: [
      { file: 'poster_wall.png', label: '美食海报墙', en: 'POSTERS', wide: true },
      { file: 'patch_072_clothing.png', label: '服装店', en: 'CLOTHING' },
      { file: 'patch_073_government.png', label: '办事大厅', en: 'SERVICE HALL' },
      { file: 'patch_082_police.png', label: '警务用品', en: 'POLICE' },
      { file: 'patch_074_news_equipment.png', label: '新闻演播', en: 'NEWS' },
      { file: 'patch_096_civic.png', label: '自助终端与饮水机', en: 'CIVIC' },
    ],
  },
]

export interface AssetItem {
  name: string
  label: string
  desc: string
  size: string
  sha256: string
  url: string
  primary?: boolean
  kind: string
}

const DL = `${REPO}/releases/download/v1.2.0`

export const ASSETS: AssetItem[] = [
  {
    name: 'FangcunDistrict-1.2.0.mcaddon',
    label: '一键安装包',
    desc: '推荐！两个包都在里面，下载后双击就能导入游戏。',
    size: '36.4 MB',
    sha256: '59fab0311eab4ac2d4a59cc35f1d220175fc29a9ad531d008f43f213fc1b70e9',
    url: `${DL}/FangcunDistrict-1.2.0.mcaddon`,
    primary: true,
    kind: 'MCADDON',
  },
  {
    name: 'FangcunDistrict_BP-1.2.0.mcpack',
    label: '行为包',
    desc: '让物品能放、能吃、能互动。单独下载时，必须和下面的资源包一起用。',
    size: '3.31 MB',
    sha256: 'f9a7b9d3367f90adea1bafb95c7156ddea47ce4e1625a806bc684d836b23dd8d',
    url: `${DL}/FangcunDistrict_BP-1.2.0.mcpack`,
    kind: 'MCPACK',
  },
  {
    name: 'FangcunDistrict_RP-1.2.0.mcpack',
    label: '资源包',
    desc: '负责物品“长什么样”：模型和贴图。必须和上面的行为包一起用。',
    size: '35.7 MB',
    sha256: '36f0ced1b2f5547e584b8ee44f217123dfd9e6d083aeb852040449ca39615cce',
    url: `${DL}/FangcunDistrict_RP-1.2.0.mcpack`,
    kind: 'MCPACK',
  },
  {
    name: 'FangcunDistrict-source-1.2.0.zip',
    label: '源代码',
    desc: '给想研究或二次创作的开发者，普通玩家不需要。',
    size: '116 MB',
    sha256: '5cc04aadd7a95b9511923ad6bf3366bb6e0b312824aa2145759df354d29c327d',
    url: `${DL}/FangcunDistrict-source-1.2.0.zip`,
    kind: 'ZIP',
  },
  {
    name: 'SHA256SUMS.txt',
    label: '校验清单',
    desc: '用来确认下载的文件没有损坏，普通玩家不需要。',
    size: '391 Bytes',
    sha256: '0d9016bb9b77133f9b986c703dfccb787267d39196c2d0b47a1852bd1f58bc49',
    url: `${DL}/SHA256SUMS.txt`,
    kind: 'TXT',
  },
]

export interface HistoryItem {
  version: string
  date: string
  title: string
  url: string
}

export const HISTORY: HistoryItem[] = [
  { version: '1.1.1', date: '2026-12-07', title: '新增消防救援、洗衣店、维修店与公交站，修复六件台柜外观', url: `${REPO}/releases/tag/v1.1.1` },
  { version: '1.0.1', date: '2026-11-28', title: '重做 ASML 光刻机，精修四款笔记本、吹风机与冷柜', url: `${REPO}/releases/tag/v1.0.1` },
  { version: '1.0.0', date: '2026-11-28', title: '更名「方寸街区」，新增酒店、书店、便利店等 19 件', url: `${REPO}/releases/tag/v1.0.0` },
  { version: '0.9.9', date: '2026-11-25', title: '新增社区邮局：柜台、邮筒、自提柜', url: `${REPO}/releases/tag/v0.9.9` },
  { version: '0.9.7r1', date: '2026-11-24', title: '新增核磁共振、Linux 模拟电脑和四道中餐', url: `${REPO}/releases/tag/v0.9.7r1` },
  { version: '0.9.3', date: '2026-11-08', title: '公园、咖啡店、警察局等新场景与模型修复', url: `${REPO}/releases/tag/v0.9.3` },
  { version: '0.8.6', date: '2026-11-06', title: 'ICU 病床变窄，医院设备重做', url: `${REPO}/releases/tag/v0.8.6` },
  { version: '0.8.2', date: '2026-11-06', title: '新增医院、警务和大酒店摆件', url: `${REPO}/releases/tag/v0.8.2` },
  { version: '0.8.1', date: '2026-10-31', title: '优化加载，减少卡顿', url: `${REPO}/releases/tag/v0.8.1` },
]

export interface Cmd {
  fn: string
  desc: string
  group: string
}

export const COMMANDS: Cmd[] = [
  { fn: 'tasting_120', desc: '领取 1.2.0 全部 19 件新品', group: '常用' },
  { fn: 'tasting_new', desc: '领取 1.0 街区展示物品', group: '常用' },
  { fn: 'tasting_all_chinese', desc: '领取全部中餐', group: '常用' },
  { fn: 'build_info', desc: '查看当前装的是哪个版本', group: '常用' },
  { fn: 'supermarket', desc: '超市（货架、冷柜、收银、购物车）', group: '街区' },
  { fn: 'fire_rescue', desc: '消防救援', group: '街区' },
  { fn: 'laundry_shop', desc: '洗衣店', group: '街区' },
  { fn: 'repair_shop', desc: '维修店', group: '街区' },
  { fn: 'bus_stop', desc: '公交候车亭与单车停放', group: '街区' },
  { fn: 'district_store', desc: '便利店', group: '街区' },
  { fn: 'district_hotel', desc: '酒店与家电', group: '街区' },
  { fn: 'district_books', desc: '书店', group: '街区' },
  { fn: 'district_street', desc: '街道小件', group: '街区' },
  { fn: 'post_office', desc: '社区邮局', group: '街区' },
  { fn: 'cafe', desc: '咖啡店', group: '街区' },
  { fn: 'park', desc: '公园', group: '街区' },
  { fn: 'gym', desc: '健身房', group: '休闲' },
  { fn: 'cinema', desc: '电影院', group: '休闲' },
  { fn: 'music_studio', desc: '音乐工作室', group: '休闲' },
  { fn: 'education', desc: '教育（黑板、讲台、图书馆终端）', group: '场景' },
  { fn: 'civil_aviation', desc: '民航与机场（航班屏、值机、行李车）', group: '场景' },
  { fn: 'medical_equipment', desc: '医院设备', group: '场景' },
  { fn: 'laboratory_equipment', desc: '实验室设备', group: '场景' },
  { fn: 'police_station', desc: '警察局', group: '场景' },
  { fn: 'finance', desc: '金融', group: '场景' },
  { fn: 'electronics', desc: '电子设备', group: '场景' },
  { fn: 'digital_ad_screens', desc: '电子广告屏', group: '场景' },
  { fn: 'clothing_store', desc: '服装店（衣架和衣服）', group: '场景' },
  { fn: 'government_equipment', desc: '办事大厅设备', group: '场景' },
  { fn: 'transit_equipment', desc: '交通站务', group: '场景' },
]

export const CMD_PREFIX = '/function mcpe_food/'

export interface DocLink {
  label: string
  desc: string
  url: string
}

export const DOC_LINKS: DocLink[] = [
  { label: '1.2.0 新品与摆放说明', desc: '19 件新品清单与挂墙/台面摆放要求', url: `${REPO_DOCS}/RELEASE_v1.2.0.md` },
  { label: '完整物品清单', desc: '每一件物品的名字和分类', url: `${REPO_DOCS}/CATALOG.md` },
  { label: '更新日志', desc: '每个版本具体改了什么', url: `${REPO_DOCS}/CHANGELOG.md` },
  { label: '已知问题', desc: '目前已经发现、还没修好的问题', url: `${REPO_DOCS}/KNOWN_ISSUES.md` },
]

export const DEV_LINKS: DocLink[] = [
  { label: '测试记录', desc: 'VALIDATION.md', url: `${REPO_DOCS}/VALIDATION.md` },
  { label: '1.1.0 复验说明', desc: 'TRIAL_1.1.0.md', url: `${REPO_DOCS}/TRIAL_1.1.0.md` },
  { label: '广告画说明', desc: 'ADVERTISEMENTS.md', url: `${REPO_DOCS}/ADVERTISEMENTS.md` },
  { label: '开发维护说明', desc: 'DEVELOPMENT.md', url: `${REPO_DOCS}/DEVELOPMENT.md` },
  { label: '项目背景', desc: 'PROJECT_CONTEXT.md', url: `${REPO_DOCS}/PROJECT_CONTEXT.md` },
  { label: '开发进度', desc: 'PROGRESS.md', url: `${REPO_DOCS}/PROGRESS.md` },
]

export interface Faq {
  q: string
  a: string
}

export const FAQ: Faq[] = [
  {
    q: '「方寸街区」和「方寸食光」是什么关系？',
    a: '是同一个附加包。内容早就不只是吃的了，所以从 1.0.0 起改名为「方寸街区」。旧版本里的物品、存档记录都保留着，可以直接升级到 1.2.0。',
  },
  {
    q: '我之前装的是旧版本（或「方寸食光」），怎么升级？',
    a: '先复制一份世界做备份。然后导入新的 .mcaddon，在世界设置里启用 1.2.0 的行为包和资源包，并把旧版本关掉，不要两个同时开。进游戏后输入 /function mcpe_food/build_info，显示 1.2.0-release.1 就对了。',
  },
  {
    q: '怎么快速拿到 1.2.0 的全部新品？',
    a: '在创造模式聊天栏输入 /function mcpe_food/tasting_120，就能一次性领齐超市、教育、民航机场、蒸笼和电气设备共 19 件新品（需要先在世界设置里打开作弊）。',
  },
  {
    q: '要不要打开“实验性玩法”？',
    a: '不用。导入之后，在世界设置里把这个附加包打开就行，任何实验开关都不需要动。',
  },
  {
    q: '为什么有“行为包”和“资源包”两个东西？',
    a: '可以理解成“身体”和“衣服”：行为包让物品能放、能吃、能互动，资源包决定物品长什么样。两个必须是同一个版本、而且都要打开，否则会出现物品看不见或者用不了。下载“一键安装包”就不用操心，两个都在里面。',
  },
  {
    q: '东西放不上去怎么办？',
    a: '先看看屏幕上的提示：游戏会直接告诉你是“缺少支撑”“上方空间不够”“前面被挡住”还是“区块还没加载”。比如 1.2.0 的黑板需要横向连续 3 格背墙，航班屏需要 2 格背墙，空调外机需要 1 格背墙；电子秤和蒸笼可以直接摆在消防接警台、折衣台、维修工作台等六种台柜上面。',
  },
  {
    q: '菜能吃吗？电器和购物车能用吗？',
    a: '106 道菜都可以吃；1.2.0 新增的两款饺子/小笼包蒸笼仅供展示。购物车和机场行李车是固定摆件，不能推着走；大部分电脑、电视、广告屏、收银机也只是装饰，例外是 Linux 模拟电脑可以打开桌面和文件管理器。台灯和路灯会真的发光。',
  },
  {
    q: '衣服能穿在身上吗？',
    a: '不能。衣服是用来挂在服装店的衣架、人台上展示的，也不能单独放在地上。',
  },
  {
    q: '大件设备（比如病床）怎么收起来？',
    a: '空着手点一下它，就会出现收回的选项。病床点床头或床尾都可以，整张床会一起收回。',
  },
  {
    q: '会弄坏我的存档或原版材质吗？',
    a: '不会改原版的方块、贴图和光照，老存档里摆好的东西也会保留。不过装任何附加包之前，备份一下世界总是好习惯。',
  },
  {
    q: '网站上的图是游戏截图吗？',
    a: '不是。这些是作者用工具生成的预览图，用来展示物品的正面、侧面和背面造型，游戏里的实际效果会因为光线、画质设置等有所不同。',
  },
  {
    q: '手机、光影、联机都支持吗？',
    a: '目标是 Windows 和安卓上的基岩版 26.70，光影（灵动视效）也准备了对应材质。但手机触屏、联机和性能这些还在继续实测中，遇到问题欢迎到 GitHub 反馈。',
  },
]

export interface NavSection {
  id: string
  label: string
}

export const DOC_SECTIONS: NavSection[] = [
  { id: 'install', label: '安装' },
  { id: 'find', label: '找到物品' },
  { id: 'placement', label: '怎么摆放' },
  { id: 'can-do', label: '能做什么' },
  { id: 'commands', label: '命令速查' },
  { id: 'catalog', label: '都有些什么' },
  { id: 'faq', label: '常见问题' },
  { id: 'more', label: '更多资料' },
]

export const INSTALL_STEPS = [
  {
    icon: 'download',
    title: '下载',
    body: '下载“一键安装包”（.mcaddon 文件），大约 36 MB。',
    tip: '装之前，建议先备份你的世界',
  },
  {
    icon: 'chest',
    title: '双击导入',
    body: '双击下载好的文件，Minecraft 会自动打开并完成导入。',
    tip: '安卓可用“用 Minecraft 打开”',
  },
  {
    icon: 'book',
    title: '在世界里打开',
    body: '编辑世界 → 行为包 / 资源包，把“方寸街区”都启用。不用开实验性玩法。',
    tip: '旧版本记得关掉，别同时开',
  },
  {
    icon: 'shop',
    title: '开始摆！',
    body: '进入创造模式，在物品栏里就能找到所有新物品。',
    tip: '输入 /function mcpe_food/tasting_120 领新品',
  },
]

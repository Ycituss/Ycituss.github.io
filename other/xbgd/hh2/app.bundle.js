/* 自动生成，请勿直接编辑。源码见 js/，重新生成：node tools/build.mjs
   src:c951fd52e88309fa */
(function () {
'use strict';
const __cache = new Map();
const __def = (o, k, get) => Object.defineProperty(o, k, { get, enumerable: true, configurable: false });
const __modules = {
  "js/core/data.js": function (__exports, __require, __def) {
/**
 * 花种、花色、配方与星海岛屿的权威数据。
 * 来源：kazari-qwp/petit-planet-flower-breeding（scripts/recipes.py / references/rules.md），
 * 与旧版 index.html 的 FLOWER_BOOK 一致，并新增常驻花「矮牵牛」（14 花种 / 93 色 / 51 配方）。
 */

const FLOWER_BOOK = {
  ice: { name: '冰凌花', colors: { W: ['白', 2253, 958, 0], O: ['橙', 2415, 952, 0], R: ['红', 2412, 1103, 0], H: ['奶黄', 2608, 952, 1], T: ['奶桃', 2605, 1103, 1], B: ['浅蓝', 2605, 1254, 2], G: ['寒霜', 2605, 1411, 3] }, recipes: { WO: [1, 'H'], WR: [1, 'T'], WH: [2, 'B'], WB: [3, 'G'] } },
  ma: { name: '大花马齿苋', colors: { W: ['白', 293, 2346, 0], P: ['紫', 455, 2340, 0], Y: ['黄', 290, 2497, 0], E: ['嫣红', 649, 2340, 1], A: ['炽橙', 646, 2491, 1], T: ['奶桃', 1224, 2334, 2], G: ['绮霞', 1224, 2491, 3], F: ['霞粉', 645, 2653, 3] }, recipes: { WP: [1, 'E'], YP: [1, 'A'], WE: [2, 'T'], YT: [3, 'G'], TT: [3, 'F'] } },
  bell: { name: '风铃草', colors: { W: ['白', 291, 1609, 0], Y: ['黄', 288, 1759, 0], C: ['青', 451, 1754, 0], P: ['浅粉', 647, 1603, 1], B: ['淡蓝', 644, 1754, 1], F: ['绯粉', 644, 1905, 2], G: ['星漫', 644, 2062, 3] }, recipes: { WW: [1, 'P'], CY: [1, 'B'], YP: [2, 'F'], BF: [3, 'G'] } },
  rose: { name: '月季', colors: { P: ['粉', 931, 318, 0], B: ['蓝', 1093, 312, 0], T: ['青', 931, 480, 0], C: ['紫霞', 1286, 312, 1], H: ['奶黄', 1286, 474, 1], K: ['黑绒', 1287, 632, 2] }, recipes: { PB: [1, 'C'], TT: [1, 'H'], CC: [2, 'K'] } },
  daisy: { name: '雏菊', colors: { Y: ['黄', 280, 316, 0], W: ['白', 442, 310, 0], C: ['青', 279, 475, 0], P: ['淡粉', 635, 310, 1], S: ['青夏', 634, 469, 1], V: ['堇紫', 635, 630, 2] }, recipes: { YW: [1, 'P'], CC: [1, 'S'], SP: [2, 'V'] } },
  lily: { name: '百合', colors: { W: ['白', 1597, 318, 0], Y: ['黄', 1759, 312, 0], C: ['青', 1596, 477, 0], H: ['灿黄', 1952, 312, 1], V: ['紫霞', 1951, 471, 1], K: ['黑绒', 1951, 633, 2] }, recipes: { WY: [1, 'H'], CC: [1, 'V'], VV: [2, 'K'] } },
  protea: { name: '帝王花', colors: { P: ['紫', 2243, 317, 0], W: ['白', 2406, 311, 0], R: ['红', 2242, 480, 0], T: ['奶桃', 2599, 311, 1], M: ['瑰茶', 2597, 474, 1], S: ['炽霞', 2596, 632, 2] }, recipes: { PW: [1, 'T'], RR: [1, 'M'], MM: [2, 'S'] } },
  amaryllis: { name: '朱顶红', colors: { R: ['红', 281, 975, 0], W: ['白', 443, 969, 0], O: ['橘', 279, 1134, 0], T: ['奶桃', 636, 969, 1], Y: ['雀黄', 634, 1128, 1], S: ['青夏', 635, 1289, 2] }, recipes: { RW: [1, 'T'], OO: [1, 'Y'], YY: [2, 'S'] } },
  sunflower: { name: '向日葵', colors: { R: ['红', 930, 971, 0], Y: ['黄', 1092, 965, 0], G: ['绿', 928, 1134, 0], O: ['炽橙', 1285, 965, 1], H: ['奶黄', 1283, 1128, 1], P: ['淡粉', 1284, 1286, 2] }, recipes: { RY: [1, 'O'], GG: [1, 'H'], HO: [2, 'P'] } },
  agapanthus: { name: '百子莲', colors: { W: ['白', 1599, 958, 0], B: ['蓝', 1761, 952, 0], P: ['紫', 1759, 1103, 0], L: ['蓝白', 1954, 952, 1], T: ['奶桃', 1952, 1103, 1], K: ['黑绒', 1952, 1254, 2], S: ['摇蓝', 1952, 1412, 2] }, recipes: { WB: [1, 'L'], WP: [1, 'T'], TP: [2, 'K'], WL: [2, 'S'] } },
  dahlia: { name: '小丽花', colors: { O: ['橙', 931, 1600, 0], Y: ['黄', 1093, 1594, 0], C: ['青', 928, 1751, 0], P: ['淡粉', 1286, 1594, 1], H: ['奶黄', 1283, 1745, 1], V: ['嫣紫', 1283, 1896, 2], T: ['奶桃', 1283, 2053, 2] }, recipes: { OY: [1, 'P'], CY: [1, 'H'], PP: [2, 'V'], PH: [2, 'T'] } },
  canna: { name: '美人蕉', colors: { O: ['橙', 1608, 1737, 0], R: ['红', 1770, 1731, 0], Y: ['黄', 1606, 1888, 0], T: ['奶桃', 1963, 1731, 1], F: ['炽金', 1961, 1882, 1], J: ['玉金', 2559, 1880, 2], G: ['香槟', 2559, 1723, 3] }, recipes: { OR: [1, 'T'], YY: [1, 'F'], FF: [2, 'J'], TJ: [3, 'G'] } },
  violet: { name: '紫罗兰', colors: { P: ['粉', 1608, 2224, 0], V: ['紫罗兰', 1770, 2218, 0], C: ['青', 1768, 2368, 0], R: ['嫣红', 1964, 2218, 1], Y: ['鹅黄', 1961, 2368, 1], N: ['嫣夜', 1961, 2520, 2], S: ['星什', 2564, 2213, 3], K: ['雾绒', 2565, 2370, 3] }, recipes: { PV: [1, 'R'], PC: [1, 'Y'], RV: [2, 'N'], YN: [3, 'S'], NN: [3, 'K'] } },
  // 矮牵牛（常驻，友邻事件 / 格连商店获得）：白/红/紫基础色；朝颜、浅紫为蓝品质，浅蓝为紫品质；共 3 条配方
  petunia: { name: '矮牵牛', colors: { W: ['白', 280, 2800, 0], R: ['红', 443, 2800, 0], P: ['紫', 606, 2800, 0], A: ['朝颜', 769, 2800, 1], V: ['浅紫', 932, 2800, 1], B: ['浅蓝', 1095, 2800, 2] }, recipes: { WR: [1, 'A'], PP: [1, 'V'], AV: [2, 'B'] } },
};

/** 花种获取分类：常驻 7（含矮牵牛）/ 季节限定 1（沐雪季）/ 星海限定 6 */
const CATEGORY = {
  permanent: { label: '常驻 · 格连商店 / 友邻事件', cls: 'ok', species: ['rose', 'lily', 'daisy', 'sunflower', 'protea', 'amaryllis', 'petunia'] },
  season: { label: '季节限定 · 沐雪季', cls: 'season', species: ['ice'] },
  starsea: { label: '星海限定 · 星屿采集', cls: 't', species: ['ma', 'bell', 'agapanthus', 'dahlia', 'canna', 'violet'] },
};

const SPECIES_ORDER = [...CATEGORY.permanent.species, ...CATEGORY.season.species, ...CATEGORY.starsea.species];
/** 花种 → 获取分类（season / starsea / permanent） */
const SPECIES_CAT = (() => {
  const o = {};
  for (const [k, v] of Object.entries(CATEGORY)) for (const s of v.species) o[s] = k;
  return o;
})();
/** 获取分类优先级：限定花 > 星海花 > 常驻花 */
const CAT_RANK = { season: 3, starsea: 2, permanent: 1 };
const catRankOf = (sp) => CAT_RANK[SPECIES_CAT[sp]] || 1;
const PERMANENT = new Set(CATEGORY.permanent.species);
const DEPTH_NAME = ['白', '蓝', '紫', '金'];

/**
 * 每日品质上限：白 10 / 蓝 10 / 紫 8 / 金 6。
 * 新色与亲本复制按子代实际品质合并计数、共享账号日上限。
 * 注：上游表单校验（validate.py）只按蓝 10 / 紫 8 / 金 6 校验「新色」，
 * 且白 10 存在 3 条超限反例，这里仅作为计算口径、不做硬截断。
 */
const CAPS = [10, 10, 8, 6];
/** 上游 validate.py 的表单校验阈值（蓝/紫/金 新色） */
const FORM_CAP = { 1: 10, 2: 8, 3: 6 };

const CHUNK = 16;
const LOAD_PER_FLOWER = 75;
const LOAD_CAP = 10000;
const MAX_FLOWERS = Math.floor(LOAD_CAP / LOAD_PER_FLOWER); // 133

/** 采摘退化：蓝 7 / 紫 6 / 金 5 次后退化为同品种白品质 */
const PICK_LIMIT = { 1: 7, 2: 6, 3: 5 };

/** 星海 36 岛产出： [zone, 岛名, 别名, 攻略图编号, 漂流星数, 一图流花数, [sp:color...]] */
const ISLAND_DB = [
  ['t31', '港岸屿', '海鱼', 7, 1, 0, ['agapanthus:B', 'agapanthus:P', 'agapanthus:W']],
  ['t31', '果园屿', '作物', 8, 1, 0, []],
  ['t31', '夜岸屿', '特产', 1, 1, 0, ['ma:W', 'ma:Y', 'ma:P']],
  ['t31', '矿谷屿', '矿石', 2, 1, 0, ['ma:W', 'ma:Y', 'ma:P']],
  ['t31', '夜虫屿', '昆虫', 10, 1, 3, ['agapanthus:B', 'agapanthus:P', 'agapanthus:W']],
  ['t31', '夜市屿', '赶海', 11, 1, 3, ['canna:O', 'canna:Y', 'canna:R']],
  ['t31', '小罐屿', '河海鱼', 6, 1, 0, ['ma:W', 'ma:Y', 'ma:P']],
  ['t31', '高瀑屿', '河鱼', 5, 1, 0, ['canna:O', 'canna:Y', 'canna:R']],
  ['t31', '蓝洞屿', '赶海', 9, 1, 3, ['agapanthus:B', 'agapanthus:P', 'agapanthus:W']],
  ['t31', '栅栏屿', '昆虫', 4, 1, 0, []],
  ['t31', '掌刺屿', '特产', 3, 1, 0, ['canna:O', 'canna:Y', 'canna:R']],
  ['t31', '陶罐之屿', '潮汐星', 12, 3, 0, ['canna:O', 'ma:P', 'agapanthus:B', 'agapanthus:W']],
  ['h83', '礁石屿', '赶海', 10, 1, 3, ['violet:V', 'violet:P', 'violet:C']],
  ['h83', '海滨屿', '昆虫', 8, 1, 0, ['dahlia:Y', 'dahlia:O', 'dahlia:C']],
  ['h83', '水车屿', '河海鱼', 9, 1, 6, ['bell:W', 'bell:Y', 'bell:C']],
  ['h83', '湖心屿', '河鱼', 1, 1, 0, ['dahlia:C']],
  ['h83', '秋风屿', '特产', 2, 1, 0, []],
  ['h83', '小屋屿', '昆虫', 11, 1, 3, ['violet:V', 'violet:P', 'violet:C']],
  ['h83', '篝夜屿', '海鱼', 7, 1, 0, ['violet:V', 'violet:P', 'violet:C']],
  ['h83', '蒜园屿', '作物', 6, 1, 0, ['bell:W', 'bell:Y', 'bell:C']],
  ['h83', '竹夜屿', '特产', 5, 1, 0, []],
  ['h83', '灰矿屿', '矿石', 3, 1, 0, ['bell:W', 'bell:Y', 'bell:C']],
  ['h83', '花园之屿', '潮汐星', 12, 3, 0, []],
  ['h83', '双滩屿', '赶海', 4, 1, 0, ['dahlia:Y', 'dahlia:O', 'dahlia:C']],
  ['h84', '海滩屿', '赶海', 8, 1, 3, ['ice:W', 'ice:R', 'ice:O']],
  ['h84', '松泉屿', '特产', 7, 1, 3, ['ice:W', 'ice:R', 'ice:O']],
  ['h84', '雪原屿', '昆虫', 10, 1, 4, ['ice:W', 'ice:R', 'ice:O']],
  ['h84', '雪涛屿', '河海鱼', 9, 1, 3, ['ice:W', 'ice:R', 'ice:O']],
  ['h84', '雪矿屿', '矿石', 1, 1, 3, ['violet:V', 'violet:P', 'violet:C']],
  ['h84', '雪栈之屿', '潮汐星', 12, 3, 5, ['dahlia:Y']],
  ['h84', '小湖屿', '河鱼', 6, 1, 3, ['dahlia:Y', 'dahlia:O', 'dahlia:C']],
  ['h84', '路之屿', '海鱼', 5, 1, 3, ['ice:W', 'ice:R', 'ice:O']],
  ['h84', '雪泉屿', '特产', 4, 1, 3, ['bell:W', 'bell:C', 'bell:Y']],
  ['h84', '雪莓屿', '作物', 2, 1, 4, ['ice:W', 'ice:R', 'ice:O']],
  ['h84', '田园屿', '昆虫', 3, 1, 3, ['bell:W', 'bell:C', 'bell:Y']],
  ['h84', '龙虾屿', '赶海', 11, 1, 4, ['violet:V', 'violet:P', 'violet:C']],
];

const ZONE_NAME = { t31: '塔法 T31', h83: '禾夏 H83', h84: '沐雪季 H84' };
const TIER_NAME = ['普通（55%）', '物产丰富（35%）', '物产丰饶（10%）'];
const TIER_SHORT = ['普通', '丰富', '丰饶'];

/** 基础色所需登岛档位：0=普通必有 / 1=物产丰富 / 2=物产丰饶 */
const COLOR_TIER = {
  ice: { W: 0, R: 1, O: 2 },
  ma: { W: 0, P: 1, Y: 2 },
  bell: { W: 0, C: 1, Y: 2 },
  violet: { V: 0, P: 1, C: 2 },
  canna: { O: 0, Y: 1, R: 2 },
  agapanthus: { B: 0, P: 1, W: 2 },
  dahlia: { Y: 0, C: 1, O: 2 },
};

/** 八邻域：上下左右（前 4）优先，其次四角 */
const DIRS8 = [[0, 1], [1, 0], [0, -1], [-1, 0], [1, 1], [1, -1], [-1, 1], [-1, -1]];

const SPECIES = SPECIES_ORDER.map((id) => {
  const v = FLOWER_BOOK[id];
  return {
    id,
    name: v.name,
    colors: v.colors,
    recipes: Object.entries(v.recipes).map(([pair, [depth, result]]) => ({
      sp: id, a: pair[0], b: pair[1], depth, result, key: pair,
    })),
  };
});

const SP_MAP = Object.fromEntries(SPECIES.map((s) => [s.id, s]));

const RECIPE_MAP = {};
for (const sp of SPECIES) {
  const m = new Map();
  for (const r of sp.recipes) m.set([r.a, r.b].sort().join(''), r);
  RECIPE_MAP[sp.id] = m;
}

const hasRecipe = (sp, a, b) => RECIPE_MAP[sp].has([a, b].sort().join(''));
const selfCross = (sp, c) => hasRecipe(sp, c, c);
const cname = (sp, c) => FLOWER_BOOK[sp].colors[c][0];
const cdepth = (sp, c) => FLOWER_BOOK[sp].colors[c][3];
const ckey = (sp, c) => `${sp}:${c}`;
const cellSp = (tok) => (tok === '.' ? null : tok.split(':')[0]);
const cellColor = (tok) => (tok === '.' ? null : tok.split(':')[1]);

const ALL_RECIPES = SPECIES.flatMap((s) => s.recipes);
const GOLD_RECIPES = ALL_RECIPES.filter((r) => r.depth === 3);
const ALL_COLOR_KEYS = SPECIES_ORDER.flatMap((sp) => Object.keys(FLOWER_BOOK[sp].colors).map((c) => ckey(sp, c)));
const BREEDABLE_KEYS = new Set(ALL_RECIPES.map((r) => ckey(r.sp, r.result)));

/** 到金花配方的链距离：金花结果 = 0，其余按「离最近金花结果几步」 */
const CHAIN_DIST = new Map();
for (const r of GOLD_RECIPES) {
  CHAIN_DIST.set(ckey(r.sp, r.a), 1);
  CHAIN_DIST.set(ckey(r.sp, r.b), 1);
}
for (let t = 1; t <= 4; t++) {
  const add = [];
  for (const r of ALL_RECIPES) {
    if (CHAIN_DIST.get(ckey(r.sp, r.result)) === t) {
      for (const c of [r.a, r.b]) {
        if (!CHAIN_DIST.has(ckey(r.sp, c))) {
          CHAIN_DIST.set(ckey(r.sp, c), t + 1);
          add.push(ckey(r.sp, c));
        }
      }
    }
  }
  if (!add.length) break;
}

/** 配方链层级：金花 0，其余按链距离 */
const chainTier = (r) => (r.depth === 3 ? 0 : (CHAIN_DIST.get(ckey(r.sp, r.result)) ?? 9));

/** 精灵图单格坐标（2908×2895；矮牵牛 6 色补在底部y=2800 空位） */
function chipStyle(sp, c) {
  const [, x, y] = FLOWER_BOOK[sp].colors[c];
  return `background-position:${(((x - 50) / 2808) * 100).toFixed(3)}% ${(((y - 50) / 2795) * 100).toFixed(3)}%`;
}

const stateKey = (ci, r, c) => `${ci}:${r}:${c}`;
const posOf = (i) => [Math.floor(i / 16), i % 16];

/** 退化后的白品质 token（同花种第一个白品质色） */
function degradedToken(sp) {
  const cols = FLOWER_BOOK[sp].colors;
  const c = cols.W ? 'W' : Object.keys(cols).find((k) => cols[k][3] === 0);
  return `${sp}:${c}`;
}

/**
 * flower_scan.json（自动读花）里的中文花名 → 花色键。
 * 命名：颜色名 + 花种名（如「粉月季」→ rose:P）；花种名与颜色名相同（紫罗兰·紫罗兰）时扫描结果只写花种名。
 */
const SCAN_NAME_MAP = (() => {
  const m = new Map();
  for (const sp of SPECIES_ORDER) {
    const sn = FLOWER_BOOK[sp].name;
    for (const c of Object.keys(FLOWER_BOOK[sp].colors)) {
      const cn = cname(sp, c);
      m.set(cn === sn ? sn : cn + sn, ckey(sp, c));
    }
  }
  return m;
})();

/** 反向：花色键 → flower_scan.json 里的中文花名（导出当前库存用） */
const SCAN_CKEY_NAME = (() => {
  const m = new Map();
  for (const sp of SPECIES_ORDER) {
    const sn = FLOWER_BOOK[sp].name;
    for (const c of Object.keys(FLOWER_BOOK[sp].colors)) {
      const cn = cname(sp, c);
      m.set(ckey(sp, c), cn === sn ? sn : cn + sn);
    }
  }
  return m;
})();

  __def(__exports, "chipStyle", () => chipStyle);
  __def(__exports, "degradedToken", () => degradedToken);
  __def(__exports, "FLOWER_BOOK", () => FLOWER_BOOK);
  __def(__exports, "CATEGORY", () => CATEGORY);
  __def(__exports, "SPECIES_ORDER", () => SPECIES_ORDER);
  __def(__exports, "SPECIES_CAT", () => SPECIES_CAT);
  __def(__exports, "CAT_RANK", () => CAT_RANK);
  __def(__exports, "catRankOf", () => catRankOf);
  __def(__exports, "PERMANENT", () => PERMANENT);
  __def(__exports, "DEPTH_NAME", () => DEPTH_NAME);
  __def(__exports, "CAPS", () => CAPS);
  __def(__exports, "FORM_CAP", () => FORM_CAP);
  __def(__exports, "CHUNK", () => CHUNK);
  __def(__exports, "LOAD_PER_FLOWER", () => LOAD_PER_FLOWER);
  __def(__exports, "LOAD_CAP", () => LOAD_CAP);
  __def(__exports, "MAX_FLOWERS", () => MAX_FLOWERS);
  __def(__exports, "PICK_LIMIT", () => PICK_LIMIT);
  __def(__exports, "ISLAND_DB", () => ISLAND_DB);
  __def(__exports, "ZONE_NAME", () => ZONE_NAME);
  __def(__exports, "TIER_NAME", () => TIER_NAME);
  __def(__exports, "TIER_SHORT", () => TIER_SHORT);
  __def(__exports, "COLOR_TIER", () => COLOR_TIER);
  __def(__exports, "DIRS8", () => DIRS8);
  __def(__exports, "SPECIES", () => SPECIES);
  __def(__exports, "SP_MAP", () => SP_MAP);
  __def(__exports, "RECIPE_MAP", () => RECIPE_MAP);
  __def(__exports, "hasRecipe", () => hasRecipe);
  __def(__exports, "selfCross", () => selfCross);
  __def(__exports, "cname", () => cname);
  __def(__exports, "cdepth", () => cdepth);
  __def(__exports, "ckey", () => ckey);
  __def(__exports, "cellSp", () => cellSp);
  __def(__exports, "cellColor", () => cellColor);
  __def(__exports, "ALL_RECIPES", () => ALL_RECIPES);
  __def(__exports, "GOLD_RECIPES", () => GOLD_RECIPES);
  __def(__exports, "ALL_COLOR_KEYS", () => ALL_COLOR_KEYS);
  __def(__exports, "BREEDABLE_KEYS", () => BREEDABLE_KEYS);
  __def(__exports, "CHAIN_DIST", () => CHAIN_DIST);
  __def(__exports, "chainTier", () => chainTier);
  __def(__exports, "stateKey", () => stateKey);
  __def(__exports, "posOf", () => posOf);
  __def(__exports, "SCAN_NAME_MAP", () => SCAN_NAME_MAP);
  __def(__exports, "SCAN_CKEY_NAME", () => SCAN_CKEY_NAME);
  },
  "js/core/state.js": function (__exports, __require, __def) {
/**
 * 应用状态（纯数据层，无 DOM 依赖）。
 * 所有状态字段与旧版 JSON 结构兼容（可导入旧版「完整导出数据 JSON」）。
 */

const { CAPS, CHUNK, DEPTH_NAME, FLOWER_BOOK, LOAD_CAP, LOAD_PER_FLOWER, MAX_FLOWERS, PICK_LIMIT, SPECIES, SPECIES_ORDER, ALL_COLOR_KEYS, ALL_RECIPES, CHAIN_DIST, ckey, cname, cdepth, PERMANENT } = __require("js/core/data.js");

const SCHEMA_VERSION = 8;
const INF_MARK = '__INFINITY__';
const MAP_SIZE = 8;

/** 默认初始库存：常驻 7 种（含矮牵牛）白品质 = ∞，其余 0 */
function defaultInv() {
  const o = {};
  for (const sp of SPECIES) {
    for (const c of Object.keys(sp.colors)) {
      o[ckey(sp.id, c)] = (PERMANENT.has(sp.id) && cdepth(sp.id, c) === 0) ? Infinity : 0;
    }
  }
  return o;
}

function sampleInv() {
  const o = defaultInv();
  const fill = {
    'ice:W': 80, 'ice:O': 20, 'ice:H': 16, 'ice:B': 12,
    'ma:W': 40, 'ma:P': 20, 'ma:Y': 30, 'ma:E': 12, 'ma:T': 20,
    'bell:W': 30, 'bell:C': 20, 'bell:Y': 30, 'bell:P': 12, 'bell:B': 16, 'bell:F': 8,
    'canna:O': 20, 'canna:R': 20, 'canna:Y': 30, 'canna:F': 12, 'canna:T': 12, 'canna:J': 6,
    'violet:P': 30, 'violet:V': 30, 'violet:C': 20, 'violet:R': 12, 'violet:Y': 12, 'violet:N': 8,
  };
  for (const [k, v] of Object.entries(fill)) o[k] = v;
  return o;
}

/** 库存序列化：Infinity → 字符串标记 */
function encodeInv(o) {
  const r = {};
  for (const [k, v] of Object.entries(o || {})) {
    if (v === Infinity || v === INF_MARK || v === 'Infinity') r[k] = INF_MARK;
    else {
      const n = Number(v);
      r[k] = Number.isFinite(n) ? Math.max(0, Math.floor(n)) : 0;
    }
  }
  return r;
}

function decodeInv(o, withDefault) {
  const def = withDefault ? defaultInv() : {};
  const r = { ...def };
  for (const [k, v] of Object.entries(o || {})) {
    if (v === INF_MARK || v === 'Infinity' || v === Infinity) { r[k] = Infinity; continue; }
    if (v === null || v === undefined || v === '') { r[k] = def[k] === Infinity ? Infinity : 0; continue; }
    const n = Number(v);
    r[k] = Number.isFinite(n) ? Math.max(0, Math.floor(n)) : 0;
  }
  return r;
}

function invTotal(o) {
  return Object.values(o || {}).reduce((a, v) => a + (v === Infinity ? 0 : (Number(v) || 0)), 0);
}

/** 创建一份全新的应用状态 */
function createState() {
  return {
    schemaVersion: SCHEMA_VERSION,
    savedAt: '',
    inv: defaultInv(),
    baseInv: null,
    invLocked: false,
    todayEntries: [],       // [{sp,c,n,state,prevInv,prevBuds,cellKey?,cell?,parents?}]
    crossResults: {},       // 'ci:r:c' -> {ci,r,c,sp,color,n,state,parents,recipe,recordedAt}
    todayEditorCollapsed: false,
    manualEntries: [],      // [{sp,c,delta,state,applied}]
    degenEntries: [],       // [{sp,from,fromState,to,toState,n,replaced,applied}]
    islandLogs: [],         // [{z,island,alias,t,sp,c,count,state,at}]
    codexLit: [],
    idleEnabled: {},        // 'sp:color' -> 株数
    idleAlertsGlobal: [],
    keepZoneManual: {},     // 'sp:color' -> 'keep' | 'idle'
    cellState: {},          // 'ci:r:c' -> {picks,bud,pickedToday,degraded}
    invPick: {},            // 'sp:color' -> {picks,buds,pickedToday,degraded}
    mapCells: [],           // [{mr,mc,type,loadCap,mask}]
    brushMode: 'full',
    editPartialIdx: 0,
    manualReserveVal: 24,
    params: {
      model: 'M3',
      p: 0.406,
      q: 0.2913,
      landing: 'orthFirst',
      water: 4,
      whiteCap: true,
      preset: 'm3',
      chunks: 2,
      objective: 'gold',
      openBorder: true,
      keepChildren: true,
      fillExtra: true,
      confidence: '0.999',
      reserveAuto: true,
      reserve: '24',
      hasPartial: false,
    },
    foldState: {},
    baseline: null,         // 16×16 token 网格数组
    currentPlan: null,      // 最近一次方案（运行时结构）
    diffInfo: null,
  };
}

function makeMapCell(mr, mc, type) {
  return { mr, mc, type: type || 'full', loadCap: LOAD_CAP, mask: new Array(256).fill(1) };
}

function defaultMapPositions(N) {
  const out = [];
  for (let i = 0; i < N; i++) out.push([Math.floor(i / 2), (i % 2) * 2]);
  return out;
}

function normalizeMapCell(c) {
  if (!c || typeof c.mr !== 'number' || typeof c.mc !== 'number') return makeMapCell(0, 0, 'full');
  return {
    mr: c.mr,
    mc: c.mc,
    type: c.type === 'partial' ? 'partial' : 'full',
    loadCap: Number.isFinite(Number(c.loadCap)) ? Math.max(0, Math.min(LOAD_CAP, Number(c.loadCap))) : LOAD_CAP,
    mask: Array.isArray(c.mask) && c.mask.length === 256 ? c.mask.map((v) => (v ? 1 : 0)) : new Array(256).fill(1),
  };
}

/** 规范化状态对象（导入旧 JSON / localStorage 时使用） */
function normalizeState(raw) {
  const s = raw && typeof raw === 'object' ? raw : {};
  const st = createState();
  if (s.inv && typeof s.inv === 'object') st.inv = decodeInv(s.inv, true);
  if (s.baseInv && typeof s.baseInv === 'object') st.baseInv = decodeInv(s.baseInv, true);
  st.invLocked = !!s.invLocked;
  if (Array.isArray(s.todayEntries)) st.todayEntries = JSON.parse(JSON.stringify(s.todayEntries));
  if (s.crossResults && typeof s.crossResults === 'object') st.crossResults = JSON.parse(JSON.stringify(s.crossResults));
  st.todayEditorCollapsed = !!s.todayEditorCollapsed;
  if (Array.isArray(s.manualEntries)) st.manualEntries = JSON.parse(JSON.stringify(s.manualEntries));
  if (Array.isArray(s.degenEntries)) st.degenEntries = JSON.parse(JSON.stringify(s.degenEntries));
  if (Array.isArray(s.islandLogs)) st.islandLogs = JSON.parse(JSON.stringify(s.islandLogs));
  if (Array.isArray(s.codexLit)) st.codexLit = s.codexLit.filter((k) => ALL_COLOR_KEYS.includes(k));
  if (s.idleEnabled && typeof s.idleEnabled === 'object') st.idleEnabled = JSON.parse(JSON.stringify(s.idleEnabled));
  if (Array.isArray(s.idleAlertsGlobal)) st.idleAlertsGlobal = JSON.parse(JSON.stringify(s.idleAlertsGlobal));
  if (s.keepZoneManual && typeof s.keepZoneManual === 'object') st.keepZoneManual = JSON.parse(JSON.stringify(s.keepZoneManual));
  if (s.cellState && typeof s.cellState === 'object') st.cellState = JSON.parse(JSON.stringify(s.cellState));
  if (s.invPick && typeof s.invPick === 'object') st.invPick = JSON.parse(JSON.stringify(s.invPick));
  if (Array.isArray(s.mapCells) && s.mapCells.length) st.mapCells = s.mapCells.map(normalizeMapCell);
  if (s.brushMode === 'partial' || s.brushMode === 'full') st.brushMode = s.brushMode;
  if (Number.isInteger(s.editPartialIdx) && s.editPartialIdx >= 0) st.editPartialIdx = s.editPartialIdx;
  if (s.manualReserveVal !== undefined && Number.isFinite(Number(s.manualReserveVal))) {
    st.manualReserveVal = Math.min(80, Math.max(0, Math.floor(Number(s.manualReserveVal))));
  }
  const P = { ...st.params, ...(s.params || {}) };
  if (P.p !== undefined) P.p = Number(P.p);
  if (P.q !== undefined) P.q = Number(P.q);
  if (P.chunks !== undefined) P.chunks = Math.max(1, Math.min(8, Math.floor(Number(P.chunks) || 1)));
  st.params = P;
  if (s.foldState && typeof s.foldState === 'object') st.foldState = JSON.parse(JSON.stringify(s.foldState));
  if (Array.isArray(s.baseline)) st.baseline = s.baseline;
  return st;
}

/** 状态 → 可序列化的快照（供 localStorage / 导出 / 云端） */
function snapshotState(state, extras = {}) {
  return {
    version: SCHEMA_VERSION,
    savedAt: state.savedAt || '',
    inv: encodeInv(state.inv),
    baseInv: state.baseInv ? encodeInv(state.baseInv) : null,
    invLocked: !!state.invLocked,
    todayEntries: state.todayEntries,
    crossResults: state.crossResults,
    todayEditorCollapsed: !!state.todayEditorCollapsed,
    manualEntries: state.manualEntries,
    degenEntries: state.degenEntries,
    islandLogs: state.islandLogs,
    codexLit: state.codexLit,
    idleEnabled: state.idleEnabled,
    idleAlertsGlobal: state.idleAlertsGlobal,
    keepZoneManual: state.keepZoneManual,
    cellState: state.cellState,
    invPick: state.invPick,
    mapCells: state.mapCells,
    brushMode: state.brushMode,
    editPartialIdx: state.editPartialIdx,
    manualReserveVal: state.manualReserveVal,
    params: state.params,
    foldState: state.foldState,
    ...extras,
  };
}

/** 未摆入田、但在金花链路上的蓝 / 紫品质花（有概率被调去摆田）→ 链路保留区 */
function computeZoneRows(state, usedMap) {
  const used = usedMap || {};
  const inv = state.inv;
  const keep = [], idle = [];
  for (const sp of SPECIES_ORDER) {
    for (const [c, v] of Object.entries(FLOWER_BOOK[sp].colors)) {
      const k = ckey(sp, c);
      const qty = inv[k] ?? 0;
      if (qty === Infinity || qty <= 0) continue;
      const inField = used[k] || 0;
      const unplaced = Math.max(0, qty - inField);
      if (unplaced <= 0) continue;
      const d = v[3];
      const lim = PICK_LIMIT[d] || 0;
      const ip = state.invPick[k] || { picks: 0, buds: 0, pickedToday: 0, degraded: 0 };
      const leftPer = Math.max(0, lim - (ip.picks || 0));
      const enabled = Math.min(unplaced, Math.max(0, state.idleEnabled[k] || 0));
      const buds = Math.min(qty === Infinity ? 999 : qty, Math.max(0, ip.buds || 0));
      // 保留区限定：金花链路上（CHAIN_DIST）的蓝 / 紫品质花；白基础色与金花不进（金花是目标、白不可采）
      const recs = chainRecipesOfLocal(sp, c);
      const inChain = CHAIN_DIST.has(k);
      const missing = [];
      for (const r of recs) {
        if (r.a === r.b) {
          if ((inv[k] ?? 0) < 2) missing.push({ other: c, need: 2 - (inv[k] ?? 0), result: r.result });
        } else {
          const other = r.a === c ? r.b : r.a;
          if ((inv[ckey(sp, other)] ?? 0) <= 0) missing.push({ other, need: 1, result: r.result });
        }
      }
      const manual = state.keepZoneManual[k];
      const goKeep = manual === 'keep' || (manual !== 'idle' && (d === 1 || d === 2) && inChain);
      const row = {
        sp, c, k, label: v[0], d, qty, inField, idle: unplaced, enabled, buds,
        lim, ip, leftPer, harvest: Math.max(0, unplaced - enabled),
        totalPicks: lim ? Math.max(0, unplaced - enabled) * leftPer : 0,
        white: lim ? Math.max(0, unplaced - enabled) : 0,
        recs, missing, manual,
        targets: goldTargetsOfLocal(sp, c),
        gapText: missing.length
          ? missing.map((m) => `缺 ${cname(sp, m.other)} → ${cname(sp, m.result)}`).join('；')
          : recs.length ? '配对已齐 · 田位/负载不足，留作备用防退化' : '',
      };
      if (goKeep) keep.push(row); else idle.push(row);
    }
  }
  const cmp = (a, b) => (b.d - a.d) || (b.idle - a.idle) || a.sp.localeCompare(b.sp);
  keep.sort(cmp); idle.sort(cmp);
  return { keep, idle };
}

// 局部实现（避免 state → sim 循环依赖）
function chainRecipesOfLocal(sp, c) {
  return ALL_RECIPES.filter((r) => r.sp === sp && (r.a === c || r.b === c) && CHAIN_DIST.has(ckey(sp, r.result)));
}
function goldTargetsOfLocal(sp, color) {
  const seen = new Set([ckey(sp, color)]);
  const gold = new Set();
  let frontier = [color];
  for (let step = 0; step < 4 && frontier.length; step++) {
    const next = [];
    for (const r of ALL_RECIPES) {
      if (r.sp !== sp || (!frontier.includes(r.a) && !frontier.includes(r.b))) continue;
      if (r.depth === 3) gold.add(cname(sp, r.result));
      const rc = ckey(sp, r.result);
      if (!seen.has(rc)) { seen.add(rc); next.push(r.result); }
    }
    frontier = next;
  }
  return [...gold];
}

/** 当日新花汇总（'sp:color' → 株数） */
function todayNewMap(state) {
  const m = {};
  for (const e of state.todayEntries) {
    const k = ckey(e.sp, e.c);
    m[k] = (m[k] || 0) + e.n;
  }
  return m;
}

/** 库存中该花色的花苞株数 */
function invBuds(state, k) {
  const qty = state.inv[k] === Infinity ? 999 : Math.max(0, state.inv[k] || 0);
  const ip = state.invPick[k] || {};
  return Math.min(qty, Math.max(0, ip.buds || 0));
}

/** 单元格状态 */
function getCellState(state, ci, r, c) {
  return state.cellState[`${ci}:${r}:${c}`] || { picks: 0, bud: false, pickedToday: false, degraded: false };
}
function setCellState(state, ci, r, c, obj) {
  state.cellState[`${ci}:${r}:${c}`] = obj;
}
function getInvPick(state, k) {
  return state.invPick[k] || { picks: 0, buds: 0, pickedToday: 0, degraded: 0 };
}


  __def(__exports, "defaultInv", () => defaultInv);
  __def(__exports, "sampleInv", () => sampleInv);
  __def(__exports, "encodeInv", () => encodeInv);
  __def(__exports, "decodeInv", () => decodeInv);
  __def(__exports, "invTotal", () => invTotal);
  __def(__exports, "createState", () => createState);
  __def(__exports, "makeMapCell", () => makeMapCell);
  __def(__exports, "defaultMapPositions", () => defaultMapPositions);
  __def(__exports, "normalizeMapCell", () => normalizeMapCell);
  __def(__exports, "normalizeState", () => normalizeState);
  __def(__exports, "snapshotState", () => snapshotState);
  __def(__exports, "computeZoneRows", () => computeZoneRows);
  __def(__exports, "todayNewMap", () => todayNewMap);
  __def(__exports, "invBuds", () => invBuds);
  __def(__exports, "getCellState", () => getCellState);
  __def(__exports, "setCellState", () => setCellState);
  __def(__exports, "getInvPick", () => getInvPick);
  __def(__exports, "SCHEMA_VERSION", () => SCHEMA_VERSION);
  __def(__exports, "INF_MARK", () => INF_MARK);
  __def(__exports, "MAP_SIZE", () => MAP_SIZE);
  __def(__exports, "CHUNK", () => CHUNK);
  __def(__exports, "DEPTH_NAME", () => DEPTH_NAME);
  __def(__exports, "MAX_FLOWERS", () => MAX_FLOWERS);
  __def(__exports, "LOAD_PER_FLOWER", () => LOAD_PER_FLOWER);
  __def(__exports, "LOAD_CAP", () => LOAD_CAP);
  __def(__exports, "CAPS", () => CAPS);
  __def(__exports, "PICK_LIMIT", () => PICK_LIMIT);
  },
  "js/core/sim.js": function (__exports, __require, __def) {
/**
 * 核心模拟与规划算法（无 DOM 依赖，可在 Node 直接测试）。
 *
 * 机制口径来自上游仓库 kazari-qwp/petit-planet-flower-breeding（2026-12-28, c5b52b0）：
 *  - 每日流程：随机打乱亲本 → 发起花从八邻域选对象 → 锁亲本 → 判定生花 p → 判定新色 q
 *  - 配对模型 M0 / M1 / M3 三候选未定（默认 M3，相对后验约 99.98%，但依赖孤立配对样本）
 *  - 每日上限按子代实际品质共享：白 10 / 蓝 10 / 紫 8 / 金 6，新色与复制合并计数
 *  - 落点八邻域空格：正交优先（上/下/左/右）→ 四角，或八邻域均匀；组内顺序待验证
 *  - 浇水 0–4 次影响杂交，具体幅度待验证（默认各档系数 1.0，不臆造加成）
 *  - 上游已撤下布局推荐与固定产量预测：本工具输出只是规划近似，不承诺产量
 */

const { CAPS, CHUNK, FLOWER_BOOK, LOAD_PER_FLOWER, MAX_FLOWERS, RECIPE_MAP, ALL_RECIPES, cellColor, cellSp, cdepth, ckey, cname, hasRecipe, selfCross, SP_MAP, chainTier, CHAIN_DIST, catRankOf } = __require("js/core/data.js");

/* ------------------------------------------------------------------ *
 * 概率工具
 * ------------------------------------------------------------------ */

function binomPMF(n, k, r) {
  if (k < 0 || k > n) return 0;
  let lg = 0;
  for (let i = n - k + 1; i <= n; i++) lg += Math.log(i);
  for (let i = 2; i <= k; i++) lg -= Math.log(i);
  return Math.exp(lg + k * Math.log(r) + (n - k) * Math.log(1 - r));
}

function binomCDF(n, k, r) {
  let s = 0;
  for (let i = 0; i <= Math.min(k, n); i++) s += binomPMF(n, i, r);
  return s;
}

/** 给定 n 对独立尝试、单次成功率 r，产出被 cap 截断后的期望 */
function cappedExpect(n, cap, r) {
  let e = 0;
  for (let i = 0; i <= n; i++) e += Math.min(i, cap) * binomPMF(n, i, r);
  return e;
}

/** 第 n+1 对尝试带来的边际期望产出（用于贪心分配） */
function marginalCap(n, cap, r) {
  return cappedExpect(n + 1, cap, r) - cappedExpect(n, cap, r);
}

/** 达到 cap 株（至少）所需的对数，按置信度 conf */
function neededPairs(cap, r, conf = 0.999) {
  for (let n = 1; n <= 400; n++) if (1 - binomCDF(n, cap - 1, r) >= conf) return Math.min(n, 300);
  return 300;
}

/* ------------------------------------------------------------------ *
 * 网格 → 合并模拟体
 * ------------------------------------------------------------------ */

/**
 * 把按地图相对位置摆放的所有区块拼成一张大网格。
 * @param {Array<Array<Array<string>>>} grids 每块 16×16 token 网格（'.' 或 'sp:color'）
 * @param {object} opts { mapCells, masks, openBorder, keepChildren, parentCaps }
 */
function buildCombinedSim(grids, opts = {}) {
  const n = grids.length;
  const mapCells = opts.mapCells || grids.map((_, i) => ({ mr: Math.floor(i / 2), mc: (i % 2) * 2, type: 'full' }));
  const masks = opts.masks || grids.map(() => new Array(256).fill(1));
  const openBorder = opts.openBorder !== false;
  let minR = Infinity, maxR = -Infinity, minC = Infinity, maxC = -Infinity;
  for (let i = 0; i < n; i++) {
    const c = mapCells[i] || { mr: Math.floor(i / 2), mc: (i % 2) * 2 };
    minR = Math.min(minR, c.mr); maxR = Math.max(maxR, c.mr);
    minC = Math.min(minC, c.mc); maxC = Math.max(maxC, c.mc);
  }
  const pad = 2;
  const W = (maxC - minC + 1) * CHUNK + pad * 2;
  const H = (maxR - minR + 1) * CHUNK + pad * 2;
  const size = W * H;
  const color = new Array(size).fill(null);
  const spOf = new Array(size).fill(null);
  const active = new Uint8Array(size);
  const owner = new Int16Array(size).fill(-1);
  const blocked = new Uint8Array(size);
  const plantedCount = new Array(n).fill(0);
  for (let ci = 0; ci < n; ci++) {
    const c = mapCells[ci] || { mr: Math.floor(ci / 2), mc: (ci % 2) * 2 };
    const mask = masks[ci] || new Array(256).fill(1);
    const baseR = (c.mr - minR) * CHUNK + pad;
    const baseC = (c.mc - minC) * CHUNK + pad;
    for (let r = 0; r < CHUNK; r++) {
      for (let cc = 0; cc < CHUNK; cc++) {
        const idx = (baseR + r) * W + (baseC + cc);
        if (!mask[r * CHUNK + cc]) { blocked[idx] = 1; continue; }
        owner[idx] = ci;
        const tok = grids[ci][r][cc];
        if (tok !== '.') {
          plantedCount[ci]++;
          color[idx] = cellColor(tok);
          spOf[idx] = cellSp(tok);
          active[idx] = 1;
        }
      }
    }
  }
  const order = [];
  for (let i = 0; i < size; i++) if (color[i] && active[i]) order.push(i);

  // 每个发起格：同花种邻格（按八邻域顺序，前 4 为正交）与可落点空格
  const neighbors = new Array(size).fill(null);
  const empty = new Array(size).fill(null);
  const orthCount = new Uint8Array(size);
  const dr = [0, 1, 0, -1, 1, 1, -1, -1];
  const dc = [1, 0, -1, 0, 1, -1, 1, -1];
  for (const i of order) {
    const R = Math.floor(i / W), C = i % W;
    const nb = [], em = [];
    let oc = 0;
    for (let d = 0; d < 8; d++) {
      const rr = R + dr[d], cc = C + dc[d];
      if (rr < 0 || rr >= H || cc < 0 || cc >= W) continue;
      const j = rr * W + cc;
      if (blocked[j]) continue;
      if (color[j]) {
        if (active[j] && spOf[j] === spOf[i]) nb.push(j);
      } else if (owner[j] >= 0 || openBorder) {
        em.push(j);
        if (d < 4) oc++;
      }
    }
    neighbors[i] = nb;
    empty[i] = em;
    orthCount[i] = oc;
  }
  const keepChildren = opts.keepChildren !== false;
  // 子代落点容量按「该块实际已摆亲本」计算：单块总花数（亲本 + 新花）≤ flowerCap。
  // 摆得越满，留给子代的落点越少 —— 落点竞争必须由模拟体现，
  // 不能用「亲本上限」当已摆数，否则低密度方案会被凭空压低预期。
  const spawnCap = keepChildren
    ? plantedCount.map((pc, ci) => Math.max(0, (opts.flowerCap ? opts.flowerCap[ci] : MAX_FLOWERS) - pc))
    : plantedCount.map(() => 256);
  return {
    color, spOf, active, order, neighbors, empty, orthCount, owner, blocked,
    W, H, size, plantedCount, spawnCap, keepChildren, chunkCount: n,
  };
}

/** 兼容旧调用：单块 16×16 网格（等价于孤立一块） */
function buildSim(grid, openBorder = true, budSet = null, mask = null) {
  const masks = [mask || new Array(256).fill(1)];
  const sim = buildCombinedSim([grid], { openBorder, masks, keepChildren: true });
  return sim;
}

/* ------------------------------------------------------------------ *
 * 模型定义
 * ------------------------------------------------------------------ */

/**
 * 配对模型说明：
 *  - M0：先筛「配方有效」的未锁同种邻花，再随机选一株；无效组合不选入；判定失败双方锁定
 *  - M1：先随机选同种未锁邻花并锁定双方，再查配方；无效或失败双方都锁定
 *  - M3：先随机选同种未锁邻花，再查配方；无效或失败只锁发起花（对象仍可被其他花选中）
 */
const MODELS = {
  M0: { key: 'M0', label: 'M0 · 先筛有效配方再选对象', pDefault: 0.466, note: '无效组合不消耗机会；判定失败双方退出' },
  M1: { key: 'M1', label: 'M1 · 先锁双亲再查配方', pDefault: 0.604, note: '无效或失败都锁双方' },
  M3: { key: 'M3', label: 'M3 · 先选同种邻花，失败只锁发起花', pDefault: 0.406, note: '上游 12-26 相对后验约 99.98%，但依赖孤立配对样本' },
};

/** 落点策略 */
const LANDING = {
  orthFirst: { key: 'orthFirst', label: '正交优先（上/下/左/右）→ 四角', note: '当前主分析口径；组内顺序待验证' },
  uniform8: { key: 'uniform8', label: '八邻域均匀随机', note: '与正交优先并存为候选假设' },
  fixedOrder: { key: 'fixedOrder', label: '固定次序 上→下→左→右→四角', note: '早期假设，已出现 3 处反例' },
};

/** 默认参数 */
const DEFAULT_PARAMS = {
  model: 'M3',
  p: 0.406,
  q: 0.2913,
  landing: 'orthFirst',
  water: 4,
  waterFactors: [1, 1, 1, 1, 1], // 浇水 0–4 档的生花率系数（幅度待验证，默认不臆造加成）
  whiteCap: true,                // 白品质是否按 10 株共享上限截断（有 3 条反例）
  caps: CAPS.slice(),
  reps: 700,
  seed: 20261229,
};

/** 可复现的伪随机数（mulberry32） */
function makeRng(seed = 1) {
  let a = (seed >>> 0) || 1;
  return function rng() {
    a |= 0; a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/**
 * 单轮模拟（一次「现实日 tick」）。
 * 返回 { counts[4], children[4], newLit:Set, childPerChunk[], spawned[] }
 */
function runOneDay(sim, params, rng, state) {
  const {
    model = 'M3', p = 0.406, q = 0.2913, landing = 'orthFirst',
    water = 4, waterFactors = [1, 1, 1, 1, 1], whiteCap = true, caps = CAPS,
  } = params;
  const { order, neighbors, empty, orthCount, spOf, color, owner, W } = sim;
  const used = state.used, stamps = state.stamps;
  const seq = ++state.seq;
  const counts = [0, 0, 0, 0];       // 实际出苗（含复制）按品质计数
  const newColors = [0, 0, 0, 0];    // 其中配方新色
  // 再按「花种类别（限定/星海/常驻）」与「是否在出金链路上」细分，供评分做次级优先级
  const catCounts = [null, [0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0]];
  const chainCounts = [0, 0, 0, 0];
  const spawnedBy = state.spawnedBy; spawnedBy.fill(0);
  const childPerChunk = state.childPerChunk; childPerChunk.fill(0);
  const newLit = new Set();
  const wf = waterFactors[Math.max(0, Math.min(4, water | 0))] ?? 1;
  const pEff = Math.max(0, Math.min(1, p * wf));

  // 随机打乱亲本顺序（Fisher-Yates）
  const ord = order.slice();
  for (let t = ord.length; t > 1; t--) {
    const k = Math.floor(rng() * t);
    const tmp = ord[k]; ord[k] = ord[t - 1]; ord[t - 1] = tmp;
  }

  const opts = [];
  for (let oi = 0; oi < ord.length; oi++) {
    const i = ord[oi];
    if (used[i] === seq) continue;
    const nb = neighbors[i];
    if (!nb || !nb.length) continue;

    // 选出可选对象
    let m = 0;
    if (model === 'M0') {
      // 只选配方有效的未锁邻花
      for (let u = 0; u < nb.length; u++) {
        const j = nb[u];
        if (used[j] === seq) continue;
        if (hasRecipe(spOf[i], color[i], color[j])) opts[m++] = j;
      }
      if (m === 0) continue;
    } else {
      // M1 / M3：先随机选同种未锁邻花，再查配方
      for (let u = 0; u < nb.length; u++) {
        const j = nb[u];
        if (used[j] !== seq) opts[m++] = j;
      }
      if (m === 0) continue;
    }
    const mate = opts[Math.floor(rng() * m)];

    // 锁定规则
    if (model === 'M3') {
      used[i] = seq;                      // 发起花先锁定；对象未锁
    } else {
      used[i] = seq; used[mate] = seq;    // M0 / M1：锁双方
    }

    const rec = RECIPE_MAP[spOf[i]].get([color[i], color[mate]].sort().join(''));
    if (!rec) continue;                   // 无效配方：M3 只锁发起花；M0 不会走到这里；M1 双方已锁

    if (rng() >= pEff) continue;          // 生花判定失败

    // 成功：锁定对象（M3 此时才锁）
    used[mate] = seq;

    // 先判结果（新色 / 复制），再看是否触顶；达上限则「取消、不重抽」，不占落点也不计入负载
    const isNew = rng() < q;
    let depth, resultKey;
    if (isNew) {
      depth = rec.depth;
      resultKey = ckey(rec.sp, rec.result);
    } else {
      const copyColor = rng() < 0.5 ? color[i] : color[mate];
      depth = cdepth(spOf[i], copyColor);
      resultKey = ckey(spOf[i], copyColor);
    }
    const cap = depth === 0 && !whiteCap ? Infinity : caps[depth];
    if (counts[depth] >= cap) continue;

    // 选择落点
    const em = empty[i];
    if (!em || !em.length) continue;
    const oc = orthCount[i];
    let b = 0;
    const cand = opts; // 复用缓冲
    if (landing === 'uniform8' || landing === 'fixedOrder') {
      for (let j = 0; j < em.length; j++) {
        const h = em[j];
        if (stamps[h] !== seq) cand[b++] = h;
      }
    } else {
      // orthFirst：先正交四邻，再四角；组内均匀随机
      for (let j = 0; j < em.length; j++) {
        if (j === oc && b > 0) break;
        const h = em[j];
        if (stamps[h] !== seq) cand[b++] = h;
      }
    }
    if (b === 0) continue;
    const hIdx = landing === 'fixedOrder' ? 0 : Math.floor(rng() * b);
    const h = cand[hIdx];
    const ci = owner[h] >= 0 ? owner[h] : (owner[i] >= 0 ? owner[i] : 0);
    if (spawnedBy[ci] >= sim.spawnCap[ci]) continue; // 区块新花负载/容量已满
    stamps[h] = seq;
    spawnedBy[ci]++;
    childPerChunk[ci]++;
    counts[depth]++;
    if (isNew) newColors[depth]++;
    catCounts[catRankOf(spOf[i])][depth]++;
    if (CHAIN_DIST.has(resultKey)) chainCounts[depth]++;
    // 图鉴目标统计的是「当天新点亮（此前未点亮）」的颜色：已点亮色的复制/重现不算
    if (!codexLitSet.has(resultKey)) newLit.add(resultKey);
  }
  return { counts, newColors, newLit, childPerChunk: childPerChunk.slice(), catCounts, chainCounts };
}

/**
 * 蒙特卡洛模拟整个田地。
 * @returns { mean, hit, children, newMean, childPerChunk, newLitRate, totalChildren }
 */
function simulateCombined(sim, params, reps = null, onProgress = null) {
  const P = { ...DEFAULT_PARAMS, ...params };
  const R = reps || P.reps || 700;
  const rng = makeRng(P.seed || 1);
  const state = {
    used: new Int32Array(sim.size),
    stamps: new Int32Array(sim.size),
    seq: 0,
    spawnedBy: new Int32Array(sim.chunkCount),
    childPerChunk: new Int32Array(sim.chunkCount),
  };
  const sums = [0, 0, 0, 0], newSums = [0, 0, 0, 0], hits = [0, 0, 0, 0], childSums = [0, 0, 0, 0];
  const catSums = [null, [0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0]];
  const chainSums = [0, 0, 0, 0];
  const perChunk = new Array(sim.chunkCount).fill(0);
  const litCounts = new Map();
  let totalNewLit = 0;
  for (let rep = 0; rep < R; rep++) {
    const out = runOneDay(sim, P, rng, state);
    for (let d = 0; d < 4; d++) {
      sums[d] += out.counts[d];
      newSums[d] += out.newColors[d];
      childSums[d] += out.counts[d];
      if (out.counts[d] >= (d === 0 && !P.whiteCap ? Infinity : P.caps[d])) hits[d]++;
    }
    for (let ci = 0; ci < sim.chunkCount; ci++) perChunk[ci] += out.childPerChunk[ci];
    for (let r = 1; r <= 3; r++) for (let d = 0; d < 4; d++) catSums[r][d] += out.catCounts[r][d];
    for (let d = 0; d < 4; d++) chainSums[d] += out.chainCounts[d];
    totalNewLit += out.newLit.size;
    for (const ck of out.newLit) litCounts.set(ck, (litCounts.get(ck) || 0) + 1);
    if (onProgress && rep % 100 === 0) onProgress(rep / R);
  }
  return {
    reps: R,
    mean: sums.map((v) => v / R),
    newMean: newSums.map((v) => v / R),
    children: childSums.map((v) => v / R),
    hit: hits.map((v) => v / R),
    childPerChunk: perChunk.map((v) => v / R),
    totalChildren: sums[1] / R + sums[2] / R + sums[3] / R + sums[0] / R,
    newLitMean: totalNewLit / R,
    newLitProb: new Map([...litCounts].map(([k, v]) => [k, v / R])),
    catMean: catSums.map((r) => (r ? r.map((v) => v / R) : null)),
    chainMean: chainSums.map((v) => v / R),
  };
}

/* ------------------------------------------------------------------ *
 * 图最大匹配（用于统计现有配对数 / 落单亲本 / 校验摆放）
 * ------------------------------------------------------------------ */

/** 一般图最大匹配（Edmonds blossom，按顶点数 O(n^3)） */
function maxMatching(n, adj) {
  const match = new Array(n).fill(-1);
  const p = new Array(n).fill(-1);
  const base = new Array(n).fill(0);
  const used = new Array(n).fill(false);
  const blossom = new Array(n).fill(false);
  let lcaVisited = new Array(n).fill(false);

  function lca(a, b) {
    lcaVisited.fill(false);
    while (true) {
      a = base[a];
      lcaVisited[a] = true;
      if (match[a] === -1) break;
      a = p[match[a]];
    }
    while (true) {
      b = base[b];
      if (lcaVisited[b]) return b;
      b = p[match[b]];
    }
  }
  function markPath(v, b, children) {
    while (base[v] !== b) {
      blossom[base[v]] = blossom[base[match[v]]] = true;
      p[v] = children;
      children = match[v];
      v = p[match[v]];
    }
  }
  function findPath(root) {
    used.fill(false);
    p.fill(-1);
    for (let i = 0; i < n; i++) base[i] = i;
    const q = [root];
    used[root] = true;
    for (let qi = 0; qi < q.length; qi++) {
      const v = q[qi];
      for (const to of adj[v]) {
        if (base[v] === base[to] || match[v] === to) continue;
        if (to === root || (match[to] !== -1 && p[match[to]] !== -1)) {
          const curbase = lca(v, to);
          blossom.fill(false);
          markPath(v, curbase, to);
          markPath(to, curbase, v);
          for (let i = 0; i < n; i++) {
            if (blossom[base[i]]) {
              base[i] = curbase;
              if (!used[i]) { used[i] = true; q.push(i); }
            }
          }
        } else if (p[to] === -1) {
          p[to] = v;
          if (match[to] === -1) return to;
          used[match[to]] = true;
          q.push(match[to]);
        }
      }
    }
    return -1;
  }
  for (let i = 0; i < n; i++) {
    if (match[i] === -1) {
      let v = findPath(i);
      while (v !== -1) {
        const pv = p[v], ppv = match[pv];
        match[v] = pv; match[pv] = v;
        v = ppv;
      }
    }
  }
  return match;
}

/** 单块网格的有效配方配对（同花种、有配方、八邻域） */
function matchPairs(grid, budSet = null) {
  const N = 256;
  const idxOf = new Array(256).fill(-1);
  const planted = [];
  for (let r = 0; r < 16; r++) {
    for (let c = 0; c < 16; c++) {
      const i = r * 16 + c;
      const tok = grid[r][c];
      if (tok === '.' || (budSet && budSet.has(i))) continue;
      idxOf[i] = planted.length;
      planted.push({ i, r, c, tok, sp: cellSp(tok), color: cellColor(tok) });
    }
  }
  const adj = planted.map(() => []);
  for (let a = 0; a < planted.length; a++) {
    const A = planted[a];
    for (let b = a + 1; b < planted.length; b++) {
      const B = planted[b];
      if (A.sp !== B.sp) continue;
      if (Math.abs(A.r - B.r) > 1 || Math.abs(A.c - B.c) > 1) continue;
      if (!hasRecipe(A.sp, A.color, B.color)) continue;
      adj[a].push(b); adj[b].push(a);
    }
  }
  const match = maxMatching(planted.length, adj);
  const pairs = [];
  const paired = new Set();
  for (let a = 0; a < planted.length; a++) {
    const b = match[a];
    if (b > a) {
      const A = planted[a], B = planted[b];
      const rec = RECIPE_MAP[A.sp].get([A.color, B.color].sort().join(''));
      pairs.push({ u: A.i, v: B.i, tokU: A.tok, tokV: B.tok, rec });
      paired.add(A.i); paired.add(B.i);
    }
  }
  const orphans = planted.filter((x) => !paired.has(x.i)).map((x) => x.i);
  return { pairs, orphans, adj, planted: planted.map((x) => x.i), match };
}

/* ------------------------------------------------------------------ *
 * 配对分配（金 → 紫 → 蓝 优先级 + 图鉴目标）
 * ------------------------------------------------------------------ */

/**
 * 按目标与库存分配配对请求。
 * 共享上限口径下：新色与复制都占「子代实际品质」的名额。
 * - 蓝：亲本多为白/蓝，复制也能出蓝，有效概率接近 p；
 * - 紫 / 金：所有配方的亲本品质都低于结果品质，复制只会产出更低品质，
 *   因此只能靠新色（概率 q）—— 有效成功概率是 p×q，不能按 p 估打满所需对数。
 */
function allocatePairs(params, profile, inventory, boostKeys, preUsed, fillExtra = true, pairLimit = 999, conf = 0.999) {
  const p = params.p;
  const q = params.q;
  const caps = params.caps || CAPS;
  const effP = { 1: p, 2: p * q, 3: p * q };
  const need = {
    1: neededPairs(caps[1], effP[1], conf),
    2: neededPairs(caps[2], effP[2], conf),
    3: neededPairs(caps[3], effP[3], conf),
  };
  const used = { 1: preUsed ? preUsed[1] || 0 : 0, 2: preUsed ? preUsed[2] || 0 : 0, 3: preUsed ? preUsed[3] || 0 : 0 };
  const rem = { ...inventory };
  const requests = [];
  // 同品质内：有出金路线（tier 小）优先，其次 限定 > 星海 > 常驻（差值 10，小于 tier 最小档差 34，不越过金链优先级）
  const tierWeight = { 0: 1000, 1: 300, 2: 120, 3: 40, 9: 6 };
  const isCodex = profile === 'codex';
  // 图鉴优先单独走一套分配：未点亮图鉴>数量上限。旧口径把「蓝打满 10 株」的需求
  // （~40 对）原样灌给单个未点亮配方，配合封顶的重复惩罚与配方表顺序，会把对数全堆在
  // 第一个 ∞ 库存配方上（例如 44 对百合 W×Y），其它未点亮色只分到几对。
  if (isCodex) return allocateCodexPairs(params, inventory, pairLimit);
  let totalPairs = 0;

  function pickBest(depth, maxAllowed, extraPenalty = 0) {
    // 必须用 -Infinity：补空阶段带惩罚后分数普遍为负，旧的 -1 初值会让 pickBest 恒返回 null
    let best = null, bestScore = -Infinity;
    for (const rec of ALL_RECIPES) {
      if (rec.depth !== depth) continue;
      const a = rem[ckey(rec.sp, rec.a)] || 0;
      const b = rem[ckey(rec.sp, rec.b)] || 0;
      const capPairs = rec.a === rec.b ? Math.floor(a / 2) : Math.min(a, b);
      if (capPairs <= 0) continue;
      const t = chainTier(rec);
      const boost = boostKeys && (boostKeys.has(ckey(rec.sp, rec.a)) || boostKeys.has(ckey(rec.sp, rec.b))) ? 260 : 0;
      let score;
      if (isCodex) {
        const codexBoost = codexResultBoost(rec);
        score = tierWeight[t] * 0.3 + codexBoost + boost + 30 * marginalCap(Math.floor(used[depth]), caps[depth], effP[depth]) + 10 * catRankOf(rec.sp)
          - 70 * Math.min(6, requests.reduce((s, x) => s + (x.sp === rec.sp && x.key === rec.key ? x.count : 0), 0));
      } else {
        score = tierWeight[t] + boost + 220 * marginalCap(Math.floor(used[depth]), caps[depth], effP[depth]) + (3 - t * 0.01) + 10 * catRankOf(rec.sp);
      }
      score -= extraPenalty;
      const max = Math.min(capPairs, Math.floor(maxAllowed)); // 对数必须是整数
      if (max > 0 && score > bestScore) { bestScore = score; best = { rec, max }; }
    }
    return best;
  }
  function commit(rec, step) {
    step = Math.floor(step);
    if (step <= 0) return false;
    if (rec.a === rec.b) rem[ckey(rec.sp, rec.a)] -= step * 2;
    else {
      rem[ckey(rec.sp, rec.a)] -= step;
      rem[ckey(rec.sp, rec.b)] -= step;
    }
    used[rec.depth] += step;
    // 高品质配方成功后「复制」出的子代是亲本品质，会顺带打出低品质名额：
    // 金/紫配方不补足蓝/紫产能，否则会过量补摆蓝配方（还会与同种紫配方抢邻花）。
    if (rec.depth >= 2) used[1] += step * (1 - q) * parentDepthShare(rec, 1);
    if (rec.depth === 3) used[2] += step * (1 - q) * parentDepthShare(rec, 2);
    totalPairs += step;
    const mode = requestMode(rec);
    const prev = requests.find((x) => x.sp === rec.sp && x.key === rec.key && x.mode === mode);
    if (prev) prev.count += step;
    else requests.push({ ...rec, tier: chainTier(rec), count: step, mode });
    return true;
  }
  // 严格 金(3) → 紫(2) → 蓝(1)
  for (const depth of [3, 2, 1]) {
    let guard = 0;
    while (used[depth] < need[depth] && totalPairs < pairLimit && guard++ < 400) {
      const best = pickBest(depth, Math.min(need[depth] - used[depth], pairLimit - totalPairs), 0);
      if (!best) break;
      if (!commit(best.rec, Math.min(best.max, isCodex ? 1 : profile === 'balanced' ? 2 : 4))) break;
    }
  }
  // 补空阶段
  if (fillExtra && totalPairs < pairLimit) {
    for (const depth of [3, 2, 1]) {
      let guard = 0;
      while (totalPairs < pairLimit && guard++ < 2000) {
        const best = pickBest(depth, pairLimit - totalPairs);
        if (!best) break;
        if (!commit(best.rec, Math.min(best.max, isCodex ? 1 : profile === 'balanced' ? 2 : 4))) break;
      }
    }
  }
  return { requests, need };
}

/**
 * 图鉴优先（objective=codex）的配对分配。
 * 1) 阶段一：在「有库存且产物未点亮」的配方间，按下一对点亮该色的边际概率
 *    m = r·(1-r)^cnt（r = p×q）贪心 —— 凸函数边际递减，对数自动均摊；
 *    每色分配到边际 < 0.8%（约 21 对，点亮率 > 92%）后不再优先。
 * 2) 阶段二：剩余名额按 金→紫→蓝 / 出金路线 / 限定>星海>常驻 常规权重补齐（同 gold 口径）。
 */
function allocateCodexPairs(params, inventory, pairLimit) {
  ensureCodexCache();
  const p = params.p, q = params.q;
  const caps = params.caps || CAPS;
  const effP = { 1: p, 2: p * q, 3: p * q };
  const conf = 0.999;
  const need = {
    1: neededPairs(caps[1], effP[1], conf),
    2: neededPairs(caps[2], effP[2], conf),
    3: neededPairs(caps[3], effP[3], conf),
  };
  const r = Math.max(1e-4, Math.min(1, p * q));
  const rem = { ...inventory };
  const requests = [];
  const litCnt = new Map(); // 未点亮结果色已分配对数
  const used = { 1: 0, 2: 0, 3: 0 };
  let totalPairs = 0;
  const tierWeight = { 0: 1000, 1: 300, 2: 120, 3: 40, 9: 6 };
  const capPairsOf = (rec) => {
    const a = rem[ckey(rec.sp, rec.a)] || 0;
    const b = rem[ckey(rec.sp, rec.b)] || 0;
    return rec.a === rec.b ? Math.floor(a / 2) : Math.min(a, b);
  };
  const commit = (rec) => {
    if (rec.a === rec.b) rem[ckey(rec.sp, rec.a)] -= 2;
    else { rem[ckey(rec.sp, rec.a)] -= 1; rem[ckey(rec.sp, rec.b)] -= 1; }
    totalPairs++;
    used[rec.depth]++;
    if (rec.depth >= 2) used[1] += (1 - q) * parentDepthShare(rec, 1);
    if (rec.depth === 3) used[2] += (1 - q) * parentDepthShare(rec, 2);
    const outKey = ckey(rec.sp, rec.result);
    if (!codexLitSet.has(outKey)) litCnt.set(outKey, (litCnt.get(outKey) || 0) + 1);
    const mode = requestMode(rec);
    const prev = requests.find((x) => x.sp === rec.sp && x.key === rec.key && x.mode === mode);
    if (prev) prev.count++;
    else requests.push({ ...rec, tier: chainTier(rec), count: 1, mode });
  };

  // 阶段一：未点亮图鉴（约 120 分/色）的边际收益高于数量分（紫约 1 分/对）时优先
  const CODEX_MARGIN = 0.008;
  let guard = 0;
  while (totalPairs < pairLimit && guard++ < 4000) {
    let best = null, bestScore = -Infinity;
    for (const rec of ALL_RECIPES) {
      if (codexLitSet.has(ckey(rec.sp, rec.result))) continue;
      if (capPairsOf(rec) <= 0) continue;
      const cnt = litCnt.get(ckey(rec.sp, rec.result)) || 0;
      const marg = Math.pow(1 - r, cnt) * r;
      if (marg < CODEX_MARGIN) continue;
      const score = marg * 1e6 + tierWeight[chainTier(rec)] * 0.01 + catRankOf(rec.sp) * 0.01 + rec.depth * 0.001;
      if (score > bestScore) { bestScore = score; best = rec; }
    }
    if (!best) break;
    commit(best);
  }
  // 阶段二：剩余名额按常规权重补齐（金→紫→蓝）
  for (const depth of [3, 2, 1]) {
    guard = 0;
    while (totalPairs < pairLimit && guard++ < 3000) {
      let best = null, bestScore = -Infinity;
      for (const rec of ALL_RECIPES) {
        if (rec.depth !== depth || capPairsOf(rec) <= 0) continue;
        const cnt = requests.reduce((s, x) => s + (x.sp === rec.sp && x.key === rec.key ? x.count : 0), 0);
        const score = tierWeight[chainTier(rec)] + 30 * marginalCap(used[depth], caps[depth], effP[depth])
          + 10 * catRankOf(rec.sp) - 140 * cnt;
        if (score > bestScore) { bestScore = score; best = rec; }
      }
      if (!best) break;
      commit(best);
    }
  }
  return { requests, need };
}

/** 配方亲本中某品质颜色所占比例（自交看该亲本本身） */
function parentDepthShare(rec, depth) {
  const da = cdepth(rec.sp, rec.a) === depth ? 1 : 0;
  const db = cdepth(rec.sp, rec.b) === depth ? 1 : 0;
  return rec.a === rec.b ? da : (da + db) / 2;
}

function requestMode(rec) {
  if (rec.a === rec.b) return 'square';
  if (!selfCross(rec.sp, rec.a) && !selfCross(rec.sp, rec.b)) return 'abba';
  return 'onepair';
}

/** 图鉴目标加成（未点亮花色优先） */
let codexLitSet = new Set();
let codexCache = { sig: '', boost: new Map(), weight: new Map() };
function setCodexLit(set) {
  codexLitSet = new Set(set || []);
  codexCache = { sig: '', boost: new Map(), weight: new Map() };
}
function ensureCodexCache() {
  const sig = [...codexLitSet].sort().join('|');
  if (codexCache.sig === sig) return;
  const weight = new Map(), boost = new Map();
  for (const ck of Object.keys(FLOWER_BOOK).flatMap((sp) => Object.keys(FLOWER_BOOK[sp].colors).map((c) => ckey(sp, c)))) {
    const [sp, c] = ck.split(':');
    const seen = new Set();
    const stack = [c];
    while (stack.length) {
      const cur = stack.pop();
      for (const r of SP_MAP[sp].recipes) {
        if (r.a !== cur && r.b !== cur) continue;
        const out = ckey(sp, r.result);
        if (codexLitSet.has(out) || seen.has(out)) continue;
        seen.add(out); stack.push(r.result);
      }
    }
    weight.set(ck, 1 + 0.35 * cdepth(sp, c) + 0.45 * seen.size);
  }
  for (const r of ALL_RECIPES) {
    const out = ckey(r.sp, r.result);
    boost.set(r, codexLitSet.has(out) ? 0 : 600 + (r.depth === 1 ? 260 : r.depth === 2 ? 160 : 100));
  }
  codexCache = { sig, boost, weight };
}
function codexResultBoost(rec) {
  ensureCodexCache();
  return codexCache.boost.get(rec) || 0;
}

const pairProfile = (objective) => (objective === 'codex' ? 'codex' : objective === 'gold' ? 'goldFirst' : 'balanced');

/* ------------------------------------------------------------------ *
 * 装箱：把配对请求排进 16×16 区块
 * ------------------------------------------------------------------ */

function makeUnits(req, airy) {
  const type = req.mode === 'square' ? 'square' : (airy ? 'onepair' : req.mode);
  const units = [];
  if (type === 'abba' || type === 'square') {
    let left = req.count;
    for (const k of [8, 4, 2, 1]) {
      while (left >= 2 * k) {
        units.push({ type, height: 2, cols: 2 * k, pairs: 2 * k, flowers: 4 * k, req });
        left -= 2 * k;
      }
    }
    if (left > 0) units.push({ type: 'onepair', height: 1, cols: 2, pairs: 1, flowers: 2, req });
  } else {
    let left = req.count;
    while (left > 0) {
      const k = Math.min(5, left);
      units.push({ type: 'onepair', height: 1, cols: 2 * k, pairs: k, flowers: 2 * k, req });
      left -= k;
    }
  }
  return units;
}

function renderUnit(grid, row, col, u) {
  const sp = u.req.sp;
  const a = `${sp}:${u.req.a}`, b = `${sp}:${u.req.b}`;
  if (u.type === 'abba') {
    for (let r = row; r < row + 2; r++) for (let j = 0; j < u.cols; j++) grid[r][col + j] = (j % 4 === 0 || j % 4 === 3) ? a : b;
  } else if (u.type === 'square') {
    for (let r = row; r < row + 2; r++) for (let j = 0; j < u.cols; j++) grid[r][col + j] = a;
  } else {
    for (let j = 0; j < u.cols; j += 2) { grid[row][col + j] = a; grid[row][col + j + 1] = b; }
  }
}

/**
 * 同花种「异配方」相邻会互相干扰：M3 先随机选同种邻花再查配方，
 * 异色邻花大概率无效或错配，白白消耗发起花的机会。
 * 这里判断一组待放格子是否贴着「同花种但颜色不在 {a,b}」的已摆花。
 */
function hasRecipeConflict(grid, cells, sp, a, b) {
  for (const [r, c] of cells) {
    for (let dr = -1; dr <= 1; dr++) for (let dc = -1; dc <= 1; dc++) {
      if (!dr && !dc) continue;
      const rr = r + dr, cc = c + dc;
      if (rr < 0 || rr >= 16 || cc < 0 || cc >= 16) continue;
      const t = grid[rr][cc];
      if (t === '.' || cellSp(t) !== sp) continue;
      const col = cellColor(t);
      if (col !== a && col !== b) return true;
    }
  }
  return false;
}

function canRenderUnit(grid, row, col, u, mask) {
  const sp = u.req.sp;
  const a = `${sp}:${u.req.a}`, b = `${sp}:${u.req.b}`;
  const cells = [];
  if (u.type === 'abba') {
    for (let r = row; r < row + 2; r++) for (let j = 0; j < u.cols; j++) cells.push([r, col + j, (j % 4 === 0 || j % 4 === 3) ? a : b]);
  } else if (u.type === 'square') {
    for (let r = row; r < row + 2; r++) for (let j = 0; j < u.cols; j++) cells.push([r, col + j, a]);
  } else {
    for (let j = 0; j < u.cols; j += 2) cells.push([row, col + j, a], [row, col + j + 1, b]);
  }
  for (const [r, c] of cells) {
    if (r < 0 || r >= 16 || c < 0 || c >= 16) return false;
    if (mask && !mask[r * 16 + c]) return false;
    if (grid[r][c] !== '.') return false;
  }
  if (hasRecipeConflict(grid, cells, sp, u.req.a, u.req.b)) return false;
  return true;
}

function emptyChunk() {
  return { grid: Array.from({ length: 16 }, () => Array(16).fill('.')), flowers: 0, pairs: 0, bands: [] };
}

function countFlowers(grid) {
  let n = 0;
  for (const row of grid) for (const t of row) if (t !== '.') n++;
  return n;
}

/**
 * 把请求排进区块。每个单元（ABBA 双排 / 2×2 同色块 / 1+1 行）占整行，
 * 行间空 1 行、组间空 1 列，保证组间不互相抢锁且留出落点。
 */
function packChunks(requests, airy, maxChunks, caps, masks) {
  const units = [];
  for (const req of requests) units.push(...makeUnits(req, airy));
  // 装箱顺序：品质（金→紫→蓝→白）→ 有出金路线（tier 小）→ 限定 > 星海 > 常驻 → 高度
  units.sort((x, y) => (y.req.depth - x.req.depth) || (x.req.tier - y.req.tier)
    || (catRankOf(y.req.sp) - catRankOf(x.req.sp)) || (x.height - y.height));
  const chunks = [];
  let qi = 0;
  while (qi < units.length && chunks.length < maxChunks) {
    const ci = chunks.length;
    const cap = Array.isArray(caps) ? (caps[ci] ?? MAX_FLOWERS) : caps;
    const mask = Array.isArray(masks) ? (masks[ci] || new Array(256).fill(1)) : null;
    if (cap <= 1) { chunks.push(emptyChunk()); continue; }
    const grid = Array.from({ length: 16 }, () => Array(16).fill('.'));
    let row = 0, flowers = 0;
    const placed = [];
    while (row < 16 && qi < units.length) {
      const h = units[qi].height;
      if (row + h > 16) { row++; continue; }
      let col = 0, bandFlowers = 0, bandPairs = 0;
      const bandUnits = [];
      while (qi < units.length && units[qi].height === h) {
        const u = units[qi];
        const c0 = col + (bandUnits.length ? 1 : 0);
        const needW = c0 + u.cols;
        const needF = flowers + bandFlowers + u.flowers;
        if (needW > 16 || needF > cap) break;
        if (!canRenderUnit(grid, row, c0, u, mask)) break;
        if (bandUnits.length) col += 1;
        bandUnits.push({ u, col: c0 });
        col += u.cols; bandFlowers += u.flowers; bandPairs += u.pairs;
        qi++;
        if (col >= 16) break;
      }
      if (!bandUnits.length) { row++; continue; }
      for (const { u, col: c0 } of bandUnits) renderUnit(grid, row, c0, u);
      placed.push({ row, height: h, pairs: bandPairs, flowers: bandFlowers, units: bandUnits.map((x) => ({ type: x.u.type, req: x.u.req, pairs: x.u.pairs })) });
      flowers += bandFlowers;
      row += h + 1;
    }
    chunks.push({ grid, flowers, pairs: placed.reduce((s, b) => s + b.pairs, 0), bands: placed });
  }
  while (chunks.length < maxChunks) chunks.push(emptyChunk());
  return chunks;
}

/* ------------------------------------------------------------------ *
 * 评分与完整方案生成
 * ------------------------------------------------------------------ */

function planScore(ev, objective) {
  const g = ev.mean[3], pu = ev.mean[2], b = ev.mean[1], wh = ev.mean[0];
  const gh = ev.hit[3], ph = ev.hit[2], bh = ev.hit[1];
  // 次级优先级（只做小比例加成，不越过品质档的 10 倍差）：
  // 有出金路线 > 限定花 > 星海花 > 常驻花
  const cat = ev.catMean || [null, [0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0]];
  const W = [10, 100, 1000, 10000];
  const val = (a) => (a ? a.reduce((s2, v, d) => s2 + v * W[d], 0) : 0);
  // 加成率 < 1%：保证「少 0.1 株蓝」不会被次级优先级翻转，仅在同品质内起区分作用
  const sub = 0.005 * val(cat[3]) + 0.0025 * val(cat[2]) + 0.001 * val(ev.chainMean);
  if (objective === 'codex') return 120 * ev.newLitMean + 12 * g + 8 * pu + 5 * b + 3 * gh + 2 * ph + sub;
  if (objective === 'balanced') {
    // 三上限均衡：按各自上限归一化后求和，再以命中率与次级优先级做微调
    return 100 * (g / 6 + pu / 8 + b / 10) + 10 * wh + 6 * gh + 2 * ph + 1 * bh + sub;
  }
  // 金花优先：期望严格按 金 > 紫 > 蓝 > 白 排序，数量级拉开，
  // 保证「高优先级多 0.1 株」胜过「低优先级多很多株」；命中率与次级优先级只作同档微调。
  return 10000 * g + 1000 * pu + 100 * b + 10 * wh + 10 * gh + 3 * ph + 1 * bh + sub;
}

/** 统计配对亲本中「没有任何正交落点空格」的热点数 */
function countBlockedHotspots(sim) {
  const paired = new Set();
  for (const i of sim.order) {
    for (const j of sim.neighbors[i] || []) if (j > i) { paired.add(i); paired.add(j); }
  }
  let blocked = 0;
  for (const i of paired) if (sim.orthCount[i] === 0) blocked++;
  return blocked;
}

function summarizeChunks(grids, ev, budSets) {
  return grids.map((grid, ci) => ({
    grid,
    flowers: countFlowers(grid),
    pairs: matchPairs(grid, budSets ? budSets[ci] : null).pairs.length,
    bands: [],
    expectedChildren: ev ? ev.childPerChunk[ci] : 0,
  }));
}

/**
 * 生成摆放方案（完全重排）。
 * @param {object} o { p, q, params, maxChunks, objective, openBorder, keepChildren, parentCaps, flowerCaps, masks, mapCells, reps, inventory }
 */
function generatePlan(o) {
  const P = { ...DEFAULT_PARAMS, ...(o.params || {}) };
  P.p = o.p ?? P.p;
  P.q = o.q ?? P.q;
  const maxChunks = o.maxChunks || 1;
  const caps = (o.parentCaps || Array.from({ length: maxChunks }, () => MAX_FLOWERS - 24)).slice(0, maxChunks);
  const masks = o.masks || Array.from({ length: maxChunks }, () => new Array(256).fill(1));
  const flowerCaps = o.flowerCaps || Array.from({ length: maxChunks }, () => MAX_FLOWERS);
  const avail = o.inventory || {};
  const maxPairLimit = Math.floor(caps.reduce((a, v) => a + v, 0) / 2);
  const profile = pairProfile(o.objective);
  const conf = o.conf ?? 0.999;
  const fillExtra = o.fillExtra !== false;
  const reps = o.reps || P.reps || 700;

  // 候选集：①「只打满上限所需对数」基线；② 多档亲本密度（每块上限按比例缩放）。
  // 缩放的是「每块亲本上限」而非总对数，这样每档都把全部区块用上、只是疏密不同，
  // 再由蒙特卡洛评分自动权衡「更多配对」与「落点被亲本堵死」。
  const sets = [{ label: 'cap', caps, requests: allocatePairs(P, profile, avail, null, null, false, maxPairLimit, conf).requests }];
  if (fillExtra) {
    for (const ratio of [1, 0.85, 0.7, 0.55, 0.4]) {
      const rc = caps.map((v) => Math.max(2, Math.floor(v * ratio)));
      const lim = Math.floor(rc.reduce((a, v) => a + v, 0) / 2);
      sets.push({ label: `fill${ratio}`, caps: rc, requests: allocatePairs(P, profile, avail, null, null, true, lim, conf).requests });
    }
  }

  let best = null;
  for (let si = 0; si < sets.length; si++) {
    for (const airy of [false, true]) {
      const set = sets[si];
      const chunks = packChunks(set.requests, airy, maxChunks, set.caps, masks);
      const grids = chunks.map((c) => c.grid);
      const budSets = grids.map(() => new Set());
      const speciesList = chunks.map((g) => [...new Set(g.bands.flatMap((b) => b.units.map((u) => u.req.sp)))]);
      const sim = buildCombinedSim(grids, { mapCells: o.mapCells, masks, openBorder: o.openBorder !== false, keepChildren: o.keepChildren !== false, parentCaps: set.caps, flowerCap: flowerCaps });
      const ev = simulateCombined(sim, P, reps);
      const blocked = countBlockedHotspots(sim);
      const score = planScore(ev, o.objective) - blocked * 6;
      const cand = {
        chunks: summarizeChunks(grids, ev, budSets),
        speciesList, ev, score, airy, requests: set.requests, reps,
        parentCap: set.caps[0], parentCaps: set.caps, profile, filled: si > 0, blocked,
        capRatio: si === 0 ? 0 : [1, 0.85, 0.7, 0.55, 0.4][si - 1], label: set.label,
        params: P,
      };
      if (!best || score > best.score) best = cand;
    }
  }
  return best;
}

/** 把一组已有网格按当前参数评估（用于「恢复/展示」而不重排） */
function evaluateGrids(grids, o) {
  const P = { ...DEFAULT_PARAMS, ...(o.params || {}) };
  P.p = o.p ?? P.p;
  P.q = o.q ?? P.q;
  const maxChunks = grids.length;
  const caps = (o.parentCaps || Array.from({ length: maxChunks }, () => MAX_FLOWERS - 24)).slice(0, maxChunks);
  const masks = o.masks || Array.from({ length: maxChunks }, () => new Array(256).fill(1));
  const budSets = grids.map(() => new Set());
  const sim = buildCombinedSim(grids, { mapCells: o.mapCells, masks, openBorder: o.openBorder !== false, keepChildren: o.keepChildren !== false, parentCaps: caps, flowerCap: o.flowerCaps });
  const ev = simulateCombined(sim, P, o.reps || P.reps || 700);
  const speciesList = grids.map((g) => [...new Set(g.flat().filter((t) => t !== '.').map(cellSp))]);
  return {
    chunks: summarizeChunks(grids, ev, budSets),
    speciesList, ev, score: planScore(ev, o.objective || 'gold'),
    requests: [], reps: o.reps || P.reps || 700,
    parentCap: caps[0], parentCaps: caps, profile: pairProfile(o.objective || 'gold'),
    blocked: countBlockedHotspots(sim), params: P,
  };
}

/* ------------------------------------------------------------------ *
 * 网格辅助
 * ------------------------------------------------------------------ */

function emptyGrids(n) {
  return Array.from({ length: n }, () => Array.from({ length: 16 }, () => Array(16).fill('.')));
}
function cloneGrids(grids) {
  return grids.map((g) => g.map((r) => r.slice()));
}
function usedInGrids(grids) {
  const used = {};
  for (const g of (grids || [])) {
    for (const row of g) {
      for (const tok of row) {
        if (tok !== '.') used[tok] = (used[tok] || 0) + 1;
      }
    }
  }
  return used;
}


/** 配方链：某花色沿配方还能育出的金花目标 */
function goldTargetsOf(sp, color) {
  const seen = new Set([ckey(sp, color)]);
  const gold = new Set();
  let frontier = [color];
  for (let step = 0; step < 4 && frontier.length; step++) {
    const next = [];
    for (const r of ALL_RECIPES) {
      if (r.sp !== sp || (!frontier.includes(r.a) && !frontier.includes(r.b))) continue;
      if (r.depth === 3) gold.add(cname(sp, r.result));
      const rc = ckey(sp, r.result);
      if (!seen.has(rc)) { seen.add(rc); next.push(r.result); }
    }
    frontier = next;
  }
  return [...gold];
}

/** 该花色作为亲本参与、且产物继续通往金花的配方 */
function chainRecipesOf(sp, color) {
  return ALL_RECIPES.filter((r) => r.sp === sp && (r.a === color || r.b === color) && CHAIN_DIST.has(ckey(sp, r.result)));
}

/** 金花链路所需的全部基础色 */
function goldBaseNeeds(sp, color, seen = new Set()) {
  const key = `${sp}:${color}`;
  if (seen.has(key)) return [];
  seen.add(key);
  const info = FLOWER_BOOK[sp];
  if (!info || !info.colors[color] || info.colors[color][3] === 0) return [key];
  for (const [k, v] of Object.entries(info.recipes)) {
    if (v[1] === color) return [...goldBaseNeeds(sp, k[0], seen), ...goldBaseNeeds(sp, k[1], seen)];
  }
  return [key];
}

/** 从库存（可含 Infinity）构造可用于配对的可用量 */
function availableInventory(inv, used = {}, idleEnabledQty = () => 0, addedKeys = {}) {
  const avail = {};
  for (const [k, v] of Object.entries(inv || {})) {
    if (v === Infinity) { avail[k] = Infinity; continue; }
    const u = used[k] || 0;
    const effAvail = Math.max(0, Math.min(v, u + idleEnabledQty(k)) - u);
    avail[k] = effAvail + Math.min(Math.max(0, v - u - effAvail), addedKeys[k] || 0);
  }
  return avail;
}


  __def(__exports, "binomPMF", () => binomPMF);
  __def(__exports, "binomCDF", () => binomCDF);
  __def(__exports, "cappedExpect", () => cappedExpect);
  __def(__exports, "marginalCap", () => marginalCap);
  __def(__exports, "neededPairs", () => neededPairs);
  __def(__exports, "buildCombinedSim", () => buildCombinedSim);
  __def(__exports, "buildSim", () => buildSim);
  __def(__exports, "makeRng", () => makeRng);
  __def(__exports, "simulateCombined", () => simulateCombined);
  __def(__exports, "maxMatching", () => maxMatching);
  __def(__exports, "matchPairs", () => matchPairs);
  __def(__exports, "allocatePairs", () => allocatePairs);
  __def(__exports, "parentDepthShare", () => parentDepthShare);
  __def(__exports, "requestMode", () => requestMode);
  __def(__exports, "setCodexLit", () => setCodexLit);
  __def(__exports, "ensureCodexCache", () => ensureCodexCache);
  __def(__exports, "codexResultBoost", () => codexResultBoost);
  __def(__exports, "makeUnits", () => makeUnits);
  __def(__exports, "renderUnit", () => renderUnit);
  __def(__exports, "hasRecipeConflict", () => hasRecipeConflict);
  __def(__exports, "canRenderUnit", () => canRenderUnit);
  __def(__exports, "emptyChunk", () => emptyChunk);
  __def(__exports, "countFlowers", () => countFlowers);
  __def(__exports, "packChunks", () => packChunks);
  __def(__exports, "planScore", () => planScore);
  __def(__exports, "countBlockedHotspots", () => countBlockedHotspots);
  __def(__exports, "summarizeChunks", () => summarizeChunks);
  __def(__exports, "generatePlan", () => generatePlan);
  __def(__exports, "evaluateGrids", () => evaluateGrids);
  __def(__exports, "emptyGrids", () => emptyGrids);
  __def(__exports, "cloneGrids", () => cloneGrids);
  __def(__exports, "usedInGrids", () => usedInGrids);
  __def(__exports, "goldTargetsOf", () => goldTargetsOf);
  __def(__exports, "chainRecipesOf", () => chainRecipesOf);
  __def(__exports, "goldBaseNeeds", () => goldBaseNeeds);
  __def(__exports, "availableInventory", () => availableInventory);
  __def(__exports, "MODELS", () => MODELS);
  __def(__exports, "LANDING", () => LANDING);
  __def(__exports, "DEFAULT_PARAMS", () => DEFAULT_PARAMS);
  __def(__exports, "pairProfile", () => pairProfile);
  __def(__exports, "LOAD_PER_FLOWER", () => LOAD_PER_FLOWER);
  __def(__exports, "MAX_FLOWERS", () => MAX_FLOWERS);
  },
  "js/core/planner.js": function (__exports, __require, __def) {
/**
 * 规划与「最少改动更新」——依赖 state 与 sim 的业务编排层。
 */

const { CAPS, FLOWER_BOOK, LOAD_CAP, LOAD_PER_FLOWER, MAX_FLOWERS, ALL_RECIPES, ckey, cname, cellColor, cellSp, ckey: key, hasRecipe, CHAIN_DIST, catRankOf } = __require("js/core/data.js");
const { DEFAULT_PARAMS, allocatePairs, buildCombinedSim, cloneGrids, countBlockedHotspots, countFlowers, emptyGrids, evaluateGrids, generatePlan, matchPairs, packChunks, pairProfile, planScore, renderUnit, requestMode, simulateCombined, summarizeChunks, usedInGrids, makeUnits, canRenderUnit, setCodexLit, hasRecipeConflict, parentDepthShare } = __require("js/core/sim.js");
const { computeZoneRows, getCellState, setCellState, todayNewMap } = __require("js/core/state.js");

/* ------------------------------------------------------------------ *
 * 参数读取
 * ------------------------------------------------------------------ */

/** 从 state.params 组装模拟参数 */
function simParams(state) {
  const P = state.params;
  return {
    ...DEFAULT_PARAMS,
    model: P.model || 'M3',
    p: Math.min(1, Math.max(0.001, Number(P.p) || 0.406)),
    q: Math.min(1, Math.max(0.001, Number(P.q) || 0.2913)),
    landing: P.landing || 'orthFirst',
    water: Number.isInteger(Number(P.water)) ? Number(P.water) : 4,
    whiteCap: P.whiteCap !== false,
    caps: CAPS.slice(),
    reps: 700,
  };
}

function chunkCount(state) {
  return Math.min(8, Math.max(1, Math.floor(Number(state.params.chunks) || 1)));
}

function mapCellOf(state, ci) {
  const cells = state.mapCells;
  if (cells[ci]) return cells[ci];
  const used = new Set(cells.map((c) => `${c.mr},${c.mc}`));
  for (const [mr, mc] of defaultPositions(chunkCount(state))) {
    if (!used.has(`${mr},${mc}`)) return { mr, mc, type: 'full', loadCap: LOAD_CAP, mask: new Array(256).fill(1) };
  }
  for (let mr = 0; mr < 8; mr++) for (let mc = 0; mc < 8; mc++) {
    if (!used.has(`${mr},${mc}`)) return { mr, mc, type: 'full', loadCap: LOAD_CAP, mask: new Array(256).fill(1) };
  }
  return { mr: 0, mc: 0, type: 'full', loadCap: LOAD_CAP, mask: new Array(256).fill(1) };
}

function defaultPositions(N) {
  const out = [];
  for (let i = 0; i < N; i++) out.push([Math.floor(i / 2), (i % 2) * 2]);
  return out;
}

function chunkMask(state, ci) {
  const c = mapCellOf(state, ci);
  if (c.type === 'full') return new Array(256).fill(1);
  return c.mask.map((v) => (v ? 1 : 0));
}

function chunkLoadCap(state, ci) {
  const c = mapCellOf(state, ci);
  if (c.type === 'full') return LOAD_CAP;
  return Math.max(0, Math.min(LOAD_CAP, Math.floor(Number(c.loadCap) || 0)));
}

function chunkUsableCells(state, ci) {
  const c = mapCellOf(state, ci);
  if (c.type === 'full') return 256;
  let n = 0;
  for (const v of c.mask) if (v) n++;
  return n;
}

function chunkFlowerCap(state, ci) {
  return Math.max(0, Math.min(MAX_FLOWERS, Math.floor(chunkLoadCap(state, ci) / LOAD_PER_FLOWER), chunkUsableCells(state, ci)));
}

function totalNonBudFlowers(state) {
  let s = 0;
  for (const v of Object.values(state.inv)) {
    if (v === Infinity) return Infinity;
    s += v;
  }
  return s;
}

/** 自动预留：按有效花朵数、区块容量与 p 估算当日新花（共享上限 24 株），再按各块容量比例分摊 */
function autoReserveTargets(state) {
  const N = chunkCount(state);
  const caps = Array.from({ length: N }, (_, i) => chunkFlowerCap(state, i));
  const sumF = caps.reduce((a, b) => a + b, 0);
  const p = simParams(state).p;
  const keep = state.params.keepChildren !== false;
  if (!keep || sumF <= 0) return { targets: Array(N).fill(0), E: 0, total: 0, caps };
  const P = totalNonBudFlowers(state);
  const pairs = Math.min(Math.floor(P / 2), Math.floor(sumF / 2));
  const E = Math.min(24, pairs * p);
  const total = Math.max(0, Math.min(sumF - 2 * N, Math.ceil(E * 1.25)));
  const targets = caps.map((f) => {
    if (f <= 2) return 0;
    const raw = Math.round((total * f) / sumF);
    return Math.max(Math.min(2, f - 2), Math.min(80, f - 2, raw));
  });
  return { targets, E, total, caps };
}

function chunkReserve(state, ci) {
  if (state.params.reserveAuto !== false) {
    const { targets } = autoReserveTargets(state);
    return targets[ci] ?? targets[0] ?? 0;
  }
  const r = Math.min(80, Math.max(0, Math.floor(Number(state.params.reserve) || 0)));
  return Math.min(r, Math.max(0, chunkFlowerCap(state, ci) - 2));
}

function chunkParentCap(state, ci) {
  return Math.max(0, chunkFlowerCap(state, ci) - chunkReserve(state, ci));
}

function parentCaps(state) {
  return Array.from({ length: chunkCount(state) }, (_, i) => chunkParentCap(state, i));
}

/* ------------------------------------------------------------------ *
 * 库存口径
 * ------------------------------------------------------------------ */

function idleQty(state, k, used) {
  const q = state.inv[k] ?? 0;
  if (q === Infinity) return Infinity;
  return Math.max(0, q - ((used || fieldUsed(state))[k] || 0));
}
function idleEnabledQty(state, k, used) {
  return Math.min(idleQty(state, k, used), Math.max(0, state.idleEnabled[k] || 0));
}
function idleFlowerAvail(state, k, used) {
  const q = state.inv[k] ?? 0;
  if (q === Infinity) return Infinity;
  return Math.max(0, idleQty(state, k, used) - idleEnabledQty(state, k, used));
}

/** 田里已摆的花（用于计算闲置） */
function fieldUsed(state) {
  return usedInGrids(state.baseline || (state.currentPlan ? state.currentPlan.chunks.map((c) => c.grid) : []));
}

/** 可用于杂交判定的库存：田里已摆 + 显式启用为亲本的闲置花 */
function effectiveInv(state, used) {
  const u = used || fieldUsed(state);
  const o = {};
  for (const [k, v] of Object.entries(state.inv)) {
    if (v === Infinity) { o[k] = Infinity; continue; }
    o[k] = Math.max(0, Math.min(v, (u[k] || 0) + idleEnabledQty(state, k, u)));
  }
  return o;
}

/** 全部库存（花苞与花朵都可参与杂交） */
function nonBudInv(state) {
  return { ...state.inv };
}

function cleanIdleEnabled(state) {
  const u = fieldUsed(state);
  for (const k of Object.keys(state.idleEnabled)) {
    const max = idleQty(state, k, u);
    if (max === Infinity) continue;
    if ((state.idleEnabled[k] || 0) <= 0 || max <= 0) delete state.idleEnabled[k];
    else state.idleEnabled[k] = Math.min(state.idleEnabled[k], max);
  }
}

/* ------------------------------------------------------------------ *
 * 方案生成与恢复
 * ------------------------------------------------------------------ */

/** 完全重排 */
function freshReplan(state) {
  const N = chunkCount(state);
  const P = simParams(state);
  const caps = parentCaps(state);
  const masks = Array.from({ length: N }, (_, i) => chunkMask(state, i));
  const flowerCaps = Array.from({ length: N }, (_, i) => chunkFlowerCap(state, i));
  const mapCells = Array.from({ length: N }, (_, i) => mapCellOf(state, i));
  setCodexLit(state.codexLit || []);
  const plan = generatePlan({
    params: P, p: P.p, q: P.q, maxChunks: N,
    objective: state.params.objective || 'gold',
    openBorder: state.params.openBorder !== false,
    keepChildren: state.params.keepChildren !== false,
    parentCaps: caps, flowerCaps, masks, mapCells,
    inventory: nonBudInv(state),
    reps: 700, conf: Number(state.params.confidence) || 0.999,
    fillExtra: state.params.fillExtra !== false,
  });
  plan.mode = 'fresh';
  plan.keepChildren = state.params.keepChildren !== false;
  // 完全重算也生成新旧对比与闲置库存变化明细（旧图 = 重算前的当前摆放）
  const newGrids = plan.chunks.map((c) => c.grid);
  const prevGrids = state.baseline && state.baseline.length ? state.baseline.slice(0, N) : null;
  const prevUsed = prevGrids ? usedInGrids(prevGrids) : {};
  if (prevGrids && Object.keys(prevUsed).length) {
    const oldGrids = cloneGrids(prevGrids);
    while (oldGrids.length < N) oldGrids.push(Array.from({ length: 16 }, () => Array(16).fill('.')));
    plan.oldGrids = oldGrids;
    plan.chunkDiff = newGrids.map((g, ci) => {
      const cnt = {}, og = oldGrids[ci];
      for (let r = 0; r < 16; r++) for (let cc = 0; cc < 16; cc++) {
        if (og[r][cc] === g[r][cc]) continue;
        if (og[r][cc] !== '.') cnt[og[r][cc]] = (cnt[og[r][cc]] || 0) - 1;
        if (g[r][cc] !== '.') cnt[g[r][cc]] = (cnt[g[r][cc]] || 0) + 1;
      }
      return Object.fromEntries(Object.entries(cnt).filter(([, v]) => v !== 0));
    });
    const d = diffAgainst(oldGrids, newGrids);
    d.mode = 'fresh';
    d.idleMode = 'all';
    d.freshChangedCount = d.changedCount;
    d.unmet = {};
    d.zoneChanges = idleChangesOf(state, usedInGrids(oldGrids), usedInGrids(newGrids));
    state.diffInfo = d;
  } else {
    plan.oldGrids = null;
    plan.chunkDiff = null;
    state.diffInfo = null;
  }
  state.currentPlan = plan;
  state.idleAlertsGlobal = [];
  state.baseline = cloneGrids(newGrids);
  // 完全重排后旧摆田上的「图上登记的杂交花」位置失效；手动调整 / 当日新花的临时条目
  // 在重算后清空（数值已并入库存，不再支持逐条撤销）
  state.crossResults = {};
  state.todayEntries = [];
  state.manualEntries = [];
  cleanIdleEnabled(state);
  return plan;
}

/** 按已保存的摆放原样重建展示方案（不重排） */
function restorePlanFromBaseline(state, grids) {
  const N = chunkCount(state);
  const P = simParams(state);
  setCodexLit(state.codexLit || []);
  const work = cloneGrids((grids || []).slice(0, N));
  while (work.length < N) work.push(Array.from({ length: 16 }, () => Array(16).fill('.')));
  const masks = Array.from({ length: N }, (_, i) => chunkMask(state, i));
  work.forEach((g, ci) => {
    for (let r = 0; r < 16; r++) for (let c = 0; c < 16; c++) if (!masks[ci][r * 16 + c]) g[r][c] = '.';
  });
  const caps = parentCaps(state);
  const plan = evaluateGrids(work, {
    params: P, p: P.p, q: P.q,
    objective: state.params.objective || 'gold',
    openBorder: state.params.openBorder !== false,
    keepChildren: state.params.keepChildren !== false,
    parentCaps: caps,
    flowerCaps: Array.from({ length: N }, (_, i) => chunkFlowerCap(state, i)),
    masks, mapCells: Array.from({ length: N }, (_, i) => mapCellOf(state, i)),
    reps: 700,
  });
  plan.mode = 'restored';
  plan.keepChildren = state.params.keepChildren !== false;
  plan.diff = null;
  plan.oldGrids = null;
  plan.chunkDiff = null;
  plan.idleAlerts = state.idleAlertsGlobal || [];
  state.currentPlan = plan;
  state.baseline = cloneGrids(work);
  cleanCellState(state, work);
  return plan;
}

/**
 * 最少改动更新摆放：保留基准；若基准中低优先级配对与同花种高优先级配对争抢邻花，
 * 按 金 > 紫 > 蓝 > 白 的优先级清理后重摆。多档候选（基准变体 × 补空额度）由模拟评分择优。
 */
function minimalUpdate(state) {
  const P = simParams(state);
  const N = chunkCount(state);
  const caps = parentCaps(state);
  const masks = Array.from({ length: N }, (_, i) => chunkMask(state, i));
  const objective = state.params.objective || 'gold';
  const openBorder = state.params.openBorder !== false;
  const keepChildren = state.params.keepChildren !== false;
  const reps = 700;
  setCodexLit(state.codexLit || []);

  const boostKeys = new Set(Object.keys(todayNewMap(state)));
  const base = state.baseline && state.baseline.length
    ? cloneGrids(state.baseline.slice(0, N))
    : emptyGrids(N);
  while (base.length < N) base.push(Array.from({ length: 16 }, () => Array(16).fill('.')));
  base.forEach((g, ci) => {
    for (let r = 0; r < 16; r++) for (let c = 0; c < 16; c++) if (!masks[ci][r * 16 + c]) g[r][c] = '.';
  });
  // 基准里若有用量超过当前有限库存的花色（如后来手动改过库存/撤销了新花），先移除多余格子，
  // 后续再由现有库存重新分配；diff 与区域调整仍以原始 base 为对照。
  const trimmed = trimOverInventory(base, state.inv);
  const baseForWork = trimmed.removed ? trimmed.grids : base;

  const conf = Number(state.params.confidence) || 0.999;
  const fillExtra = state.params.fillExtra !== false;
  const mapCellList = Array.from({ length: N }, (_, i) => mapCellOf(state, i));
  const flowerCaps = Array.from({ length: N }, (_, i) => chunkFlowerCap(state, i));

  /**
   * 清理基准：同花种里若已有紫/金配方配对，基准中该花种的蓝/白配方配对会与它抢邻花
   * （M3 先随机选同种邻花，错配只锁发起花），按 金>紫>蓝>白 移除这些低优先级配对。
   */
  function cleanBase(grids) {
    const out = cloneGrids(grids);
    const highSp = new Set();
    out.forEach((g) => {
      for (const pr of matchPairs(g, new Set()).pairs) if (pr.rec && pr.rec.depth >= 2) highSp.add(pr.rec.sp);
    });
    if (!highSp.size) return { grids: out, removed: 0 };
    let removed = 0;
    out.forEach((g) => {
      for (const pr of matchPairs(g, new Set()).pairs) {
        if (!pr.rec || pr.rec.depth > 1 || !highSp.has(pr.rec.sp)) continue;
        const [ur, uc] = posOf(pr.u), [vr, vc] = posOf(pr.v);
        if (g[ur][uc] !== '.') { g[ur][uc] = '.'; removed++; }
        if (g[vr][vc] !== '.') { g[vr][vc] = '.'; removed++; }
      }
    });
    return { grids: out, removed };
  }

  /** 基于某个基准变体准备：已摆用量、预占配对、剩余库存、剩余容量 */
  function prepare(startGrids) {
    const used = usedInGrids(startGrids);
    const prePairs = startGrids.map((g) => matchPairs(g, new Set()).pairs);
    const preUsed = { 1: 0, 2: 0, 3: 0 };
    prePairs.forEach((ps) => {
      for (const pr of ps) {
        if (!pr.rec) continue;
        preUsed[pr.rec.depth]++;
        // 基准里紫/金配对的「复制」已顺带产出低品质名额，按概率折算，避免再过量补摆蓝配方
        if (pr.rec.depth >= 2) preUsed[1] += (1 - P.q) * parentDepthShare(pr.rec, 1);
        if (pr.rec.depth === 3) preUsed[2] += (1 - P.q) * parentDepthShare(pr.rec, 2);
      }
    });
    // 全部库存都参与：闲置区只是「暂时没摆进田」，随时可调出配对，不受 idleEnabled 限制
    const avail = {};
    for (const [k, v] of Object.entries(state.inv)) {
      avail[k] = v === Infinity ? Infinity : Math.max(0, v - (used[k] || 0));
    }
    const preUsedTotal = preUsed[1] + preUsed[2] + preUsed[3];
    const pairLimit = Math.max(0, Math.floor(caps.reduce((a, v) => a + v, 0) / 2) - preUsedTotal);
    return { startGrids, used, prePairs, preUsed, avail, pairLimit };
  }

  // 一次「按请求补空」的完整构造，供多档候选评分复用
  function buildWork(prep, requests) {
  const { startGrids, avail, prePairs } = prep;
  const budSets = startGrids.map(() => new Set());
  // 当日新花：即使品质估算已够，也尝试与剩余库存配成最优配方
  const rem = { ...avail };
  const decRem = (k, n) => { if (rem[k] !== Infinity) rem[k] = Math.max(0, (rem[k] || 0) - n); };
  for (const x of requests) { decRem(ckey(x.sp, x.a), x.count); decRem(ckey(x.sp, x.b), x.count); }
  const todayCounts = todayNewMap(state);
  for (const k of Object.keys(todayCounts)) {
    const [sp, c] = k.split(':');
    let best = null, bestScore = -1;
    for (const rec of ALL_RECIPES) {
      if (rec.sp !== sp || (rec.a !== c && rec.b !== c)) continue;
      const a = rem[ckey(sp, rec.a)] || 0, b = rem[ckey(sp, rec.b)] || 0;
      const capPairs = rec.a === rec.b ? Math.floor(a / 2) : Math.min(a, b);
      if (capPairs <= 0) continue;
      const score = (rec.depth === 3 ? 1000 : rec.depth === 2 ? 400 : 100) + (9 - (CHAIN_DIST_LOCAL.get(ckey(sp, rec.result)) ?? 9)) * 10;
      if (score > bestScore) { bestScore = score; best = { rec, capPairs }; }
    }
    if (best) {
      const n = Math.min(todayCounts[k], best.capPairs);
      if (n <= 0) continue;
      decRem(ckey(best.rec.sp, best.rec.a), n);
      decRem(ckey(best.rec.sp, best.rec.b), n);
      const mode = requestMode(best.rec);
      const prev = requests.find((x) => x.sp === best.rec.sp && x.key === best.rec.key && x.mode === mode);
      if (prev) prev.count += n;
      else requests.push({ ...best.rec, tier: chainTierOf(best.rec), count: n, mode });
    }
  }
  requests.sort((x, y) => {
    const bx = (boostKeys.has(ckey(x.sp, x.a)) || boostKeys.has(ckey(x.sp, x.b))) ? 1 : 0;
    const by = (boostKeys.has(ckey(y.sp, y.a)) || boostKeys.has(ckey(y.sp, y.b))) ? 1 : 0;
    return (by - bx) || (y.depth - x.depth) || (x.tier - y.tier) || (catRankOf(y.sp) - catRankOf(x.sp));
  });

  const work = cloneGrids(startGrids);
  const fl = startGrids.map(countFlowers);
  // 基准超出新父本上限：优先移除价值最低的旧配对
  const removableInit = [];
  prePairs.forEach((ps, ci) => {
    for (const pr of ps) removableInit.push({ ci, ...pr, val: pairValue(pr) });
  });
  removableInit.sort((a, b) => a.val - b.val);
  for (const pr of removableInit) {
    if (fl[pr.ci] <= caps[pr.ci]) continue;
    const [ur, uc] = posOf(pr.u), [vr, vc] = posOf(pr.v);
    work[pr.ci][ur][uc] = '.'; work[pr.ci][vr][vc] = '.'; fl[pr.ci] -= 2;
  }

  const unmet = {};
  for (const req of requests) {
    const placed = placeIntoGrid(work, fl, req, caps, boostKeys, req.count, budSets, masks);
    if (placed < req.count) unmet[recipeKey(req)] = req.count - placed;
  }
  // 当日新花没摆进去时，移除价值最低的旧配对腾位置
  const newUnmet = [];
  for (const req of requests) {
    const k = recipeKey(req);
    if (unmet[k] && (boostKeys.has(ckey(req.sp, req.a)) || boostKeys.has(ckey(req.sp, req.b)))) {
      newUnmet.push({ ...req, count: unmet[k] });
    }
  }
  if (newUnmet.length) {
    const removable = [];
    work.forEach((g, ci) => {
      for (const pr of matchPairs(g, budSets[ci]).pairs) removable.push({ ci, ...pr, val: pairValue(pr) });
    });
    removable.sort((a, b) => a.val - b.val);
    let freedPairs = 0;
    for (const pr of removable) {
      const pending = newUnmet.filter((r) => unmet[recipeKey(r)] > 0);
      if (!pending.length) break;
      const bestWant = Math.max(...pending.map(recValue));
      if (pr.val >= bestWant) break;
      const [ur, uc] = posOf(pr.u), [vr, vc] = posOf(pr.v);
      work[pr.ci][ur][uc] = '.'; work[pr.ci][vr][vc] = '.'; fl[pr.ci] -= 2; freedPairs++;
      let addedHere = 0;
      for (const req of pending) {
        if (addedHere >= 2) break;
        const got = placeIntoGrid(work, fl, req, caps, boostKeys, 1, budSets, masks);
        unmet[recipeKey(req)] -= got; addedHere += got;
      }
      if (freedPairs >= 24) break;
    }
  }
  // 当天新标记 / 新挖且仍有净库存的花：补摆到同花种可配对亲本邻位
  const placeAdded = {};
  for (const e of state.todayEntries) {
    const k = ckey(e.sp, e.c);
    placeAdded[k] = (placeAdded[k] || 0) + e.n;
  }
  for (const e of state.manualEntries) {
    const d = (e.applied ?? e.delta) || 0;
    if (d > 0) { const k = ckey(e.sp, e.c); placeAdded[k] = (placeAdded[k] || 0) + d; }
  }
  for (const [k, want] of Object.entries(placeAdded)) {
    const sp = cellSp(k), col = cellColor(k);
    let left = Math.min(want, Math.max(0, (state.inv[k] ?? 0) - (usedInGrids(work)[k] || 0)));
    while (left > 0) {
      let best = null;
      for (let ci = 0; ci < N; ci++) {
        if (fl[ci] >= caps[ci]) continue;
        const g = work[ci], mk = masks[ci], bs = new Set();
        for (let r = 0; r < 16; r++) for (let c = 0; c < 16; c++) {
          if (!mk[r * 16 + c] || g[r][c] !== '.') continue;
          let sc = 0;
          for (const [dr, dc] of DIRS8_LOCAL) {
            const rr = r + dr, cc = c + dc;
            if (rr < 0 || rr >= 16 || cc < 0 || cc >= 16) continue;
            const t = g[rr][cc];
            if (t === '.' || cellSp(t) !== sp) continue;
            if (hasRecipe(sp, cellColor(t), col)) sc += 10;
          }
          if (sc <= 0) continue;
          g[r][c] = k;
          const ok = placementKeepsLanding(g, [[r, c]], bs, mk);
          g[r][c] = '.';
          if (ok && (!best || sc > best.sc)) best = { ci, r, c, sc };
        }
      }
      if (!best) break;
      work[best.ci][best.r][best.c] = k; fl[best.ci]++; left--;
    }
  }

  return { work, fl, unmet, budSets };
  }

  // 候选：基准原样 / 清理后 × 补空额度档（0 = 只补到打满上限所需对数）
  const presets = [{ label: 'keep', prep: prepare(baseForWork) }];
  const cleaned = cleanBase(baseForWork);
  if (cleaned.removed > 0) presets.push({ label: 'clean', prep: prepare(cleaned.grids) });
  const ratios = fillExtra ? [0, 1, 0.75, 0.5, 0.3] : [0];
  let best = null;
  for (const preset of presets) {
    const prep = preset.prep;
    for (const r of ratios) {
      const reqs = allocatePairs(P, pairProfile(objective), prep.avail, boostKeys, prep.preUsed,
        r > 0, r === 0 ? prep.pairLimit : Math.floor(prep.pairLimit * r), conf).requests;
      const w = buildWork(prep, reqs);
      const sim = buildCombinedSim(w.work, {
        mapCells: mapCellList, masks, openBorder, keepChildren,
        parentCaps: caps, flowerCap: flowerCaps,
      });
      const ev = simulateCombined(sim, P, reps);
      const blocked = countBlockedHotspots(sim);
      const score = planScore(ev, objective) - blocked * 6;
      if (!best || score > best.score) {
        best = { ...w, requests: reqs, sim, ev, blocked, score, ratio: r, preset: preset.label,
          removed: preset.label === 'clean' ? cleaned.removed : 0 };
      }
    }
  }
  const { work, fl, unmet, budSets, requests, sim, ev, blocked } = best;
  const speciesList = work.map((g) => [...new Set(g.flat().filter((t) => t !== '.').map(cellSp))]);
  const chunks = summarizeChunks(work, ev, budSets);
  const d = diffAgainst(base, work);
  // 完全重排对照（只算布局差异，不跑模拟）
  const freshAvail = nonBudInv(state);
  const freshReq = allocatePairs(P, pairProfile(objective), freshAvail, null, null, false, 999, conf).requests;
  const freshGrids = packChunks(freshReq, false, N, caps, masks).map((c) => c.grid);
  d.freshChangedCount = diffAgainst(base, freshGrids).changedCount;
  d.unmet = unmet;
  // 本次更新前后，各花色在 杂交田 / 保留区 / 闲置区 之间的转移（如 闲置区 → 杂交田）
  d.zoneChanges = idleOutChangesOf(state, usedInGrids(base), usedInGrids(work));
  d.mode = 'minimal';
  d.idleMode = 'out';
  state.diffInfo = d;
  // 新摆上的花继承库存中该花色的累计采摘次数
  d.added.forEach((id) => {
    const [ci, r, c] = id.split(':').map(Number);
    const tok = work[ci][r][c];
    const ip = state.invPick[tok];
    if (ip && ip.picks) setCellState(state, ci, r, c, { picks: ip.picks, bud: false, pickedToday: false, degraded: false });
  });
  cleanCellState(state, work);
  state.idleAlertsGlobal = [];
  const oldGrids = cloneGrids(base);
  const chunkDiff = work.map((g, ci) => {
    const cnt = {};
    for (const row of oldGrids[ci]) for (const t of row) if (t !== '.') cnt[t] = (cnt[t] || 0) - 1;
    for (const row of g) for (const t of row) if (t !== '.') cnt[t] = (cnt[t] || 0) + 1;
    return Object.fromEntries(Object.entries(cnt).filter(([, v]) => v !== 0));
  });
  state.currentPlan = {
    chunks, speciesList, ev, score: best.score, requests, reps, capRatio: best.ratio,
    preset: best.preset, cleanedRemoved: best.removed,
    parentCap: caps[0], parentCaps: caps, keepChildren, profile: pairProfile(objective),
    blocked, oldGrids, chunkDiff, mode: 'minimal', diff: d,
    idleAlerts: [], params: P,
  };
  state.baseline = cloneGrids(work);
  // 重算完成后清空临时记录：图上登记杂交花（旧坐标失效）、当日新花 / 手动调整条目（已并入库存，不再可撤销）
  state.crossResults = {};
  state.todayEntries = [];
  state.manualEntries = [];
  cleanIdleEnabled(state);
  return state.currentPlan;
}

/* ------------------------------------------------------------------ *
 * 放置与落点保护
 * ------------------------------------------------------------------ */

const DIRS8_LOCAL = [[0, 1], [1, 0], [0, -1], [-1, 0], [1, 1], [1, -1], [-1, 1], [-1, -1]];
const CHAIN_DIST_LOCAL = new Map();
for (const [k, v] of CHAIN_DIST) CHAIN_DIST_LOCAL.set(k, v);

function chainTierOf(rec) {
  return rec.depth === 3 ? 0 : (CHAIN_DIST.get(ckey(rec.sp, rec.result)) ?? 9);
}
function posOf(i) { return [Math.floor(i / 16), i % 16]; }
function recipeKey(rec) { return `${rec.sp}:${[rec.a, rec.b].sort().join('')}`; }
function pairValue(p) {
  const rec = p.rec;
  if (!rec) return 0;
  return (rec.depth === 3 ? 1000 : rec.depth === 2 ? 300 : rec.depth === 1 ? 100 : 20)
    + 1000 * (9 - (CHAIN_DIST.get(ckey(rec.sp, rec.result)) ?? 9));
}
function recValue(rec) {
  return (rec.depth === 3 ? 1000 : rec.depth === 2 ? 300 : rec.depth === 1 ? 100 : 20)
    + 1000 * (9 - (CHAIN_DIST.get(ckey(rec.sp, rec.result)) ?? 9));
}

/**
 * 基准里某些花色用量超过有限库存时（例如后来手动改了库存、撤销了新花或退化），
 * 移除多余格子：优先落单格，其次低价值配对；返回新网格与移除数。
 */
function trimOverInventory(grids, inv) {
  const used = usedInGrids(grids);
  const excess = [];
  for (const [k, n] of Object.entries(used)) {
    if (inv[k] === Infinity) continue;
    const over = n - (inv[k] || 0);
    if (over > 0) excess.push({ k, over });
  }
  if (!excess.length) return { grids, removed: 0 };
  const out = cloneGrids(grids);
  const pairVal = new Map();
  out.forEach((g, ci) => {
    for (const pr of matchPairs(g, new Set()).pairs) {
      const val = pairValue(pr);
      pairVal.set(ci + ':' + pr.u, val);
      pairVal.set(ci + ':' + pr.v, val);
    }
  });
  let removed = 0;
  for (const ex of excess) {
    const cells = [];
    out.forEach((g, ci) => {
      for (let r = 0; r < 16; r++) for (let c = 0; c < 16; c++) {
        if (g[r][c] !== ex.k) continue;
        const id = ci + ':' + (r * 16 + c);
        cells.push({ ci, r, c, val: pairVal.has(id) ? pairVal.get(id) : -1 });
      }
    });
    cells.sort((a, b) => (a.val - b.val) || (b.ci - a.ci) || (b.r - a.r) || (b.c - a.c));
    let left = ex.over;
    for (const p of cells) {
      if (left <= 0) break;
      if (out[p.ci][p.r][p.c] !== ex.k) continue;
      out[p.ci][p.r][p.c] = '.';
      removed++; left--;
    }
  }
  return { grids: out, removed };
}

function recipeNeighbors(grid, r, c, tok, budSet) {
  const sp = cellSp(tok), col = cellColor(tok), out = [];
  for (const [dr, dc] of DIRS8_LOCAL) {
    const rr = r + dr, cc = c + dc;
    if (rr < 0 || rr >= 16 || cc < 0 || cc >= 16) continue;
    const j = rr * 16 + cc;
    if (budSet && budSet.has(j)) continue;
    const t2 = grid[rr][cc];
    if (t2 === '.') continue;
    if (cellSp(t2) === sp && hasRecipe(sp, col, cellColor(t2))) out.push(j);
  }
  return out;
}

function orthOpen(g, r, c, mask) {
  for (const [dr, dc] of [[0, 1], [1, 0], [0, -1], [-1, 0]]) {
    const rr = r + dr, cc = c + dc;
    if (rr < 0 || rr >= 16 || cc < 0 || cc >= 16) continue;
    if (mask && !mask[rr * 16 + cc]) continue;
    if (g[rr][cc] === '.') return true;
  }
  return false;
}

function placementKeepsLanding(g, cells, budSet, mask) {
  const check = new Set();
  for (const [r, c] of cells) {
    check.add(r * 16 + c);
    for (const [dr, dc] of DIRS8_LOCAL) {
      const rr = r + dr, cc = c + dc;
      if (rr < 0 || rr >= 16 || cc < 0 || cc >= 16) continue;
      if (g[rr][cc] !== '.') check.add(rr * 16 + cc);
    }
  }
  for (const idx of check) {
    const r = Math.floor(idx / 16), c = idx % 16, tok = g[r][c];
    if (tok === '.' || (budSet && budSet.has(idx))) continue;
    if (recipeNeighbors(g, r, c, tok, budSet).length === 0) continue;
    if (!orthOpen(g, r, c, mask)) return false;
  }
  return true;
}

function tryAddUnit(g, row, col, u, parentCap, curFlowers, budSet, mask) {
  if (curFlowers + u.flowers > parentCap) return false;
  if (mask && !canRenderUnit(g, row, col, u, mask)) return false;
  const cells = [];
  for (let r = row; r < row + u.height; r++) for (let c = col; c < col + u.cols; c++) {
    if (r < 0 || r >= 16 || c < 0 || c >= 16 || g[r][c] !== '.') return false;
    cells.push([r, c]);
  }
  const old = matchPairs(g, budSet);
  const copy = g.map((r) => r.slice());
  renderUnit(copy, row, col, u);
  const nw = matchPairs(copy, budSet);
  if (nw.pairs.length !== old.pairs.length + u.pairs) return false;
  for (const pr of old.pairs) {
    const ok = nw.pairs.some((q) => (q.u === pr.u && q.v === pr.v) || (q.u === pr.v && q.v === pr.u));
    if (!ok) return false;
  }
  if (!placementKeepsLanding(copy, cells, budSet, mask)) return false;
  return true;
}

function placeIntoGrid(work, chunkFlowers, req, caps, boostKeys, count, budSets, masks) {
  const want = Math.max(0, count || 1);
  const capOf = (ci) => (Array.isArray(caps) ? (caps[ci] ?? MAX_FLOWERS) : caps);
  const maskOf = (ci) => (masks ? masks[ci] : null);
  let placed = 0; // 已放置的配对数
  while (placed < want) {
    const remaining = want - placed;
    let done = false;
    // 1) 1 格补位：与现有落单亲本配对
    let best = null, bestScore = -1;
    for (let ci = 0; ci < work.length; ci++) {
      if (chunkFlowers[ci] >= capOf(ci)) continue;
      const g = work[ci], m = matchPairs(g, budSets && budSets[ci]), mk = maskOf(ci);
      for (const u of m.orphans) {
        const [ur, uc] = posOf(u), tok = g[ur][uc];
        const sp = cellSp(tok), c0 = cellColor(tok);
        if (sp !== req.sp) continue;
        let other = null;
        if (c0 === req.a) other = req.b;
        else if (c0 === req.b) other = req.a;
        if (!other) continue;
        for (const [dr, dc] of DIRS8_LOCAL) {
          const r = ur + dr, c = uc + dc;
          if (r < 0 || r >= 16 || c < 0 || c >= 16) continue;
          if (g[r][c] !== '.' || (mk && !mk[r * 16 + c])) continue;
          const nb = recipeNeighbors(g, r, c, `${sp}:${other}`, budSets && budSets[ci]);
          if (nb.length === 1 && nb[0] === u && !hasRecipeConflict(g, [[r, c]], sp, req.a, req.b)) {
            g[r][c] = `${sp}:${other}`;
            const landing = placementKeepsLanding(g, [[r, c]], budSets && budSets[ci], mk);
            g[r][c] = '.';
            if (!landing) continue;
            const score = 10000 + (boostKeys.has(ckey(sp, other)) ? 500 : 0) - ci;
            if (score > bestScore) { bestScore = score; best = { ci, r, c, tok: `${sp}:${other}` }; }
          }
        }
      }
    }
    if (best) { work[best.ci][best.r][best.c] = best.tok; chunkFlowers[best.ci]++; placed++; done = true; }
    // 2) 整块空带里加 ABBA / 2×2 / 1+1 单元：按「剩余配对数」生成单元，避免单元超过剩余导致超量摆放
    if (!done) {
      const units = makeUnits({ ...req, count: remaining }, false).sort((a, b) => b.pairs - a.pairs);
      outer:
      for (let ci = 0; ci < work.length; ci++) {
        for (const u of units) {
          for (let row = 0; row + u.height <= 16; row++) for (let col = 0; col + u.cols <= 16; col++) {
            if (!tryAddUnit(work[ci], row, col, u, capOf(ci), chunkFlowers[ci], budSets && budSets[ci], maskOf(ci))) continue;
            renderUnit(work[ci], row, col, u);
            chunkFlowers[ci] += u.flowers;
            placed += u.pairs;
            done = true;
            break outer;
          }
        }
      }
    }
    // 3) 两格独立新配对（横或竖）
    if (!done) {
      best = null; bestScore = -1;
      const orders = [[req.a, req.b], [req.b, req.a]];
      for (let ci = 0; ci < work.length; ci++) {
        if (chunkFlowers[ci] + 2 > capOf(ci)) continue;
        const g = work[ci], mk = maskOf(ci);
        for (let r = 0; r < 16; r++) for (let c = 0; c < 16; c++) {
          if (g[r][c] !== '.' || (mk && !mk[r * 16 + c])) continue;
          for (const [dr, dc] of [[0, 1], [1, 0]]) {
            const r2 = r + dr, c2 = c + dc;
            if (r2 >= 16 || c2 >= 16 || g[r2][c2] !== '.' || (mk && !mk[r2 * 16 + c2])) continue;
            for (const [t1, t2] of orders) {
              const a = `${req.sp}:${t1}`, b = `${req.sp}:${t2}`;
              g[r][c] = a; g[r2][c2] = b;
              const bs = budSets && budSets[ci];
              const ok = recipeNeighbors(g, r, c, a, bs).length === 1 && recipeNeighbors(g, r, c, a, bs)[0] === r2 * 16 + c2
                && recipeNeighbors(g, r2, c2, b, bs).length === 1 && recipeNeighbors(g, r2, c2, b, bs)[0] === r * 16 + c
                && !hasRecipeConflict(g, [[r, c], [r2, c2]], req.sp, req.a, req.b)
                && placementKeepsLanding(g, [[r, c], [r2, c2]], bs, mk);
              g[r][c] = '.'; g[r2][c2] = '.';
              if (ok) {
                const score = (boostKeys.has(ckey(req.sp, t1)) || boostKeys.has(ckey(req.sp, t2)) ? 500 : 0) - ci;
                if (score > bestScore) { bestScore = score; best = { ci, r, c, r2, c2, a, b }; }
              }
            }
          }
        }
      }
      if (best) {
        work[best.ci][best.r][best.c] = best.a;
        work[best.ci][best.r2][best.c2] = best.b;
        chunkFlowers[best.ci] += 2;
        placed++;
        done = true;
      }
    }
    if (!done) break;
  }
  return placed;
}

function diffAgainst(before, after) {
  const added = new Set(), removed = new Set(), changed = new Set();
  let kept = 0;
  for (let ci = 0; ci < after.length; ci++) {
    for (let r = 0; r < 16; r++) for (let c = 0; c < 16; c++) {
      const b = before[ci] ? before[ci][r][c] : '.', a = after[ci][r][c];
      const id = `${ci}:${r}:${c}`;
      if (a === b) { kept++; continue; }
      changed.add(id);
      if (b !== '.') removed.add(id);
      if (a !== '.') added.add(id);
    }
  }
  return { added, removed, changed, kept, addedCount: added.size, removedCount: removed.size, changedCount: changed.size };
}

/**
 * 完全重算用：闲置库存变化明细（含转出与转入）。
 * 数量 = 旧/新闲置区（computeZoneRows）之差；并尽量标出转入/转出的对方区。
 */
function idleChangesOf(state, oldUsed, newUsed) {
  const a = zoneMapOf(state, oldUsed), b = zoneMapOf(state, newUsed);
  const keys = new Set([...a.keys(), ...b.keys()]);
  const out = [];
  for (const k of keys) {
    const A = a.get(k) || { field: 0, keep: 0, idle: 0 };
    const B = b.get(k) || { field: 0, keep: 0, idle: 0 };
    const delta = (B.idle || 0) - (A.idle || 0);
    if (!delta) continue;
    const moves = [];
    if (delta < 0) {
      let n = -delta;
      const toField = Math.min(n, Math.max(0, (B.field || 0) - (A.field || 0)));
      if (toField) { moves.push({ from: 'idle', to: 'field', n: toField }); n -= toField; }
      const toKeep = Math.min(n, Math.max(0, (B.keep || 0) - (A.keep || 0)));
      if (toKeep) { moves.push({ from: 'idle', to: 'keep', n: toKeep }); n -= toKeep; }
      if (n > 0) moves.push({ from: 'idle', to: 'trim', n });
    } else {
      let n = delta;
      const fromField = Math.min(n, Math.max(0, (A.field || 0) - (B.field || 0)));
      if (fromField) { moves.push({ from: 'field', to: 'idle', n: fromField }); n -= fromField; }
      const fromKeep = Math.min(n, Math.max(0, (A.keep || 0) - (B.keep || 0)));
      if (fromKeep) { moves.push({ from: 'keep', to: 'idle', n: fromKeep }); n -= fromKeep; }
      if (n > 0) moves.push({ from: 'field', to: 'idle', n });
    }
    const [sp, c] = k.split(':');
    const info = FLOWER_BOOK[sp];
    if (!info || !info.colors[c]) continue;
    out.push({
      k, sp, c, name: info.name, cname: cname(sp, c), depth: info.colors[c][3],
      moves, before: { ...A }, after: { ...B },
    });
  }
  out.sort((x, y) => (y.depth - x.depth) || x.name.localeCompare(y.name) || (x.c > y.c ? 1 : -1));
  return out;
}

/**
 * 「区域调整」展示口径：只列从闲置区转出的花色，数量 = 旧闲置区 − 新闲置区
 * （按 computeZoneRows 对旧/新摆田分别算出的闲置区差异）。
 */
function idleOutChangesOf(state, oldUsed, newUsed) {
  const a = zoneMapOf(state, oldUsed), b = zoneMapOf(state, newUsed);
  const out = [];
  for (const [k, A] of a) {
    if (!A.idle) continue;
    const B = b.get(k) || { field: 0, keep: 0, idle: 0 };
    const n = A.idle - (B.idle || 0);
    if (n <= 0) continue;
    const to = (B.field - A.field) > 0 ? 'field' : ((B.keep - A.keep) > 0 ? 'keep' : 'field');
    const [sp, c] = k.split(':');
    const info = FLOWER_BOOK[sp];
    if (!info || !info.colors[c]) continue;
    out.push({
      k, sp, c, name: info.name, cname: cname(sp, c), depth: info.colors[c][3],
      moves: [{ from: 'idle', to, n }], before: { ...A }, after: { ...B },
    });
  }
  out.sort((x, y) => (y.depth - x.depth) || x.name.localeCompare(y.name) || (x.c > y.c ? 1 : -1));
  return out;
}

/** 花色在「杂交田 / 保留区 / 闲置区」三区中的分布（只统计有限库存花色；∞ 基础色不算） */
function zoneMapOf(state, used) {
  const map = new Map();
  const put = (k, zone, n) => {
    if (!n) return;
    let e = map.get(k);
    if (!e) {
      const [sp, c] = k.split(':');
      const info = FLOWER_BOOK[sp];
      if (!info || !info.colors[c]) return;
      e = { field: 0, keep: 0, idle: 0 };
      map.set(k, e);
    }
    e[zone] += n;
  };
  const { keep, idle } = computeZoneRows(state, used);
  for (const r of keep) put(r.k, 'keep', r.idle || 0);
  for (const r of idle) put(r.k, 'idle', r.idle || 0);
  for (const [k, n] of Object.entries(used || {})) {
    if (!n || state.inv[k] === Infinity) continue;
    put(k, 'field', n);
  }
  return map;
}

const ZONE_KEYS = ['field', 'keep', 'idle'];

/**
 * 对比更新前后（旧田里用量 → 新田里用量），列出各花色在
 * 杂交田 / 保留区 / 闲置区 之间的转移。返回：
 * [{ k, sp, c, name, cname, depth, moves: [{from,to,n}], before, after }]
 */
function zoneChangesOf(state, oldUsed, newUsed) {
  const a = zoneMapOf(state, oldUsed), b = zoneMapOf(state, newUsed);
  const keys = new Set([...a.keys(), ...b.keys()]);
  const out = [];
  for (const k of keys) {
    const A = a.get(k) || { field: 0, keep: 0, idle: 0 };
    const B = b.get(k) || { field: 0, keep: 0, idle: 0 };
    const dec = {}, inc = {};
    for (const z of ZONE_KEYS) {
      dec[z] = Math.max(0, A[z] - B[z]);
      inc[z] = Math.max(0, B[z] - A[z]);
    }
    const moves = [];
    for (const from of ZONE_KEYS) {
      for (const to of ZONE_KEYS) {
        if (from === to) continue;
        const n = Math.min(dec[from], inc[to]);
        if (n > 0) { moves.push({ from, to, n }); dec[from] -= n; inc[to] -= n; }
      }
    }
    // 旧基准里摆了超过库存的数量时（如后来手动改小库存），被清理掉的格子记作 → trim
    for (const from of ZONE_KEYS) {
      if (dec[from] > 0) moves.push({ from, to: 'trim', n: dec[from] });
    }
    if (!moves.length) continue;
    const [sp, c] = k.split(':');
    const info = FLOWER_BOOK[sp];
    out.push({
      k, sp, c, name: info.name, cname: cname(sp, c), depth: info.colors[c][3],
      moves, before: { ...A }, after: { ...B },
    });
  }
  out.sort((x, y) => (y.depth - x.depth) || x.name.localeCompare(y.name) || (x.c > y.c ? 1 : -1));
  return out;
}

function cleanCellState(state, grids) {
  const out = {};
  grids.forEach((g, ci) => {
    for (let r = 0; r < 16; r++) for (let c = 0; c < 16; c++) {
      const k = `${ci}:${r}:${c}`, st = state.cellState[k];
      if (g[r][c] === '.' || !st) continue;
      if (st.picks || st.bud || st.pickedToday || st.degraded) out[k] = { ...st };
    }
  });
  state.cellState = out;
}

function remapCellState(state, oldGrids, newGrids) {
  const pool = {};
  (oldGrids || []).forEach((g, ci) => {
    for (let r = 0; r < 16; r++) for (let c = 0; c < 16; c++) {
      const tok = g[r][c];
      if (tok === '.') continue;
      const st = getCellState(state, ci, r, c);
      if (!st.picks && !st.bud && !st.pickedToday && !st.degraded) continue;
      (pool[tok] || (pool[tok] = [])).push(st);
    }
  });
  const out = {};
  newGrids.forEach((g, ci) => {
    for (let r = 0; r < 16; r++) for (let c = 0; c < 16; c++) {
      const tok = g[r][c];
      if (tok === '.') continue;
      const arr = pool[tok];
      if (arr && arr.length) {
        arr.sort((a, b) => b.picks - a.picks);
        out[`${ci}:${r}:${c}`] = { ...arr.shift() };
      }
    }
  });
  state.cellState = out;
}

/** 区块内父本摘要 */
function chunkParentSummary(state, ci) {
  const g = currentChunkGrid(state, ci);
  const m = {};
  if (!g) return [];
  for (let r = 0; r < 16; r++) for (let c = 0; c < 16; c++) {
    const tok = g[r][c];
    if (tok !== '.') m[tok] = (m[tok] || 0) + 1;
  }
  return Object.entries(m).map(([tok, n]) => ({
    tok, sp: cellSp(tok), color: cellColor(tok), count: n,
  })).sort((a, b) => b.count - a.count);
}

function currentChunkGrid(state, ci) {
  if (state.baseline && state.baseline[ci]) return state.baseline[ci];
  if (state.currentPlan && state.currentPlan.chunks[ci]) return state.currentPlan.chunks[ci].grid;
  return null;
}

function chunkParentCells(state, ci) {
  const g = currentChunkGrid(state, ci), out = [];
  if (!g) return out;
  for (let r = 0; r < 16; r++) for (let c = 0; c < 16; c++) {
    const tok = g[r][c];
    if (tok === '.') continue;
    const sp = cellSp(tok), col = cellColor(tok);
    out.push({ r, c, sp, color: col, tok, label: `${FLOWER_BOOK[sp].name}·${cname(sp, col)}` });
  }
  return out;
}

/** 某空格附近可产出的配方结果（用于落点登记建议） */
function crossSuggestions(state, ci, r, c) {
  const g = currentChunkGrid(state, ci);
  if (!g) return [];
  const mp = matchPairs(g, new Set());
  const near = new Set();
  for (let dr = -1; dr <= 1; dr++) for (let dc = -1; dc <= 1; dc++) {
    if (!dr && !dc) continue;
    const rr = r + dr, cc = c + dc;
    if (rr < 0 || rr >= 16 || cc < 0 || cc >= 16) continue;
    near.add(rr * 16 + cc);
  }
  const out = new Map();
  for (const pr of mp.pairs) {
    if (!pr.rec) continue;
    const hit = near.has(pr.u) || near.has(pr.v);
    const k = ckey(pr.rec.sp, pr.rec.result);
    const [ur, uc] = posOf(pr.u), [vr, vc] = posOf(pr.v);
    const parents = [
      { r: ur, c: uc, sp: cellSp(pr.tokU), color: cellColor(pr.tokU) },
      { r: vr, c: vc, sp: cellSp(pr.tokV), color: cellColor(pr.tokV) },
    ];
    if (!out.has(k) || (hit && !out.get(k).near)) {
      out.set(k, { sp: pr.rec.sp, color: pr.rec.result, depth: pr.rec.depth, near: hit, parents });
    }
  }
  return [...out.values()].sort((a, b) => (b.near - a.near) || (b.depth - a.depth));
}

  __def(__exports, "simParams", () => simParams);
  __def(__exports, "chunkCount", () => chunkCount);
  __def(__exports, "mapCellOf", () => mapCellOf);
  __def(__exports, "chunkMask", () => chunkMask);
  __def(__exports, "chunkLoadCap", () => chunkLoadCap);
  __def(__exports, "chunkUsableCells", () => chunkUsableCells);
  __def(__exports, "chunkFlowerCap", () => chunkFlowerCap);
  __def(__exports, "totalNonBudFlowers", () => totalNonBudFlowers);
  __def(__exports, "autoReserveTargets", () => autoReserveTargets);
  __def(__exports, "chunkReserve", () => chunkReserve);
  __def(__exports, "chunkParentCap", () => chunkParentCap);
  __def(__exports, "parentCaps", () => parentCaps);
  __def(__exports, "idleQty", () => idleQty);
  __def(__exports, "idleEnabledQty", () => idleEnabledQty);
  __def(__exports, "idleFlowerAvail", () => idleFlowerAvail);
  __def(__exports, "fieldUsed", () => fieldUsed);
  __def(__exports, "effectiveInv", () => effectiveInv);
  __def(__exports, "nonBudInv", () => nonBudInv);
  __def(__exports, "cleanIdleEnabled", () => cleanIdleEnabled);
  __def(__exports, "freshReplan", () => freshReplan);
  __def(__exports, "restorePlanFromBaseline", () => restorePlanFromBaseline);
  __def(__exports, "minimalUpdate", () => minimalUpdate);
  __def(__exports, "trimOverInventory", () => trimOverInventory);
  __def(__exports, "diffAgainst", () => diffAgainst);
  __def(__exports, "idleChangesOf", () => idleChangesOf);
  __def(__exports, "idleOutChangesOf", () => idleOutChangesOf);
  __def(__exports, "zoneChangesOf", () => zoneChangesOf);
  __def(__exports, "cleanCellState", () => cleanCellState);
  __def(__exports, "remapCellState", () => remapCellState);
  __def(__exports, "chunkParentSummary", () => chunkParentSummary);
  __def(__exports, "currentChunkGrid", () => currentChunkGrid);
  __def(__exports, "chunkParentCells", () => chunkParentCells);
  __def(__exports, "crossSuggestions", () => crossSuggestions);
  },
  "js/core/time.js": function (__exports, __require, __def) {
/**
 * 北京时间工具（游戏结算以 UTC+8 为准，不依赖运行环境的本地时区）。
 */

function bjShift(d) {
  return new Date((d instanceof Date ? d.getTime() : Number(d)) + 8 * 3600 * 1000);
}
function bjPad(n) { return String(n).padStart(2, '0'); }

function bjNowISO() {
  const b = bjShift(new Date());
  return `${b.getUTCFullYear()}-${bjPad(b.getUTCMonth() + 1)}-${bjPad(b.getUTCDate())}T${bjPad(b.getUTCHours())}:${bjPad(b.getUTCMinutes())}:${bjPad(b.getUTCSeconds())}+08:00`;
}
function bjToday() {
  const b = bjShift(new Date());
  return `${b.getUTCFullYear()}-${bjPad(b.getUTCMonth() + 1)}-${bjPad(b.getUTCDate())}`;
}
function bjFileStamp() {
  const b = bjShift(new Date());
  return `${b.getUTCFullYear()}${bjPad(b.getUTCMonth() + 1)}${bjPad(b.getUTCDate())}_${bjPad(b.getUTCHours())}${bjPad(b.getUTCMinutes())}`;
}
function bjFormat(s) {
  if (!s) return '';
  const str = String(s);
  // 兼容无时区后缀的旧版北京时间字符串，避免二次偏移
  if (/^\d{4}-\d{2}-\d{2} \d{2}:\d{2}(:\d{2})?$/.test(str)) return str;
  const d = new Date(str);
  if (isNaN(d.getTime())) return str;
  const b = bjShift(d);
  return `${b.getUTCFullYear()}-${bjPad(b.getUTCMonth() + 1)}-${bjPad(b.getUTCDate())} ${bjPad(b.getUTCHours())}:${bjPad(b.getUTCMinutes())}:${bjPad(b.getUTCSeconds())}`;
}
/** 有效 YYYY-MM-DD（含闰年校验） */
function isValidDate(s) {
  if (typeof s !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(s) || s.startsWith('0000')) return false;
  const d = new Date(s + 'T00:00:00Z');
  return !isNaN(d.getTime()) && d.toISOString().slice(0, 10) === s;
}

  __def(__exports, "bjShift", () => bjShift);
  __def(__exports, "bjPad", () => bjPad);
  __def(__exports, "bjNowISO", () => bjNowISO);
  __def(__exports, "bjToday", () => bjToday);
  __def(__exports, "bjFileStamp", () => bjFileStamp);
  __def(__exports, "bjFormat", () => bjFormat);
  __def(__exports, "isValidDate", () => isValidDate);
  },
  "js/core/actions.js": function (__exports, __require, __def) {
/**
 * 业务动作层（纯数据变更，无 DOM 依赖）。
 * 所有函数直接修改 state；调用方负责在之后触发重算与渲染。
 */

const { ALL_RECIPES, ALL_COLOR_KEYS, BREEDABLE_KEYS, CAPS, COLOR_TIER, DEPTH_NAME, FLOWER_BOOK, GOLD_RECIPES, ISLAND_DB, PICK_LIMIT, SCAN_CKEY_NAME, SCAN_NAME_MAP, SPECIES_ORDER, catRankOf, cdepth, ckey, cname, cellColor, cellSp, degradedToken } = __require("js/core/data.js");
const { defaultInv: makeDefaultInv, getCellState, getInvPick, sampleInv, setCellState } = __require("js/core/state.js");
const { bjNowISO } = __require("js/core/time.js");
const { neededPairs } = __require("js/core/sim.js");
const { crossSuggestions } = __require("js/core/planner.js");

/* ------------------------------------------------------------------ *
 * 库存
 * ------------------------------------------------------------------ */

function setInvValue(state, k, v) {
  if (state.invLocked) return false;
  const n = Math.max(0, Math.floor(Number(v) || 0));
  state.inv[k] = n;
  const ip = getInvPick(state, k);
  if (ip.buds > n) state.invPick[k] = { ...ip, buds: n };
  return true;
}

function lockInventory(state, locked) {
  state.invLocked = !!locked;
  if (locked) state.baseInv = { ...state.inv };
  else state.baseInv = null;
  return state.invLocked;
}

/** mode: 'sample' 示例 / 'default' 默认（常驻白 ∞ 其余 0） / 'zero' 全部清零（常驻白仍 ∞） */
function resetInventory(state, mode) {
  if (state.invLocked) return false;
  state.inv = mode === 'sample' ? sampleInv() : makeDefaultInv();
  state.invPick = {};
  state.idleEnabled = {};
  state.todayEntries = [];
  state.crossResults = {};
  state.manualEntries = [];
  return true;
}

/**
 * 用游戏自动读花导出的 flower_scan.json（{ id, counts: { "粉月季": 154, ... } }）
 * 清空并替换全部库存（也兼容直接传花名→株数对象）。返回 { ok, filled, total, unknown, msg }。
 */
function replaceInventoryFromScan(state, raw) {
  if (state.invLocked) return { ok: false, msg: '初始库存已锁定，请先点「锁定初始库存」解锁' };
  let doc;
  try {
    doc = typeof raw === 'string' ? JSON.parse(raw) : raw;
  } catch (e) {
    return { ok: false, msg: 'JSON 解析失败：' + (e && e.message ? e.message : e) };
  }
  const counts = doc && doc.counts && typeof doc.counts === 'object' ? doc.counts : doc;
  if (!counts || typeof counts !== 'object' || Array.isArray(counts)) {
    return { ok: false, msg: '未识别格式：需要 { "counts": { "粉月季": 154, ... } } 或直接的花名→株数对象' };
  }
  const inv = {};
  for (const k of ALL_COLOR_KEYS) inv[k] = 0;
  const unknown = [];
  let filled = 0, total = 0, hit = 0;
  for (const [name, v] of Object.entries(counts)) {
    const k = SCAN_NAME_MAP.get(String(name).trim());
    if (!k) { unknown.push(name); continue; }
    hit++;
    const n = Math.max(0, Math.floor(Number(v) || 0));
    inv[k] = n;
    if (n > 0) { filled++; total += n; }
  }
  if (!hit) return { ok: false, msg: '没有识别到任何花名，库存未改动（' + (unknown.slice(0, 3).join('、') || '空对象') + '）' };
  state.inv = inv;
  state.invPick = {};
  state.idleEnabled = {};
  state.todayEntries = [];
  state.crossResults = {};
  state.manualEntries = [];
  return {
    ok: true, filled, total, unknown,
    msg: `已清空并替换库存：${filled} 种花色、共 ${total} 株` + (unknown.length ? `；忽略 ${unknown.length} 个未识别花名（${unknown.slice(0, 3).join('、')}${unknown.length > 3 ? '…' : ''}）` : ''),
  };
}

/**
 * 把当前库存导出成游戏「自动读花」flower_scan.json 的格式：
 * { id: 当前毫秒时间戳字符串, counts: { "粉月季": 154, ... } }
 * 只列有数量的花色；∞（常驻白基础色）按 999 写入（该格式只接受数字）。
 */
function inventoryToScan(state) {
  const counts = {};
  for (const sp of SPECIES_ORDER) {
    for (const c of Object.keys(FLOWER_BOOK[sp].colors)) {
      const k = ckey(sp, c);
      const v = state.inv[k];
      const nm = SCAN_CKEY_NAME.get(k);
      if (!nm) continue;
      if (v === Infinity) { counts[nm] = 999; continue; }
      const n = Math.max(0, Math.floor(Number(v) || 0));
      if (n > 0) counts[nm] = n;
    }
  }
  return { id: String(Date.now()), counts };
}

/* ------------------------------------------------------------------ *
 * 当日新花录入（手动 / 图上登记）
 * ------------------------------------------------------------------ */

function addTodayEntry(state, { sp, c, n, state: st }) {
  const k = ckey(sp, c);
  const count = Math.max(1, Math.floor(Number(n) || 0));
  const prevInv = state.inv[k] ?? 0, prevBuds = getInvPick(state, k).buds || 0;
  state.inv[k] = (prevInv === Infinity ? Infinity : prevInv + count);
  if (st === 'bud') {
    state.invPick[k] = { ...getInvPick(state, k), buds: prevBuds + count };
  }
  const entry = { sp, c, n: count, state: st, prevInv, prevBuds };
  state.todayEntries.push(entry);
  return entry;
}

function removeTodayEntry(state, i) {
  const e = state.todayEntries[i];
  if (!e) return false;
  const k = ckey(e.sp, e.c);
  const ip = { ...getInvPick(state, k) };
  if (state.inv[k] !== Infinity) state.inv[k] = Math.max(0, (state.inv[k] || 0) - e.n);
  const cap = state.inv[k] === Infinity ? 999 : state.inv[k] || 0;
  ip.buds = Math.max(0, Math.min(ip.buds || 0, cap) - (e.state === 'bud' ? e.n : 0));
  state.invPick[k] = ip;
  if (e.cellKey) delete state.crossResults[e.cellKey];
  state.todayEntries.splice(i, 1);
  return true;
}

const crossKey = (ci, r, c) => `${ci}:${r}:${c}`;

/** 在 16×16 摆放图某空格登记实际杂交结果（同步写入当日新花） */
function recordCrossResult(state, ci, r, c, sp, color, n, st) {
  const key = crossKey(ci, r, c);
  if (state.crossResults[key]) removeCrossResult(state, ci, r, c, true);
  const count = Math.max(1, Math.floor(Number(n) || 0));
  const g = state.baseline && state.baseline[ci];
  const parents = [];
  if (g) {
    for (let rr = 0; rr < 16; rr++) for (let cc = 0; cc < 16; cc++) {
      const tok = g[rr][cc];
      if (tok !== '.') parents.push({ r: rr, c: cc, sp: cellSp(tok), color: cellColor(tok) });
    }
  }
  const sug = crossSuggestions(state, ci, r, c).find((x) => x.sp === sp && x.color === color);
  const k = ckey(sp, color);
  const prevInv = state.inv[k] ?? 0, prevBuds = getInvPick(state, k).buds || 0;
  state.inv[k] = (prevInv === Infinity ? Infinity : prevInv + count);
  if (st === 'bud') state.invPick[k] = { ...getInvPick(state, k), buds: prevBuds + count };
  state.todayEntries.push({ sp, c: color, n: count, state: st, prevInv, prevBuds, cellKey: key, cell: { ci, r, c }, parents });
  state.crossResults[key] = {
    ci, r, c, sp, color, n: count, state: st, parents,
    recipe: sug ? { sp: sug.sp, a: sug.parents[0], b: sug.parents[1], result: sug.color } : null,
    recordedAt: bjNowISO(),
  };
  return state.crossResults[key];
}

function removeCrossResult(state, ci, r, c, silent = false) {
  const key = crossKey(ci, r, c);
  const rec = state.crossResults[key];
  if (!rec) return false;
  const idx = state.todayEntries.findIndex((e) => e.cellKey === key);
  if (idx >= 0) {
    const e = state.todayEntries[idx];
    const k = ckey(e.sp, e.c);
    const ip = { ...getInvPick(state, k) };
    if (state.inv[k] !== Infinity) state.inv[k] = Math.max(0, (state.inv[k] || 0) - e.n);
    const cap = state.inv[k] === Infinity ? 999 : state.inv[k] || 0;
    ip.buds = Math.max(0, Math.min(ip.buds || 0, cap) - (e.state === 'bud' ? e.n : 0));
    state.invPick[k] = ip;
    state.todayEntries.splice(idx, 1);
  } else {
    const k = ckey(rec.sp, rec.color);
    const ip = { ...getInvPick(state, k) };
    if (state.inv[k] !== Infinity) state.inv[k] = Math.max(0, (state.inv[k] || 0) - rec.n);
    const cap = state.inv[k] === Infinity ? 999 : state.inv[k] || 0;
    ip.buds = Math.max(0, Math.min(ip.buds || 0, cap) - (rec.state === 'bud' ? rec.n : 0));
    state.invPick[k] = ip;
  }
  delete state.crossResults[key];
  return true;
}

/* ------------------------------------------------------------------ *
 * 手动调整库存
 * ------------------------------------------------------------------ */

function applyManualEntry(state, e, sign) {
  const k = ckey(e.sp, e.c);
  const ip = { ...getInvPick(state, k) };
  if (sign > 0) {
    e.prevInv = state.inv[k] ?? 0;
    e.prevBuds = ip.buds || 0;
    e.prevIdle = state.idleEnabled[k] || 0;
    const delta = e.delta;
    if (delta > 0) {
      state.inv[k] = e.prevInv === Infinity ? Infinity : e.prevInv + delta;
      if (e.state === 'bud') ip.buds = e.prevBuds + delta;
      else {
        ip.buds = Math.min(e.prevBuds, state.inv[k] === Infinity ? 999 : state.inv[k]);
        state.idleEnabled[k] = (state.idleEnabled[k] || 0) + delta;
      }
      e.applied = delta;
    } else {
      const can = state.inv[k] === Infinity ? 0 : Math.min(-delta, e.prevInv);
      state.inv[k] = e.prevInv - can;
      ip.buds = Math.max(0, Math.min(ip.buds || 0, state.inv[k]));
      if (e.state === 'bud') ip.buds = Math.max(0, ip.buds - can);
      else state.idleEnabled[k] = Math.max(0, (state.idleEnabled[k] || 0) - can);
      e.applied = -can;
    }
    state.invPick[k] = ip;
  } else {
    // a 为已应用的变化量：增加为正、减少为负；撤销即减去 a
    const a = e.applied || 0;
    if (state.inv[k] !== Infinity) state.inv[k] = Math.max(0, (state.inv[k] || 0) - a);
    if (e.state === 'bud') ip.buds = Math.max(0, (ip.buds || 0) - a);
    else state.idleEnabled[k] = Math.max(0, (state.idleEnabled[k] || 0) - a);
    const qty = state.inv[k] === Infinity ? 999 : state.inv[k] || 0;
    ip.buds = Math.min(Math.max(0, ip.buds || 0), qty);
    state.invPick[k] = ip;
  }
  const fin = state.invPick[k];
  if (!fin.picks && !fin.buds && !fin.pickedToday && !fin.degraded) delete state.invPick[k];
  return e;
}

function addAdjustment(state, { sp, c, dir, n, state: st }) {
  const e = { sp, c, delta: dir * Math.max(1, Math.floor(Number(n) || 0)), state: st };
  applyManualEntry(state, e, 1);
  state.manualEntries.push(e);
  return e;
}

function undoAdjustment(state, i) {
  const e = state.manualEntries[i];
  if (!e) return false;
  applyManualEntry(state, e, -1);
  state.manualEntries.splice(i, 1);
  return true;
}

function undoAllAdjustments(state) {
  while (state.manualEntries.length) {
    const e = state.manualEntries.pop();
    applyManualEntry(state, e, -1);
  }
}

/* ------------------------------------------------------------------ *
 * 退化登记
 * ------------------------------------------------------------------ */

function degStateLabel(s) { return s === 'bud' ? '花苞' : s === 'picked' ? '今日已摘' : '花朵'; }

function applyDegEntry(state, e, sign) {
  const from = ckey(e.sp, e.from), to = ckey(e.sp, e.to);
  if (from === to) return 0;
  const ipF = { ...getInvPick(state, from) }, ipT = { ...getInvPick(state, to) };
  const grids = state.baseline;
  if (sign > 0) {
    const can = Math.min(e.n, Math.max(0, state.inv[from] || 0));
    let left = can;
    const replaced = [];
    for (let ci = 0; grids && ci < grids.length && left > 0; ci++) {
      for (let r = 0; r < 16 && left > 0; r++) for (let c = 0; c < 16 && left > 0; c++) {
        if (grids[ci][r][c] !== from) continue;
        const st = getCellState(state, ci, r, c);
        if (st.bud || st.pickedToday) continue;
        grids[ci][r][c] = to;
        setCellState(state, ci, r, c, { picks: 0, bud: false, pickedToday: false, degraded: true });
        replaced.push([ci, r, c]); left--;
      }
    }
    const got = can - left;
    state.inv[from] = (state.inv[from] || 0) - can;
    state.inv[to] = (state.inv[to] || 0) + can;
    ipF.degraded = (ipF.degraded || 0) + (can - got);
    if (e.fromState === 'bud') ipF.buds = Math.max(0, (ipF.buds || 0) - got);
    if (e.fromState === 'picked') ipF.pickedToday = Math.max(0, (ipF.pickedToday || 0) - got);
    if (e.toState === 'bud') ipT.buds = (ipT.buds || 0) + got;
    e.replaced = replaced; e.applied = can;
    state.invPick[from] = ipF; state.invPick[to] = ipT;
    return can;
  }
  const can = e.applied || e.n;
  const rep = (e.replaced || []).length;
  state.inv[from] = (state.inv[from] || 0) + can;
  state.inv[to] = Math.max(0, (state.inv[to] || 0) - can);
  ipF.degraded = Math.max(0, (ipF.degraded || 0) - (can - rep));
  if (e.fromState === 'bud') ipF.buds = (ipF.buds || 0) + rep;
  if (e.fromState === 'picked') ipF.pickedToday = (ipF.pickedToday || 0) + rep;
  if (e.toState === 'bud') ipT.buds = Math.max(0, (ipT.buds || 0) - rep);
  state.invPick[from] = ipF; state.invPick[to] = ipT;
  for (const [ci, r, c] of (e.replaced || [])) {
    if (grids && grids[ci] && grids[ci][r][c] === to) {
      grids[ci][r][c] = from;
      setCellState(state, ci, r, c, { picks: 0, bud: false, pickedToday: false, degraded: false });
    }
  }
  return rep;
}

function addDegenerate(state, { sp, from, to, fromState, toState, n }) {
  const count = Math.max(1, Math.floor(Number(n) || 0));
  if (from === to) return { ok: false, msg: '退化前后花色相同，请选择不同花色。' };
  if ((state.inv[ckey(sp, from)] || 0) <= 0) return { ok: false, msg: '退化前花色的库存为 0，请先在「库存」里填数量。' };
  const e = { sp, from, fromState, to, toState, n: count };
  const applied = applyDegEntry(state, e, 1);
  state.degenEntries.push(e);
  return {
    ok: true, applied, entry: e,
    msg: `本次登记 ${applied} 株退化${applied < count ? `（库存中该花色仅 ${applied} 株）` : ''}：${e.replaced.length ? `其中田里 ${e.replaced.length} 株已直接换成退化后花色并标「退」；` : ''}其余按库存扣减。`,
  };
}

function removeDegEntry(state, i) {
  const e = state.degenEntries.splice(i, 1)[0];
  if (!e) return false;
  applyDegEntry(state, e, -1);
  return true;
}

/* ------------------------------------------------------------------ *
 * 采摘与退化状态
 * ------------------------------------------------------------------ */

function recordInvPick(state, k) {
  const [sp, c] = k.split(':');
  const lim = PICK_LIMIT[cdepth(sp, c)] || 0;
  if (!lim || (state.inv[k] || 0) <= 0) return false;
  const ip = { ...getInvPick(state, k) };
  if ((ip.picks || 0) + 1 >= lim) {
    state.inv[k]--;
    const dg = degradedToken(sp);
    if (state.inv[dg] !== Infinity) state.inv[dg] = (state.inv[dg] || 0) + 1;
    ip.picks = 0; ip.degraded = (ip.degraded || 0) + 1;
  } else {
    ip.picks = (ip.picks || 0) + 1;
    ip.pickedToday = (ip.pickedToday || 0) + 1;
    ip.buds = (ip.buds || 0) + 1; // 摘完当场退回花苞，次日恢复开放花朵
  }
  state.invPick[k] = ip;
  return true;
}

function recordPick(state, ci, r, c) {
  const g = state.baseline && state.baseline[ci];
  if (!g) return false;
  const tok = g[r][c];
  if (tok === '.') return false;
  const st = { ...getCellState(state, ci, r, c) };
  const sp = cellSp(tok), col = cellColor(tok);
  const limit = PICK_LIMIT[cdepth(sp, col)] || 0;
  if (!limit || st.bud || st.pickedToday) return false;
  st.picks = (st.picks || 0) + 1;
  if (st.picks >= limit) {
    g[r][c] = degradedToken(sp);
    setCellState(state, ci, r, c, { picks: 0, bud: false, pickedToday: false, degraded: true });
  } else {
    st.pickedToday = true; st.bud = true; st.degraded = false;
    setCellState(state, ci, r, c, st);
  }
  return true;
}

function markDegraded(state, ci, r, c) {
  const g = state.baseline && state.baseline[ci];
  if (!g) return false;
  const tok = g[r][c];
  if (tok === '.') return false;
  g[r][c] = degradedToken(cellSp(tok));
  setCellState(state, ci, r, c, { picks: 0, bud: false, pickedToday: false, degraded: true });
  return true;
}

function setCellPick(state, ci, r, c, patch) {
  const st = { ...getCellState(state, ci, r, c), ...patch };
  if (!st.picks) st.degraded = false;
  setCellState(state, ci, r, c, st);
}

function advanceDay(state) {
  let cells = 0, buds = 0;
  state.idleAlertsGlobal = [];
  for (const k of Object.keys(state.cellState)) {
    const st = state.cellState[k];
    if (st.bud) cells++;
    st.bud = false; st.pickedToday = false;
    if (!st.picks && !st.degraded) delete state.cellState[k];
  }
  for (const k of Object.keys(state.invPick)) {
    const ip = state.invPick[k];
    buds += ip.buds || 0;
    ip.buds = 0; ip.pickedToday = 0;
    if (!ip.picks && !ip.degraded) delete state.invPick[k];
  }
  // 当日新花已并入库存，推进次日清空「当日新花」列表与图上登记（不改库存）
  state.todayEntries = [];
  state.crossResults = {};
  return { cells, buds };
}

function clearAllBuds(state) {
  for (const k of Object.keys(state.cellState)) {
    const st = state.cellState[k]; st.bud = false; st.pickedToday = false;
    if (!st.picks && !st.degraded) delete state.cellState[k];
  }
  for (const k of Object.keys(state.invPick)) {
    const ip = state.invPick[k]; ip.buds = 0; ip.pickedToday = 0;
    if (!ip.picks && !ip.degraded) delete state.invPick[k];
  }
}

/* ------------------------------------------------------------------ *
 * 星海采集
 * ------------------------------------------------------------------ */

function applyIslandLog(state, e, sign) {
  const k = ckey(e.sp, e.c), n = (e.count || 0) * sign;
  state.inv[k] = Math.max(0, (state.inv[k] || 0) + n);
  const ip = { ...getInvPick(state, k) };
  if (e.state === 'bud') ip.buds = Math.max(0, (ip.buds || 0) + n);
  state.idleEnabled[k] = Math.max(0, (state.idleEnabled[k] || 0) + n);
  ip.buds = Math.max(0, Math.min(ip.buds || 0, state.inv[k] || 0));
  if (!state.inv[k]) delete state.inv[k];
  if (ip.buds || ip.picks || ip.pickedToday || ip.degraded) state.invPick[k] = ip;
  else delete state.invPick[k];
  if (!state.inv[k]) delete state.idleEnabled[k];
}

function addIslandLog(state, { idx, colorKey, tier, count, state: st }) {
  const d = ISLAND_DB[idx];
  if (!d || !colorKey) return { ok: false, msg: '请选择岛屿与花色' };
  const n = Math.max(1, Math.floor(Number(count) || 0));
  const [sp, c] = colorKey.split(':');
  const need = (COLOR_TIER[sp] && COLOR_TIER[sp][c]) || 0;
  if (need > tier) return { ok: false, msg: '该花色需要更高登岛档位，请先切换档位' };
  const e = { z: d[0], island: d[1], alias: d[2], t: tier, sp, c, count: n, state: st, at: bjNowISO() };
  applyIslandLog(state, e, 1);
  state.islandLogs.push(e);
  return { ok: true, entry: e, msg: `已从「${d[1]}」记入 ${FLOWER_BOOK[sp].name}·${cname(sp, c)} ×${n}` };
}

function removeIslandLog(state, i) {
  const e = state.islandLogs[i];
  if (!e) return false;
  applyIslandLog(state, e, -1);
  state.islandLogs.splice(i, 1);
  return true;
}

/* ------------------------------------------------------------------ *
 * 闲置采集区一键标记
 * ------------------------------------------------------------------ */

function markAllIdlePicked(state, idleRows) {
  const rows = (idleRows || []).filter((r) => r.lim > 0 && r.harvest > 0);
  let total = 0, degraded = 0;
  for (const r of rows) {
    const ip = { ...getInvPick(state, r.k) };
    const buds = Math.min(r.harvest, Math.max(0, ip.buds || 0));
    const n = r.harvest - buds;
    if (n <= 0) continue;
    const cap = state.inv[r.k] === Infinity ? 999 : state.inv[r.k] || 0;
    if ((ip.picks || 0) + 1 >= r.lim) {
      const can = Math.min(n, cap);
      if (can <= 0) continue;
      if (state.inv[r.k] !== Infinity) state.inv[r.k] -= can;
      const dg = degradedToken(r.sp);
      if (state.inv[dg] !== Infinity) state.inv[dg] = (state.inv[dg] || 0) + can;
      ip.picks = 0;
      ip.degraded = (ip.degraded || 0) + can;
      ip.buds = Math.max(0, Math.min(ip.buds || 0, state.inv[r.k] === Infinity ? 999 : state.inv[r.k] || 0));
      degraded += can;
    } else {
      ip.picks = (ip.picks || 0) + 1;
      ip.pickedToday = (ip.pickedToday || 0) + n;
      ip.buds = Math.max(0, Math.min(cap, (ip.buds || 0) + n));
    }
    state.invPick[r.k] = ip;
    total += n;
  }
  return { total, degraded };
}

/* ------------------------------------------------------------------ *
 * 金花路线 / 星海计划
 * ------------------------------------------------------------------ */

/** 逐日可获得的（可育）花色集合，最多推 5 天 */
function routeDays(state, effInv) {
  const have = new Set(Object.keys(effInv).filter((k) => effInv[k] > 0));
  const days = [new Set(have)];
  for (let d = 1; d <= 5; d++) {
    const next = new Set(days[d - 1]);
    for (const r of ALL_RECIPES) {
      if (days[d - 1].has(ckey(r.sp, r.a)) && days[d - 1].has(ckey(r.sp, r.b))) next.add(ckey(r.sp, r.result));
    }
    days.push(next);
  }
  return days;
}

function computeRoutes(state, effInv) {
  const days = routeDays(state, effInv);
  return GOLD_RECIPES.map((r) => {
    const stockA = effInv[ckey(r.sp, r.a)] ?? 0, stockB = effInv[ckey(r.sp, r.b)] ?? 0;
    const pairs = r.a === r.b ? Math.floor(stockA / 2) : Math.min(stockA, stockB);
    const pa = days.findIndex((s) => s.has(ckey(r.sp, r.a)));
    const pb = days.findIndex((s) => s.has(ckey(r.sp, r.b)));
    const ready = (pa < 0 || pb < 0) ? 99 : Math.max(pa, pb);
    return { r, pairs, ready };
  }).sort((x, y) => (x.pairs > 0 ? 0 : 1) - (y.pairs > 0 ? 0 : 1) || (x.ready - y.ready) || (y.r.depth - x.r.depth));
}

function goldBaseNeeds(sp, color, seen = new Set()) {
  const key = `${sp}:${color}`;
  if (seen.has(key)) return [];
  seen.add(key);
  const info = FLOWER_BOOK[sp];
  if (!info || !info.colors[color] || info.colors[color][3] === 0) return [key];
  for (const [k, v] of Object.entries(info.recipes)) {
    if (v[1] === color) return [...goldBaseNeeds(sp, k[0], seen), ...goldBaseNeeds(sp, k[1], seen)];
  }
  return [key];
}

/**
 * 某花色展开为基础色（品质 0）的每单位需求。
 * 如冰凌花金线 1 对（W+B→G，B=W+H，H=W+O）= 3 株 W + 1 株 O。
 */
function baseNeedOf(sp, color, memo = {}) {
  const key = `${sp}:${color}`;
  if (memo[key]) return memo[key];
  const info = FLOWER_BOOK[sp];
  if (!info || !info.colors[color]) return (memo[key] = {});
  if (info.colors[color][3] === 0) return (memo[key] = { [key]: 1 });
  const rec = Object.entries(info.recipes).find(([, v]) => v[1] === color);
  if (!rec) return (memo[key] = { [key]: 1 });
  const out = {};
  for (const ch of rec[0]) {
    for (const [bk, n] of Object.entries(baseNeedOf(sp, ch, memo))) out[bk] = (out[bk] || 0) + n;
  }
  return (memo[key] = out);
}

/**
 * 星海采集计划（两阶段）：
 * 1) missing：有金花路线的基础色还没拿到（库存 0）→ 优先去能拿到的岛；
 * 2) boost：基础色都已齐 → 按每条金线「当前基础色库存可支撑的对数」找最卡的瓶颈基础色，
 *    继续推荐能采到这些瓶颈色的岛去补亲本数量（提高金花产能）。
 */
function computeIslandPlan(state) {
  const inv = state.inv;
  const lines = [];
  for (const [sp, info] of Object.entries(FLOWER_BOOK)) {
    for (const [k, v] of Object.entries(info.recipes)) {
      const res = v[1];
      if (!(info.colors[res] && info.colors[res][3] === 3)) continue;
      const need = {};
      for (const ch of k) {
        for (const [bk, n] of Object.entries(baseNeedOf(sp, ch))) need[bk] = (need[bk] || 0) + n;
      }
      lines.push({ sp, res, label: info.name + '·' + info.colors[res][0], bases: Object.keys(need), need, key: k });
    }
  }
  const missing = {};
  for (const ln of lines) {
    for (const b of ln.bases) {
      if (!(inv[b] > 0)) (missing[b] = missing[b] || []).push(ln.label);
    }
  }
  const P = state.params || {};
  const p = Number(P.p) || 0.406, q = Number(P.q) || 0.2913;
  const conf = Number(P.confidence) || 0.999;
  // 金花子代只能来自新色判定：有效产率 = p×q；打满金花日上限所需对数
  const goalPairs = Math.max(1, Math.ceil(neededPairs(CAPS[3], p * q, conf)));

  // 每条金线按当前基础色库存可支撑的对数，以及瓶颈基础色（∞ 基础色不构成瓶颈）
  for (const ln of lines) {
    const caps = Object.entries(ln.need)
      .filter(([b]) => inv[b] !== Infinity)
      .map(([b, per]) => ({ b, per, stock: inv[b] || 0, pairs: Math.floor((inv[b] || 0) / per) }));
    ln.goalPairs = goalPairs;
    if (!caps.length) { ln.pairs = Infinity; ln.bottlenecks = []; ln.caps = []; continue; }
    const minPairs = Math.min(...caps.map((x) => x.pairs));
    ln.pairs = minPairs;
    ln.caps = caps;
    ln.bottlenecks = caps.filter((x) => x.pairs === minPairs).map((x) => x.b);
  }

  // ---------- 阶段一：补缺（0 → 1） ----------
  if (Object.keys(missing).length) {
    const byIsland = new Map();
    for (const [b, unlocks] of Object.entries(missing)) {
      const [sp, c] = b.split(':'), tier = (COLOR_TIER[sp] && COLOR_TIER[sp][c]) || 0;
      ISLAND_DB.forEach((d, i) => {
        if (!d[6].includes(b)) return;
        if (!byIsland.has(i)) byIsland.set(i, { i, d, miss: new Map() });
        byIsland.get(i).miss.set(b, { tier, unlocks });
      });
    }
    // 推荐优先级：与排布一致 —— 先看缺失花色的花种类别（限定 > 星海 > 常驻），
    // 再看能解锁的金花路线数（有出金路线优先）、缺几种、所需档位、单趟花数
    const islStat = (r) => {
      const keys = [...r.miss.keys()];
      return {
        cat: Math.max(...keys.map((k) => catRankOf(k.split(':')[0]))),
        unlock: new Set([].concat(...[...r.miss.values()].map((x) => x.unlocks))).size,
        miss: r.miss.size,
        tier: Math.min(...[...r.miss.values()].map((x) => x.tier)),
        flowers: r.d[5] || 0,
      };
    };
    const rows = [...byIsland.values()].sort((a, b) => {
      const A = islStat(a), B = islStat(b);
      return (B.cat - A.cat) || (B.unlock - A.unlock) || (B.miss - A.miss)
        || (A.tier - B.tier) || (B.flowers - A.flowers) || (a.i - b.i);
    });
    return { lines, missing, rows, stage: 'missing', goalPairs };
  }

  // ---------- 阶段二：补量（基础色已齐，继续补瓶颈基础色数量） ----------
  const baseInfo = new Map(); // base -> { tier, pairs, lines: [{label, pairs}] }
  for (const ln of lines) {
    for (const b of ln.bottlenecks) {
      if (!baseInfo.has(b)) {
        const [sp, c] = b.split(':');
        baseInfo.set(b, { tier: (COLOR_TIER[sp] && COLOR_TIER[sp][c]) || 0, pairs: ln.pairs, lines: [] });
      }
      const e = baseInfo.get(b);
      e.lines.push({ label: ln.label, pairs: ln.pairs });
      e.pairs = Math.min(e.pairs, ln.pairs);
    }
  }
  const byIsland = new Map();
  ISLAND_DB.forEach((d, i) => {
    if (!d[6].length) return;
    const hits = d[6].filter((b) => baseInfo.has(b));
    if (!hits.length) return;
    const miss = new Map();
    for (const b of hits) {
      const bi = baseInfo.get(b);
      miss.set(b, {
        tier: bi.tier,
        unlocks: [...new Set(bi.lines.map((x) => x.label))],
        pairs: bi.pairs,
        lines: bi.lines,
      });
    }
    byIsland.set(i, { i, d, miss });
  });
  const boostStat = (r) => {
    const ms = [...r.miss.values()];
    return {
      cat: Math.max(...[...r.miss.keys()].map((k) => catRankOf(k.split(':')[0]))),
      pairs: Math.min(...ms.map((x) => x.pairs)),
      size: r.miss.size,
      tier: Math.min(...ms.map((x) => x.tier)),
      flowers: r.d[5] || 0,
    };
  };
  // 排序：先类别（限定 > 星海 > 常驻）→ 最卡的金线（可支撑对数越少越优先）
  // → 一次能补的瓶颈色种数 → 所需档位低 → 单趟花数多
  const rows = [...byIsland.values()].sort((a, b) => {
    const A = boostStat(a), B = boostStat(b);
    return (B.cat - A.cat) || (A.pairs - B.pairs) || (B.size - A.size)
      || (A.tier - B.tier) || (B.flowers - A.flowers) || (a.i - b.i);
  });
  return { lines, missing, rows, stage: 'boost', goalPairs };
}

/* ------------------------------------------------------------------ *
 * 杂交结果 CSV 导出
 * ------------------------------------------------------------------ */

function buildCrossRecords(state) {
  return Object.values(state.crossResults).map((x) => {
    const rec = x.recipe;
    return {
      chunk: x.ci + 1, row: x.r + 1, col: x.c + 1,
      childSpecies: FLOWER_BOOK[x.sp].name, childColor: cname(x.sp, x.color), childCode: ckey(x.sp, x.color),
      childDepth: DEPTH_NAME[cdepth(x.sp, x.color)], count: x.n, state: x.state === 'bud' ? '花苞' : '花朵',
      recipe: rec
        ? `${FLOWER_BOOK[rec.sp].name}·${cname(rec.sp, rec.a.color)} + ${FLOWER_BOOK[rec.sp].name}·${cname(rec.sp, rec.b.color)} → ${FLOWER_BOOK[rec.sp].name}·${cname(rec.sp, rec.result)}`
        : '',
      parents: x.parents.map((p) => `(${p.r + 1},${p.c + 1}) ${FLOWER_BOOK[p.sp].name}·${cname(p.sp, p.color)}`),
      recordedAt: x.recordedAt,
    };
  });
}

function exportCrossCSV(state, fmtTime) {
  const rows = buildCrossRecords(state);
  const head = ['区块', '行', '列', '子代花种', '子代花色', '子代品质', '株数', '状态', '可产出配方', '当前区块父本花朵', '登记时间'];
  const esc = (v) => { const s = String(v ?? ''); return /[",\r\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s; };
  const lines = [head.map(esc).join(',')].concat(rows.map((r) => [
    r.chunk, r.row, r.col, r.childSpecies, r.childColor, r.childDepth, r.count, r.state, r.recipe,
    r.parents.join('；'), fmtTime ? fmtTime(r.recordedAt) : r.recordedAt,
  ].map(esc).join(',')));
  return { csv: '\ufeff' + lines.join('\r\n'), rows };
}

/* ------------------------------------------------------------------ *
 * 图鉴
 * ------------------------------------------------------------------ */

function litBreedableCount(state) {
  const lit = new Set(state.codexLit);
  return [...BREEDABLE_KEYS].filter((k) => lit.has(k)).length;
}

function toggleCodex(state, k, on) {
  const set = new Set(state.codexLit);
  if (on === undefined) { if (set.has(k)) set.delete(k); else set.add(k); }
  else if (on) set.add(k); else set.delete(k);
  state.codexLit = [...set];
}

function setCodexAll(state, mode) {
  if (mode === 'all') state.codexLit = [...Object.keys(FLOWER_BOOK).flatMap((sp) => Object.keys(FLOWER_BOOK[sp].colors).map((c) => ckey(sp, c)))];
  else if (mode === 'none') state.codexLit = [];
  else if (mode === 'inv') state.codexLit = Object.keys(state.inv).filter((k) => (state.inv[k] === Infinity || state.inv[k] > 0));
  else if (mode === 'field') {
    const s = new Set();
    (state.baseline || []).forEach((g) => g.forEach((row) => row.forEach((t) => { if (t !== '.') s.add(t); })));
    state.codexLit = [...s];
  }
}

  __def(__exports, "setInvValue", () => setInvValue);
  __def(__exports, "lockInventory", () => lockInventory);
  __def(__exports, "resetInventory", () => resetInventory);
  __def(__exports, "replaceInventoryFromScan", () => replaceInventoryFromScan);
  __def(__exports, "inventoryToScan", () => inventoryToScan);
  __def(__exports, "addTodayEntry", () => addTodayEntry);
  __def(__exports, "removeTodayEntry", () => removeTodayEntry);
  __def(__exports, "recordCrossResult", () => recordCrossResult);
  __def(__exports, "removeCrossResult", () => removeCrossResult);
  __def(__exports, "applyManualEntry", () => applyManualEntry);
  __def(__exports, "addAdjustment", () => addAdjustment);
  __def(__exports, "undoAdjustment", () => undoAdjustment);
  __def(__exports, "undoAllAdjustments", () => undoAllAdjustments);
  __def(__exports, "degStateLabel", () => degStateLabel);
  __def(__exports, "applyDegEntry", () => applyDegEntry);
  __def(__exports, "addDegenerate", () => addDegenerate);
  __def(__exports, "removeDegEntry", () => removeDegEntry);
  __def(__exports, "recordInvPick", () => recordInvPick);
  __def(__exports, "recordPick", () => recordPick);
  __def(__exports, "markDegraded", () => markDegraded);
  __def(__exports, "setCellPick", () => setCellPick);
  __def(__exports, "advanceDay", () => advanceDay);
  __def(__exports, "clearAllBuds", () => clearAllBuds);
  __def(__exports, "applyIslandLog", () => applyIslandLog);
  __def(__exports, "addIslandLog", () => addIslandLog);
  __def(__exports, "removeIslandLog", () => removeIslandLog);
  __def(__exports, "markAllIdlePicked", () => markAllIdlePicked);
  __def(__exports, "routeDays", () => routeDays);
  __def(__exports, "computeRoutes", () => computeRoutes);
  __def(__exports, "goldBaseNeeds", () => goldBaseNeeds);
  __def(__exports, "baseNeedOf", () => baseNeedOf);
  __def(__exports, "computeIslandPlan", () => computeIslandPlan);
  __def(__exports, "buildCrossRecords", () => buildCrossRecords);
  __def(__exports, "exportCrossCSV", () => exportCrossCSV);
  __def(__exports, "litBreedableCount", () => litBreedableCount);
  __def(__exports, "toggleCodex", () => toggleCodex);
  __def(__exports, "setCodexAll", () => setCodexAll);
  },
  "js/core/store.js": function (__exports, __require, __def) {
/**
 * 本地持久化与完整导入 / 导出。
 *
 * - localStorage 键沿用旧版：petit_planet_flower_layout_baseline_v3 / _fold_v1 / _cloud_v1 / _cloud_cache_v1 / _ui_v1
 * - 完整导出格式沿用旧版：{ format:'星布谷地花田完整数据', schemaVersion, ...snapshotState(), grids }
 *   新版本 schemaVersion=8，但可导入旧版 schemaVersion=7 的数据（缺失字段按默认值补齐）。
 */

const { createState, normalizeState, snapshotState, SCHEMA_VERSION, makeMapCell } = __require("js/core/state.js");
const { LOAD_CAP } = __require("js/core/data.js");
const { emptyGrids } = __require("js/core/sim.js");

const STORE_KEY = 'petit_planet_flower_layout_baseline_v3';
const FOLD_KEY = 'petit_planet_flower_fold_v1';
const CLOUD_KEY = 'petit_planet_flower_cloud_v1';
const CLOUD_CACHE_KEY = 'petit_planet_flower_cloud_cache_v1';
const UI_KEY = 'petit_planet_flower_ui_v1';

const EXPORT_FORMAT = '星布谷地花田完整数据';

/** 校验 16×16 网格数组 */
function validGrids(grids) {
  return Array.isArray(grids) && grids.length > 0
    && grids.every((g) => Array.isArray(g) && g.length === 16 && g.every((r) => Array.isArray(r) && r.length === 16));
}

/** 构造完整导出文档 */
function buildExportDoc(state) {
  return {
    format: EXPORT_FORMAT,
    schemaVersion: SCHEMA_VERSION,
    exportedAt: new Date().toISOString(),
    ...snapshotState(state),
    grids: state.baseline || emptyGrids(1),
  };
}

/**
 * 旧版（schemaVersion ≤7）字段名映射到当前字段名，供 parseExportDoc / stateFromCloudDoc 复用。
 * 旧版导出同时带新字段与旧字段别名（如 invLocked 与 inventoryLocked 并存），
 * 这里只在「新字段缺失」时回退到旧字段。
 */
function mapLegacyFields(obj) {
  if (!obj || typeof obj !== 'object') return obj;
  const legacy = { ...obj };
  if (!obj.state) {
    if (obj.invLocked === undefined && obj.inventoryLocked !== undefined) legacy.invLocked = obj.inventoryLocked;
    if (obj.baseInv === undefined && obj.initialInventory && typeof obj.initialInventory === 'object') legacy.baseInv = obj.initialInventory;
    if (obj.manualEntries === undefined && Array.isArray(obj.manualAdjustments)) legacy.manualEntries = obj.manualAdjustments;
    if (obj.todayEntries === undefined && Array.isArray(obj.todayNewFlowers)) legacy.todayEntries = obj.todayNewFlowers;
    if (Array.isArray(obj.degenEntries)) legacy.degenEntries = obj.degenEntries;
    if (obj.idleAlertsGlobal === undefined && Array.isArray(obj.idleAlerts)) legacy.idleAlertsGlobal = obj.idleAlerts;
    const P = { ...(obj.params || {}) };
    if (obj.meta) {
      if (P.p === undefined && obj.meta.p !== undefined) P.p = obj.meta.p;
      if (P.q === undefined && obj.meta.q !== undefined) P.q = obj.meta.q;
      if (P.reserveAuto === undefined && obj.meta.reserveAuto !== undefined) P.reserveAuto = obj.meta.reserveAuto;
    }
    if (!obj.mapCells && Array.isArray(obj.chunkLayout) && obj.chunkLayout.length) {
      legacy.mapCells = obj.chunkLayout.map((x) => {
        const mr = (Number(x.mapRow) || 1) - 1, mc = (Number(x.mapCol) || 1) - 1;
        const c = makeMapCell(mr, mc, x.type === 'partial' ? 'partial' : 'full');
        if (x.type === 'partial') {
          c.loadCap = Math.max(0, Math.min(LOAD_CAP, Math.floor(Number(x.loadCap) || 0)));
          if (typeof x.mask === 'string' && x.mask.length === 256) c.mask = x.mask.split('').map((ch) => (ch === '1' ? 1 : 0));
        }
        return c;
      });
      if (P.hasPartial === undefined) P.hasPartial = legacy.mapCells.some((c) => c.type === 'partial');
    }
    legacy.params = P;
  }
  return legacy;
}

/**
 * 解析导入的完整 JSON（兼容旧版 schemaVersion 7 与新版 8）。
 * @returns {{ok:boolean, state?:object, grids?:Array, msg:string}}
 */
function parseExportDoc(raw) {
  let obj = raw;
  if (typeof raw === 'string') {
    try { obj = JSON.parse(raw); } catch (e) { return { ok: false, msg: 'JSON 解析失败：' + e.message }; }
  }
  if (!obj || typeof obj !== 'object') return { ok: false, msg: '文件内容不是对象' };
  if (obj.format && obj.format !== EXPORT_FORMAT) return { ok: false, msg: `不是本工具的导出文件（format=${obj.format}）` };
  const src = mapLegacyFields(obj);
  const state = normalizeState(src);
  // 旧版方案 JSON 可能只有 chunks[].grid（字符串行），这里一并提取
  let grids = validGrids(src.grids) ? src.grids.map((g) => g.map((r) => r.slice())) : null;
  if (!grids && Array.isArray(src.chunks) && src.chunks.length) {
    const g = src.chunks.map((c) => {
      if (c && Array.isArray(c.grid) && c.grid.every((r) => typeof r === 'string')) return c.grid.map((line) => line.trim().split(/\s+/));
      return c && c.grid;
    });
    if (validGrids(g)) grids = g;
  }
  return { ok: true, state, grids, msg: grids ? `已导入 ${grids.length} 个区块的摆放` : '已导入（无摆放网格）' };
}

/* ---------------- localStorage ---------------- */

function storage() {
  try { return (typeof localStorage !== 'undefined') ? localStorage : null; } catch (e) { return null; }
}

function saveLocal(state) {
  const ls = storage();
  if (!ls) return false;
  try {
    ls.setItem(STORE_KEY, JSON.stringify({ ...snapshotState(state), grids: state.baseline || [] }));
    return true;
  } catch (e) { return false; }
}

function loadLocal() {
  const ls = storage();
  if (!ls) return null;
  try {
    const raw = ls.getItem(STORE_KEY);
    if (!raw) return null;
    const obj = JSON.parse(raw);
    if (!obj || typeof obj !== 'object') return null;
    const state = normalizeState(obj);
    const grids = validGrids(obj.grids) ? obj.grids.map((g) => g.map((r) => r.slice())) : null;
    return { state, grids };
  } catch (e) { return null; }
}

function saveFold(foldState) {
  const ls = storage();
  if (!ls) return;
  try { ls.setItem(FOLD_KEY, JSON.stringify(foldState || {})); } catch (e) { /* 忽略 */ }
}
function loadFold() {
  const ls = storage();
  if (!ls) return {};
  try { return JSON.parse(ls.getItem(FOLD_KEY) || '{}') || {}; } catch (e) { return {}; }
}
function saveUI(ui) {
  const ls = storage();
  if (!ls) return;
  try { ls.setItem(UI_KEY, JSON.stringify(ui || {})); } catch (e) { /* 忽略 */ }
}
function loadUI() {
  const ls = storage();
  if (!ls) return {};
  try { return JSON.parse(ls.getItem(UI_KEY) || '{}') || {}; } catch (e) { return {}; }
}

/* ---------------- 云端同步（沿用旧版服务端协议） ---------------- */

function loadCloud() {
  const ls = storage();
  const out = { server: 'https://sync.ycitus.top', username: '', token: '', ts: 0, enabled: false, lastSyncAt: '', note: '', dirty: false, cache: null };
  if (!ls) return out;
  try {
    const s = JSON.parse(ls.getItem(CLOUD_KEY) || '{}');
    const c = JSON.parse(ls.getItem(CLOUD_CACHE_KEY) || '{}');
    return {
      ...out, ...s,
      ts: Number(s.ts) || Number(c.ts) || 0,
      cache: (c.data && typeof c.data === 'object') ? c.data : null,
    };
  } catch (e) { return out; }
}
function saveCloud(cloud) {
  const ls = storage();
  if (!ls) return;
  try {
    ls.setItem(CLOUD_KEY, JSON.stringify({
      server: cloud.server, username: cloud.username, token: cloud.token,
      ts: cloud.ts, enabled: false, lastSyncAt: cloud.lastSyncAt, note: cloud.note || '',
    }));
    ls.setItem(CLOUD_CACHE_KEY, JSON.stringify({ ts: cloud.ts, data: cloud.cache || {} }));
  } catch (e) { /* 忽略 */ }
}

/** 云端数据：在快照基础上带一个「简介」字段（历史预览用） */
function cloudDoc(state, note) {
  const doc = { app: 'petit-planet-flower-planner', schema: 1, ...snapshotState(state), grids: state.baseline || [] };
  doc.note = String(note ?? '').trim().slice(0, 200);
  return doc;
}

function cloudApplyPatch(doc, patch) {
  const out = JSON.parse(JSON.stringify(doc || {}));
  for (const item of (patch || [])) {
    const tokens = item.path ? item.path.split('/').slice(1).map((t) => t.replace(/~1/g, '/').replace(/~0/g, '~')) : [];
    let cur = out;
    for (const t of tokens.slice(0, -1)) cur = Array.isArray(cur) ? cur[Number(t)] : cur[t];
    const key = tokens.length ? tokens[tokens.length - 1] : null;
    if (item.op === 'add' || item.op === 'replace') {
      const val = JSON.parse(JSON.stringify(item.value));
      if (Array.isArray(cur)) {
        const idx = key === '-' ? cur.length : Number(key);
        if (item.op === 'replace') cur[idx] = val; else cur.splice(idx, 0, val);
      } else cur[key] = val;
    } else if (item.op === 'remove') {
      if (Array.isArray(cur)) cur.splice(Number(key), 1);
      else if (cur && typeof cur === 'object') delete cur[key];
    }
  }
  return out;
}

async function cloudRequest(cloud, path, method, body) {
  const ctrl = new AbortController(), timer = setTimeout(() => ctrl.abort(), 15000);
  try {
    const headers = { 'X-Username': cloud.username, 'Authorization': 'Bearer ' + cloud.token, 'Content-Type': 'application/json' };
    const r = await fetch(cloud.server.replace(/\/+$/, '') + path, {
      method, headers, signal: ctrl.signal, body: body ? JSON.stringify(body) : undefined,
    });
    let out; try { out = await r.json(); } catch (e) { out = {}; }
    if (!r.ok) {
      const err = new Error(out.message || out.error || ('HTTP ' + r.status));
      err.status = r.status; err.body = out;
      throw err;
    }
    return out;
  } finally { clearTimeout(timer); }
}

/** 把云端/导入文档套用到当前状态对象（返回新的 state 与 grids） */
function stateFromCloudDoc(doc) {
  if (!doc || typeof doc !== 'object') return null;
  const src = mapLegacyFields((doc.state && typeof doc.state === 'object') ? { ...doc, ...doc.state } : doc);
  const state = normalizeState(src);
  const grids = validGrids(src.grids) ? src.grids.map((g) => g.map((r) => r.slice())) : null;
  return { state, grids };
}


/** 云端历史：取最近 limit 条（含最新），按时间倒序返回（第一条即最新版本） */
function historyLatest(all, limit = 10) {
  return (Array.isArray(all) ? all : []).slice(-limit).reverse();
}

  __def(__exports, "validGrids", () => validGrids);
  __def(__exports, "buildExportDoc", () => buildExportDoc);
  __def(__exports, "mapLegacyFields", () => mapLegacyFields);
  __def(__exports, "parseExportDoc", () => parseExportDoc);
  __def(__exports, "saveLocal", () => saveLocal);
  __def(__exports, "loadLocal", () => loadLocal);
  __def(__exports, "saveFold", () => saveFold);
  __def(__exports, "loadFold", () => loadFold);
  __def(__exports, "saveUI", () => saveUI);
  __def(__exports, "loadUI", () => loadUI);
  __def(__exports, "loadCloud", () => loadCloud);
  __def(__exports, "saveCloud", () => saveCloud);
  __def(__exports, "cloudDoc", () => cloudDoc);
  __def(__exports, "cloudApplyPatch", () => cloudApplyPatch);
  __def(__exports, "cloudRequest", () => cloudRequest);
  __def(__exports, "stateFromCloudDoc", () => stateFromCloudDoc);
  __def(__exports, "historyLatest", () => historyLatest);
  __def(__exports, "STORE_KEY", () => STORE_KEY);
  __def(__exports, "FOLD_KEY", () => FOLD_KEY);
  __def(__exports, "CLOUD_KEY", () => CLOUD_KEY);
  __def(__exports, "CLOUD_CACHE_KEY", () => CLOUD_CACHE_KEY);
  __def(__exports, "UI_KEY", () => UI_KEY);
  __def(__exports, "EXPORT_FORMAT", () => EXPORT_FORMAT);
  __def(__exports, "createState", () => createState);
  },
  "js/core/upstream.js": function (__exports, __require, __def) {
/**
 * 上游「花田实测记录」JSON 构建与校验。
 * 规则对齐 kazari-qwp/petit-planet-flower-breeding/scripts/validate.py：
 *  - 顶层仅 {date, source, plots, uid?}
 *  - plot 仅 {id, species, water, results, blocks?}
 *  - results 每项 {depth, children, new_color, notes?}
 *  - source 正则 [1234]|ext[89]|ext-[a-z0-9][a-z0-9-]{0,22}
 *  - plot.id 正则 [a-z][a-z0-9-]{0,31}
 *  - blocks 3–32 行等宽，合法字符 `.#` + 该花种全部花色代码 + 配方结果字符
 *  - notes ≤300 字，禁止 uid / 链接 / @ / 盘符 / 8 位以上数字 / 控制字符 / 行首 =+-
 *  - 文件 ≤256 KiB；同一账号当日蓝/紫/金「新色」累计上限 10/8/6
 * 注意：此处「上限」是上游表单对新色的校验阈值，与游戏内「新色 + 复制按品质共享」的计算口径不同。
 */

const { BREEDABLE_KEYS, DEPTH_NAME, FLOWER_BOOK, FORM_CAP, SP_MAP, ckey, cdepth, cname, cellColor, cellSp } = __require("js/core/data.js");
const { isValidDate } = __require("js/core/time.js");

const UP_CAP = FORM_CAP; // {1:10, 2:8, 3:6}
const UP_DEFAULT_SOURCE = 'ext-ycitus';

const SOURCE_RE = /^(?:[1234]|ext[89]|ext-[a-z0-9][a-z0-9-]{0,22})$/;
const PLOT_ID_RE = /^[a-z][a-z0-9-]{0,31}$/;
const BAD_ID_RE = /uid|[0-9]{8,}/i;
const UNSAFE_NOTE_RE = /uid|https?:\/\/|@|[a-z]:[\\/]|[0-9]{8,}|[\x00-\x1f]|^\s*[=+\-]/i;

/** 某花种在观测表单里允许出现的字符集合 */
function validCharsOf(sp) {
  const info = SP_MAP[sp];
  if (!info) return new Set(['.', '#']);
  const resultChars = [...new Set(info.recipes.map((r) => r.result))].join('');
  return new Set(['.', '#', ...Object.keys(FLOWER_BOOK[sp].colors), ...resultChars]);
}

/** 落点备注：落点(行,列)：新色 X(1,2)；复制 Y(3,4) */
function buildUpLandingNotes(g) {
  if (!g) return '';
  const segs = [];
  for (const [kind, label] of [['new', '新色'], ['copy', '复制']]) {
    for (const [code, coords] of Object.entries(g[kind] || {})) {
      segs.push(`${label} ${code}${coords.map(([r, c]) => `(${r},${c})`).join('')}`);
    }
  }
  if (!segs.length) return '';
  const s = '落点(行,列)：' + segs.join('；');
  return s.length <= 300 ? s : '';
}

/**
 * 校验一份观测 JSON。
 * @returns {string[]} 错误列表（空数组 = 通过）
 */
function validateUpDoc(doc) {
  const errs = [];
  if (!doc || typeof doc !== 'object') return ['内容不是 JSON 对象'];
  const extraTop = Object.keys(doc).filter((k) => !['date', 'source', 'plots', 'uid'].includes(k));
  if (extraTop.length) errs.push(`顶层出现未定义字段：${extraTop.join('、')}`);

  const date = doc.date, source = doc.source;
  if (!isValidDate(date)) errs.push('结算日须为有效 YYYY-MM-DD');
  if (typeof source !== 'string' || !SOURCE_RE.test(source) || BAD_ID_RE.test(source)) {
    errs.push('账号代号须为 ext- 加小写字母/数字（≤27 位），或保留代号 1–4 / ext8 / ext9');
  }
  if (doc.uid !== undefined && (typeof doc.uid !== 'string' || !/^[0-9]{1,19}$/.test(doc.uid))) {
    errs.push('游戏 UID 须为 1–19 位数字字符串');
  }
  if (typeof source === 'string' && source.startsWith('ext-uid-') && doc.uid !== source.slice(8)) {
    errs.push('ext-uid- 代号须与游戏 UID 一致');
  }
  if (!Array.isArray(doc.plots) || !doc.plots.length) errs.push('至少需要 1 个地块');

  const ids = new Set();
  const totals = { 1: 0, 2: 0, 3: 0 };
  for (const p of doc.plots || []) {
    if (!p || typeof p !== 'object') { errs.push('plots 中出现非对象条目'); continue; }
    const extra = Object.keys(p).filter((k) => !['id', 'species', 'water', 'results', 'blocks'].includes(k));
    if (extra.length) errs.push(`地块 ${p.id} 出现未定义字段：${extra.join('、')}`);
    if (typeof p.id !== 'string' || !PLOT_ID_RE.test(p.id) || BAD_ID_RE.test(p.id) || ids.has(p.id)) {
      errs.push(`地块 id 无效或重复：${p.id}`);
    }
    ids.add(p.id);
    const sp = p.species;
    if (!SP_MAP[sp]) { errs.push(`未知花种：${sp}`); continue; }
    if (!Number.isInteger(p.water) || p.water < 0 || p.water > 4) errs.push(`地块 ${p.id} 浇水次数须为 0–4 整数`);

    const validDepths = [...new Set(SP_MAP[sp].recipes.map((r) => r.depth))];
    const validChars = validCharsOf(sp);
    if (p.blocks !== undefined) {
      if (!Array.isArray(p.blocks) || !p.blocks.length) errs.push(`地块 ${p.id} blocks 无效`);
      else {
        // blocks = 多个隔离区，每个隔离区是一组等宽字符串（3–32 行、3–32 列）
        const badBlock = p.blocks.find((b) => !(
          Array.isArray(b) && b.length >= 3 && b.length <= 32
          && b.every((s) => typeof s === 'string' && s.length >= 3 && s.length <= 32 && s.length === b[0].length
            && [...s].every((ch) => validChars.has(ch)))
        ));
        if (badBlock !== undefined) errs.push(`地块 ${p.id} 亲本网格须为 3–32 行列等宽，且只含该花种花色代码`);
      }
    }

    const seen = new Set();
    if (!Array.isArray(p.results) || !p.results.length) errs.push(`地块 ${p.id} results 不能为空`);
    for (const r of p.results || []) {
      if (!r || typeof r !== 'object') { errs.push(`地块 ${p.id} results 条目无效`); continue; }
      const extra = Object.keys(r).filter((k) => !['depth', 'children', 'new_color', 'notes'].includes(k));
      if (extra.length) errs.push(`地块 ${p.id} results 出现未定义字段：${extra.join('、')}`);
      const d = r.depth, n = r.children, k = r.new_color;
      if (!Number.isInteger(d) || !validDepths.includes(d) || seen.has(d)) errs.push(`地块 ${p.id} 品质 ${d} 无效或重复`);
      seen.add(d);
      if (!Number.isSafeInteger(n) || !Number.isSafeInteger(k) || n < 0 || k < 0 || k > n) {
        errs.push(`地块 ${p.id} 子代/新色数无效`);
      }
      if (UP_CAP[d] !== undefined && Number.isSafeInteger(k) && k > 0) {
        totals[d] += k;
        if (totals[d] > UP_CAP[d]) errs.push(`账号当日 ${DEPTH_NAME[d]} 新色累计 ${totals[d]} 超过上限 ${UP_CAP[d]}`);
      }
      const note = r.notes ?? '';
      if (typeof note !== 'string' || [...note].length > 300 || UNSAFE_NOTE_RE.test(note)) {
        errs.push(`地块 ${p.id} 备注超出 300 字或含不安全字符`);
      }
    }
  }
  // 256 KiB（按下面 formatUpDoc 输出后的 UTF-8 字节数）
  const bytes = new TextEncoder().encode(formatUpDoc(doc)).length;
  if (bytes >= 262144) errs.push('JSON 超过在线填报页 256 KiB 上限');
  return [...new Set(errs)];
}

/**
 * 由当前状态构建上游观测 JSON。
 * @param {object} state 应用状态
 * @param {object} o { date, source, uid, water, mixedMode: 'split'|'omit' }
 * @param {object} deps { chunkCount, chunkParentCells, currentChunkGrid, crossResults }
 * @returns {{doc:object, warns:string[], errors:string[], registered:number}}
 */
function buildUpstreamDoc(state, o = {}, deps) {
  const date = o.date || '';
  const source = o.source || UP_DEFAULT_SOURCE;
  const uid = (o.uid || '').trim();
  const water = Number.isInteger(Number(o.water)) ? Math.max(0, Math.min(4, Number(o.water))) : 0;
  const mixedMode = o.mixedMode === 'omit' ? 'omit' : 'split';
  const N = deps.chunkCount();
  const plots = [], warns = [];
  let registered = 0;
  const manualOnly = state.todayEntries.filter((e) => !e.cellKey).reduce((a, e) => a + e.n, 0);

  for (let ci = 0; ci < N; ci++) {
    const cells = deps.chunkParentCells(ci);
    const crs = Object.values(state.crossResults).filter((x) => x.ci === ci);
    registered += crs.reduce((a, x) => a + x.n, 0);
    const spSet = new Set([...cells.map((p) => p.sp), ...crs.map((x) => x.sp)]);
    if (!spSet.size) continue;
    const multi = spSet.size > 1;
    if (multi) {
      warns.push(`区块 ${ci + 1} 混种（${spSet.size} 种花）：按「区块 + 花种」拆成多个地块，各自提交实测数量与落点备注`);
      warns.push(mixedMode === 'split'
        ? `区块 ${ci + 1} 单花种网格把其他花种格记为 .，上游复现时落点竞争会有偏差`
        : `区块 ${ci + 1} 省略亲本网格（不把其他花种格伪装成空地）；完整布局请到 GitHub Issue 附截图或 16×16 网格文本`);
    }
    for (const sp of spSet) {
      const spCells = cells.filter((p) => p.sp === sp);
      const spCrs = crs.filter((x) => x.sp === sp);
      const parentKeys = new Set(spCells.map((p) => p.tok));
      const plot = { id: `plot-${ci + 1}-${sp}`, species: sp, water };
      if (spCells.length && (!multi || mixedMode === 'split')) {
        const g = deps.currentChunkGrid(ci);
        if (g) plot.blocks = [g.map((row) => row.map((tok) => (tok !== '.' && cellSp(tok) === sp ? cellColor(tok) : '.')).join(''))];
      }
      const byDepth = {}, landing = {};
      for (const x of spCrs) {
        const d = cdepth(sp, x.color);
        if (!d) { warns.push(`区块 ${ci + 1} 登记的白品质子代不计入 results（上游只收蓝/紫/金）`); continue; }
        const isNew = BREEDABLE_KEYS.has(ckey(sp, x.color)) && !parentKeys.has(ckey(sp, x.color));
        const v = byDepth[d] || (byDepth[d] = { children: 0, new_color: 0 });
        v.children += x.n; if (isNew) v.new_color += x.n;
        const lg = landing[d] || (landing[d] = { new: {}, copy: {} });
        const bucket = isNew ? lg.new : lg.copy;
        (bucket[x.color] || (bucket[x.color] = [])).push([x.r + 1, x.c + 1]);
      }
      const depths = [...new Set(SP_MAP[sp].recipes.map((r) => r.depth))].sort((a, b) => a - b);
      plot.results = depths.map((d) => {
        const v = byDepth[d] || { children: 0, new_color: 0 };
        const r = { depth: d, children: v.children, new_color: v.new_color };
        let notes = buildUpLandingNotes(landing[d]);
        if (multi && notes && notes.length + 20 <= 300) notes += '；同区块其他花种见相邻地块';
        if (notes) r.notes = notes;
        return r;
      });
      plots.push(plot);
    }
  }
  const doc = { date, source, plots };
  if (uid) doc.uid = uid;
  if (manualOnly) warns.push(`另有 ${manualOnly} 株手动录入的当日新花无格位信息，未计入；如需计入请在摆放图空格补登记`);
  return { doc, warns, errors: validateUpDoc(doc), registered };
}

/**
 * GitHub 观测表「结算前布局、子代位置与备注（选填）」栏的预填文本：
 *  - 【结算前布局】各区块 16×16（. 空地；字母=花色代码，混种区块附字母含义）
 *  - 【子代位置与备注】图上登记的实际落点（新色/复制 + 代码 + 行列，自左上第 1 行第 1 列起）
 * 注意：JSON 里混种地块默认不含 blocks，完整布局靠这一栏补给上游。
 */
function buildUpGridText(state, o = {}, deps) {
  const N = deps.chunkCount();
  const layout = [];
  const landing = [];
  for (let ci = 0; ci < N; ci++) {
    const cells = deps.chunkParentCells(ci);
    const crs = Object.values(state.crossResults).filter((x) => x.ci === ci);
    if (!cells.length && !crs.length) continue;
    const g = deps.currentChunkGrid(ci);
    if (cells.length && g) {
      const spSet = [...new Set(cells.map((p) => p.sp))];
      const multi = spSet.length > 1;
      layout.push(`[区块${ci + 1}] ${multi ? `混种${spSet.length}种` : '单种'}：${spSet.map((sp) => FLOWER_BOOK[sp].name).join('/')}`);
      if (multi) {
        const legend = spSet.map((sp) => {
          const letters = [...new Set(cells.filter((p) => p.sp === sp).map((p) => p.color))].sort();
          return `${FLOWER_BOOK[sp].name} ${letters.map((c) => `${c}=${cname(sp, c)}`).join(' ')}`;
        });
        layout.push(`字母（同一字母在不同花种含义不同，按该格实际花种对照）：${legend.join('；')}`);
      }
      for (const row of g) layout.push('  ' + row.map((tok) => (tok === '.' ? '.' : cellColor(tok))).join(''));
    }
    if (crs.length) {
      const parentKeys = new Set(cells.map((p) => p.tok));
      const segs = [];
      const sorted = crs.slice().sort((a, b) => (a.sp.localeCompare(b.sp)) || (cdepth(a.sp, a.color) - cdepth(b.sp, b.color)) || (a.color.localeCompare(b.color)) || (a.r - b.r) || (a.c - b.c));
      for (const x of sorted) {
        const d = cdepth(x.sp, x.color);
        const isNew = BREEDABLE_KEYS.has(ckey(x.sp, x.color)) && !parentKeys.has(ckey(x.sp, x.color));
        const nm = `${FLOWER_BOOK[x.sp].name}·${cname(x.sp, x.color)}`;
        segs.push(`${nm} ${d ? DEPTH_NAME[d] : '白'}·${isNew ? '新色' : '复制'} ${x.color}(${x.r + 1},${x.c + 1})${x.n > 1 ? '×' + x.n : ''}`);
      }
      landing.push(`[区块${ci + 1}] ${segs.join('；')}`);
    }
  }
  const lines = ['【结算前布局】16×16（. 空地，字母=该花种花色代码；坐标自左上第1行第1列起）'];
  lines.push(...(layout.length ? layout : ['（当前图上没有摆放亲本）']));
  lines.push('', '【子代位置与备注】');
  lines.push(...(landing.length
    ? landing
    : ['图上未登记落点；零产出直接在各 plot 的 results 记 0，同区块其他花种见相邻地块。']));
  return lines.join('\n');
}

/**
 * 上游观测 JSON 的「可读排版」（方案 A，与上游 examples/observation.json 一致）：
 * 每条 result 压成一行、其余按 2 空格缩进；字段顺序与 JSON.parse 后的结构不变。
 * 弹窗预览、复制、下载、GitHub 预填都统一用这份文本。
 */
function formatUpDoc(doc) {
  const d = doc || {};
  const lines = ['{'];
  const top = [
    `  "date": ${JSON.stringify(d.date ?? '')}`,
    `  "source": ${JSON.stringify(d.source ?? '')}`,
  ];
  if (d.uid !== undefined && d.uid !== null && d.uid !== '') top.push(`  "uid": ${JSON.stringify(d.uid)}`);
  const plots = Array.isArray(d.plots) ? d.plots : [];
  if (!plots.length) {
    top.push('  "plots": []');
    lines.push(top.join(',\n'));
  } else {
    lines.push(top.join(',\n') + ',');
    lines.push('  "plots": [');
    const plotBlocks = plots.map((p) => {
      const res = Array.isArray(p.results) ? p.results : [];
      const pl = [
        `      "id": ${JSON.stringify(p.id ?? '')}`,
        `      "species": ${JSON.stringify(p.species ?? '')}`,
        `      "water": ${Number(p.water) || 0}`,
      ];
      if (Array.isArray(p.blocks) && p.blocks.length) {
        const bl = p.blocks.map((row) => '        ' + JSON.stringify(row)).join(',\n');
        pl.push('      "blocks": [\n' + bl + '\n      ]');
      }
      if (res.length) {
        const rows = res.map((r) => {
          const parts = [
            `"depth": ${r.depth}`,
            `"children": ${r.children}`,
            `"new_color": ${r.new_color}`,
          ];
          if (r.notes !== undefined && r.notes !== null && r.notes !== '') parts.push(`"notes": ${JSON.stringify(r.notes)}`);
          return '        {' + parts.join(', ') + '}';
        });
        pl.push('      "results": [\n' + rows.join(',\n') + '\n      ]');
      } else {
        pl.push('      "results": []');
      }
      return '    {\n' + pl.join(',\n') + '\n    }';
    });
    lines.push(plotBlocks.join(',\n'));
    lines.push('  ]');
  }
  lines.push('}');
  return lines.join('\n');
}

/** GitHub Issue 预填链接（result=观测 JSON；grid=结算前布局与子代落点；withResult/withGrid=false 可省略，用于 URL 过长时降级） */
function buildIssueUrl(doc, o = {}) {
  const dest = new URL('https://github.com/kazari-qwp/petit-planet-flower-breeding/issues/new');
  const params = {
    template: 'observation.yml',
    title: '[观测] ' + doc.date + ' ' + doc.source,
    sampling: o.sampling || 'full',
    collection: o.collection || 'manual',
    day: doc.date, source: doc.source, uid: doc.uid || '',
  };
  if (o.withResult !== false) params.result = formatUpDoc(doc);
  if (o.withGrid !== false && o.grid) params.grid = o.grid;
  dest.search = new URLSearchParams(params);
  return dest.href;
}

  __def(__exports, "validCharsOf", () => validCharsOf);
  __def(__exports, "buildUpLandingNotes", () => buildUpLandingNotes);
  __def(__exports, "validateUpDoc", () => validateUpDoc);
  __def(__exports, "buildUpstreamDoc", () => buildUpstreamDoc);
  __def(__exports, "buildUpGridText", () => buildUpGridText);
  __def(__exports, "formatUpDoc", () => formatUpDoc);
  __def(__exports, "buildIssueUrl", () => buildIssueUrl);
  __def(__exports, "UP_CAP", () => UP_CAP);
  __def(__exports, "UP_DEFAULT_SOURCE", () => UP_DEFAULT_SOURCE);
  __def(__exports, "SOURCE_RE", () => SOURCE_RE);
  __def(__exports, "PLOT_ID_RE", () => PLOT_ID_RE);
  },
  "js/app/dom.js": function (__exports, __require, __def) {
/**
 * 轻量 DOM 与展示工具（无依赖）。
 */

const { CATEGORY, FLOWER_BOOK, ckey, chipStyle, cname } = __require("js/core/data.js");

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

/** HTML 转义 */
function esc(v) {
  return String(v ?? '').replace(/[&<>"']/g, (ch) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  }[ch]));
}

/** 花朵精灵图 chip */
function chipHtml(sp, c, cls = '', plain = false) {
  if (!FLOWER_BOOK[sp] || !FLOWER_BOOK[sp].colors[c]) return '<span class="chip"></span>';
  // plain=true 时不带原生 title，避免和自定义黑底悬浮提示叠出两个提示（摆田格子用）
  const t = plain ? '' : ` title="${esc(FLOWER_BOOK[sp].name)}·${esc(cname(sp, c))}"`;
  return `<span class="chip ${cls}" style="${chipStyle(sp, c)}"${t}></span>`;
}

/** 花种获取分类徽章 */
function catBadge(sp, small) {
  for (const [cat, info] of Object.entries(CATEGORY)) {
    if (!info.species.includes(sp)) continue;
    const label = cat === 'permanent' ? '常驻' : cat === 'season' ? '沐雪季' : '星海';
    return `<span class="badge ${info.cls}${small ? ' mini' : ''}" title="${esc(info.label)}">${label}</span>`;
  }
  return '';
}

/** 花种 <option> 分组 */
function speciesOptions(selected) {
  return Object.entries(CATEGORY).map(([, info]) =>
    `<optgroup label="${esc(info.label)}">${info.species.map((sid) =>
      `<option value="${sid}"${sid === selected ? ' selected' : ''}>${esc(FLOWER_BOOK[sid].name)}</option>`).join('')}</optgroup>`).join('');
}

/** 某花种的花色 <option>（带品质） */
function colorOptions(sp, selected, depthName) {
  return Object.entries(FLOWER_BOOK[sp].colors).map(([c, v]) =>
    `<option value="${c}"${c === selected ? ' selected' : ''}>${esc(v[0])}（${depthName[v[3]]}品质）</option>`).join('');
}

function toast(msg, isErr, ms = 2600) {
  const box = $('#toast');
  if (!box) return;
  const el = document.createElement('div');
  el.className = 'toast-item' + (isErr ? ' err' : '');
  el.textContent = msg;
  box.appendChild(el);
  setTimeout(() => { el.classList.add('out'); setTimeout(() => el.remove(), 260); }, Math.max(800, Number(ms) || 2600));
}

async function copyText(text) {
  try {
    if (navigator.clipboard && navigator.clipboard.writeText) { await navigator.clipboard.writeText(text); return true; }
  } catch (e) { /* 回退 */ }
  try {
    const ta = document.createElement('textarea');
    ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0';
    document.body.appendChild(ta); ta.select();
    const ok = document.execCommand('copy');
    ta.remove();
    return ok;
  } catch (e) { return false; }
}

function downloadText(filename, text, mime = 'application/json') {
  const blob = new Blob([text], { type: mime + ';charset=utf-8' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = filename;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}

function fmtNum(v, digits = 2) {
  if (!Number.isFinite(v)) return '—';
  return v.toFixed(digits).replace(/\.0+$/, '').replace(/(\.\d*?)0+$/, '$1');
}

function fmtPct(v, digits = 1) {
  if (!Number.isFinite(v)) return '—';
  return (v * 100).toFixed(digits) + '%';
}

/** 从事件目标向上找带指定 data 属性的元素 */
function closestData(target, attr) {
  const el = target && target.closest ? target.closest(`[${attr}]`) : null;
  return el ? el.getAttribute(attr) : null;
}


  __def(__exports, "esc", () => esc);
  __def(__exports, "chipHtml", () => chipHtml);
  __def(__exports, "catBadge", () => catBadge);
  __def(__exports, "speciesOptions", () => speciesOptions);
  __def(__exports, "colorOptions", () => colorOptions);
  __def(__exports, "toast", () => toast);
  __def(__exports, "copyText", () => copyText);
  __def(__exports, "downloadText", () => downloadText);
  __def(__exports, "fmtNum", () => fmtNum);
  __def(__exports, "fmtPct", () => fmtPct);
  __def(__exports, "closestData", () => closestData);
  __def(__exports, "$", () => $);
  __def(__exports, "$$", () => $$);
  __def(__exports, "ckey", () => ckey);
  },
  "js/app/params.js": function (__exports, __require, __def) {
/**
 * 参数面板：模型口径（M0/M1/M3）、概率、落点策略、浇水、区块数、目标、预留、开关与图鉴入口。
 */

const { CAPS, FORM_CAP } = __require("js/core/data.js");
const { LANDING, MODELS } = __require("js/core/sim.js");
const { chunkCount, chunkFlowerCap, autoReserveTargets, totalNonBudFlowers, chunkReserve } = __require("js/core/planner.js");
const { litBreedableCount } = __require("js/core/actions.js");
const { BREEDABLE_KEYS } = __require("js/core/data.js");
const { $, esc, toast } = __require("js/app/dom.js");

/** q 的统计口径预设（上游 12-26 复核：all_uncapped / AB / internal） */
const Q_PRESETS = {
  all: { label: '全部未截断样本（q=29.13%，633 子代）', q: 0.291277 },
  ab: { label: 'AB 预选样本（q=29.32%）', q: 0.293245 },
  internal: { label: '账号 1/2 内部样本（q=27.52%）', q: 0.275229 },
  custom: { label: '自定义 q', q: null },
};

function renderParams(app) {
  const st = app.state, P = st.params;
  const model = MODELS[P.model] || MODELS.M3;
  const landing = LANDING[P.landing] || LANDING.orthFirst;
  const el = $('#paramsCard');
  const caps = P.caps || CAPS;
  const whiteCapOn = P.whiteCap !== false;
  const chunks = chunkCount(st);
  const capsArr = Array.from({ length: chunks }, (_, i) => chunkFlowerCap(st, i));
  const res = autoReserveTargets(st);
  const tot = totalNonBudFlowers(st);
  const lit = litBreedableCount(st);
  const totalBreed = BREEDABLE_KEYS.size;

  el.innerHTML = `
  <h2>参数与模型口径 <span class="sub" style="font-weight:400">配对模型 M0 / M1 / M3 三候选未定；每日上限按子代实际品质共享</span></h2>
  <div class="note danger">
    <b>重要口径提醒：</b>上游已撤下布局推荐与固定产量预测；本工具输出的摆法与期望产出只是<b>规划近似</b>，不承诺固定产量。每日实际结果以游戏结算后在摆放图空格登记为准，再生成观测 JSON 提交。
  </div>
  <div class="params-grid">
    <label class="field">配对模型（未定论，可切换对照）
      <select id="modelSel">
        ${Object.values(MODELS).map((m) => `<option value="${m.key}"${m.key === P.model ? ' selected' : ''}>${esc(m.label)}</option>`).join('')}
      </select>
    </label>
    <label class="field">生花率 p（每对锁定亲本，成功一次即出一株）
      <input type="number" id="pVal" min="0.01" max="1" step="0.001" value="${P.p}">
    </label>
    <label class="field">新色条件概率 q（已生花时出新色）
      <input type="number" id="qVal" min="0.001" max="1" step="0.001" value="${P.q}">
    </label>
    <label class="field">q 统计口径
      <select id="qPreset">
        ${Object.entries(Q_PRESETS).map(([k, v]) => `<option value="${k}"${k === (P.qPreset || 'custom') ? ' selected' : ''}>${esc(v.label)}</option>`).join('')}
      </select>
    </label>
    <label class="field">落点策略（八邻域空格）
      <select id="landingSel">
        ${Object.values(LANDING).map((l) => `<option value="${l.key}"${l.key === P.landing ? ' selected' : ''}>${esc(l.label)}</option>`).join('')}
      </select>
    </label>
    <label class="field">好友浇水次数（0–4 次/天/地块）
      <select id="waterSel">
        ${[0, 1, 2, 3, 4].map((w) => `<option value="${w}"${w === (P.water | 0) ? ' selected' : ''}>${w} 次</option>`).join('')}
      </select>
    </label>
    <label class="field">预估可用区块数（每块 16×16）
      <input type="number" id="chunks" min="1" max="8" step="1" value="${chunks}">
    </label>
    <label class="field">优化目标
      <select id="objective">
        <option value="gold"${P.objective === 'gold' ? ' selected' : ''}>金花优先（期望按 金 &gt; 紫 &gt; 蓝 &gt; 白 逐级最大化）</option>
        <option value="balanced"${P.objective === 'balanced' ? ' selected' : ''}>三上限均衡（蓝 / 紫 / 金打满）</option>
        <option value="codex"${P.objective === 'codex' ? ' selected' : ''}>优先开图鉴（优先点亮未收集花色）</option>
      </select>
    </label>
    <div class="field param-reserve">
      <span>每区块给新花预留负载（朵）</span>
      <div class="row switch-box" style="gap:6px;padding:0 8px">
        <label class="row" style="gap:5px;font-weight:500;cursor:pointer"><input type="checkbox" id="reserveAuto"${P.reserveAuto !== false ? ' checked' : ''} style="width:auto"><span>自动</span></label>
        <input type="number" id="reserve" min="0" max="80" step="1" value="${esc(P.reserve)}"${P.reserveAuto !== false ? ' readonly' : ''}>
      </div>
    </div>
    <label class="field">
      <span>地图外围是空地（可作落点）</span>
      <span class="switch-box"><input type="checkbox" id="openBorder"${P.openBorder !== false ? ' checked' : ''}><span>开启</span></span>
    </label>
    <label class="field">
      <span>新花留田（计入区块负载）</span>
      <span class="switch-box"><input type="checkbox" id="keepChildren"${P.keepChildren !== false ? ' checked' : ''}><span>开启</span></span>
    </label>
    <label class="field" title="勾选后把「用尽库存补空」也作为候选参与模拟评分，只在期望产出更高时采用">
      <span>补空候选参与评分（自动择优）</span>
      <span class="switch-box"><input type="checkbox" id="fillExtra"${P.fillExtra !== false ? ' checked' : ''}><span>开启</span></span>
    </label>
    <label class="field" title="按此置信度计算打满蓝10/紫8/金6所需配对数，严格按金→紫→蓝优先级分配，并保留正交落点">
      <span>打满置信度（金→紫→蓝）</span>
      <select id="confidence">
        ${['0.97', '0.99', '0.999', '0.9999'].map((c) => `<option value="${c}"${String(P.confidence) === c ? ' selected' : ''}>${(Number(c) * 100).toFixed(c === '0.9999' ? 2 : 1)}%${c === '0.999' ? '（几乎必满）' : c === '0.97' ? '（够用即停）' : c === '0.9999' ? '（极限冗余）' : ''}</option>`).join('')}
      </select>
    </label>
    <label class="field">
      <span>白品质是否按 10 株共享上限截断</span>
      <span class="switch-box"><input type="checkbox" id="whiteCap"${whiteCapOn ? ' checked' : ''}><span>${whiteCapOn ? '开启（有 3 条反例）' : '关闭（白品质不截断）'}</span></span>
    </label>
  </div>
  <div class="params-hints">
    <span class="sub" id="chunksHint">地图已选 ${st.mapCells.length} 块 / ${chunks} 块</span>
    <span class="sub" id="reserveHint">${reserveHintText(st, capsArr, res, tot)}</span>
    <span class="sub" id="codexHint">${P.objective === 'codex' ? `图鉴已点亮 ${lit} / ${totalBreed} 种可杂交花色，待开 ${totalBreed - lit} 种（基础色另计）` : `当前图鉴点亮 ${lit} / ${totalBreed} 种可杂交花色（选「优先开图鉴」可查看 / 修改）`}</span>
  </div>
  <div class="params-hints">
    <span class="sub"><b>模型说明：</b>${esc(model.note)}</span>
    <span class="sub"><b>落点说明：</b>${esc(landing.note)}</span>
  </div>
  <div class="params-hints">
    <span class="sub"><b>共享上限（计算口径）：</b>白 ${caps[0]}${whiteCapOn ? '' : '（已关闭）'} / 蓝 ${caps[1]} / 紫 ${caps[2]} / 金 ${caps[3]}，新色与亲本复制按子代实际品质合并计数。上游表单校验只按蓝 ${FORM_CAP[1]} / 紫 ${FORM_CAP[2]} / 金 ${FORM_CAP[3]} 校验「新色」。</span>
    <span class="sub"><b>浇水：</b>好友浇水 0–4 次/天/地块影响杂交，各档幅度待验证；当前各档系数均为 1.0（不臆造加成）。</span>
  </div>
  <div class="row" style="margin-top:10px">
    <button class="btn sm" id="openCodex">查看 / 修改图鉴点亮情况</button>
    <span class="sub">「优先开图鉴」会优先排布能产出未点亮花色的配方，按图鉴链逐级解锁</span>
  </div>
  <div class="row" style="margin-top:14px">
    <button class="btn primary" id="calc">重新生成摆放方案</button>
    <button class="btn" id="sample">载入示例库存</button>
    <button class="btn" id="clearInv">清空手填库存</button>
    <span class="sub" id="simInfo">${app.simInfo || ''}</span>
  </div>
  <div class="note">
    <b>关于每日上限：</b>新色与亲本复制按子代实际品质共享账号日上限（白 ${caps[0]} / 蓝 ${caps[1]} / 紫 ${caps[2]} / 金 ${caps[3]}）；白 10 存在 3 条反例，保留原值不截断，可用上面的开关关闭白品质截断。<br>
    <b>关于负载：</b>区块里<b>亲本 + 当日新长出的花</b>每朵都算 75 负载，合计不得超过 10000（即 133 朵）。模拟时每块按「133 − 亲本数」限制新花落点；若你当天会把新花移走/采收，可取消「新花留田」。<br>
    <b>关于预留负载：</b>默认「自动」会按当前有效花朵数与区块容量估算当日新花（受上限 24 朵截断），留约 1.25 倍余量后按各块容量比例分摊；取消勾选「自动」即可手动固定每块预留量。<br>
    <b>关于 p / q：</b>打满 cap 所需对数按 <code>neededPairs(cap, p, 置信度)</code> 估算（共享上限下每次有效判定成功一次即出一株，新色或复制都占名额），不再用旧版的 <code>p×q</code> 只算新色。
  </div>`;

  bindParams(app);
}

function reserveHintText(st, capsArr, res, tot) {
  const keep = st.params.keepChildren !== false;
  if (!keep) return '「新花留田」已关闭，不预留负载';
  const N = capsArr.length;
  const per = capsArr.map((f, i) => `#${i + 1} 亲本 ≤${Math.max(0, f - chunkReserve(st, i))}`);
  return `自动预留：有效花朵 ${tot === Infinity ? '∞' : tot} 株，按容量分摊 ${capsArr.map((_, i) => res.targets[i]).join(' / ')} 朵（${per.join('，')}）`;
}

function bindParams(app) {
  const st = app.state;
  const on = (id, ev, fn) => { const el = $('#' + id); if (el) el.addEventListener(ev, fn); };
  on('modelSel', 'change', (e) => {
    const key = e.target.value;
    st.params.model = key;
    const m = MODELS[key];
    if (m && m.pDefault) st.params.p = m.pDefault;
    app.markStale(); app.render();
  });
  on('pVal', 'change', (e) => {
    const v = Number(e.target.value);
    st.params.p = Math.min(1, Math.max(0.01, Number.isFinite(v) ? v : 0.406));
    app.markStale(); app.render();
  });
  on('qVal', 'change', (e) => {
    const v = Number(e.target.value);
    st.params.q = Math.min(1, Math.max(0.001, Number.isFinite(v) ? v : 0.2913));
    st.params.qPreset = 'custom';
    app.markStale(); app.render();
  });
  on('qPreset', 'change', (e) => {
    const key = e.target.value;
    st.params.qPreset = key;
    const preset = Q_PRESETS[key];
    if (preset && preset.q) st.params.q = preset.q;
    app.markStale(); app.render();
  });
  on('landingSel', 'change', (e) => { st.params.landing = e.target.value; app.markStale(); app.render(); });
  on('waterSel', 'change', (e) => { st.params.water = Number(e.target.value) | 0; app.markStale(); app.render(); });
  on('chunks', 'change', (e) => {
    const n = Math.min(8, Math.max(1, Math.floor(Number(e.target.value) || 1)));
    st.params.chunks = n;
    app.syncMapCells();
    app.markStale(); app.render();
  });
  on('objective', 'change', (e) => { st.params.objective = e.target.value; app.markStale(); app.render(); });
  on('reserveAuto', 'change', (e) => { st.params.reserveAuto = e.target.checked; app.markStale(); app.render(); });
  on('reserve', 'change', (e) => {
    st.params.reserve = String(Math.min(80, Math.max(0, Math.floor(Number(e.target.value) || 0))));
    if (st.params.reserveAuto !== false) return;
    app.markStale(); app.render();
  });
  on('openBorder', 'change', (e) => { st.params.openBorder = e.target.checked; app.markStale(); app.render(); });
  on('keepChildren', 'change', (e) => { st.params.keepChildren = e.target.checked; app.markStale(); app.render(); });
  on('fillExtra', 'change', (e) => { st.params.fillExtra = e.target.checked; app.markStale(); app.render(); });
  on('confidence', 'change', (e) => { st.params.confidence = e.target.value; app.markStale(); app.render(); });
  on('whiteCap', 'change', (e) => { st.params.whiteCap = e.target.checked; app.markStale(); app.render(); });
  on('calc', 'click', () => app.askFreshReplan());
  on('sample', 'click', () => {
    if (st.invLocked) { toast('初始库存已锁定，请先解锁', true); return; }
    st.inv = sampleInvCopy(); app.markStale(); app.render();
    toast('已载入示例库存（仅用于预览效果）');
  });
  on('clearInv', 'click', () => {
    if (st.invLocked) { toast('初始库存已锁定，请先解锁', true); return; }
    app.resetInventory('default'); app.render();
  });
  on('openCodex', 'click', () => app.openCodexModal());
}

const { sampleInv } = __require("js/core/state.js");
function sampleInvCopy() { return sampleInv(); }

  __def(__exports, "renderParams", () => renderParams);
  __def(__exports, "Q_PRESETS", () => Q_PRESETS);
  },
  "js/app/board.js": function (__exports, __require, __def) {
/**
 * 今日摆田相关渲染：KPI、16×16 摆放方案（含新旧对比）、全田地预览、区块地图。
 */

const { ALL_RECIPES, CAPS, DEPTH_NAME, FLOWER_BOOK, LOAD_CAP, LOAD_PER_FLOWER, ckey, cdepth, cellColor, cellSp, cname } = __require("js/core/data.js");
const { matchPairs } = __require("js/core/sim.js");
const { chunkCount, chunkFlowerCap, chunkLoadCap, chunkMask, chunkUsableCells, currentChunkGrid, mapCellOf, chunkParentCap, parentCaps } = __require("js/core/planner.js");
const { getCellState } = __require("js/core/state.js");
const { computeIslandPlan } = __require("js/core/actions.js");
const { $, chipHtml, toast, copyText } = __require("js/app/dom.js");
const { bjFileStamp } = __require("js/core/time.js");

/* ------------------------------------------------------------------ *
 * 区块地图（相对位置 + 不完整区块）
 * ------------------------------------------------------------------ */

function renderMap(app) {
  const st = app.state;
  const N = chunkCount(st);
  const cells = st.mapCells;
  const set = new Set(cells.map((c) => c.mr + ',' + c.mc));
  const brush = st.brushMode || 'full';
  const hasPartial = st.params.hasPartial || cells.some((c) => c.type === 'partial');
  const el = $('#mapGrid');
  if (!el) return;
  let html = '';
  for (let mr = 0; mr < 8; mr++) for (let mc = 0; mc < 8; mc++) {
    const idx = cells.findIndex((c) => c.mr === mr && c.mc === mc);
    const adj = idx >= 0 && (set.has((mr + 1) + ',' + mc) || set.has((mr - 1) + ',' + mc) || set.has(mr + ',' + (mc + 1)) || set.has(mr + ',' + (mc - 1)));
    if (idx < 0) {
      html += `<div class="map-cell" data-mr="${mr}" data-mc="${mc}" title="第 ${mr + 1} 行 第 ${mc + 1} 列 · 点击放置${brush === 'partial' ? '不完整' : '完整'}区块"></div>`;
    } else {
      const c = cells[idx], isP = c.type === 'partial';
      html += `<div class="map-cell ${isP ? 'has-partial' : 'has-full'}${adj ? ' adj' : ''}" data-mr="${mr}" data-mc="${mc}" title="区块 ${idx + 1}（${isP ? '不完整' : '完整'}）· 地图第 ${mr + 1} 行 第 ${mc + 1} 列 · 点击移除">#${idx + 1}<span class="mc-sub">${isP ? '不完整' : '完整'}</span></div>`;
    }
  }
  el.innerHTML = html;
  const badge = $('#mapCountBadge');
  if (badge) badge.innerHTML = `已选 <b>${cells.length}</b> / ${N} 块${cells.length < N ? '（还有空位可点）' : ''} · 接壤 <b>${adjacentPairs(cells)}</b> 对 · 不完整 <b>${cells.filter((c) => c.type === 'partial').length}</b> 块`;
  const hint = $('#chunksHint');
  if (hint) hint.textContent = `地图已选 ${cells.length} 块，编号与摆放方案对应`;

  const list = $('#chunkList');
  if (list) {
    list.innerHTML = cells.map((c, i) => {
      const isP = c.type === 'partial';
      return `<div class="chunk-item">
        <span class="idx">#${i + 1}</span>
        <span class="sub">地图 (${c.mr + 1},${c.mc + 1})</span>
        <span class="badge ${isP ? 'g' : 'b'}" style="padding:1px 6px;font-size:10px">${isP ? '不完整' : '完整'}</span>
        <span class="sub">可用格 <b>${chunkUsableCells(st, i)}</b>/256 · 负载上限 <b>${chunkLoadCap(st, i)}</b> → 最多 <b>${chunkFlowerCap(st, i)}</b> 朵 · 亲本 ≤${chunkParentCap(st, i)}</span>
        <span class="spacer"></span>
        <button class="btn sm" data-toggle-type="${i}" title="切换完整 / 不完整区块">${isP ? '转为完整' : '转为不完整'}</button>
      </div>`;
    }).join('');
  }
  const pe = $('#partialEditor');
  if (pe) {
    const partials = cells.map((c, i) => ({ c, i })).filter((x) => x.c.type === 'partial');
    if (!partials.length) { pe.style.display = 'none'; return; }
    pe.style.display = 'block';
    if (!partials.some((x) => x.i === st.editPartialIdx)) st.editPartialIdx = partials[0].i;
    const sel = $('#partialSel');
    if (sel) sel.innerHTML = partials.map((x) => `<option value="${x.i}"${x.i === st.editPartialIdx ? ' selected' : ''}>区块 #${x.i + 1}（地图 ${x.c.mr + 1},${x.c.mc + 1}）</option>`).join('');
    const cur = cells[st.editPartialIdx];
    const load = $('#partialLoad');
    if (load) load.value = String(cur.loadCap);
    const info = $('#partialInfo');
    if (info) info.innerHTML = `可用格 <b>${chunkUsableCells(st, st.editPartialIdx)}</b> · 可用负载 <b>${chunkLoadCap(st, st.editPartialIdx)}</b> → 实际可摆 <b>${chunkFlowerCap(st, st.editPartialIdx)}</b> 朵（含新花）· 亲本上限 <b>${chunkParentCap(st, st.editPartialIdx)}</b>`;
    const pg = $('#partialGrid');
    if (pg) {
      let gh = '';
      for (let r = 0; r < 16; r++) for (let c = 0; c < 16; c++) {
        const on = !!cur.mask[r * 16 + c];
        gh += `<div class="pcell ${on ? 'on' : 'off'}" data-r="${r}" data-c="${c}" title="第${r + 1}行第${c + 1}列 · ${on ? '可用（点击设为不可用）' : '不可用（点击设为可用）'}">${on ? '' : '×'}</div>`;
      }
      pg.innerHTML = gh;
    }
  }
}

function adjacentPairs(cells) {
  const set = new Set(cells.map((c) => c.mr + ',' + c.mc));
  let n = 0;
  for (const c of cells) {
    if (set.has((c.mr + 1) + ',' + c.mc)) n++;
    if (set.has(c.mr + ',' + (c.mc + 1))) n++;
  }
  return n;
}

function bindMapEvents(app) {
  const st = app.state;
  const on = (id, ev, fn) => { const el = $('#' + id); if (el) el.addEventListener(ev, fn); };
  const refreshBrush = () => {
    const bf = $('#brushFull'), bp = $('#brushPartial');
    if (bf) bf.classList.toggle('active', st.brushMode !== 'partial');
    if (bp) bp.classList.toggle('active', st.brushMode === 'partial');
  };
  on('brushFull', 'click', () => { st.brushMode = 'full'; refreshBrush(); renderMap(app); app.save(); });
  on('brushPartial', 'click', () => {
    st.params.hasPartial = true;
    const cb = $('#hasPartial'); if (cb) cb.checked = true;
    st.brushMode = 'partial'; refreshBrush();
    if (!st.mapCells.some((c) => c.type === 'partial') && st.mapCells.length) {
      const last = st.mapCells.length - 1; st.mapCells[last].type = 'partial'; st.editPartialIdx = last;
      app.markStale();
    }
    renderMap(app); app.save();
  });
  on('hasPartial', 'change', (e) => {
    st.params.hasPartial = e.target.checked;
    if (e.target.checked) {
      if (!st.mapCells.some((c) => c.type === 'partial') && st.mapCells.length) {
        const last = st.mapCells.length - 1; st.mapCells[last].type = 'partial'; st.editPartialIdx = last;
      }
      st.brushMode = 'partial';
    } else {
      st.mapCells.forEach((c) => { c.type = 'full'; });
      st.brushMode = 'full';
    }
    refreshBrush(); app.syncMapCells(); renderMap(app); app.markStale(); app.save();
  });
  on('autoPlace', 'click', () => {
    const N = chunkCount(st);
    st.mapCells = defaultMapPositions(N);
    st.params.hasPartial = false;
    const cb = $('#hasPartial'); if (cb) cb.checked = false;
    st.brushMode = 'full'; refreshBrush();
    renderMap(app); app.markStale(); app.save();
  });
  on('clearMap', 'click', () => { st.mapCells = []; app.syncMapCells(); renderMap(app); app.markStale(); app.save(); });
  on('mapGrid', 'click', (e) => {
    const el = e.target.closest('.map-cell'); if (!el) return;
    onMapClick(app, Number(el.dataset.mr), Number(el.dataset.mc));
  });
  on('partialSel', 'change', (e) => { st.editPartialIdx = Number(e.target.value); renderMap(app); app.save(); });
  on('partialLoad', 'change', (e) => {
    const c = st.mapCells[st.editPartialIdx]; if (!c) return;
    c.loadCap = Math.max(0, Math.min(LOAD_CAP, Math.floor(Number(e.target.value) || 0)));
    renderMap(app); app.markStale(); app.save();
  });
  on('partialAll', 'click', () => {
    const c = st.mapCells[st.editPartialIdx]; if (!c) return;
    c.mask = new Array(256).fill(1); renderMap(app); app.markStale(); app.save();
  });
  on('partialClear', 'click', () => {
    const c = st.mapCells[st.editPartialIdx]; if (!c) return;
    c.mask = new Array(256).fill(0); renderMap(app); app.markStale(); app.save();
  });
  on('partialGrid', 'click', (e) => {
    const el = e.target.closest('.pcell'); if (!el) return;
    const c = st.mapCells[st.editPartialIdx]; if (!c) return;
    const i = Number(el.dataset.r) * 16 + Number(el.dataset.c);
    c.mask[i] = c.mask[i] ? 0 : 1;
    renderMap(app); app.markStale(); app.save();
  });
  // 列表中的切换按钮（委托）
  const list = $('#chunkList');
  if (list) list.addEventListener('click', (e) => {
    const b = e.target.closest('button[data-toggle-type]'); if (!b) return;
    const i = Number(b.dataset.toggleType), c = st.mapCells[i];
    if (!c) return;
    if (c.type === 'partial') c.type = 'full';
    else {
      c.type = 'partial';
      st.params.hasPartial = true;
      const cb = $('#hasPartial'); if (cb) cb.checked = true;
      st.editPartialIdx = i;
    }
    app.syncMapCells(); renderMap(app); app.markStale(); app.save();
  });
  refreshBrush();
}

function defaultMapPositions(N) {
  const out = [];
  for (let i = 0; i < N; i++) out.push({ mr: Math.floor(i / 2), mc: (i % 2) * 2, type: 'full', loadCap: LOAD_CAP, mask: new Array(256).fill(1) });
  return out;
}

function onMapClick(app, mr, mc) {
  const st = app.state;
  const idx = st.mapCells.findIndex((c) => c.mr === mr && c.mc === mc);
  if (idx >= 0) {
    st.mapCells.splice(idx, 1);
    renderMap(app); app.markStale(); app.save(); return;
  }
  const N = chunkCount(st);
  if (st.mapCells.length >= N) {
    toast(`已选满 ${N} 块，请先点掉一个区块或调大「预估可用区块数」`, true);
    return;
  }
  const usePartial = st.brushMode === 'partial' && st.params.hasPartial;
  st.mapCells.push({ mr, mc, type: usePartial ? 'partial' : 'full', loadCap: LOAD_CAP, mask: new Array(256).fill(1) });
  if (usePartial) st.editPartialIdx = st.mapCells.length - 1;
  renderMap(app); app.markStale(); app.save();
}

/* ------------------------------------------------------------------ *
 * KPI 与诊断
 * ------------------------------------------------------------------ */

function renderKPI(app) {
  const st = app.state, plan = st.currentPlan;
  const box = $('#kpiGrid');
  if (!box || !plan) return;
  const ev = plan.ev, P = plan.params || {};
  const caps = P.caps || CAPS;
  const whiteCapOn = P.whiteCap !== false;
  const totalFlowers = plan.chunks.reduce((s, c) => s + c.flowers, 0);
  const totalPairs = plan.chunks.reduce((s, c) => s + c.pairs, 0);
  const maxParentLoad = Math.max(0, ...plan.chunks.map((c) => c.flowers * LOAD_PER_FLOWER));
  const cards = [
    { d: 3, cls: 'gold', label: '金品质新色', cap: caps[3] },
    { d: 2, cls: 'purple', label: '紫品质新色', cap: caps[2] },
    { d: 1, cls: 'blue', label: '蓝品质新色', cap: caps[1] },
  ].map(({ d, cls, label, cap }) => {
    const mean = ev.mean[d], hit = ev.hit[d] * 100, pct = Math.min(100, mean / cap * 100);
    return `<div class="kpi"><div class="head"><span>${label}</span><span class="badge ${d === 3 ? 'g' : d === 2 ? 'p' : 'b'}">上限 ${cap}</span></div>
      <div class="big">${mean.toFixed(2)} <small>/ ${cap} 株</small></div>
      <div class="meta">达到上限概率 <b>${hit.toFixed(1)}%</b> · 其中新色约 ${ev.newMean[d].toFixed(1)} 株（含复制合计 ${ev.mean[d].toFixed(1)}）</div>
      <div class="bar ${cls}"><i style="width:${pct.toFixed(1)}%"></i></div></div>`;
  });
  if (whiteCapOn) {
    const d = 0, cap = caps[0];
    cards.push(`<div class="kpi"><div class="head"><span>白品质子代（含复制）</span><span class="badge">上限 ${cap}</span></div>
      <div class="big">${ev.mean[d].toFixed(2)} <small>/ ${cap} 株</small></div>
      <div class="meta">达到上限概率 <b>${(ev.hit[d] * 100).toFixed(1)}%</b> · 白 10 有 3 条反例，可在参数里关闭截断</div>
      <div class="bar"><i style="width:${Math.min(100, ev.mean[d] / cap * 100).toFixed(1)}%"></i></div></div>`);
  }
  const loadPct = Math.max(0, ...plan.chunks.map((c, i) =>
    (plan.keepChildren ? c.flowers + c.expectedChildren : c.flowers) * LOAD_PER_FLOWER / Math.max(1, chunkLoadCap(st, i)) * 100));
  const over = loadPct > 100 ? 'warn' : 'ok';
  const pcs = plan.parentCaps || plan.chunks.map(() => plan.parentCap);
  const capTxt = (new Set(pcs).size === 1) ? `${pcs[0]} 朵/块` : pcs.map((v, i) => `#${i + 1}:${v}`).join(' / ');
  cards.push(`<div class="kpi"><div class="head"><span>田地占用（含新花）</span><span class="badge ${over}">峰值 ${Math.round(loadPct * 0 + Math.max(0, ...plan.chunks.map((c, i) => (plan.keepChildren ? c.flowers + c.expectedChildren : c.flowers) * LOAD_PER_FLOWER)))} 负载 · 占单块上限 ${loadPct.toFixed(0)}%</span></div>
    <div class="big">${totalPairs} <small>对有效配对</small></div>
    <div class="meta">${plan.chunks.length} 区块 · 亲本 ${totalFlowers} 朵（${Math.round(maxParentLoad)} 负载）· 预计新花 +${ev.childPerChunk.reduce((a, b) => a + b, 0).toFixed(1)} 朵 · 单块亲本上限 ${capTxt}</div>
    <div class="bar load"><i style="width:${Math.min(100, loadPct).toFixed(1)}%"></i></div></div>`);
  box.innerHTML = cards.join('');

  const diag = [];
  const modelLabel = (P.model || 'M3');
  diag.push(`<b>当前口径：</b>配对模型 <b>${modelLabel}</b> · p=${P.p} · q=${P.q} · 落点 ${P.landing || 'orthFirst'} · 浇水 ${P.water ?? 0} 次 · 白品质截断 ${whiteCapOn ? '开' : '关'} · 模拟 ${plan.reps} 轮（seed 固定，可复现）。`);
  if (ev.mean[3] >= 5.7) diag.push(`<b>金花基本打满：</b>按当前参数估算，每天期望子代金花 ${ev.mean[3].toFixed(2)} 株（其中新色 ${ev.newMean[3].toFixed(2)}），达 6 株上限概率 ${(ev.hit[3] * 100).toFixed(1)}%。`);
  else if (ev.mean[3] >= 4) diag.push(`<b>金花接近上限但还不稳：</b>期望 ${ev.mean[3].toFixed(2)}/6 株，达上限概率 ${(ev.hit[3] * 100).toFixed(1)}%；补金花亲本库存或增加可用区块可继续提高。`);
  else diag.push(`<b>金花还没打满：</b>期望 ${ev.mean[3].toFixed(2)}/6 株。优先补「金花路线」里的金花亲本库存，或提高预估可用区块数；单区块 133 朵要同时装亲本和新花。`);
  if (ev.mean[2] < 7.8) diag.push(`紫品质当前 ${ev.mean[2].toFixed(2)}/8，可把剩余空位留给产紫亲本的配方，为明日金花蓄货。`);
  if (ev.mean[1] < 9.5) diag.push(`蓝品质当前 ${ev.mean[1].toFixed(2)}/10，常驻花白品质充足时可以继续补蓝色配方填满上限。`);
  const conf = Number(st.params.confidence) || 0.999;
  const needTotal = (plan.requests || []).reduce((s, x) => s + x.count, 0);
  diag.push(`<b>打满置信度 ${(conf * 100).toFixed(1)}% · 优先级 金→紫→蓝：</b>本次请求共 <b>${needTotal}</b> 对（按 <code>neededPairs(cap, p, conf)</code> 估算）；当前模拟达上限概率 金 <b>${(ev.hit[3] * 100).toFixed(1)}%</b> / 紫 <b>${(ev.hit[2] * 100).toFixed(1)}%</b> / 蓝 <b>${(ev.hit[1] * 100).toFixed(1)}%</b>${plan.blocked !== undefined ? ` · 无正交落点的配对亲本 <b>${plan.blocked}</b> 株` : ''}。`);
  const emptyChunks = plan.chunks.filter((c) => c.pairs === 0).length;
  if (emptyChunks) {
    diag.push(`<b>${emptyChunks} 个区块留空：</b>已摆 ${totalPairs} 对 / ${totalFlowers} 朵（单块上限 ${capTxt}）。<b>常驻花的基础色是 ∞，不是亲本不够</b>：配对按「${(conf * 100).toFixed(1)}% 打满上限所需对数、金→紫→蓝」截断，并刻意留空给子代落点——把无限常驻花塞满区块会堵死落点。开启「补空候选参与评分」后，完全重排会同时模拟补空方案，只在期望更高时采用。`);
    const miss = Object.keys(computeIslandPlan(st).missing);
    if (miss.length) diag.push(`真正受限的是<b>季节 / 星海限定花</b>（金花链路全在这些花里）：当前缺基础花色 <b>${miss.join('、')}</b>，可到「星海采集」按下一步计划补花，或在「手动调整库存」补充。`);
  }
  diag.push(`<span class="sub">上游已撤下布局推荐与固定产量预测：本方案与期望值只是排布参考，每日实际产出以游戏结算后在摆放图空格登记的结果为准。</span>`);
  const dEl = $('#diagnosis');
  if (dEl) dEl.innerHTML = diag.join('<br>');
  const si = $('#simInfo');
  if (si) si.textContent = `每次方案模拟 ${plan.reps} 轮，含新花负载与每日共享上限截断；布局策略：${plan.airy ? '疏朗 1+1' : '密集 ABBA / 2×2'} · ${plan.profile === 'goldFirst' ? '金花优先' : plan.profile === 'codex' ? '图鉴优先' : '均衡配比'} · ${st.params.fillExtra !== false ? '补空候选参与评分（自动择优）' : '仅按够用即停'}。`;
}

/* ------------------------------------------------------------------ *
 * 16×16 摆放方案
 * ------------------------------------------------------------------ */

function renderChunks(app) {
  const st = app.state, plan = st.currentPlan;
  if (!plan) return;
  if (app.activeChunk >= plan.chunks.length) app.activeChunk = 0;
  const tabs = $('#chunkTabs');
  if (tabs) {
    tabs.innerHTML = plan.chunks.map((c, i) =>
      `<button class="tab ${i === app.activeChunk ? 'active' : ''}" data-chunk="${i}">区块 ${i + 1} · ${c.pairs} 对 · ${c.flowers} 朵</button>`).join('');
  }
  const c = plan.chunks[app.activeChunk];
  const splist = plan.speciesList[app.activeChunk] || [];
  const board = $('#board'), boardOld = $('#boardOld');
  const mk = chunkMask(st, app.activeChunk);
  const tipOf = (tok, r, col, extra) => {
    const sp = cellSp(tok), cc = cellColor(tok);
    return `${FLOWER_BOOK[sp].name}·${cname(sp, cc)}（${DEPTH_NAME[cdepth(sp, cc)]}品质）· 第${r + 1}行第${col + 1}列${extra || ''}`;
  };
  const hasCompare = (plan.mode === 'minimal' || plan.mode === 'fresh') && plan.oldGrids && plan.oldGrids[app.activeChunk];
  const showCmp = !!hasCompare && app.compareOn;
  const cmpCol = $('#cmpGrid') ? $('#cmpGrid').parentElement : null;
  if (showCmp && cmpCol) {
    const wrap = document.querySelector('.grid-wrap');
    const availW = Math.min(1100, Math.max(360, (wrap && wrap.clientWidth || 1000) - 230));
    const cell = app.cmpCell > 0 ? app.cmpCell : Math.min(24, Math.max(8, Math.floor((availW - 16) / 32)));
    app.cmpCellShown = cell;
    const bw = 16 * cell + 15 + 14;
    cmpCol.style.setProperty('--cell', cell + 'px');
    cmpCol.style.setProperty('--cell-gap', '1px');
    cmpCol.style.setProperty('--board-w', (2 * bw + 16) + 'px');
    cmpCol.style.setProperty('--cmp-board-w', bw + 'px');
  } else if (cmpCol) {
    cmpCol.style.removeProperty('--cell');
    cmpCol.style.removeProperty('--cell-gap');
    cmpCol.style.removeProperty('--board-w');
    cmpCol.style.removeProperty('--cmp-board-w');
  }
  const cbar = $('#compareBar'), chead = $('#compareHead'), cgrid = $('#cmpGrid');
  if (cbar) cbar.style.display = hasCompare ? 'flex' : 'none';
  if (chead) chead.style.display = showCmp ? 'flex' : 'none';
  if (cgrid) cgrid.classList.toggle('compare', showCmp);
  if (boardOld) boardOld.style.display = showCmp ? 'grid' : 'none';
  const ctog = $('#compareToggle'), chint = $('#compareHint');
  if (ctog) ctog.textContent = showCmp ? '收起旧图对比' : '显示新旧对比';
  if (chint) chint.textContent = showCmp
    ? '左：更新前（删/换/增 角标 = 本次删除/替换/新增）· 右：更新后（新摆法）；下方列出本区块每种花的增减；已登记的实际杂交花见「全田地预览」'
    : '可展开旧图对比（旧图角标：删 / 换 / 增 表示相对新摆法的变动）';

  let html = '';
  for (let r = 0; r < 16; r++) for (let col = 0; col < 16; col++) {
    if (!mk[r * 16 + col]) {
      html += `<div class="cell blocked" data-tip="第${r + 1}行第${col + 1}列 · 不可用格（不能摆花，也不能作新花落点）"></div>`;
      continue;
    }
    const tok = c.grid[r][col], id = app.activeChunk + ':' + r + ':' + col;
    const stc = getCellState(st, app.activeChunk, r, col);
    // 新摆田直接显示新摆法：不做新旧变动标记；
    // 但当前布置上刚登记的「图上杂交花」要显示（重算后 crossResults 会被清空，自然不再显示）
    let cls = '';
    if (tok !== '.') {
      if (stc.pickedToday) cls += ' picked';
      else if (stc.bud) cls += ' bud';
      else if (stc.degraded) cls += ' degraded';
    }
    const stateTxt = stc.pickedToday ? ' · 今日已摘（现为花苞，明日开花）' : stc.bud ? ' · 花苞（明日开花，仍可参与杂交）' : stc.degraded ? ' · 已退化为白品质' : '';
    if (tok === '.') {
      const cr = st.crossResults[id];
      if (cr) {
        const t = `实际杂交产出 ${FLOWER_BOOK[cr.sp].name}·${cname(cr.sp, cr.color)}（${DEPTH_NAME[cdepth(cr.sp, cr.color)]}品质）×${cr.n}（${cr.state === 'bud' ? '花苞' : '花朵'}，已同步当日新花）· 点击修改或清除`;
        html += `<div class="cell empty result" data-r="${r}" data-c="${col}" data-tip="第${r + 1}行 第${col + 1}列 · ${t}">${chipHtml(cr.sp, cr.color, '', true)}</div>`;
      } else {
        html += `<div class="cell empty" data-r="${r}" data-c="${col}" data-tip="第${r + 1}行 第${col + 1}列 · 留空/落点，点击登记今天实际杂交出的花"></div>`;
      }
    } else {
      const extra = `${stc.picks ? ' · 已采摘' + stc.picks + '次' : ''}${stateTxt}`;
      const t = tipOf(tok, r, col, extra);
      html += `<div class="cell planted" data-tip="${t}">${chipHtml(cellSp(tok), cellColor(tok), '', true)}</div>`;
    }
  }
  if (board) board.innerHTML = html;

  if (showCmp) {
    let oldHtml = '';
    const oldG = plan.oldGrids[app.activeChunk];
    for (let r = 0; r < 16; r++) for (let col = 0; col < 16; col++) {
      if (!mk[r * 16 + col]) { oldHtml += `<div class="cell blocked"></div>`; continue; }
      const id = app.activeChunk + ':' + r + ':' + col, tok = oldG[r][col];
      const newTok = c.grid[r][col];
      // 旧摆田格子标记：删（旧有→新空）/ 换（旧有新有但不同）/ 增（旧空→新有）
      let mark = '', markTxt = '';
      if (tok !== newTok) {
        if (tok !== '.' && newTok !== '.') { mark = ' old-swap'; markTxt = ' · 本次替换'; }
        else if (tok !== '.') { mark = ' old-del'; markTxt = ' · 本次删除'; }
        else { mark = ' old-add'; markTxt = ' · 本次新增'; }
      }
      if (tok === '.') {
        const t = `第${r + 1}行第${col + 1}列 · 更新前留空${markTxt}`;
        oldHtml += `<div class="cell empty${mark}" data-tip="${t}"></div>`;
      } else {
        const t = tipOf(tok, r, col, markTxt || ' · 保留');
        oldHtml += `<div class="cell planted${mark}" data-tip="${t}">${chipHtml(cellSp(tok), cellColor(tok), '', true)}</div>`;
      }
    }
    if (boardOld) boardOld.innerHTML = oldHtml;
    const cd = plan.chunkDiff ? plan.chunkDiff[app.activeChunk] : {};
    const entries = Object.entries(cd).sort((a, b) => b[1] - a[1]);
    const pills = entries.map(([tok, n]) => {
      const sp = cellSp(tok), col = cellColor(tok);
      return `<span class="diff-pill ${n > 0 ? 'add' : 'del'}">${chipHtml(sp, col, 'sm')}${FLOWER_BOOK[sp].name}${cname(sp, col)} ${n > 0 ? '+' : ''}${n}</span>`;
    }).join('');
    const crCount = Object.values(st.crossResults).filter((x) => x.ci === app.activeChunk).length;
    const crNote = crCount ? `<div class="sub" style="margin-top:6px">本区块已登记 <b>${crCount}</b> 处实际杂交出的花（对比新图不显示，可在「全田地预览」或「收起旧图对比」后查看 / 修改）</div>` : '';
    const cds = $('#chunkDiffSummary');
    if (cds) cds.innerHTML = (entries.length
      ? `<div class="sub" style="margin-bottom:6px"><b>本区块花的变更（更新后 − 更新前）：</b></div><div class="diff-box" style="margin-top:0">${pills}</div>`
      : '<div class="sub">本区块无花变更</div>') + crNote;
  } else {
    if (boardOld) boardOld.innerHTML = '';
    const cds = $('#chunkDiffSummary');
    if (cds) cds.innerHTML = '';
  }

  const cnt = {};
  for (const row of c.grid) for (const tok of row) if (tok !== '.') cnt[tok] = (cnt[tok] || 0) + 1;
  // 花名明细：×本区块摆田株数（括号内 = 该花色当前闲置区株数，取自分区清单的闲置采集区）
  const idleN = new Map((app.zone && app.zone.idle ? app.zone.idle : []).map((r) => [r.k, r.idle || 0]));
  const legend = Object.entries(cnt).sort((a, b) => b[1] - a[1]).map(([tok, n]) => {
    const sp = cellSp(tok), ch = cellColor(tok);
    const iq = idleN.get(tok) || 0;
    return `<span title="×${n} = 本区块摆田株数；括号内 = 该花色当前闲置区株数"><span class="sub" style="margin-right:0">${chipHtml(sp, ch, 'sm')}${FLOWER_BOOK[sp].name}${cname(sp, ch)} ×${n}（${iq}）</span></span>`;
  }).join('');
  const legEl = $('#legend');
  if (legEl) legEl.innerHTML = legend || '<span class="sub">该区块无亲本</span>';

  const byType = {};
  const m = matchPairs(c.grid, new Set());
  for (const pr of m.pairs) {
    if (!pr.rec) continue;
    const k = pr.rec.sp + ':' + pr.rec.key;
    byType[k] = (byType[k] || 0) + 1;
  }
  const rows = Object.entries(byType).sort((a, b) => b[1] - a[1]).map(([k, n]) => {
    const [sp, key] = k.split(':');
    const rec = ALL_RECIPES.find((x) => x.sp === sp && x.key === key);
    if (!rec) return '';
    return `<div class="stat-line"><span>${chipHtml(sp, rec.a, 'sm')}${cname(sp, rec.a)} + ${chipHtml(sp, rec.b, 'sm')}${cname(sp, rec.b)} → ${chipHtml(sp, rec.result, 'sm')}${cname(sp, rec.result)} <span class="depth-tag d${rec.depth}">${DEPTH_NAME[rec.depth]}</span></span><b>${n} 对</b></div>`;
  }).join('');
  const ci = app.activeChunk, capLoad = chunkLoadCap(st, ci), capFlowers = chunkFlowerCap(st, ci), usable = chunkUsableCells(st, ci);
  const mc = mapCellOf(st, ci);
  const totalEst = c.flowers + c.expectedChildren;
  const stats = $('#chunkStats');
  if (stats) {
    stats.innerHTML = `
      <h3>区块 ${ci + 1} 明细</h3>
      <div class="stat-line"><span>区块类型 / 位置</span><b>${(mc.type === 'partial' ? '不完整' : '完整') + ' · 地图 (' + (mc.mr + 1) + ',' + (mc.mc + 1) + ')'}${ci >= st.mapCells.length ? '（未点选，默认占位）' : ''}</b></div>
      <div class="stat-line"><span>花种</span><b>${splist.length ? splist.map((s) => FLOWER_BOOK[s].name).join(' / ') : '—'}</b></div>
      <div class="stat-line"><span>有效配对</span><b>${c.pairs} 对 · 落单 ${m.orphans.length} 朵</b></div>
      <div class="stat-line"><span>亲本负载</span><b>${c.flowers} 朵 · ${c.flowers * LOAD_PER_FLOWER} / ${capLoad}</b></div>
      <div class="stat-line"><span>预计当日新花</span><b>+${c.expectedChildren.toFixed(1)} 朵${plan.keepChildren ? ` · +${Math.round(c.expectedChildren * LOAD_PER_FLOWER)} 负载` : ' · 当日移走，不计负载'}</b></div>
      <div class="stat-line"><span>${plan.keepChildren ? '合计负载（含新花）' : '亲本负载'}</span><b style="color:${plan.keepChildren && totalEst > capFlowers ? 'var(--red)' : 'var(--green)'}">${Math.round((plan.keepChildren ? totalEst : c.flowers) * LOAD_PER_FLOWER)} / ${capLoad}（${(plan.keepChildren ? totalEst : c.flowers).toFixed(1)}/${capFlowers} 朵）</b></div>
      <div class="stat-line"><span>可用格 / 空格（落点）</span><b>${usable} 格可用 · ${Math.max(0, usable - c.flowers)} 格空</b></div>
      <div class="stat-line"><span>隔离方式</span><b>带间空 1 行，组间空 1 列${adjacentPairs(st.mapCells) ? '；相邻区块边界按真实距离参与杂交与落点竞争' : ''}</b></div>
      <div style="margin-top:10px">${rows || '<span class="sub">无配方配对</span>'}</div>`;
  }
  const gt = $('#gridText');
  if (gt) {
    const multi = splist.length > 1;
    gt.value = c.grid.map((r) => r.map((tok) =>
      tok === '.' ? '.' : (multi ? cellSp(tok) + ':' + cellColor(tok) : cellColor(tok))).join(multi ? ' ' : '')).join('\n');
  }
}

/* ------------------------------------------------------------------ *
 * 全田地预览
 * ------------------------------------------------------------------ */

function renderFullField(app) {
  const st = app.state;
  const box = $('#fullField');
  if (!box) return;
  const N = chunkCount(st);
  const positions = Array.from({ length: N }, (_, ci) => ({ ci, pos: mapCellOf(st, ci) }));
  let minMr = 8, minMc = 8, maxMr = 0, maxMc = 0;
  for (const x of positions) {
    minMr = Math.min(minMr, x.pos.mr); maxMr = Math.max(maxMr, x.pos.mr);
    minMc = Math.min(minMc, x.pos.mc); maxMc = Math.max(maxMc, x.pos.mc);
  }
  const bc = (maxMc - minMc + 1) * 16, br = (maxMr - minMr + 1) * 16;
  const scroll = $('#fullFieldScroll');
  const target = Math.min(960, Math.max(480, (scroll && scroll.clientWidth || 900) - 20));
  const cell = app.fullCell > 0 ? app.fullCell : Math.min(24, Math.max(6, Math.floor(target / bc)));
  app.fullCellShown = cell;
  const W = bc * cell, H = br * cell;
  box.style.width = W + 'px'; box.style.height = H + 'px';
  box.style.backgroundImage = 'linear-gradient(to right,rgba(148,163,184,.28) 1px,transparent 1px),linear-gradient(to bottom,rgba(148,163,184,.28) 1px,transparent 1px)';
  box.style.backgroundSize = `${cell}px ${cell}px`;
  let html = '', parentN = 0, newN = 0;
  const cnt = {}, occupied = new Set(positions.map((x) => x.pos.mr + ',' + x.pos.mc));
  for (const { ci, pos } of positions) {
    const ox = (pos.mc - minMc) * 16 * cell, oy = (pos.mr - minMr) * 16 * cell, bs = 16 * cell;
    const g = currentChunkGrid(st, ci);
    html += `<div class="ff-block ${pos.type === 'partial' ? 'partial' : ''}" style="left:${ox}px;top:${oy}px;width:${bs}px;height:${bs}px"></div>`;
    const above = occupied.has((pos.mr - 1) + ',' + pos.mc), below = occupied.has((pos.mr + 1) + ',' + pos.mc), right = occupied.has(pos.mr + ',' + (pos.mc + 1));
    const tagStyle = !above ? `left:${ox + 2}px;top:${oy - 13}px`
      : (!below ? `left:${ox + 2}px;top:${oy + bs + 1}px`
        : (!right ? `left:${ox + bs + 2}px;top:${oy + 2}px` : `left:${ox + 2}px;top:${oy + 2}px`));
    html += `<div class="ff-block-tag ${pos.type === 'partial' ? 'partial' : ''}" data-ci="${ci}" style="${tagStyle}" data-tip="区块 ${ci + 1} · 地图(${pos.mr + 1},${pos.mc + 1}) · 点击查看该区块">#${ci + 1}</div>`;
    if (!g) continue;
    const mk = chunkMask(st, ci);
    for (let r = 0; r < 16; r++) for (let c = 0; c < 16; c++) {
      if (!mk[r * 16 + c]) { html += `<div class="ff-blocked" style="left:${ox + c * cell}px;top:${oy + r * cell}px;width:${cell}px;height:${cell}px"></div>`; continue; }
      const tok = g[r][c];
      if (tok !== '.') {
        const sp = cellSp(tok), col = cellColor(tok);
        parentN++; cnt[tok] = (cnt[tok] || 0) + 1;
        const ft = `${FLOWER_BOOK[sp].name}·${cname(sp, col)}（${DEPTH_NAME[cdepth(sp, col)]}品质）· 区块${ci + 1} 第${r + 1}行第${c + 1}列 · 本株`;
        html += `<div class="ff-cell" style="left:${ox + c * cell}px;top:${oy + r * cell}px;width:${cell}px;height:${cell}px" data-tip="${ft}">${chipHtml(sp, col, '', true)}</div>`;
      }
    }
    for (const cr of Object.values(st.crossResults)) {
      if (cr.ci !== ci || g[cr.r][cr.c] !== '.') continue;
      newN++; const k = ckey(cr.sp, cr.color); cnt[k] = (cnt[k] || 0) + 1;
      const ft = `实际杂交产出 ${FLOWER_BOOK[cr.sp].name}·${cname(cr.sp, cr.color)}（${DEPTH_NAME[cdepth(cr.sp, cr.color)]}品质）×${cr.n}（${cr.state === 'bud' ? '花苞' : '花朵'}）· 区块${ci + 1} 第${cr.r + 1}行第${cr.c + 1}列 · 点击修改或清除`;
      html += `<div class="ff-cell new" data-r="${cr.r}" data-c="${cr.c}" data-ci="${ci}" style="left:${ox + cr.c * cell}px;top:${oy + cr.r * cell}px;width:${cell}px;height:${cell}px" data-tip="${ft}">${chipHtml(cr.sp, cr.color, '', true)}</div>`;
    }
  }
  box.innerHTML = html;
  const sum = $('#fullFieldSummary');
  if (sum) sum.innerHTML = `已选 <b>${st.mapCells.length}</b> / ${N} 块 · 本株 <b>${parentN}</b> 株 · 新杂交花 <b>${newN}</b> 处 · 每格 ${cell}px`;
  const fl = $('#fullLegend');
  if (fl) fl.innerHTML = Object.entries(cnt).sort((a, b) => b[1] - a[1]).map(([k, n]) => {
    const [sp, col] = k.split(':');
    return `<span>${chipHtml(sp, col, 'sm')}${FLOWER_BOOK[sp].name}${cname(sp, col)} ×${n}</span>`;
  }).join('') || '<span class="sub">全田暂无花朵</span>';
  const note = $('#fullFieldNote');
  if (note) note.textContent = `大地图覆盖 ${maxMc - minMc + 1}×${maxMr - minMr + 1} 个区块位（${bc}×${br} 格）；未点选的区块按默认占位显示。本株 = 当前摆放基准中的亲本，新杂交花 = 摆放图空白格登记的实际产出。`;
}

/**
 * 在新窗口 / 新标签页只打开全田地大图（仅图，无工具栏），方便截图。
 * 用 about:blank 继承本页 origin 与样式，把当前渲染好的大图 DOM 原样搬过去。
 */
function openFullFieldWindow() {
  const box = $('#fullField');
  if (!box) return;
  const w = box.offsetWidth || parseInt(box.style.width, 10) || 640;
  const h = box.offsetHeight || parseInt(box.style.height, 10) || 640;
  const link = document.querySelector('link[rel="stylesheet"]');
  const cssHref = link ? link.href : new URL('./assets/app.css', location.href).href;
  const base = document.baseURI || location.href;
  const win = window.open('', '_blank', `width=${Math.min(1920, w + 48)},height=${Math.min(1200, h + 80)}`);
  if (!win) { toast('浏览器拦截了新窗口，请允许弹窗后重试', true); return; }
  const html = `<!DOCTYPE html><html lang="zh-CN"><head><meta charset="utf-8">
<base href="${base}">
<title>全田地预览</title>
<link rel="stylesheet" href="${cssHref}">
<style>
  html,body{margin:0;padding:0;background:#fff}
  body{padding:16px;overflow:auto}
  .full-field{margin:6px}
</style></head><body>${box.outerHTML}</body></html>`;
  win.document.open();
  win.document.write(html);
  win.document.close();
  try { win.focus(); } catch (e) { /* 忽略 */ }
}

/* ------------------------------------------------------------------ *
 * 全田地截图（Canvas → PNG 剪贴板）
 * 图标用 assets/chips.js 的内嵌 data URL，file:// 双击打开也不会污染画布
 * ------------------------------------------------------------------ */

const chipImgCache = new Map();
function loadChipImage(key) {
  if (chipImgCache.has(key)) return chipImgCache.get(key);
  const p = new Promise((resolve) => {
    const src = (typeof window !== 'undefined' && window.FLOWER_CHIPS) ? window.FLOWER_CHIPS[key] : '';
    if (!src || typeof Image === 'undefined') return resolve(null);
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
  });
  chipImgCache.set(key, p);
  return p;
}

/** 按当前缩放把全田地预览画成 Canvas（2x 像素密度）；progress(pct, text) 可选，用于进度提示 */
async function buildFullFieldCanvas(app, progress) {
  const st = app.state;
  const N = chunkCount(st);
  const positions = Array.from({ length: N }, (_, ci) => ({ ci, pos: mapCellOf(st, ci) }));
  let minMr = 8, minMc = 8, maxMr = 0, maxMc = 0;
  for (const x of positions) {
    minMr = Math.min(minMr, x.pos.mr); maxMr = Math.max(maxMr, x.pos.mr);
    minMc = Math.min(minMc, x.pos.mc); maxMc = Math.max(maxMc, x.pos.mc);
  }
  const bc = (maxMc - minMc + 1) * 16, br = (maxMr - minMr + 1) * 16;
  const cell = app.fullCellShown || Math.min(24, Math.max(6, Math.floor(960 / bc)));
  const W = bc * cell, H = br * cell;
  const PAD = 14, SCALE = 2;

  // 预载所需图标
  const keys = new Set();
  for (const { ci } of positions) {
    const g = currentChunkGrid(st, ci);
    if (!g) continue;
    for (const row of g) for (const tok of row) if (tok !== '.') keys.add(tok);
  }
  for (const cr of Object.values(st.crossResults || {})) keys.add(`${cr.sp}:${cr.color}`);
  const imgs = new Map();
  await Promise.all([...keys].map(async (k) => { const img = await loadChipImage(k); if (img) imgs.set(k, img); }));
  if (progress) progress(35, `图标就绪（${imgs.size} 个），绘制 ${positions.length} 个区块…`);

  const canvas = document.createElement('canvas');
  canvas.width = Math.round((W + PAD * 2) * SCALE);
  canvas.height = Math.round((H + PAD * 2) * SCALE);
  const ctx = canvas.getContext('2d');
  ctx.scale(SCALE, SCALE);
  // 底与网格线（与页面 fullFieldScroll / fullField 视觉一致）
  ctx.fillStyle = '#e9edf2';
  ctx.fillRect(0, 0, W + PAD * 2, H + PAD * 2);
  ctx.save();
  ctx.translate(PAD, PAD);
  ctx.strokeStyle = 'rgba(148,163,184,.28)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  for (let x = 0; x <= W; x += cell) { ctx.moveTo(x + 0.5, 0); ctx.lineTo(x + 0.5, H); }
  for (let y = 0; y <= H; y += cell) { ctx.moveTo(0, y + 0.5); ctx.lineTo(W, y + 0.5); }
  ctx.stroke();

  const drawChip = (sp, col, x, y, sz) => {
    const img = imgs.get(`${sp}:${col}`);
    if (img) {
      ctx.save();
      ctx.beginPath();
      ctx.rect(x, y, sz, sz);
      ctx.clip();
      ctx.drawImage(img, x, y, sz, sz);
      ctx.restore();
    } else {
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(x, y, sz, sz);
      ctx.strokeStyle = 'rgba(16,24,40,.15)';
      ctx.lineWidth = 1;
      ctx.strokeRect(x + 0.5, y + 0.5, Math.max(0, sz - 1), Math.max(0, sz - 1));
    }
  };
  const font = (px) => `${px}px "Microsoft YaHei","PingFang SC",system-ui,sans-serif`;
  const drawTag = (text, x, y, bg) => {
    ctx.font = font(9);
    const tw = ctx.measureText(text).width;
    const w = Math.ceil(tw) + 6, h = 11;
    ctx.fillStyle = bg;
    ctx.fillRect(x, y, w, h);
    ctx.fillStyle = '#fff';
    ctx.textBaseline = 'middle';
    ctx.fillText(text, x + 3, y + h / 2 + 0.5);
  };

  const occupied = new Set(positions.map((x) => x.pos.mr + ',' + x.pos.mc));
  const crs = Object.values(st.crossResults || {});
  for (let pi = 0; pi < positions.length; pi++) {
    const { ci, pos } = positions[pi];
    const ox = (pos.mc - minMc) * 16 * cell, oy = (pos.mr - minMr) * 16 * cell, bs = 16 * cell;
    const g = currentChunkGrid(st, ci);
    if (g) {
      const mk = chunkMask(st, ci);
      // 不可用格（遮挡 / 障碍）
      ctx.fillStyle = 'rgba(203,213,225,.75)';
      for (let r = 0; r < 16; r++) for (let c = 0; c < 16; c++) {
        if (!mk[r * 16 + c]) ctx.fillRect(ox + c * cell, oy + r * cell, cell, cell);
      }
      // 亲本花朵
      for (let r = 0; r < 16; r++) for (let c = 0; c < 16; c++) {
        const tok = g[r][c];
        if (tok === '.') continue;
        drawChip(cellSp(tok), cellColor(tok), ox + c * cell, oy + r * cell, cell);
      }
      // 区块边框
      ctx.strokeStyle = '#64748b';
      ctx.lineWidth = 2;
      ctx.strokeRect(ox + 1, oy + 1, bs - 2, bs - 2);
    } else {
      ctx.strokeStyle = '#64748b';
      ctx.lineWidth = 2;
      ctx.strokeRect(ox + 1, oy + 1, bs - 2, bs - 2);
    }
    // 图上登记的新杂交花（绿底 + 新角标）
    for (const cr of crs) {
      if (cr.ci !== ci || !g || g[cr.r][cr.c] !== '.') continue;
      const x = ox + cr.c * cell, y = oy + cr.r * cell;
      ctx.fillStyle = '#dcfce7';
      ctx.fillRect(x, y, cell, cell);
      ctx.strokeStyle = '#16a34a';
      ctx.lineWidth = 1;
      ctx.strokeRect(x + 0.5, y + 0.5, Math.max(0, cell - 1), Math.max(0, cell - 1));
      drawChip(cr.sp, cr.color, x, y, cell);
      ctx.fillStyle = '#16a34a';
      ctx.fillRect(x + cell - 10, y - 3, 11, 11);
      ctx.fillStyle = '#fff';
      ctx.font = font(8);
      ctx.textBaseline = 'middle';
      ctx.fillText('新', x + cell - 8, y + 3);
    }
    // 区块角标 #N（位置逻辑与 renderFullField 一致）
    const above = occupied.has((pos.mr - 1) + ',' + pos.mc);
    const below = occupied.has((pos.mr + 1) + ',' + pos.mc);
    const right = occupied.has(pos.mr + ',' + (pos.mc + 1));
    let tx = ox + 2, ty = oy - 13;
    if (above) ty = oy + bs + 1;
    if (above && below) { ty = oy + 2; tx = ox + 2; }
    if (above && below && !right) { tx = ox + bs + 2; ty = oy + 2; }
    drawTag(`#${ci + 1}`, tx, ty, pos.type === 'partial' ? '#0369a1' : '#344054');
    if (progress) progress(35 + Math.round(27 * (pi + 1) / positions.length), `绘制区块 ${pi + 1}/${positions.length}…`);
  }
  ctx.restore();
  if (progress) progress(64, '布局绘制完成，编码 PNG…');
  return canvas;
}

/* ---- 复制截图：进度浮层 + 按钮禁用防连点 + 分段耗时 ---- */
let ffShotBusy = false;
let ffProgTimer = null;
function ffProgShow(pct, text) {
  const box = $('#ffProg'), bar = $('#ffProgBar'), tx = $('#ffProgText');
  if (box) box.style.display = 'flex';
  if (bar) bar.style.width = Math.max(0, Math.min(100, Number(pct) || 0)) + '%';
  if (tx && text) tx.textContent = text;
}
function ffProgHide() {
  const box = $('#ffProg');
  if (box) box.style.display = 'none';
  if (ffProgTimer) { clearInterval(ffProgTimer); ffProgTimer = null; }
}

/** 复制全田地截图为 PNG 到剪贴板；不支持写图片剪贴板时降级为下载 PNG */
async function copyFullFieldImage(app) {
  if (ffShotBusy) return;
  ffShotBusy = true;
  const btn = $('#fullCopyImg');
  const oldLabel = btn ? btn.textContent : '';
  if (btn) { btn.disabled = true; btn.textContent = '⏳ 复制中…'; btn.title = '正在生成并复制全田截图，请稍候（勿重复点击）'; }
  const now = () => (typeof performance !== 'undefined' && performance.now ? performance.now() : Date.now());
  const t0 = now();
  const elapsed = () => Math.max(0, (now() - t0) / 1000);
  let stepText = '准备绘制…';
  const setStep = (pct, txt) => { if (txt) stepText = txt; ffProgShow(pct, `${stepText}（已用 ${elapsed().toFixed(1)}s）`); };
  const waitPaint = (ms = 30) => new Promise((r) => setTimeout(r, ms));
  setStep(5, '准备绘制…');
  ffProgTimer = setInterval(() => { const tx = $('#ffProgText'); if (tx) tx.textContent = `${stepText}（已用 ${elapsed().toFixed(1)}s）`; }, 100);
  try {
    await waitPaint();
    setStep(10, '预载花朵图标…');
    const canvas = await buildFullFieldCanvas(app, (pct, txt) => setStep(pct, txt));
    setStep(68, '编码 PNG（toBlob）…');
    await waitPaint(10);
    const blob = await new Promise((res) => canvas.toBlob(res, 'image/png'));
    if (!blob) throw new Error('PNG 编码返回空（画布可能过大或内存不足）');
    const tEnc = elapsed();
    const kb = Math.max(1, Math.round(blob.size / 1024));
    setStep(88, '写入剪贴板…');
    await waitPaint(10);
    let clipErr = '';
    try {
      if (!(navigator.clipboard && navigator.clipboard.write && window.ClipboardItem)) throw new Error('浏览器不支持图片剪贴板接口');
      await navigator.clipboard.write([new window.ClipboardItem({ 'image/png': blob })]);
    } catch (e) { clipErr = (e && e.message) ? e.message : String(e); }
    const total = elapsed();
    setStep(100, '完成');
    if (!clipErr) {
      const msg = `已复制全田截图（${canvas.width}×${canvas.height}，${kb} KB，耗时 ${total.toFixed(2)}s）`;
      if (typeof console !== 'undefined' && console.info) console.info('[全田截图]', { total: +total.toFixed(3), generate: +tEnc.toFixed(3), clipboard: +(total - tEnc).toFixed(3), px: `${canvas.width}x${canvas.height}`, kb });
      toast(msg, false, 5200);
      return;
    }
    // 降级：下载 PNG
    let url = '', dlErr = '';
    try {
      url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `全田地预览_${bjFileStamp()}.png`;
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 4000);
    } catch (e2) { dlErr = (e2 && e2.message) ? e2.message : String(e2); }
    if (typeof console !== 'undefined' && console.warn) console.warn('[全田截图] 写剪贴板失败', clipErr);
    toast(dlErr
      ? `写入剪贴板失败（${clipErr}），下载也失败（${dlErr}）；可改用「新页面打开（仅图）」后截图（耗时 ${total.toFixed(2)}s）`
      : `写入剪贴板失败（${clipErr}）：${/not|denied|unsupported|不支持/i.test(clipErr) ? '需在 https 页面并允许剪贴板权限' : '请检查浏览器权限'}；已改为下载 PNG（${kb} KB，耗时 ${total.toFixed(2)}s）`, true, 8000);
  } catch (e) {
    const msg = (e && e.message) ? e.message : String(e);
    if (typeof console !== 'undefined' && console.error) console.error('[全田截图] 失败', e);
    toast(`生成全田截图失败：${msg}（耗时 ${elapsed().toFixed(2)}s）`, true, 8000);
  } finally {
    ffProgHide();
    ffShotBusy = false;
    if (btn) { btn.disabled = false; btn.textContent = oldLabel || '复制截图'; btn.title = '把当前全田地大图复制为 PNG 图片到剪贴板，可直接粘贴'; }
  }
}

function bindBoardEvents(app) {
  const st = app.state;
  const on = (id, ev, fn) => { const el = $('#' + id); if (el) el.addEventListener(ev, fn); };
  const tabs = $('#chunkTabs');
  if (tabs) tabs.addEventListener('click', (e) => {
    const b = e.target.closest('.tab'); if (!b) return;
    app.activeChunk = Number(b.dataset.chunk);
    renderChunks(app);
  });
  on('compareToggle', 'click', () => { app.compareOn = !app.compareOn; renderChunks(app); });
  on('cmpZoomIn', 'click', () => { app.cmpCell = Math.min(32, app.cmpCellShown + 2); renderChunks(app); });
  on('cmpZoomOut', 'click', () => { app.cmpCell = Math.max(8, app.cmpCellShown - 2); renderChunks(app); });
  on('cmpFit', 'click', () => { app.cmpCell = 0; renderChunks(app); });
  on('fullZoomIn', 'click', () => { app.fullCell = Math.min(32, app.fullCellShown + 2); renderFullField(app); });
  on('fullZoomOut', 'click', () => { app.fullCell = Math.max(6, app.fullCellShown - 2); renderFullField(app); });
  on('fullFit', 'click', () => { app.fullCell = 0; renderFullField(app); });
  on('fullOpen', 'click', openFullFieldWindow);
  on('fullCopyImg', 'click', () => { copyFullFieldImage(app); });

  const board = $('#board');
  if (board) board.addEventListener('click', (e) => {
    const el = e.target.closest('.cell.empty[data-r]');
    if (!el) return;
    app.openResultModal(app.activeChunk, Number(el.dataset.r), Number(el.dataset.c));
  });
  const ff = $('#fullField');
  if (ff) ff.addEventListener('click', (e) => {
    const cell = e.target.closest('.ff-cell.new');
    if (cell) { app.openResultModal(Number(cell.dataset.ci), Number(cell.dataset.r), Number(cell.dataset.c)); return; }
    const tag = e.target.closest('.ff-block-tag');
    if (tag) {
      app.activeChunk = Number(tag.dataset.ci);
      renderChunks(app);
      const tab = document.querySelector('#chunkTabs .tab.active');
      if (tab) tab.scrollIntoView({ block: 'nearest', inline: 'center' });
    }
  });
  on('copyGrid', 'click', async () => {
    const gt = $('#gridText');
    if (!gt || !gt.value) { toast('没有可复制的网格', true); return; }
    const ok = await copyText(gt.value);
    toast(ok ? '已复制网格文本' : '复制失败，请手动选择文本', !ok);
  });
  on('printPlan', 'click', () => window.print());
  // 悬浮提示
  const tip = $('#flowerTip');
  const showTip = (e) => {
    const el = e.target.closest('[data-tip]');
    if (!el || !tip) return;
    tip.textContent = el.getAttribute('data-tip') || '';
    tip.style.display = 'block';
    tip.style.left = Math.min(window.innerWidth - 320, e.clientX + 12) + 'px';
    tip.style.top = (e.clientY + 14) + 'px';
  };
  const moveTip = (e) => {
    if (!tip || tip.style.display === 'none') return;
    tip.style.left = Math.min(window.innerWidth - 320, e.clientX + 12) + 'px';
    tip.style.top = (e.clientY + 14) + 'px';
  };
  const hideTip = () => {
    if (tip) tip.style.display = 'none';
  };
  document.addEventListener('mouseover', (e) => {
    if (e.target.closest('#board, #boardOld, #fullField')) showTip(e);
  });
  document.addEventListener('mousemove', (e) => {
    if (e.target.closest('#board, #boardOld, #fullField')) moveTip(e);
  });
  document.addEventListener('mouseout', (e) => {
    if (e.target.closest('#board, #boardOld, #fullField')) hideTip(e);
  });
}

  __def(__exports, "renderMap", () => renderMap);
  __def(__exports, "adjacentPairs", () => adjacentPairs);
  __def(__exports, "bindMapEvents", () => bindMapEvents);
  __def(__exports, "defaultMapPositions", () => defaultMapPositions);
  __def(__exports, "renderKPI", () => renderKPI);
  __def(__exports, "renderChunks", () => renderChunks);
  __def(__exports, "renderFullField", () => renderFullField);
  __def(__exports, "bindBoardEvents", () => bindBoardEvents);
  },
  "js/app/panels.js": function (__exports, __require, __def) {
/**
 * 数据录入与清单面板：库存、手动调整、当日新花、采摘与退化、保留区 / 闲置区、星海采集、金花路线。
 */

const { ALL_RECIPES, CATEGORY, COLOR_TIER, DEPTH_NAME, FLOWER_BOOK, ISLAND_DB, LOAD_PER_FLOWER, MAX_FLOWERS, PICK_LIMIT, SP_MAP, SPECIES_ORDER, TIER_NAME, TIER_SHORT, ZONE_NAME, cdepth, ckey, cname, degradedToken, cellSp, cellColor } = __require("js/core/data.js");
const { getCellState, getInvPick, invBuds, todayNewMap } = __require("js/core/state.js");
const { addAdjustment, addTodayEntry, addDegenerate, addIslandLog, computeIslandPlan, computeRoutes, degStateLabel, markAllIdlePicked, recordInvPick, recordPick, markDegraded, removeDegEntry, removeIslandLog, removeTodayEntry, setInvValue, undoAdjustment, undoAllAdjustments, setCellPick, clearAllBuds, replaceInventoryFromScan, inventoryToScan } = __require("js/core/actions.js");
const { bjFileStamp } = __require("js/core/time.js");
const { $, esc, chipHtml, catBadge, colorOptions, toast, copyText, downloadText } = __require("js/app/dom.js");

/* ------------------------------------------------------------------ *
 * 库存表
 * ------------------------------------------------------------------ */

function renderInventory(app) {
  const st = app.state;
  const el = $('#invTable');
  if (!el) return;
  const added = todayNewMap(st);
  const shown = st.invLocked && st.baseInv ? st.baseInv : st.inv;
  let html = '<thead><tr><th>花种（按获取方式分组）</th>';
  for (let d = 0; d <= 3; d++) html += `<th>${DEPTH_NAME[d]}品质</th>`;
  html += '</tr></thead><tbody>';
  for (const [cat, info] of Object.entries(CATEGORY)) {
    html += `<tr class="cat-row"><td colspan="5">${esc(info.label)}（${info.species.length} 种）${cat === 'permanent' ? ' · 白品质默认 ∞' : cat === 'season' ? ' · 季节结束前请撩够亲本' : ' · 全部花色手填'}</td></tr>`;
    for (const sid of info.species) {
      const sp = SP_MAP[sid];
      html += `<tr><td>${chipHtml(sid, Object.keys(sp.colors)[0], 'sm')} <b>${esc(sp.name)}</b> ${catBadge(sid, true)}</td>`;
      for (let d = 0; d <= 3; d++) {
        const cols = Object.entries(sp.colors).filter(([, v]) => v[3] === d);
        if (!cols.length) { html += '<td class="sub">—</td>'; continue; }
        html += '<td>' + cols.map(([c, v]) => {
          const free = PERMANENT_HAS(sid) && d === 0;
          const k = ckey(sid, c);
          const add = added[k] || 0, buds = invBuds(st, k), cur = st.inv[k] ?? 0;
          const diff = st.invLocked && st.baseInv ? cur - (st.baseInv[k] ?? 0) : 0;
          const tags = `${add ? `<span class="added-tag" title="其中当日新出 +${add}">+${add}</span>` : ''}${buds ? `<span class="bud-tag" title="其中花苞 ${buds} 株，花苞同样可参与杂交">苞${buds}</span>` : ''}${diff && !add ? `<span class="cur-tag" title="当前实际库存 ${cur}，初始 ${st.baseInv[k] ?? 0}">现${cur}</span>` : ''}`;
          return `<span class="inv-cell" title="${esc(sp.name)}·${esc(v[0])}${st.invLocked ? '（初始库存已锁定）' : ''}">${chipHtml(sid, c)}
            ${free ? '<span class="inf">∞</span>' : `<input type="number" min="0" step="1" value="${shown[k] || 0}" data-key="${k}" ${st.invLocked ? 'disabled' : ''} aria-label="${esc(sp.name)}${esc(v[0])}">`}
            <span class="sub" style="min-width:26px">${esc(v[0])}</span>${tags}</span>`;
        }).join('<br>') + '</td>';
      }
      html += '</tr>';
    }
  }
  el.innerHTML = html + '</tbody>';

  const lb = $('#invLockBadge'), lk = $('#lockInv');
  if (lb) { lb.textContent = st.invLocked ? '已锁定 · 初始库存只读' : '未锁定 · 填好后请锁定'; lb.className = 'badge ' + (st.invLocked ? 'ok' : 'warn'); }
  if (lk) { lk.textContent = st.invLocked ? '已锁定 · 点击解锁' : '锁定初始库存'; lk.classList.toggle('locked', st.invLocked); }
  const sm = $('#sample'), cl = $('#clearInv');
  if (sm) sm.disabled = st.invLocked;
  if (cl) cl.disabled = st.invLocked;
  updateInvSummary(app);
}

function PERMANENT_HAS(sid) {
  return CATEGORY.permanent.species.includes(sid);
}

function updateInvSummary(app) {
  const st = app.state;
  const el = $('#invSummary');
  if (!el) return;
  let manual = 0, kinds = 0, buds = 0;
  for (const [k, v] of Object.entries(st.inv)) if (v !== Infinity && v > 0) { manual += v; kinds++; buds += invBuds(st, k); }
  const tn = todayNewMap(st);
  const tnKinds = Object.keys(tn).length, tnTotal = Object.values(tn).reduce((a, b) => a + b, 0);
  el.innerHTML = `当前库存 <b>${kinds}</b> 种花色、共 <b>${manual}</b> 株（其中当日新花 <b>${tnTotal}</b> 株 / ${tnKinds} 种，<b>花苞 ${buds}</b> 株仍可参与杂交）；${CATEGORY.permanent.species.length} 种常驻花的白品质按 ∞ 计。${st.invLocked ? '初始库存已锁定，后续增减请走「手动调整库存」；' : '填好后点「锁定初始库存」固定基线；'}花苞与开放花朵都可参与杂交，浇水是必要条件。`;
}

/* ------------------------------------------------------------------ *
 * 手动调整
 * ------------------------------------------------------------------ */

function renderAdjust(app) {
  const st = app.state;
  const box = $('#adjEntries');
  if (!box) return;
  if (!st.manualEntries.length) box.innerHTML = '<span class="sub">暂无手动调整</span>';
  else {
    box.innerHTML = st.manualEntries.map((e, i) => `<span class="entry">${chipHtml(e.sp, e.c, 'sm')}
      <b>${esc(FLOWER_BOOK[e.sp].name)}·${esc(cname(e.sp, e.c))}</b>
      ${e.delta > 0 ? '＋' : '−'}${Math.abs(e.applied === undefined ? e.delta : e.applied)} 株
      <span class="badge ${e.state === 'bud' ? 'p' : 'ok'}" style="padding:1px 6px;font-size:10px">${e.state === 'bud' ? '花苞' : '花朵'}</span>
      <button data-adj-undo="${i}" title="撤销这条调整">×</button></span>`).join('');
  }
  const sum = $('#adjSummary');
  if (sum) {
    const buds = Object.keys(st.inv).reduce((s, k) => s + invBuds(st, k), 0);
    sum.innerHTML = `当前库存花苞 <b>${buds}</b> 株（花苞同样可参与杂交，点「推进到次日」恢复为开放花朵）；手动调整记录 <b>${st.manualEntries.length}</b> 条，点 × 可逐条撤销。`;
  }
}

/* ------------------------------------------------------------------ *
 * 退化登记条目
 * ------------------------------------------------------------------ */

function renderDegEntries(app) {
  const st = app.state;
  const box = $('#degEntries');
  const entries = st.degenEntries || [];
  if (box) {
    if (!entries.length) box.innerHTML = '<span class="sub">尚未录入退化</span>';
    else {
      box.innerHTML = entries.map((e, i) => `<span class="entry">${chipHtml(e.sp, e.from, 'sm')}
        <b>${esc(FLOWER_BOOK[e.sp].name)}·${esc(cname(e.sp, e.from))}</b>（${esc(degStateLabel(e.fromState))}）
        → ${chipHtml(e.sp, e.to, 'sm')}<b>${esc(FLOWER_BOOK[e.sp].name)}·${esc(cname(e.sp, e.to))}</b>（${esc(degStateLabel(e.toState))}）
        ×${e.applied || e.n}${(e.replaced && e.replaced.length) ? ` <span class="badge ok" style="padding:1px 6px;font-size:10px">田里换 ${e.replaced.length} 株</span>` : ''}
        <button data-i="${i}" title="撤销这条退化登记">×</button></span>`).join('');
    }
  }
  const n = entries.reduce((s, e) => s + (e.applied || e.n), 0);
  const note = $('#degNote');
  if (note && !note.dataset.custom) {
    note.innerHTML = n
      ? `本次登记 <b>${n}</b> 株退化，已同步库存（摆放未重算，点「按最少改动更新摆放」后生效）；点条目右侧 × 可撤销。`
      : '尚未登记退化：花田里蓝 7 / 紫 6 / 金 5 次采满后会退化为同品种白品质；可在这里按条登记（也可在下方按格登记表点「标记退化」）。';
  }
}

/* ------------------------------------------------------------------ *
 * 当日新花
 * ------------------------------------------------------------------ */

function renderToday(app) {
  const st = app.state;
  const box = $('#todayEntries');
  if (box) {
    if (!st.todayEntries.length) box.innerHTML = '<span class="sub">尚未录入当日新花</span>';
    else {
      box.innerHTML = st.todayEntries.map((e, i) => `<span class="entry">${chipHtml(e.sp, e.c, 'sm')}
        <b>${esc(FLOWER_BOOK[e.sp].name)}·${esc(cname(e.sp, e.c))}</b><span class="depth-tag d${cdepth(e.sp, e.c)}">${DEPTH_NAME[cdepth(e.sp, e.c)]}</span>
        ×${e.n} <span class="badge ${e.state === 'bud' ? 'p' : 'ok'}" style="padding:1px 6px;font-size:10px">${e.state === 'bud' ? '花苞（仍可参与杂交）' : '花朵'}</span>
        ${e.cell ? `<span class="badge" style="padding:1px 6px;font-size:10px;background:#dcfce7;color:#166534">图上登记 · 区块${e.cell.ci + 1} (${e.cell.r + 1},${e.cell.c + 1})</span>` : ''}
        <button data-today-undo="${i}" title="撤销这条录入">×</button></span>`).join('');
    }
  }
  // 当日新花按品质（金 / 紫 / 蓝 / 白）分档统计
  const stats = $('#todayStats');
  if (stats) {
    const cnt = [0, 0, 0, 0];
    for (const e of st.todayEntries) cnt[cdepth(e.sp, e.c)] += e.n;
    const total = cnt.reduce((a, b) => a + b, 0);
    stats.innerHTML = `<span class="sub">当日新花共 <b>${total}</b> 株：</span>`
      + `<span class="badge g">金 ${cnt[3]}</span>`
      + `<span class="badge p">紫 ${cnt[2]}</span>`
      + `<span class="badge b">蓝 ${cnt[1]}</span>`
      + `<span class="badge">白 ${cnt[0]}</span>`;
  }
  const tn = todayNewMap(st), buds = st.todayEntries.filter((e) => e.state === 'bud').reduce((a, e) => a + e.n, 0);
  const note = $('#todayNote');
  if (note) {
    note.innerHTML = st.todayEntries.length
      ? `本次录入 <b>${Object.values(tn).reduce((a, b) => a + b, 0)}</b> 株新花（其中花苞 <b>${buds}</b> 株）。当日新花不参与<b>当天</b>结算，从次日起可用（花苞形态也能参与杂交）；已计入库存（摆放未重算，点「按最少改动更新摆放」后生效）；若因区块不足或负载已满无法全部摆入会明确提示。`
      : `结算后把今天新杂交出的花录进来即可（默认按<b>花苞</b>录入，花苞同样可参与杂交；也可改选花朵）；也可以直接点击 16×16 摆放图上的浅灰空格登记，自动同步到这里。没有新花时，也可以直接点「按最少改动更新摆放」按当前库存微调；或「保存当前摆放为基准」把今天实际摆法存下来，明天继续承接。`;
  }
  applyTodayEditor(app);
  renderDiff(app);
}

function applyTodayEditor(app) {
  const st = app.state;
  const box = $('#todayEditor'), btn = $('#todayEditorToggle'), sum = $('#todayEditorSummary');
  if (!box) return;
  const n = st.todayEntries.reduce((a, e) => a + e.n, 0), spots = Object.keys(st.crossResults).length;
  box.style.display = st.todayEditorCollapsed ? 'none' : 'block';
  if (btn) btn.textContent = st.todayEditorCollapsed ? '展开新花录入' : '收起新花录入';
  if (sum) {
    sum.textContent = st.todayEditorCollapsed
      ? `已收起（当日新花 ${n} 株${spots ? `，图上登记 ${spots} 处` : ''}）· 点「展开」可继续修改`
      : `已登记当日新花 ${n} 株${spots ? `，其中摆放图登记 ${spots} 处` : ''}`;
  }
}

const ZONE_LABEL = { field: '杂交田', keep: '保留区', idle: '闲置区', trim: '库存修正（原摆田超库存）' };

/** 区域调整 / 闲置库存变化明细的 HTML（mode='all' 为完全重算的转入+转出变化） */
function zoneChangeInner(changes, mode) {
  const all = mode === 'all';
  if (!Array.isArray(changes) || !changes.length) {
    return all
      ? '<span class="sub">闲置库存变化：无（旧/新闲置区没有变化）</span>'
      : '<span class="sub">区域调整：无（没有从闲置区转出的花）</span>';
  }
  const pills = changes.map((z) => {
    const mv = z.moves.map((m) => `${ZONE_LABEL[m.from]} → ${ZONE_LABEL[m.to]} ×${m.n}`).join('，');
    const idleTxt = all && z.before && z.after ? `闲置 ${z.before.idle || 0} → ${z.after.idle || 0}｜` : '';
    return `<span class="diff-pill edit">${chipHtml(z.sp, z.c, 'sm')}${esc(z.name)}·${esc(z.cname)}：${idleTxt}${esc(mv)}</span>`;
  }).join('');
  return `<b>${all ? '闲置库存变化' : '区域调整 · 闲置区转出'}（${changes.length} 种）：</b>${pills}`;
}

function renderDiff(app) {
  const st = app.state;
  const box = $('#diffBox'), info = $('#baselineInfo');
  const d = st.diffInfo;
  const zoneMode = d && d.idleMode === 'all' ? 'all' : 'out';
  const zoneHtml = d ? `<div style="margin-top:8px;line-height:2">${zoneChangeInner(d.zoneChanges, zoneMode)}</div>` : '';
  if (box) {
    if (!d) {
      box.innerHTML = '<span class="diff-pill">当前为全新生成方案（尚无改动对照）</span>';
    } else if (d.mode === 'fresh') {
      box.innerHTML = `
        <span class="diff-pill edit">完全重排 · 改动 <b>${d.changedCount}</b> 格</span>
        <span class="diff-pill add">新增 <b>${d.addedCount}</b> 朵</span>
        <span class="diff-pill del">移除 <b>${d.removedCount}</b> 朵</span>
        <span class="diff-pill">原地保留 <b>${d.kept}</b> 格</span>
        ${zoneHtml}`;
    } else {
      const unmetN = Object.values(d.unmet || {}).reduce((a, b) => a + b, 0);
      box.innerHTML = `
        <span class="diff-pill edit">最少改动 <b>${d.changedCount}</b> 格</span>
        <span class="diff-pill add">新增 <b>${d.addedCount}</b> 朵</span>
        <span class="diff-pill del">移除 <b>${d.removedCount}</b> 朵</span>
        <span class="diff-pill">原地保留 <b>${d.kept}</b> 格</span>
        <span class="diff-pill">完全重排需改 <b>${d.freshChangedCount}</b> 格，本次少动 <b>${Math.max(0, d.freshChangedCount - d.changedCount)}</b> 格</span>
        ${unmetN ? `<span class="diff-pill del">有 ${unmetN} 对未排入：区块数或亲本负载不足</span>` : ''}
        ${zoneHtml}`;
    }
  }
  // 其他面板（今日摆田 KPI 区、采摘与退化）也同步显示最近一次区域调整
  const shared = d
    ? `<div style="line-height:2"><span class="sub">${d.mode === 'fresh' ? '最近一次「完全重算」的闲置库存变化：' : '最近一次「最少改动更新 / 推进次日」的区域调整：'}</span> ${zoneChangeInner(d.zoneChanges, zoneMode)}</div>`
    : '<span class="sub">尚无「最少改动更新」记录；点「最少改动更新」或「推进次日」后，这里会列出哪些花在 杂交田 / 保留区 / 闲置区 之间调整（如「闲置区 → 杂交田」）。</span>';
  const bz = $('#boardZoneBox'), pz = $('#pickZoneBox');
  if (bz) bz.innerHTML = shared;
  if (pz) pz.innerHTML = shared;
  if (info) info.textContent = st.baseline ? '基准已同步为本次摆放，明天可继续承接新花' : '暂无摆放基准';
}

/* ------------------------------------------------------------------ *
 * 采摘与退化
 * ------------------------------------------------------------------ */

function collectPickRows(st) {
  const grids = st.baseline || [];
  const rows = [];
  grids.forEach((g, ci) => {
    for (let r = 0; r < 16; r++) for (let c = 0; c < 16; c++) {
      const tok = g[r][c]; if (tok === '.') continue;
      const stc = getCellState(st, ci, r, c), sp = cellSp(tok), col = cellColor(tok), depth = cdepth(sp, col);
      if (depth === 0 && !stc.degraded && !stc.picks && !stc.bud && !stc.pickedToday) continue;
      rows.push({ ci, r, c, tok, sp, col, depth, limit: PICK_LIMIT[depth] || 0, st: stc });
    }
  });
  return rows;
}

function invPickKeys(st) {
  const tn = todayNewMap(st);
  return Object.keys(FLOWER_BOOK).flatMap((sp) => Object.keys(FLOWER_BOOK[sp].colors)
    .filter((c) => cdepth(sp, c) > 0)
    .map((c) => ckey(sp, c)))
    .filter((k) => {
      const ip = getInvPick(st, k);
      return (st.inv[k] || 0) > 0 || tn[k] || ip.picks || ip.buds || ip.pickedToday || ip.degraded;
    });
}

function renderPick(app) {
  const st = app.state;
  const rows = collectPickRows(st);
  const pickable = rows.filter((x) => x.limit > 0 && !x.st.bud && !x.st.pickedToday && x.st.picks < x.limit);
  const budRows = rows.filter((x) => x.st.bud), pickedRows = rows.filter((x) => x.st.pickedToday);
  const degraded = rows.filter((x) => x.st.degraded);
  const byDepth = [1, 2, 3].map((d) => pickable.filter((x) => x.depth === d).length);
  const near = pickable.filter((x) => x.st.picks === x.limit - 1).length;
  const keys = invPickKeys(st), used = app.used();
  const keepKeys = new Set(app.zone.keep.map((r) => r.k));
  let invCanPick = 0, invBudsN = 0, invDeg = 0, invNear = 0, keepQty = 0;
  for (const k of keys) {
    const [sp, c] = k.split(':'), d = cdepth(sp, c), lim = PICK_LIMIT[d], ip = getInvPick(st, k), qty = st.inv[k] || 0;
    const rest = Math.max(0, qty - (used[k] || 0));
    if (keepKeys.has(k)) { if (lim > 0) keepQty += rest; continue; }
    const free = Math.max(0, rest - (ip.buds || 0));
    if (free > 0 && ip.picks < lim) { invCanPick += free; byDepth[d - 1] += free; if (ip.picks === lim - 1) invNear += free; }
    invBudsN += ip.buds || 0; invDeg += ip.degraded || 0;
  }
  const ps = $('#pickSummary');
  if (ps) {
    ps.innerHTML = `
      <span class="diff-pill add">今日可采摘 <b>${pickable.length + invCanPick}</b> 株（摆放中 ${pickable.length} + 闲置采集区 ${invCanPick}；蓝 ${byDepth[0]} / 紫 ${byDepth[1]} / 金 ${byDepth[2]}）</span>
      ${keepQty ? `<span class="diff-pill keep">🔒 链路保留区不采 <b>${keepQty}</b> 株</span>` : ''}
      ${near + invNear ? `<span class="diff-pill edit">再摘 1 次即退化 <b>${near + invNear}</b> 株</span>` : ''}
      <span class="diff-pill">花苞 <b>${budRows.length + invBudsN}</b> 株（含今日已摘，仍可参与杂交）</span>
      <span class="diff-pill">今日已摘 <b>${pickedRows.length}</b> 株（现已变花苞，明日开花）</span>
      <span class="diff-pill del">已退化 <b>${degraded.length + invDeg}</b> 株</span>`;
  }
  renderInvPickTable(app);
  const tbl = $('#pickTable');
  if (!tbl) return;
  if (!rows.length) {
    tbl.innerHTML = '<tbody><tr><td class="sub" style="padding:14px">当前摆放中还没有蓝/紫/金品质花，或尚未登记采摘状态。录入当日新花或重新生成方案后会自动列出。</td></tr></tbody>';
    return;
  }
  let html = '<thead><tr><th>位置</th><th>花</th><th>品质</th><th>累计采摘</th><th>还可摘</th><th>状态</th><th>操作</th></tr></thead><tbody>';
  rows.sort((a, b) => (a.ci - b.ci) || (b.depth - a.depth) || (a.r - b.r) || (a.c - b.c));
  for (const x of rows) {
    const stc = x.st, posTxt = `区块${x.ci + 1} · ${x.r + 1}行${x.c + 1}列`;
    const canPick = x.limit > 0 && !stc.bud && !stc.pickedToday && stc.picks < x.limit;
    const stateVal = stc.pickedToday ? 'picked' : stc.bud ? 'bud' : 'flower';
    const statusTxt = stc.degraded ? '<span class="badge">已退化白品质</span>'
      : stc.pickedToday ? '<span class="badge t">今日已摘 · 现为花苞，明日开花</span>'
        : stc.bud ? '<span class="badge p">花苞 · 明日开花（仍可参与杂交）</span>'
          : x.limit === 0 ? '<span class="badge">白品质 · 不可采摘</span>'
            : stc.picks >= x.limit ? '<span class="badge warn">已达上限（请标记退化）</span>'
              : stc.picks === x.limit - 1 ? '<span class="badge g">再摘 1 次即退化</span>'
                : '<span class="badge ok">可采摘</span>';
    html += `<tr>
      <td class="row-num">${posTxt}</td>
      <td>${chipHtml(x.sp, x.col, 'sm')} ${esc(FLOWER_BOOK[x.sp].name)}·${esc(cname(x.sp, x.col))}</td>
      <td><span class="depth-tag d${x.depth}">${DEPTH_NAME[x.depth]}</span></td>
      <td><input type="number" min="0" max="${x.limit || 99}" step="1" value="${stc.picks}" data-picks="${x.ci}:${x.r}:${x.c}" aria-label="累计采摘次数"></td>
      <td>${x.limit ? Math.max(0, x.limit - stc.picks) + ' / ' + x.limit : '—'}</td>
      <td><select data-state="${x.ci}:${x.r}:${x.c}">
        <option value="flower" ${stateVal === 'flower' ? 'selected' : ''}>花朵</option>
        <option value="bud" ${stateVal === 'bud' ? 'selected' : ''}>花苞（明日开花，仍可参与杂交）</option>
        <option value="picked" ${stateVal === 'picked' ? 'selected' : ''}>今日已摘（现为花苞，明日开花）</option>
      </select><br>${statusTxt}</td>
      <td><div class="row" style="gap:4px">
        <button class="btn sm" data-pick="${x.ci}:${x.r}:${x.c}" ${canPick ? '' : 'disabled'}>记录今日采摘</button>
        ${x.limit ? `<button class="btn sm" data-degrade="${x.ci}:${x.r}:${x.c}" ${stc.degraded ? 'disabled' : ''}>标记退化</button>` : ''}
        <button class="btn sm" data-reset="${x.ci}:${x.r}:${x.c}" title="重置为 0 次 · 花朵">重置</button>
      </div></td></tr>`;
  }
  tbl.innerHTML = html + '</tbody>';
  const dgTxt = degraded.length ? degraded.map((x) => `${chipHtml(x.sp, x.col, 'sm')}${esc(FLOWER_BOOK[x.sp].name)}·${esc(cname(x.sp, x.col))}（区块${x.ci + 1} ${x.r + 1}行${x.c + 1}列）`).join('、') : '暂无';
  const foot = $('#pickFoot');
  if (foot) foot.innerHTML = `<b>已退化为同品种白品质花：</b>${dgTxt}<br>
    <b>口径：</b>蓝 7 / 紫 6 / 金 5 次采摘后退化；刚摘完的花<b>当场变花苞，次日恢复开放花朵</b>，花苞仍可参与杂交。花苞占格且计入 75 负载。防退化要靠<b>不采</b>（见「链路保留区」）。采摘记录随方案 JSON 一起导出。`;
}

function renderInvPickTable(app) {
  const st = app.state;
  const tbl = $('#invPickTable');
  if (!tbl) return;
  const keys = invPickKeys(st);
  if (!keys.length) { tbl.innerHTML = '<tbody><tr><td class="sub" style="padding:12px">暂无蓝/紫/金品质库存花</td></tr></tbody>'; return; }
  let html = '<thead><tr><th>花材</th><th>品质</th><th>库存</th><th>累计采摘</th><th>还可摘</th><th>花苞株数</th><th>今日已摘</th><th>已退化株数</th><th>操作</th></tr></thead><tbody>';
  const order = { 3: 0, 2: 1, 1: 2 };
  keys.sort((a, b) => {
    const [sa, ca] = a.split(':'), [sb, cb] = b.split(':');
    return order[cdepth(sa, ca)] - order[cdepth(sb, cb)] || a.localeCompare(b);
  });
  for (const k of keys) {
    const [sp, c] = k.split(':'), d = cdepth(sp, c), lim = PICK_LIMIT[d], ip = getInvPick(st, k);
    const qty = st.inv[k] || 0;
    const canPick = qty > 0 && ip.picks < lim;
    html += `<tr>
      <td>${chipHtml(sp, c, 'sm')} ${esc(FLOWER_BOOK[sp].name)}·${esc(cname(sp, c))}</td>
      <td><span class="depth-tag d${d}">${DEPTH_NAME[d]}</span></td>
      <td>${qty === Infinity ? '∞' : qty}</td>
      <td><input type="number" min="0" max="${lim}" step="1" value="${ip.picks}" data-ipicks="${k}" aria-label="累计采摘"></td>
      <td>${Math.max(0, lim - ip.picks)} / ${lim}</td>
      <td><input type="number" min="0" max="${qty}" step="1" value="${ip.buds || 0}" data-ibuds="${k}" aria-label="花苞株数"></td>
      <td>${ip.pickedToday || 0}</td>
      <td><input type="number" min="0" step="1" value="${ip.degraded || 0}" data-ideg="${k}" aria-label="已退化株数"></td>
      <td><button class="btn sm" data-ipick="${k}" ${canPick ? '' : 'disabled'}>记录今日采摘 1 株</button></td></tr>`;
  }
  tbl.innerHTML = html + '</tbody>';
}

/* ------------------------------------------------------------------ *
 * 链路保留区 / 闲置采集区
 * ------------------------------------------------------------------ */

function renderKeepIdle(app) {
  const st = app.state;
  const { keep, idle } = app.zone;
  const used = app.used();

  const ks = $('#keepSummary');
  if (ks) {
    const total = keep.reduce((s, r) => s + r.idle, 0);
    const byDepth = [1, 2, 3].map((d) => keep.filter((r) => r.d === d).reduce((s, r) => s + r.idle, 0));
    const white = keep.filter((r) => r.d === 0).reduce((s, r) => s + r.idle, 0);
    const blocks = Math.ceil(total / MAX_FLOWERS);
    ks.innerHTML = `
      <span class="diff-pill keep">🔒 链路保留 · 不采防退化 <b>${total}</b> 株（${white ? `白 ${white} / ` : ''}蓝 ${byDepth[0]} / 紫 ${byDepth[1]} / 金 ${byDepth[2]}）</span>
      <span class="diff-pill">${total * LOAD_PER_FLOWER} 负载 · 需 <b>${blocks}</b> 块独立区块（每块 ≤${MAX_FLOWERS} 朵）</span>
      <span class="diff-pill edit">采满即退化：蓝 7 / 紫 6 / 金 5 次 → 同品种白品质，金花链需重育</span>`;
  }
  const kt = $('#keepTable');
  if (kt) {
    if (!keep.length) kt.innerHTML = '<tbody><tr><td class="sub" style="padding:14px">没有需要保留的链路花：未摆入方案的花色均不在金花链路上（或已被手动划到闲置采集区）。</td></tr></tbody>';
    else {
      let html = '<thead><tr><th>花材（保留株数）</th><th>品质</th><th class="num">库存 / 方案 / 保留</th><th>可通往金花</th><th>保留原因（缺配对 / 备用）</th><th>单株可采 / 已采 / 还可摘</th><th>误采退化后果</th><th>分区</th></tr></thead><tbody>';
      for (const r of keep) {
        const dg = degradedToken(r.sp), dgName = FLOWER_BOOK[dg.split(':')[0]].name + '·' + cname(dg.split(':')[0], dg.split(':')[1]);
        const gap = r.missing.map((m) => `缺 ${chipHtml(r.sp, m.other, 'sm')}${esc(cname(r.sp, m.other))}${m.need > 1 ? ' ×' + m.need : ''} → ${chipHtml(r.sp, m.result, 'sm')}${esc(cname(r.sp, m.result))}`).join('<br>')
          || (r.recs.length ? `配对已齐 · 备用<br><span class="sub">${r.recs.map((x) => `${x.a}+${x.b}→${esc(cname(r.sp, x.result))}`).join('、')}</span>` : '');
        html += `<tr class="keep-row">
          <td>${chipHtml(r.sp, r.c, 'sm')} <b>${esc(FLOWER_BOOK[r.sp].name)}·${esc(r.label)}</b> ${catBadge(r.sp, true)}</td>
          <td><span class="depth-tag d${r.d}">${DEPTH_NAME[r.d]}</span></td>
          <td class="num">${r.qty} / ${r.inField} / <b>${r.idle}</b> 株 · ${r.idle * LOAD_PER_FLOWER} 负载</td>
          <td>${r.targets.length ? r.targets.map((t) => `${chipHtml(r.sp, colorCodeByCname(r.sp, t), 'sm')}${esc(t)}`).join('、') : '—'}</td>
          <td>${gap || '手动保留'}${r.manual === 'keep' ? ' <span class="badge p" style="padding:1px 6px;font-size:10px">手动</span>' : ''}</td>
          <td>${r.lim > 0 ? `${r.lim} 次 / <input type="number" min="0" max="${r.lim}" step="1" value="${r.ip.picks || 0}" data-keeppicks="${r.k}" style="width:48px;padding:2px 4px;font-size:12px;text-align:right" aria-label="已采次数"> 次 / <b>${r.leftPer}</b> 次` : '<span class="sub">白品质基础色 · 不可采</span>'}</td>
          <td>${r.lim > 0 ? `${chipHtml(dg.split(':')[0], dg.split(':')[1], 'sm')} ${esc(dgName)} ×${r.idle}（链路断）` : '—'}</td>
          <td><button class="btn sm" data-zoneidle="${r.k}" title="移到闲置采集区，可随意采">改闲置</button></td></tr>`;
      }
      kt.innerHTML = html + '</tbody>';
    }
  }
  const kf = $('#keepFoot');
  if (kf) {
    const total = keep.reduce((s, r) => s + r.idle, 0);
    const blocks = Math.ceil(total / MAX_FLOWERS);
    kf.textContent = `前 ${Math.min(MAX_FLOWERS, total)} 株可放 1 块保留区${total > MAX_FLOWERS ? `，超出部分需再占 ${blocks - 1} 块` : ''}；田位/负载或配对腾出后点「按最少改动更新摆放」，这些花会自动调回杂交田。`;
  }

  const is = $('#idleSummary');
  if (is) {
    const colored = idle.filter((r) => r.lim > 0);
    const total = idle.reduce((s, r) => s + r.idle, 0);
    const byDepth = [1, 2, 3].map((d) => colored.filter((r) => r.d === d).reduce((s, r) => s + r.idle, 0));
    const white = idle.filter((r) => r.d === 0).reduce((s, r) => s + r.idle, 0);
    const picks = colored.reduce((s, r) => s + r.totalPicks, 0);
    const enabled = idle.reduce((s, r) => s + r.enabled, 0);
    const blocks = Math.ceil(total / MAX_FLOWERS);
    is.innerHTML = `
      ${enabled ? `<span class="diff-pill edit">⚠ 今日不采 · 调去当杂交搭档 <b>${enabled}</b> 株</span>` : ''}
      <span class="diff-pill add">可随意采 <b>${colored.reduce((s, r) => s + r.harvest, 0)}</b> 株（蓝 ${byDepth[0]} / 紫 ${byDepth[1]} / 金 ${byDepth[2]}）</span>
      <span class="diff-pill edit">累计可采摘 <b>${picks}</b> 次</span>
      <span class="diff-pill">白品质闲置 <b>${white}</b> 株（不可采）</span>
      <span class="diff-pill">合计闲置 <b>${total}</b> 株 · ${total * LOAD_PER_FLOWER} 负载 · 需 <b>${blocks}</b> 块采集区（每块 ≤${MAX_FLOWERS} 朵）</span>`;
  }
  const alertEl = $('#idleAlert');
  if (alertEl) {
    const rows = idle.filter((r) => r.enabled > 0);
    const total = rows.reduce((s, r) => s + r.enabled, 0);
    if (!total) { alertEl.style.display = 'none'; alertEl.innerHTML = ''; }
    else {
      const reasonMap = {};
      for (const a of (st.idleAlertsGlobal || [])) reasonMap[ckey(a.sp, a.c)] = a.reason || '新挖 / 新杂交花材需要此花色作搭档';
      alertEl.style.display = 'block';
      alertEl.innerHTML = `<b>⚠ 今日暂停采集（调去当杂交搭档）：共 ${total} 株</b><br>` +
        rows.map((r) => `${chipHtml(r.sp, r.c, 'sm')}${esc(FLOWER_BOOK[r.sp].name)}·${esc(r.label)} <b>${r.enabled}</b> 株（闲置 ${r.idle} 株中暂停采集，其余 ${r.harvest} 株照常采）${reasonMap[r.k] ? `<span class="sub"> · ${esc(reasonMap[r.k])}</span>` : ''}`).join('<br>') +
        `<br><span class="sub">这些是你手动标为「今日启用杂交（不采）」的株数；<b>今天不要采</b>，避免消耗/退化。重算时全部库存（含闲置区）都会参与配对，此标记只影响今日是否采摘。可在下方表格改回 0 恢复采集。</span>`;
    }
  }
  const it = $('#idleTable');
  if (it) {
    if (!idle.length) it.innerHTML = '<tbody><tr><td class="sub" style="padding:14px">没有闲置花：所有已填库存都已摆进方案或列入「链路保留区」，或尚未填写库存。</td></tr></tbody>';
    else {
      let html = '<thead><tr><th>花材（闲置部分）</th><th>品质</th><th class="num">库存</th><th class="num">方案占用</th><th class="num">闲置株数</th><th>今日用途：启用杂交（不采） / 随便采</th><th>单株可采 / 已采 / 还可摘</th><th class="num">照常采集总次数</th><th>采满退化得白花</th><th>花苞 / 已摘 / 已退化</th><th>分区</th></tr></thead><tbody>';
      for (const r of idle) {
        const dg = degradedToken(r.sp), dgName = FLOWER_BOOK[dg.split(':')[0]].name + '·' + cname(dg.split(':')[0], dg.split(':')[1]);
        html += `<tr class="${r.enabled > 0 ? 'idle-enabled' : ''}">
          <td>${chipHtml(r.sp, r.c, 'sm')} <b>${esc(FLOWER_BOOK[r.sp].name)}·${esc(r.label)}</b> ${catBadge(r.sp, true)}</td>
          <td><span class="depth-tag d${r.d}">${DEPTH_NAME[r.d]}</span></td>
          <td class="num">${r.qty}</td>
          <td class="num">${r.inField}</td>
          <td class="num"><b>${r.idle}</b> 株 · ${r.idle * LOAD_PER_FLOWER} 负载</td>
          <td><input type="number" min="0" max="${r.idle}" step="1" value="${r.enabled}" data-idleenabled="${r.k}" style="width:48px;padding:2px 4px;font-size:12px;text-align:right" aria-label="启用为杂交搭档的株数"> 株不采 · <b>${r.harvest}</b> 株随便采${r.enabled > 0 ? ' <span class="badge p" style="padding:1px 6px;font-size:10px">今日别采</span>' : ''}</td>
          <td>${r.lim ? `${r.lim} 次 / <input type="number" min="0" max="${r.lim}" step="1" value="${r.ip.picks || 0}" data-idlepicks="${r.k}" style="width:48px;padding:2px 4px;font-size:12px;text-align:right" aria-label="已采次数"> 次 / <b>${r.leftPer}</b> 次` : '<span class="sub">白品质 · 不可采</span>'}</td>
          <td class="num">${r.lim ? `<b>${r.totalPicks}</b> 次` : '—'}</td>
          <td>${r.lim ? `${chipHtml(dg.split(':')[0], dg.split(':')[1], 'sm')} ${esc(dgName)} ×${r.white}` : '—'}</td>
          <td class="sub">${r.ip.buds || 0} / ${r.ip.pickedToday || 0} / ${r.ip.degraded || 0}</td>
          <td>${r.lim > 0 ? `<button class="btn sm" data-zonekeep="${r.k}" title="移到链路保留区，不采防退化">改保留</button>` : '—'}</td></tr>`;
      }
      it.innerHTML = html + '</tbody>';
    }
  }
  const ifoot = $('#idleFoot');
  if (ifoot) {
    const total = idle.reduce((s, r) => s + r.idle, 0);
    const blocks = Math.ceil(total / MAX_FLOWERS);
    ifoot.textContent = `前 ${Math.min(MAX_FLOWERS, total)} 株可放 1 块采集区${total > MAX_FLOWERS ? `，超出部分需再占 ${blocks - 1} 块` : ''}；「单株可采次数」蓝 7 / 紫 6 / 金 5，同一株摘后当场变花苞、次日恢复花朵再可采。启用杂交的花今日不采，避免消耗或退化。`;
  }
}


/* ------------------------------------------------------------------ *
 * 当前摆田（杂交田）用花统计与明细
 * ------------------------------------------------------------------ */

/** 从当前摆田网格统计每个花色的用量与所在区块 */
function fieldUseRows(st) {
  const grids = st.baseline || [];
  const perChunk = grids.map(() => ({}));
  const used = {};
  grids.forEach((g, ci) => {
    for (const row of g) for (const tok of row) {
      if (tok === '.') continue;
      used[tok] = (used[tok] || 0) + 1;
      perChunk[ci][tok] = (perChunk[ci][tok] || 0) + 1;
    }
  });
  const rows = [];
  for (const sp of SPECIES_ORDER) {
    for (const [c, v] of Object.entries(FLOWER_BOOK[sp].colors)) {
      const k = ckey(sp, c);
      const n = used[k] || 0;
      if (!n) continue;
      const qty = st.inv[k] == null ? 0 : st.inv[k];
      rows.push({
        sp, c, k, label: v[0], d: cdepth(sp, c), n, qty,
        chunks: perChunk.map((m, i) => (m[k] ? { ci: i + 1, n: m[k] } : null)).filter(Boolean),
      });
    }
  }
  rows.sort((a, b) => (b.d - a.d) || (b.n - a.n) || (SPECIES_ORDER.indexOf(a.sp) - SPECIES_ORDER.indexOf(b.sp)));
  const total = rows.reduce((s, r) => s + r.n, 0);
  const byD = [0, 1, 2, 3].map((d) => rows.filter((r) => r.d === d).reduce((s, r) => s + r.n, 0));
  const activeChunks = perChunk.filter((m) => Object.keys(m).length > 0).length;
  return { rows, total, byD, used, activeChunks };
}

/** 摆田用花统计与明细表 */
function renderFieldUse(app) {
  const st = app.state;
  const { rows, total, byD, activeChunks } = fieldUseRows(st);
  const plan = st.currentPlan || {};
  const pairs = (plan.chunks || []).reduce((s, c) => s + (c.pairs || 0), 0);
  const speciesN = new Set(rows.map((r) => r.sp)).size;
  const fs = $('#fieldSummary');
  if (fs) {
    fs.innerHTML = `
      <span class="diff-pill add">摆田用花 <b>${total}</b> 株 · ${rows.length} 种花色 · ${speciesN} 个花种</span>
      <span class="diff-pill">白 ${byD[0]} / 蓝 ${byD[1]} / 紫 ${byD[2]} / 金 ${byD[3]} 株 · 负载 ${total * LOAD_PER_FLOWER}</span>
      <span class="diff-pill">${activeChunks ? `占用 <b>${activeChunks}</b> 块 · 配对 <b>${pairs}</b> 对` : '尚未生成摆田方案'}</span>`;
  }
  const ft = $('#fieldTable');
  if (ft) {
    if (!rows.length) ft.innerHTML = '<tbody><tr><td class="sub" style="padding:14px">当前摆田为空：还没有生成摆放方案。</td></tr></tbody>';
    else {
      let html = '<thead><tr><th>花材</th><th>品质</th><th class="num">田里株数</th><th class="num">库存</th><th class="num">占库存</th><th>所在区块（株数）</th></tr></thead><tbody>';
      for (const r of rows) {
        const qtyTxt = r.qty === Infinity ? '∞' : r.qty;
        const pct = r.qty === Infinity || !r.qty ? '—' : Math.round((r.n / r.qty) * 100) + '%';
        html += `<tr>
          <td>${chipHtml(r.sp, r.c, 'sm')} <b>${esc(FLOWER_BOOK[r.sp].name)}·${esc(r.label)}</b> ${catBadge(r.sp, true)}</td>
          <td><span class="depth-tag d${r.d}">${DEPTH_NAME[r.d]}</span></td>
          <td class="num"><b>${r.n}</b> 株</td>
          <td class="num">${qtyTxt}</td>
          <td class="num">${pct}</td>
          <td>${r.chunks.map((x) => `块${x.ci} ×${x.n}`).join('、')}</td></tr>`;
      }
      ft.innerHTML = html + '</tbody>';
    }
  }
  const ff = $('#fieldFoot');
  if (ff) {
    ff.textContent = `共 ${rows.length} 种花材、${total} 株；田里用量 + 保留区 + 闲置区 = 库存（∞ 基础色除外：库存不限，按方案取用）。`;
  }
}

/** 复制当前摆田用花清单文本 */
function fieldUseText(st) {
  const { rows, total, byD, activeChunks } = fieldUseRows(st);
  const plan = st.currentPlan || {};
  const pairs = (plan.chunks || []).reduce((s, c) => s + (c.pairs || 0), 0);
  const lines = [
    `【星布谷地 · 当前摆田用花清单】`,
    `摆田合计 ${total} 株（白 ${byD[0]} / 蓝 ${byD[1]} / 紫 ${byD[2]} / 金 ${byD[3]}）· ${rows.length} 种花色 · 占用 ${activeChunks} 块 · 配对 ${pairs} 对 · 负载 ${total * LOAD_PER_FLOWER}`,
  ];
  for (const r of rows) {
    lines.push(`${FLOWER_BOOK[r.sp].name}·${r.label}（${DEPTH_NAME[r.d]}）田里 ${r.n} 株｜库存 ${r.qty === Infinity ? '∞' : r.qty}｜区块 ${r.chunks.map((x) => `块${x.ci}×${x.n}`).join('、')}`);
  }
  return lines.join('\n');
}

function colorCodeByCname(sp, name) {
  return Object.keys(FLOWER_BOOK[sp].colors).find((c) => cname(sp, c) === name) || Object.keys(FLOWER_BOOK[sp].colors)[0];
}

/* ------------------------------------------------------------------ *
 * 星海采集
 * ------------------------------------------------------------------ */

function renderIslands(app) {
  const st = app.state;
  const zone = $('#islandZone') ? $('#islandZone').value : 'all';
  const pick = $('#islandPick');
  if (pick) {
    const cur = pick.value;
    pick.innerHTML = ISLAND_DB.map((d, i) => ({ d, i })).filter((x) => zone === 'all' || x.d[0] === zone)
      .map(({ d, i }) => `<option value="${i}">${esc(d[1])}${d[5] ? ' · 花×' + d[5] : ''}${d[4] > 1 ? ' · 漂流星×' + d[4] : ''}</option>`).join('');
    if (cur && pick.querySelector(`option[value="${cur}"]`)) pick.value = cur;
  }
  fillIslandColors(app);
  renderIslandLogs(app);
  renderIslandPlan(app);
}

function fillIslandColors(app, prefer) {
  const pick = $('#islandPick'), tierEl = $('#islandTier'), sel = $('#islandColor');
  if (!pick || !sel) return;
  const i = Number(pick.value) || 0;
  const tier = Number(tierEl ? tierEl.value : 0) || 0;
  const d = ISLAND_DB[i];
  if (!d || !d[6].length) { sel.innerHTML = '<option value="">（该岛无花）</option>'; renderIslandHint(); return; }
  sel.innerHTML = d[6].map((k) => {
    const [sp, c] = k.split(':'), t = (COLOR_TIER[sp] && COLOR_TIER[sp][c]) || 0;
    return `<option value="${k}" ${t > tier ? 'disabled' : ''}>${esc(FLOWER_BOOK[sp].name)}·${esc(cname(sp, c))} · ${TIER_SHORT[t]}${t > tier ? '（需更高档位）' : ''}</option>`;
  }).join('');
  if (prefer && sel.querySelector(`option[value="${prefer}"]:not([disabled])`)) sel.value = prefer;
  renderIslandHint();
}

function renderIslandHint() {
  const pick = $('#islandPick'), tierEl = $('#islandTier'), el = $('#islandHint');
  if (!pick || !el) return;
  const i = Number(pick.value) || 0, d = ISLAND_DB[i];
  const tier = Number(tierEl ? tierEl.value : 0) || 0;
  if (!d) return;
  const fl = d[6].map((k) => {
    const [sp, c] = k.split(':'), t = (COLOR_TIER[sp] && COLOR_TIER[sp][c]) || 0;
    return `<span class="badge ${t === 0 ? '' : t === 1 ? 'b' : 'g'}" style="opacity:${t <= tier ? 1 : .45}">${esc(FLOWER_BOOK[sp].name)}·${esc(cname(sp, c))}（${TIER_SHORT[t]}）${t <= tier ? '✓' : '✗'}</span>`;
  }).join(' ');
  el.innerHTML = fl.length
    ? `<b>${ZONE_NAME[d[0]]} · ${esc(d[1])}</b>（别名「${esc(d[2])}」，攻略图 ${d[3]} 号，漂流星 ×${d[4]}${d[5] ? '，玩家一图流花数 ×' + d[5] : ''}）：${fl}<br><span class="sub">当前档位「${TIER_NAME[tier]}」：标 ✓ 的花色可采，✗ 需升档；同一岛反复登可刷档位。</span>`
    : `<b>${ZONE_NAME[d[0]]} · ${esc(d[1])}</b>（别名「${esc(d[2])}」）：本岛无花，只有树 / 特产 / 漂流星 ×${d[4]}。`;
}

function renderIslandLogs(app) {
  const st = app.state;
  const box = $('#islandLogs');
  if (!box) return;
  if (!st.islandLogs.length) { box.innerHTML = '<span class="sub">暂无登岛收获记录（记入后自动累加库存并更新下一步计划）</span>'; return; }
  box.innerHTML = st.islandLogs.map((e, i) => `<span class="entry">${chipHtml(e.sp, e.c, 'sm')}
    <b>${esc(e.island)} · ${esc(FLOWER_BOOK[e.sp].name)}·${esc(cname(e.sp, e.c))}</b> ＋${e.count} 株
    <span class="badge ${e.state === 'bud' ? 'p' : 'ok'}" style="padding:1px 6px;font-size:10px">${TIER_SHORT[e.t]} · ${e.state === 'bud' ? '花苞' : '花朵'}</span>
    <button data-island-undo="${i}" title="撤销这条收获">×</button></span>`).join('');
}

function renderIslandPlan(app) {
  const st = app.state;
  const { lines, missing, rows, stage, goalPairs } = computeIslandPlan(st);
  const box = $('#islandPlan');
  if (!box) return '';
  const readyEl = $('#islandReady'), foot = $('#islandPlanFoot');
  if (!rows.length) {
    box.innerHTML = '<div class="note ok" style="margin:0">7 条金花路线的基础色与数量都已足够（无限或高库存），暂无需继续登岛补量；直接按「路线与说明 → 金花路线与亲本缺口」排布培育即可。</div>';
    if (readyEl) readyEl.style.display = 'none';
    if (foot) foot.textContent = '无需登岛补量';
    return '';
  }
  const boost = stage === 'boost';
  let html = boost
    ? `<div class="note ok" style="margin-bottom:8px"><b>基础色已齐 → 进入补量阶段</b>：7 条金花路线都已能开育，但按现有基础色库存，每条线能配的对数有限（打满金花日上限约需 ${goalPairs} 对）。下面按 <b>限定 &gt; 星海 &gt; 常驻</b> 与「最卡瓶颈（可支撑对数最少）」推荐继续去这些岛补亲本数量。</div>`
    : '';
  html += '<table class="plan-table"><thead><tr><th>顺序</th><th>区域 / 星屿</th><th>要采的花色（所需档位）</th><th>' + (boost ? '瓶颈金线（当前可支撑）' : '解锁金花') + '</th><th>花数</th><th>操作</th></tr></thead><tbody>';
  rows.forEach((r, idx) => {
    const cells = [...r.miss.entries()].sort((a, b) => a[1].tier - b[1].tier).map(([b, o]) => {
      const [sp, c] = b.split(':');
      const extra = (boost && o.pairs !== undefined && o.pairs !== Infinity) ? ` <span class="sub">仅够 ${o.pairs} 对</span>` : '';
      return `<span class="badge ${o.tier === 0 ? '' : o.tier === 1 ? 'b' : 'g'}" style="padding:2px 6px;margin:1px 2px">${chipHtml(sp, c, 'sm')}${esc(FLOWER_BOOK[sp].name)}·${esc(cname(sp, c))} <span class="tier-pill t${o.tier}">${TIER_SHORT[o.tier]}</span>${extra}</span>`;
    }).join('');
    const unlocks = boost
      ? [...new Set([].concat(...[...r.miss.values()].map((o) => (o.lines || []).map((x) => `${x.label}（${x.pairs === Infinity ? '∞' : x.pairs} 对）`))))].join(' / ')
      : [...new Set([].concat(...[...r.miss.values()].map((o) => o.unlocks)))].join(' / ');
    html += `<tr class="r${Math.min(2, idx + 1)}"><td><b>${idx + 1}</b></td><td><b>${esc(r.d[1])}</b><br><span class="sub">${ZONE_NAME[r.d[0]]} · 别名${esc(r.d[2])} · 漂流星×${r.d[4]}</span></td>
      <td>${cells}</td><td>${esc(unlocks)}</td><td>${r.d[5] ? '×' + r.d[5] : '<span class="sub">未标</span>'}</td>
      <td><button class="btn sm" data-goto="${r.i}">填入收获</button></td></tr>`;
  });
  html += '</tbody></table>';
  box.innerHTML = html;
  const ready = lines.filter((ln) => ln.bases.every((b) => st.inv[b] > 0)).map((ln) => ln.label);
  const pairsTxt = lines.map((ln) => `${ln.label} ${ln.pairs === Infinity ? '∞' : ln.pairs} 对`).join(' / ');
  if (readyEl) {
    readyEl.style.display = 'block';
    readyEl.innerHTML = boost
      ? `<b>7 条金花路线基础色已齐</b>；按现有基础色库存可支撑对数：${esc(pairsTxt)}；打满金花日上限约需 ${goalPairs} 对（各线共享上限）。缺的不是「有没有」而是「够不够」，继续补最卡的基础色才能提高产量。`
      : `<b>基础色已齐、可直接开育的金花（${ready.length} 条）：</b>${esc(ready.join(' / '))}。仍缺 ${Object.keys(missing).length} 种基础花色，集中在 ${rows.length} 座岛。`;
  }
  if (foot) foot.textContent = boost
    ? `基础色已齐 · 补量阶段（最卡金线 ${Math.min(...lines.map((l) => l.pairs))} 对）`
    : `当前缺 ${Object.keys(missing).length} 种基础花色，最优 ${rows.length} 座岛`;
  return rows.map((r, idx) => {
    const per = [...r.miss.entries()].map(([b, o]) => {
      const [sp, c] = b.split(':');
      const suf = boost && o.pairs !== undefined && o.pairs !== Infinity ? `（仅够${o.pairs}对）` : '';
      return FLOWER_BOOK[sp].name + '·' + cname(sp, c) + '（' + TIER_SHORT[o.tier] + suf + '）';
    }).join('、');
    const why = boost
      ? [...new Set([].concat(...[...r.miss.values()].map((o) => (o.lines || []).map((x) => `${x.label}（${x.pairs} 对）`))))].join(' / ')
      : [...new Set([].concat(...[...r.miss.values()].map((o) => o.unlocks)))].join(' / ');
    return `${idx + 1}. ${ZONE_NAME[r.d[0]]} · ${r.d[1]}（别名${r.d[2]}）：${per} → ${why}`;
  }).join('\n');
}

/* ------------------------------------------------------------------ *
 * 金花路线
 * ------------------------------------------------------------------ */

function renderRoutes(app) {
  const st = app.state;
  const box = $('#routeList');
  if (!box) return;
  const eff = app.effectiveInv();
  const items = computeRoutes(st, eff);
  box.innerHTML = items.map(({ r, pairs, ready }) => {
    const status = pairs > 0 ? `<span class="badge ok">今日可摆 ${pairs} 对</span>`
      : ready <= 4 ? `<span class="badge p">先育 ${ready} 天亲本（最快第 ${ready + 1} 天出金）</span>`
        : '<span class="badge warn">缺基础花色</span>';
    const chain = [];
    for (const target of [r.a, r.b]) {
      if ((st.inv[ckey(r.sp, target)] || 0) > 0) continue;
      const src = ALL_RECIPES.find((x) => x.sp === r.sp && x.result === target);
      if (src) chain.push(`${chipHtml(r.sp, src.a, 'sm')}${esc(cname(r.sp, src.a))} + ${chipHtml(r.sp, src.b, 'sm')}${esc(cname(r.sp, src.b))} → ${chipHtml(r.sp, src.result, 'sm')}${esc(cname(r.sp, src.result))}`);
      else chain.push(`缺 ${chipHtml(r.sp, target, 'sm')}${esc(cname(r.sp, target))}（需手动填 / 登岛获取）`);
    }
    return `<div class="route-card ${pairs > 0 ? 'ready' : ''}">
      <div class="route-head">${chipHtml(r.sp, r.result, 'lg')} ${esc(FLOWER_BOOK[r.sp].name)} · ${esc(cname(r.sp, r.result))} ${catBadge(r.sp, true)} ${status}</div>
      <div class="mini">亲本：${chipHtml(r.sp, r.a, 'sm')}${esc(cname(r.sp, r.a))} ${r.a === r.b ? '× 2 株' : '×'} ${chipHtml(r.sp, r.b, 'sm')}${esc(cname(r.sp, r.b))}</div>
      <div class="chain">${chain.length ? chain.join('<br>') : '<span style="color:var(--green)">亲本库存已齐</span>'}</div>
    </div>`;
  }).join('');
}

/* ------------------------------------------------------------------ *
 * 全部杂交路线（按花种列出全部配方）
 * ------------------------------------------------------------------ */

function renderAllRoutes(app) {
  const st = app.state;
  const box = $('#allRoutesList');
  if (!box) return;
  const sum = $('#allRoutesSummary');
  if (sum) sum.innerHTML = `共 <b>${SPECIES_ORDER.length}</b> 个花种 · <b>${ALL_RECIPES.length}</b> 条配方（含自交）`;
  const html = SPECIES_ORDER.map((sp) => {
    const info = FLOWER_BOOK[sp];
    const recipes = ALL_RECIPES.filter((r) => r.sp === sp)
      .sort((a, b) => (a.depth - b.depth) || cname(sp, a.result).localeCompare(cname(sp, b.result), 'zh'));
    const base = Object.entries(info.colors).filter(([, v]) => v[3] === 0)
      .map(([c]) => `${chipHtml(sp, c, 'sm')}${esc(cname(sp, c))}`).join(' ');
    const rows = recipes.map((r) => {
      const self = r.a === r.b;
      const qcls = r.depth === 3 ? 'g' : r.depth === 2 ? 'p' : r.depth === 1 ? 'b' : '';
      const parents = self
        ? `${chipHtml(sp, r.a, 'sm')}${esc(cname(sp, r.a))} <span class="sub">自交 ×2</span>`
        : `${chipHtml(sp, r.a, 'sm')}${esc(cname(sp, r.a))} <span class="sub">+</span> ${chipHtml(sp, r.b, 'sm')}${esc(cname(sp, r.b))}`;
      // 当前库存可摆对数（∞ 基础色视为充足；同色自交按 ÷2）
      const haveA = st.inv[ckey(sp, r.a)], haveB = st.inv[ckey(sp, r.b)];
      const can = haveA === Infinity && haveB === Infinity ? Infinity
        : self ? Math.floor((haveA === Infinity ? 9999 : (haveA || 0)) / 2)
          : Math.min(haveA === Infinity ? 9999 : (haveA || 0), haveB === Infinity ? 9999 : (haveB || 0));
      const canTxt = can === Infinity || can >= 9999 ? '库存充足' : can > 0 ? `现有库存可摆 ${can} 对` : '现有库存暂不可摆';
      return `<div class="all-route-row"><span class="all-route-pair">${parents} <span class="arrow">→</span> ${chipHtml(sp, r.result, 'sm')}<b>${esc(cname(sp, r.result))}</b> <span class="badge ${qcls} mini">${DEPTH_NAME[r.depth]}品质</span></span><span class="sub all-route-stock">${canTxt}</span></div>`;
    }).join('');
    return `<div class="route-card all-route-card">
      <div class="route-head">${chipHtml(sp, Object.keys(info.colors)[0], 'lg')} ${esc(info.name)} ${catBadge(sp, true)} <span class="sub">${recipes.length} 条配方</span></div>
      <div class="sub" style="margin-bottom:4px">基础色：${base}</div>
      <div class="chain">${rows}</div>
    </div>`;
  }).join('');
  box.innerHTML = html;
}

/* ------------------------------------------------------------------ *
 * 事件绑定（委托，面板重渲染后仍有效）
 * ------------------------------------------------------------------ */

function bindPanelEvents(app) {
  const st = app.state;
  const on = (id, ev, fn) => { const el = $('#' + id); if (el) el.addEventListener(ev, fn); };

  // 库存输入
  const invTbl = $('#invTable');
  if (invTbl) invTbl.addEventListener('input', (e) => {
    const inp = e.target.closest('input[data-key]');
    if (!inp || st.invLocked) return;
    setInvValue(st, inp.dataset.key, inp.value);
    updateInvSummary(app);
  });
  // 用 flower_scan.json 清空并替换库存
  const scanBox = $('#scanBox'), scanText = $('#scanText'), scanMsg = $('#scanMsg');
  const scanResult = (r) => {
    if (scanMsg) { scanMsg.textContent = r.msg; scanMsg.style.color = r.ok ? '' : '#b42318'; }
    toast(r.msg, !r.ok, r.ok ? 3600 : 2600);
  };
  on('scanOpen', 'click', () => {
    if (!scanBox || !scanText) return;
    const show = scanBox.style.display === 'none' || !scanBox.style.display;
    scanBox.style.display = show ? 'block' : 'none';
    if (show) {
      if (!st.invLocked) scanMsg && (scanMsg.textContent = '');
      scanText.focus();
    }
  });
  on('scanCopy', 'click', async () => {
    const doc = inventoryToScan(st);
    const ok = await copyText(JSON.stringify(doc, null, 2));
    toast(ok ? `已复制当前库存 JSON（${Object.keys(doc.counts).length} 种花色）` : '复制失败', !ok);
  });
  on('scanDownload', 'click', () => {
    const doc = inventoryToScan(st);
    downloadText(`flower_scan_${bjFileStamp()}.json`, JSON.stringify(doc, null, 2));
    toast(`已下载当前库存 JSON（${Object.keys(doc.counts).length} 种花色）`);
  });
  on('scanPick', 'click', () => { const f = $('#scanFile'); if (f) { if (st.invLocked) { toast('初始库存已锁定，请先解锁', true); return; } f.click(); } });
  on('scanCancel', 'click', () => { if (scanBox) scanBox.style.display = 'none'; });
  on('scanApply', 'click', () => {
    const raw = scanText ? scanText.value : '';
    if (!raw.trim()) { scanResult({ ok: false, msg: '请先粘贴 flower_scan.json 内容或选择文件' }); return; }
    const r = replaceInventoryFromScan(st, raw);
    scanResult(r);
    if (r.ok) { app.markStale(); app.render(); }
  });
  const scanFileEl = $('#scanFile');
  if (scanFileEl) scanFileEl.addEventListener('change', (e) => {
    const f = e.target.files[0]; if (!f) return;
    const rd = new FileReader();
    rd.onload = () => {
      if (scanText) scanText.value = rd.result;
      if (scanBox) scanBox.style.display = 'block';
      if (scanMsg) scanMsg.textContent = '已读取文件，点「清空并替换库存」生效';
      e.target.value = '';
    };
    rd.readAsText(f, 'utf-8');
  });
  on('lockInv', 'click', () => {
    const locked = !st.invLocked;
    st.invLocked = locked;
    st.baseInv = locked ? { ...st.inv } : null;
    renderInventory(app);
    app.save();
    toast(locked ? '已锁定初始库存' : '已解锁初始库存');
  });

  // 手动调整
  on('addAdjustment', 'click', () => {
    const sp = $('#adjSp').value, c = $('#adjColor').value;
    const dir = Number($('#adjDir').value);
    const n = Math.max(1, Math.floor(Number($('#adjCount').value) || 0));
    const stateVal = $('#adjState').value;
    addAdjustment(st, { sp, c, dir, n, state: stateVal });
    app.markStale();
    app.render();
  });
  on('undoAllAdj', 'click', () => {
    undoAllAdjustments(st);
    app.markStale(); app.render();
  });
  const adjEntries = $('#adjEntries');
  if (adjEntries) adjEntries.addEventListener('click', (e) => {
    const b = e.target.closest('button[data-adj-undo]'); if (!b) return;
    undoAdjustment(st, Number(b.dataset.adjUndo));
    app.markStale(); app.render();
  });

  // 当日新花
  on('addNewFlower', 'click', () => {
    const sp = $('#newSp').value, c = $('#newColor').value;
    const n = Math.max(1, Math.floor(Number($('#newCount').value) || 0));
    const stateVal = $('#newState').value;
    addTodayEntry(st, { sp, c, n, state: stateVal });
    app.markStale(); app.render();
  });
  const todayEntries = $('#todayEntries');
  if (todayEntries) todayEntries.addEventListener('click', (e) => {
    const b = e.target.closest('button[data-today-undo]'); if (!b) return;
    removeTodayEntry(st, Number(b.dataset.todayUndo));
    app.markStale(); app.render();
  });
  on('todayEditorToggle', 'click', () => {
    st.todayEditorCollapsed = !st.todayEditorCollapsed;
    applyTodayEditor(app); app.save();
  });
  on('minimalUpdate', 'click', () => {
    const plan = app.recalcMinimal(); app.render();
    const zn = plan && plan.diff && plan.diff.zoneChanges ? plan.diff.zoneChanges.length : 0;
    toast(`已按最少改动更新摆放${zn ? `（区域调整 ${zn} 种）` : '（区域无变化）'}`);
  });
  on('freshReplan', 'click', () => app.askFreshReplan());
  on('saveBaseline', 'click', () => {
    if (st.currentPlan) st.baseline = st.currentPlan.chunks.map((c) => c.grid.map((r) => r.slice()));
    app.save(); renderDiff(app); toast('已保存当前摆放为基准');
  });
  on('clearToday', 'click', () => {
    while (st.todayEntries.length) removeTodayEntry(st, st.todayEntries.length - 1);
    st.crossResults = {};
    app.markStale(); app.render();
  });

  // 采摘表
  const pickTbl = $('#pickTable');
  if (pickTbl) {
    pickTbl.addEventListener('change', (e) => {
      const inp = e.target.closest('input[data-picks]');
      if (inp) {
        const [ci, r, c] = inp.dataset.picks.split(':').map(Number);
        const v = Math.max(0, Math.floor(Number(inp.value) || 0));
        const cur = getCellState(st, ci, r, c);
        const tok = st.baseline[ci][r][c];
        const lim = PICK_LIMIT[cdepth(cellSp(tok), cellColor(tok))] || 0;
        setCellPick(st, ci, r, c, { picks: lim ? Math.min(lim, v) : v, degraded: v ? cur.degraded : false });
        app.markStale(); app.render();
        return;
      }
      const sel = e.target.closest('select[data-state]');
      if (sel) {
        const [ci, r, c] = sel.dataset.state.split(':').map(Number);
        const picked = sel.value === 'picked';
        const bud = sel.value === 'bud' || picked;
        setCellPick(st, ci, r, c, { pickedToday: picked, bud });
        app.markStale(); app.render();
      }
    });
    pickTbl.addEventListener('click', (e) => {
      const b = e.target.closest('button'); if (!b) return;
      if (b.dataset.pick) {
        const [ci, r, c] = b.dataset.pick.split(':').map(Number);
        recordPick(st, ci, r, c);
      } else if (b.dataset.degrade) {
        const [ci, r, c] = b.dataset.degrade.split(':').map(Number);
        markDegraded(st, ci, r, c);
      } else if (b.dataset.reset) {
        const [ci, r, c] = b.dataset.reset.split(':').map(Number);
        setCellPick(st, ci, r, c, { picks: 0, bud: false, pickedToday: false, degraded: false });
      } else return;
      app.markStale(); app.render();
    });
  }
  // 库存采摘表
  const invPick = $('#invPickTable');
  if (invPick) {
    invPick.addEventListener('change', (e) => {
      const inp = e.target.closest('input'); if (!inp) return;
      const k = inp.dataset.ipicks || inp.dataset.ibuds || inp.dataset.ideg;
      const field = inp.dataset.ipicks ? 'picks' : inp.dataset.ibuds ? 'buds' : 'degraded';
      const ip = { ...getInvPick(st, k) };
      ip[field] = Math.max(0, Math.floor(Number(inp.value) || 0));
      if (field === 'buds') ip.buds = Math.min(ip.buds, st.inv[k] === Infinity ? 999 : st.inv[k] || 0);
      if (field === 'picks') {
        const lim = PICK_LIMIT[cdepth(...k.split(':'))] || 0;
        ip.picks = Math.min(lim, ip.picks);
      }
      st.invPick[k] = ip;
      app.markStale(); app.render();
    });
    invPick.addEventListener('click', (e) => {
      const b = e.target.closest('button[data-ipick]'); if (!b) return;
      recordInvPick(st, b.dataset.ipick);
      app.markStale(); app.render();
    });
  }
  on('advanceDay', 'click', () => app.advanceDayAction());
  on('clearBuds', 'click', () => { clearAllBuds(st); app.markStale(); app.render(); });
  on('clearPickState', 'click', () => {
    if (!confirm('清空所有格子的采摘 / 花苞 / 退化状态？（不会改动库存与摆放）')) return;
    st.cellState = {};
    app.markStale(); app.render();
  });

  // 退化登记
  on('addDegenerate', 'click', () => {
    const sp = $('#degSp').value, from = $('#degFrom').value, to = $('#degTo').value;
    const fromState = $('#degFromState').value, toState = $('#degToState').value;
    const n = Math.max(1, Math.floor(Number($('#degCount').value) || 0));
    const r = addDegenerate(st, { sp, from, to, fromState, toState, n });
    const note = $('#degNote');
    if (note) { note.dataset.custom = r.ok ? '1' : ''; note.innerHTML = r.ok ? r.msg : `<span style="color:var(--red)">${esc(r.msg)}</span>`; }
    if (r.ok) { app.markStale(); app.render(); }
  });
  const degEntries = $('#degEntries');
  if (degEntries) degEntries.addEventListener('click', (e) => {
    const b = e.target.closest('button[data-i]'); if (!b) return;
    removeDegEntry(st, Number(b.dataset.i));
    app.markStale(); app.render();
  });

  // 保留区 / 闲置区
  const keepTbl = $('#keepTable');
  if (keepTbl) {
    keepTbl.addEventListener('change', (e) => {
      const inp = e.target.closest('input[data-keeppicks]'); if (!inp) return;
      const k = inp.getAttribute('data-keeppicks');
      const ip = { ...getInvPick(st, k) };
      ip.picks = Math.max(0, Math.min(PICK_LIMIT[cdepth(...k.split(':'))] || 0, Math.floor(Number(inp.value) || 0)));
      st.invPick[k] = ip;
      app.markStale(); app.render();
    });
    keepTbl.addEventListener('click', (e) => {
      const b = e.target.closest('button[data-zoneidle]'); if (!b) return;
      st.keepZoneManual[b.dataset.zoneidle] = 'idle';
      app.render(); app.save();
    });
  }
  const idleTbl = $('#idleTable');
  if (idleTbl) {
    idleTbl.addEventListener('change', (e) => {
      const inp = e.target.closest('input'); if (!inp) return;
      if (inp.dataset.idlepicks) {
        const k = inp.dataset.idlepicks;
        const ip = { ...getInvPick(st, k) };
        ip.picks = Math.max(0, Math.min(PICK_LIMIT[cdepth(...k.split(':'))] || 0, Math.floor(Number(inp.value) || 0)));
        st.invPick[k] = ip;
        app.markStale(); app.render();
      } else if (inp.dataset.idleenabled) {
        const k = inp.dataset.idleenabled, max = Number(inp.max) || 0;
        const v = Math.max(0, Math.min(max, Math.floor(Number(inp.value) || 0)));
        if (v) st.idleEnabled[k] = v; else delete st.idleEnabled[k];
        app.markStale(); app.render();
      }
    });
    idleTbl.addEventListener('click', (e) => {
      const b = e.target.closest('button[data-zonekeep]'); if (!b) return;
      st.keepZoneManual[b.dataset.zonekeep] = 'keep';
      app.render(); app.save();
    });
  }
  on('copyKeep', 'click', async () => {
    const ok = await copyText(keepText(st, app.zone.keep));
    toast(ok ? '已复制保留区清单' : '复制失败', !ok);
  });
  on('copyField', 'click', async () => {
    const ok = await copyText(fieldUseText(st));
    toast(ok ? '已复制摆田用花清单' : '复制失败', !ok);
  });
  on('copyIdle', 'click', async () => {
    const ok = await copyText(idleText(st, app.zone.idle));
    toast(ok ? '已复制采集区清单' : '复制失败', !ok);
  });
  on('idleMarkAllPicked', 'click', () => {
    const r = markAllIdlePicked(st, app.zone.idle);
    app.markStale(); app.render();
    toast(`已标记 ${r.total} 株闲置花今日已采${r.degraded ? `，其中 ${r.degraded} 株采满退化为白品质` : ''}`);
  });

  // 星海采集
  on('islandZone', 'change', () => renderIslands(app));
  on('islandPick', 'change', () => fillIslandColors(app));
  on('islandTier', 'change', () => fillIslandColors(app));
  on('addIslandLog', 'click', () => {
    const r = addIslandLog(st, {
      idx: Number($('#islandPick').value) || 0,
      colorKey: $('#islandColor').value,
      tier: Number($('#islandTier').value) || 0,
      count: Math.max(1, Math.floor(Number($('#islandCount').value) || 0)),
      state: $('#islandState').value,
    });
    if (!r.ok) { toast(r.msg, true); return; }
    app.markStale(); app.render();
    toast(r.msg);
  });
  const logs = $('#islandLogs');
  if (logs) logs.addEventListener('click', (e) => {
    const b = e.target.closest('button[data-island-undo]'); if (!b) return;
    removeIslandLog(st, Number(b.dataset.islandUndo));
    app.markStale(); app.render();
  });
  on('copyIslandPlan', 'click', async () => {
    const txt = renderIslandPlan(app);
    if (!txt) { toast('无需登岛计划（基础色与数量都已足够）', true); return; }
    const ok = await copyText(txt);
    toast(ok ? '已复制下一步计划' : '复制失败', !ok);
  });
  const plan = $('#islandPlan');
  if (plan) plan.addEventListener('click', (e) => {
    const b = e.target.closest('button[data-goto]'); if (!b) return;
    const idx = Number(b.dataset.goto);
    const z = $('#islandZone'); if (z) z.value = 'all';
    renderIslands(app);
    const pick = $('#islandPick'); if (pick) pick.value = String(idx);
    fillIslandColors(app);
    const { rows } = computeIslandPlan(st);
    const r = rows.find((x) => x.i === idx);
    if (r) {
      const low = [...r.miss.values()].sort((a, b) => a.tier - b.tier)[0];
      const tier = $('#islandTier'); if (tier) tier.value = String(low.tier);
      const want = [...r.miss.keys()].find((k) => ((COLOR_TIER[k.split(':')[0]] || {})[k.split(':')[1]] || 0) === low.tier);
      fillIslandColors(app, want);
    }
    const card = $('#islandCard');
    if (card) card.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });

  // 下拉填充（花种 → 花色）
  const fillColorSel = (spSel, colorSel, selected) => {
    const spEl = $(spSel), cEl = $(colorSel);
    if (!spEl || !cEl) return;
    cEl.innerHTML = colorOptions(spEl.value, selected, DEPTH_NAME);
  };
  ['adjSp', 'newSp', 'degSp'].forEach((id) => {
    const el = $('#' + id);
    if (el) el.addEventListener('change', () => {
      if (id === 'adjSp') fillColorSel('#adjSp', '#adjColor');
      else if (id === 'newSp') fillColorSel('#newSp', '#newColor');
      else if (id === 'degSp') fillDegColors();
    });
  });
}

function fillDegColors() {
  const spEl = $('#degSp'), f = $('#degFrom'), t = $('#degTo');
  if (!spEl || !f || !t) return;
  const sp = spEl.value;
  const opts = Object.entries(FLOWER_BOOK[sp].colors).map(([c, v]) => `<option value="${c}">${esc(v[0])}（${DEPTH_NAME[v[3]]}品质）</option>`).join('');
  f.innerHTML = opts; t.innerHTML = opts;
  f.value = Object.keys(FLOWER_BOOK[sp].colors).find((c) => cdepth(sp, c) === 3) || Object.keys(FLOWER_BOOK[sp].colors)[0];
  t.value = degradedToken(sp).split(':')[1];
}

function keepText(st, rows) {
  const total = rows.reduce((s, r) => s + r.idle, 0);
  const byDepth = [1, 2, 3].map((d) => rows.filter((r) => r.d === d).reduce((s, r) => s + r.idle, 0));
  const white = rows.filter((r) => r.d === 0).reduce((s, r) => s + r.idle, 0);
  const blocks = Math.ceil(total / MAX_FLOWERS);
  const lines = [`【星布谷地 · 链路保留区（金链 · 不采防退化）】`,
    `保留合计 ${total} 株（${white ? `白 ${white} / ` : ''}蓝 ${byDepth[0]} / 紫 ${byDepth[1]} / 金 ${byDepth[2]}）· 负载 ${total * LOAD_PER_FLOWER} · 需 ${blocks} 块独立区块（单块 ≤${MAX_FLOWERS} 朵）`,
    `这些花在金花链路上（可作为金链配方亲本，有概率被摆田），虽未摆入田也不要采摘（花苞也能杂交，防退化只能靠不采）；白品质基础色不可采。缺配对的育出搭档、或田位腾出后，重新生成/最少改动更新即可调回杂交田。`];
  for (const r of rows) {
    const dg = degradedToken(r.sp), dgName = FLOWER_BOOK[dg.split(':')[0]].name + '·' + cname(dg.split(':')[0], dg.split(':')[1]);
    const pickTxt = r.lim > 0 ? `可采 ${r.lim} 次/株（已采 ${r.ip.picks || 0}，剩 ${r.leftPer}）｜采满退化得 ${dgName}` : '白品质基础色 · 不可采';
    lines.push(`${FLOWER_BOOK[r.sp].name}·${r.label}（${DEPTH_NAME[r.d]}）保留 ${r.idle} 株｜库存 ${r.qty}｜田里 ${r.inField}｜金花目标 ${r.targets.join('、') || '—'}｜${r.gapText || '手动保留'}｜${pickTxt}`);
  }
  return lines.join('\n');
}

function idleText(st, rows) {
  const colored = rows.filter((r) => r.lim > 0);
  const total = rows.reduce((s, r) => s + r.idle, 0);
  const byDepth = [1, 2, 3].map((d) => colored.filter((r) => r.d === d).reduce((s, r) => s + r.idle, 0));
  const white = rows.filter((r) => r.d === 0).reduce((s, r) => s + r.idle, 0);
  const picks = colored.reduce((s, r) => s + r.totalPicks, 0);
  const enabled = rows.reduce((s, r) => s + r.enabled, 0);
  const blocks = Math.ceil(total / MAX_FLOWERS);
  const lines = [`【星布谷地 · 闲置花采集区清单】`,
    `闲置合计 ${total} 株（蓝 ${byDepth[0]} / 紫 ${byDepth[1]} / 金 ${byDepth[2]} / 白 ${white}）· 负载 ${total * LOAD_PER_FLOWER} · 需 ${blocks} 块采集区（单块 ≤${MAX_FLOWERS} 朵）`,
    `这些花不在金花杂交链路中（不能作为亲本通往任何金花），可随意采、退化无所谓；累计可采摘 ${picks} 次（蓝 7 / 紫 6 / 金 5 次后退化为同品种白品质花）`];
  if (enabled) lines.push(`⚠ 今日暂停采集（调去当杂交搭档）：${rows.filter((r) => r.enabled > 0).map((r) => `${FLOWER_BOOK[r.sp].name}·${r.label} ×${r.enabled}`).join('、')}；其余闲置花照常采`);
  for (const r of colored) {
    const dg = degradedToken(r.sp), dgName = FLOWER_BOOK[dg.split(':')[0]].name + '·' + cname(dg.split(':')[0], dg.split(':')[1]);
    lines.push(`${FLOWER_BOOK[r.sp].name}·${r.label}（${DEPTH_NAME[r.d]}）闲置 ${r.idle} 株｜库存 ${r.qty}｜田里 ${r.inField}｜今日启用杂交(不采) ${r.enabled} 株｜照常采 ${r.harvest} 株｜可采 ${r.lim} 次/株（已采 ${r.ip.picks || 0}，剩 ${r.leftPer}）｜共 ${r.totalPicks} 次｜采满得 ${dgName} ×${r.white}`);
  }
  if (white) lines.push(`白品质不可用花：${rows.filter((r) => r.d === 0).map((r) => `${FLOWER_BOOK[r.sp].name}·${r.label} ×${r.idle}`).join('、')}`);
  return lines.join('\n');
}

  __def(__exports, "renderInventory", () => renderInventory);
  __def(__exports, "updateInvSummary", () => updateInvSummary);
  __def(__exports, "renderAdjust", () => renderAdjust);
  __def(__exports, "renderDegEntries", () => renderDegEntries);
  __def(__exports, "renderToday", () => renderToday);
  __def(__exports, "applyTodayEditor", () => applyTodayEditor);
  __def(__exports, "renderDiff", () => renderDiff);
  __def(__exports, "collectPickRows", () => collectPickRows);
  __def(__exports, "renderPick", () => renderPick);
  __def(__exports, "renderKeepIdle", () => renderKeepIdle);
  __def(__exports, "fieldUseRows", () => fieldUseRows);
  __def(__exports, "renderFieldUse", () => renderFieldUse);
  __def(__exports, "fieldUseText", () => fieldUseText);
  __def(__exports, "renderIslands", () => renderIslands);
  __def(__exports, "fillIslandColors", () => fillIslandColors);
  __def(__exports, "renderIslandHint", () => renderIslandHint);
  __def(__exports, "renderIslandPlan", () => renderIslandPlan);
  __def(__exports, "renderRoutes", () => renderRoutes);
  __def(__exports, "renderAllRoutes", () => renderAllRoutes);
  __def(__exports, "bindPanelEvents", () => bindPanelEvents);
  __def(__exports, "fillDegColors", () => fillDegColors);
  __def(__exports, "keepText", () => keepText);
  __def(__exports, "idleText", () => idleText);
  },
  "js/app/main.js": function (__exports, __require, __def) {
/**
 * 页面入口：组装 app 对象、渲染循环、弹窗、云端同步、导入导出、折叠与工作台模式。
 */

const { ALL_COLOR_KEYS, BREEDABLE_KEYS, CATEGORY, DEPTH_NAME, FLOWER_BOOK, LOAD_CAP, ckey, cdepth, cname } = __require("js/core/data.js");
const { createState, defaultMapPositions, normalizeMapCell, computeZoneRows, decodeInv, defaultInv, invTotal } = __require("js/core/state.js");
const { cloneGrids, usedInGrids } = __require("js/core/sim.js");
const { chunkCount, chunkParentCells, chunkParentSummary, currentChunkGrid, crossSuggestions, nonBudInv, freshReplan, minimalUpdate, restorePlanFromBaseline, remapCellState } = __require("js/core/planner.js");
const { advanceDay: actAdvanceDay, recordCrossResult, removeCrossResult, resetInventory: actResetInventory, exportCrossCSV } = __require("js/core/actions.js");
const { saveLocal, loadLocal, saveFold, loadFold, saveUI, loadUI, loadCloud, saveCloud, cloudDoc, cloudApplyPatch, cloudRequest, stateFromCloudDoc, buildExportDoc, parseExportDoc, validGrids, historyLatest, CLOUD_KEY, CLOUD_CACHE_KEY } = __require("js/core/store.js");
const { buildUpstreamDoc, buildUpGridText, buildIssueUrl, formatUpDoc, UP_DEFAULT_SOURCE } = __require("js/core/upstream.js");
const { bjNowISO, bjToday, bjFileStamp, bjFormat } = __require("js/core/time.js");
const { $, $$, esc, chipHtml, speciesOptions, colorOptions, toast, copyText, downloadText } = __require("js/app/dom.js");
const { renderParams } = __require("js/app/params.js");
const { renderMap, bindMapEvents, renderKPI, renderChunks, renderFullField, bindBoardEvents } = __require("js/app/board.js");
const { renderInventory, renderAdjust, renderToday, renderPick, renderKeepIdle, renderIslands, renderRoutes, renderAllRoutes, renderFieldUse, renderDegEntries, fillDegColors, bindPanelEvents, renderDiff } = __require("js/app/panels.js");

/* ------------------------------------------------------------------ *
 * app 对象与初始化
 * ------------------------------------------------------------------ */

const app = {
  state: null,
  activeChunk: 0,
  compareOn: true,
  cmpCell: 0,
  cmpCellShown: 20,
  fullCell: 0,
  fullCellShown: 20,
  simInfo: '',
  zone: { keep: [], idle: [] },
  stale: false, // 库存 / 参数 / 区块已变动但尚未重算
  used() {
    const st = this.state;
    const grids = st.baseline && st.baseline.length ? st.baseline : (st.currentPlan ? st.currentPlan.chunks.map((c) => c.grid) : []);
    return usedInGrids(grids);
  },
  // 路线清单与重算口径一致：全部库存（含闲置区）都算数
  effectiveInv() { return nonBudInv(this.state); },
  refreshZone() { this.zone = computeZoneRows(this.state, this.used()); },
  /** 数据变动后调用：只标记「待重算」，不自动重算（重算只在点击重算按钮时触发） */
  markStale() {
    this.stale = true;
    syncStaleHint();
    this.save();
  },
  recalc() {
    const plan = freshReplan(this.state);
    this.refreshZone();
    this.stale = false;
    syncStaleHint();
    this.save();
    return plan;
  },
  recalcMinimal() {
    const plan = minimalUpdate(this.state);
    this.refreshZone();
    this.stale = false;
    syncStaleHint();
    this.save();
    return plan;
  },
  render() { renderAll(); },
  save() { persist(); },
  syncMapCells() { syncMapCells(this.state); },
  resetInventory(mode) {
    const st = this.state;
    if (!actResetInventory(st, mode)) { toast('初始库存已锁定，请先解锁', true); return false; }
    this.markStale();
    return true;
  },
  advanceDayAction() { advanceDayWithReplan(); },
  openCodexModal() { openCodexModal(); },
  openResultModal(ci, r, c) { openResultModal(ci, r, c); },
  askFreshReplan() { askFreshReplan(); },
};

function persist() {
  const st = app.state;
  if (!st) return;
  st.savedAt = bjNowISO();
  saveLocal(st);
  saveFold(st.foldState || {});
}

/**
 * 用新 state 替换当前状态，但保留 app.state 的对象身份。
 * 面板 / 地图等事件绑定在初始化时捕获了当时的 state 引用；若直接 `app.state = newObj`，
 * 这些事件仍会改旧对象，出现「提示成功但库存 / 记录没变」。这里把新内容原地合并进当前对象，
 * 并删掉新 state 里没有的临时字段（currentPlan / diffInfo 等）。
 */
function swapState(next) {
  if (!next) return app.state;
  if (!app.state || app.state === next) { app.state = next; return next; }
  const cur = app.state;
  for (const k of Object.keys(cur)) if (!(k in next)) delete cur[k];
  Object.assign(cur, next);
  return cur;
}

/** 顶栏「数据已变动 · 待重算」提示 */
function syncStaleHint() {
  const el = $('#staleHint');
  if (el) el.style.display = app.stale ? '' : 'none';
  document.body.classList.toggle('calc-stale', !!app.stale);
}

/* ------------------------------------------------------------------ *
 * 地图同步
 * ------------------------------------------------------------------ */

function syncMapCells(st) {
  const N = chunkCount(st);
  st.mapCells = (st.mapCells || []).map(normalizeMapCell);
  if (st.mapCells.length > N) st.mapCells.length = N;
  const used = new Set(st.mapCells.map((c) => c.mr + ',' + c.mc));
  for (const [mr, mc] of defaultMapPositions(N)) {
    if (st.mapCells.length >= N) break;
    if (used.has(mr + ',' + mc)) continue;
    st.mapCells.push({ mr, mc, type: 'full', loadCap: LOAD_CAP, mask: new Array(256).fill(1) });
    used.add(mr + ',' + mc);
  }
  for (let mr = 0; mr < 8 && st.mapCells.length < N; mr++) for (let mc = 0; mc < 8 && st.mapCells.length < N; mc++) {
    if (used.has(mr + ',' + mc)) continue;
    st.mapCells.push({ mr, mc, type: 'full', loadCap: LOAD_CAP, mask: new Array(256).fill(1) });
    used.add(mr + ',' + mc);
  }
  st.mapCells = st.mapCells.slice(0, N);
  if (!st.params.hasPartial) st.mapCells.forEach((c) => { c.type = 'full'; });
}

/* ------------------------------------------------------------------ *
 * 渲染
 * ------------------------------------------------------------------ */

function renderAll() {
  const st = app.state;
  if (!st.currentPlan) return;
  app.refreshZone();
  renderParams(app);
  renderMap(app);
  renderInventory(app);
  renderAdjust(app);
  renderDegEntries(app);
  renderToday(app);
  renderDiff(app);
  renderPick(app);
  renderFieldUse(app);
  renderKeepIdle(app);
  renderIslands(app);
  renderRoutes(app);
  renderAllRoutes(app);
  renderKPI(app);
  renderChunks(app);
  renderFullField(app);
  applyFoldState();
  syncStaleHint();
}

/* ------------------------------------------------------------------ *
 * 完全重算确认 + 进度
 * ------------------------------------------------------------------ */

let progressBusy = false;
const WARN_TITLE = '<span class="warn-ico">⚠</span> 完全重算将覆盖当前摆放';
const FRESH_FRAMES = [
  [8, '读取库存与区块约束', '校验初始库存、当日新花、不完整区块与可用负载'],
  [26, '计算自适应新花预留', '按有效花朵数与区块容量分摊预留负载'],
  [48, '枚举配方与配对组合', '构建亲本上限与候选配对'],
  [72, '蒙特卡洛模拟与产出评估', '逐格模拟落点占用与蓝 10 / 紫 8 / 金 6 上限截断'],
  [88, '生成 16×16 网格并映射采摘状态', '正在执行完整重排…'],
];
const UPDATE_FRAMES = [
  [12, '读取当日新花与库存', '核对初始库存、手动调整与退化登记'],
  [38, '比对基准摆放', '在保留现有配对的前提下定位可补位空格'],
  [64, '模拟产出与负载', '逐格评估落点占用、新花负载与每日上限'],
  [88, '刷新 16×16 网格与清单', '生成差异、分区清单与采摘表'],
];

function setRecalcProgress(pct, label, sub) {
  const bar = $('#recalcBar'), pctEl = $('#recalcPct'), step = $('#recalcStep'), sb = $('#recalcSub');
  if (bar) { bar.style.width = pct + '%'; bar.classList.toggle('done', pct >= 100); }
  if (pctEl) pctEl.textContent = pct + '%';
  if (label && step) step.textContent = label;
  if (sub && sb) sb.textContent = sub;
}
function closeRecalcModal() {
  const m = $('#recalcMask'), t = $('#recalcTitle'), w = $('#recalcWarn'), p = $('#recalcProgress'), b = $('#recalcBackup');
  if (m) m.style.display = 'none';
  if (t) t.innerHTML = WARN_TITLE;
  if (w) w.style.display = 'block';
  if (p) p.style.display = 'none';
  if (b) b.textContent = '先导出备份';
  setRecalcProgress(0, '准备中…', '正在计算，请勿关闭页面…');
}

// 重算时在弹窗内显示进度条（仅由重算按钮触发）
async function withProgress(title, fn, frames, delay = 120) {
  if (progressBusy) return;
  progressBusy = true;
  const t = $('#recalcTitle'), w = $('#recalcWarn'), p = $('#recalcProgress'), m = $('#recalcMask');
  if (t) t.innerHTML = '<span class="warn-ico">⏳</span> ' + esc(title);
  if (w) w.style.display = 'none';
  if (p) p.style.display = 'block';
  if (m) m.style.display = 'flex';
  for (const [pct, label, sub] of (frames || UPDATE_FRAMES)) {
    setRecalcProgress(pct, label, sub);
    await new Promise((r) => setTimeout(r, delay));
  }
  try {
    const res = fn();
    if (res === false) { progressBusy = false; closeRecalcModal(); return; }
    if (res && typeof res.then === 'function') await res;
    setRecalcProgress(100, '完成', typeof res === 'string' ? res : '已更新摆放与清单');
    await new Promise((r) => setTimeout(r, 260));
  } catch (err) {
    setRecalcProgress(100, '操作失败：' + (err && err.message ? err.message : String(err)), '请重试');
    toast('操作失败：' + (err && err.message ? err.message : String(err)), true);
    progressBusy = false;
    return;
  }
  progressBusy = false;
  closeRecalcModal();
}

function askFreshReplan() {
  if (progressBusy) return;
  const t = $('#recalcTitle'), w = $('#recalcWarn'), p = $('#recalcProgress'), m = $('#recalcMask'), b = $('#recalcBackup');
  if (t) t.innerHTML = WARN_TITLE;
  if (w) w.style.display = 'block';
  if (p) p.style.display = 'none';
  if (b) b.textContent = '先导出备份';
  setRecalcProgress(0, '准备中…', '正在计算，请勿关闭页面…');
  if (m) m.style.display = 'flex';
}

/**
 * 推进次日：花苞恢复开放、清「今日已摘」标记，然后按新一天的状态做「最少改动更新摆放」
 * （顶栏「推进次日」与采摘面板按钮共用；进度弹窗只在用户点按钮时出现）。
 */
function advanceDayWithReplan() {
  withProgress('推进次日（花苞恢复花朵）', () => {
    const r = actAdvanceDay(app.state);
    const plan = app.recalcMinimal();
    renderAll();
    const parts = [];
    if (r && r.cells) parts.push(`恢复 ${r.cells} 格花苞`);
    if (r && r.buds) parts.push(`恢复 ${r.buds} 株库存花苞`);
    const zn = plan && plan.diff && plan.diff.zoneChanges ? plan.diff.zoneChanges.length : 0;
    return `已推进到次日${parts.length ? '：' + parts.join('、') : '（当前没有花苞 / 今日已摘标记）'}，已按最少改动更新摆放${zn ? `（区域调整 ${zn} 种）` : '（区域无变化）'}`;
  }, UPDATE_FRAMES, 100);
}

function doFreshReplan() {
  const st = app.state;
  const oldGrids = cloneGrids(st.baseline || []);
  syncMapCells(st);
  freshReplan(st);
  remapCellState(st, oldGrids, st.baseline);
  st.params.keepZoneManual = {};
  app.refreshZone();
  app.stale = false;
  persist();
  renderAll();
  toast('已按当前库存完全重排摆放方案');
}

/* ------------------------------------------------------------------ *
 * 图鉴点亮弹窗
 * ------------------------------------------------------------------ */

let codexDraft = new Set();

function renderCodexModal() {
  const st = app.state;
  const f = ($('#codexFilter') || {}).value || 'all';
  const litN = [...codexDraft].filter((k) => ALL_COLOR_KEYS.includes(k)).length;
  const breedLit = [...codexDraft].filter((k) => BREEDABLE_KEYS.has(k)).length;
  const cnt = $('#codexCount'), foot = $('#codexFoot'), body = $('#codexBody');
  if (cnt) cnt.textContent = `已点亮 ${litN} / ${ALL_COLOR_KEYS.length} 种（可杂交 ${breedLit} / ${BREEDABLE_KEYS.size}）`;
  if (foot) foot.textContent = `共 ${ALL_COLOR_KEYS.length} 种花色，其中基础色 ${ALL_COLOR_KEYS.length - BREEDABLE_KEYS.size} 种仅记录图鉴状态、不影响配方优先级；点亮状态随完整导出保存`;
  if (!body) return;
  let html = '';
  for (const cat of ['permanent', 'season', 'starsea']) {
    const cg = CATEGORY[cat];
    if (!cg) continue;
    const cards = cg.species.map((sp) => {
      const items = Object.keys(FLOWER_BOOK[sp].colors).filter((col) => {
        const on = codexDraft.has(ckey(sp, col));
        return f === 'all' || (f === 'lit' ? on : !on);
      }).map((col) => {
        const ck = ckey(sp, col), on = codexDraft.has(ck), d = cdepth(sp, col);
        return `<button type="button" class="codex-item ${on ? 'lit' : ''}" data-ck="${ck}" title="${esc(FLOWER_BOOK[sp].name)}·${esc(cname(sp, col))}（${DEPTH_NAME[d]}品质）${on ? ' · 已点亮' : ' · 未点亮'}">${chipHtml(sp, col)}${esc(cname(sp, col))}<span class="mark">${on ? '✓' : '○'}</span></button>`;
      }).join('');
      if (!items) return '';
      return `<div class="codex-sp"><span class="codex-sp-name">${esc(FLOWER_BOOK[sp].name)}</span>${items}</div>`;
    }).filter(Boolean).join('');
    if (cards) html += `<div class="codex-group"><h4>${esc(cg.label)}</h4><div class="codex-species">${cards}</div></div>`;
  }
  body.innerHTML = html || '<div class="sub" style="padding:18px">当前筛选下没有花色</div>';
}

function openCodexModal() {
  const st = app.state;
  codexDraft = new Set(st.codexLit || []);
  const f = $('#codexFilter'); if (f) f.value = 'all';
  renderCodexModal();
  const m = $('#codexMask'); if (m) m.style.display = 'flex';
}
function closeCodexModal() { const m = $('#codexMask'); if (m) m.style.display = 'none'; }

function applyCodexDraft() {
  const st = app.state;
  st.codexLit = [...codexDraft].filter((k) => ALL_COLOR_KEYS.includes(k));
  persist();
}

function bindCodexModal() {
  const body = $('#codexBody');
  if (body) body.addEventListener('click', (e) => {
    const btn = e.target.closest('.codex-item'); if (!btn) return;
    const ck = btn.dataset.ck;
    if (codexDraft.has(ck)) codexDraft.delete(ck); else codexDraft.add(ck);
    renderCodexModal();
  });
  const on = (id, fn) => { const el = $('#' + id); if (el) el.addEventListener('click', fn); };
  on('codexAll', () => { codexDraft = new Set(ALL_COLOR_KEYS); renderCodexModal(); });
  on('codexNone', () => { codexDraft = new Set(); renderCodexModal(); });
  on('codexFromInv', () => {
    const st = app.state;
    codexDraft = new Set(Object.keys(st.inv).filter((k) => ALL_COLOR_KEYS.includes(k) && (st.inv[k] === Infinity || st.inv[k] > 0)));
    renderCodexModal();
  });
  on('codexFromField', () => {
    const st = app.state, s = new Set();
    (st.baseline || []).forEach((g) => g.forEach((row) => row.forEach((t) => { if (t !== '.') s.add(t); })));
    codexDraft = new Set([...s].filter((k) => ALL_COLOR_KEYS.includes(k)));
    renderCodexModal();
  });
  const f = $('#codexFilter'); if (f) f.addEventListener('change', renderCodexModal);
  on('codexCancel', () => { closeCodexModal(); });
  on('codexClearObj', () => {
    const st = app.state;
    if (st.params.objective === 'codex') st.params.objective = 'gold';
    applyCodexDraft();
    closeCodexModal();
    app.markStale(); renderAll();
  });
  on('codexSave', () => {
    const st = app.state;
    st.params.objective = 'codex';
    applyCodexDraft();
    closeCodexModal();
    withProgress('应用图鉴点亮并重新生成', () => {
      const oldGrids = cloneGrids(st.baseline || []);
      freshReplan(st);
      remapCellState(st, oldGrids, st.baseline);
      app.refreshZone(); app.stale = false; persist(); renderAll();
      return '已按图鉴优先重排方案';
    }, FRESH_FRAMES, 90);
  });
  const m = $('#codexMask');
  if (m) m.addEventListener('click', (e) => { if (e.target === m) closeCodexModal(); });
}

/* ------------------------------------------------------------------ *
 * 摆放图空格 → 实际杂交结果登记弹窗
 * ------------------------------------------------------------------ */

let resultTarget = null;

function fillResColors(prefer) {
  const spEl = $('#resSp'), sel = $('#resColor');
  if (!spEl || !sel) return;
  const sp = spEl.value;
  sel.innerHTML = colorOptions(sp, prefer, DEPTH_NAME);
}

function openResultModal(ci, r, c) {
  const st = app.state;
  const g = currentChunkGrid(st, ci);
  if (!g || g[r][c] !== '.') return;
  resultTarget = { ci, r, c };
  const cr = st.crossResults[`${ci}:${r}:${c}`];
  const pos = $('#resultPos');
  if (pos) pos.innerHTML = `区块 <b>${ci + 1}</b> · 第 <b>${r + 1}</b> 行 第 <b>${c + 1}</b> 列 · 该格为留空/子代落点，登记后自动加入库存与「当日新杂交出的花」。`;
  const parents = chunkParentSummary(st, ci);
  const parEl = $('#resultParents');
  if (parEl) parEl.innerHTML = parents.length
    ? parents.map((p) => `<span class="codex-item" style="cursor:default">${chipHtml(p.sp, p.color, 'sm')}${esc(FLOWER_BOOK[p.sp].name)}${esc(cname(p.sp, p.color))} ×${p.count}</span>`).join('')
    : '<span class="sub">当前区块暂无父本，可手动选择任意花种花色</span>';
  const sugs = crossSuggestions(st, ci, r, c);
  const lab = $('#resultSuggestLabel');
  if (lab) lab.textContent = sugs.length
    ? '该落点附近可产出的配方结果（点击快速带入，按邻近与品质排序）：'
    : '附近暂无可配对配方，可在下方手动选择任意花种花色：';
  const sugEl = $('#resultSuggest');
  if (sugEl) {
    sugEl.innerHTML = sugs.length
      ? sugs.map((s, i) => `<button type="button" class="codex-item lit" data-si="${i}" title="${esc(FLOWER_BOOK[s.sp].name)}·${esc(cname(s.sp, s.parents[0].color))} + ${esc(cname(s.sp, s.parents[1].color))} → ${esc(cname(s.sp, s.color))}（${DEPTH_NAME[s.depth]}品质）${s.near ? ' · 紧邻该格' : ''}">${chipHtml(s.sp, s.color, 'sm')}${esc(FLOWER_BOOK[s.sp].name)}${esc(cname(s.sp, s.color))}<span class="mark">${s.near ? '邻' : '配方'}</span></button>`).join('')
      : '<span class="sub">—</span>';
    sugEl.querySelectorAll('button[data-si]').forEach((b) => b.addEventListener('click', () => {
      const s = sugs[Number(b.dataset.si)];
      const spEl = $('#resSp');
      if (spEl) spEl.value = s.sp;
      fillResColors(s.color);
    }));
  }
  const spEl = $('#resSp'), cnt = $('#resCount'), stEl = $('#resState'), clr = $('#resClear');
  if (spEl) spEl.value = cr ? cr.sp : (sugs[0] ? sugs[0].sp : 'ice');
  fillResColors(cr ? cr.color : (sugs[0] ? sugs[0].color : null));
  if (cnt) cnt.value = cr ? cr.n : 1;
  if (stEl) stEl.value = cr ? cr.state : 'bud';
  if (clr) clr.style.display = cr ? 'inline-flex' : 'none';
  const m = $('#resultMask'); if (m) m.style.display = 'flex';
}
function closeResultModal() {
  const m = $('#resultMask'); if (m) m.style.display = 'none';
  resultTarget = null;
}

function bindResultModal() {
  const spEl = $('#resSp');
  if (spEl) spEl.addEventListener('change', () => fillResColors());
  const on = (id, fn) => { const el = $('#' + id); if (el) el.addEventListener('click', fn); };
  on('resCancel', closeResultModal);
  on('resSave', () => {
    if (!resultTarget) return;
    const { ci, r, c } = resultTarget;
    const sp = $('#resSp').value, col = $('#resColor').value;
    const n = Math.max(1, Math.floor(Number($('#resCount').value) || 1));
    const state = $('#resState').value;
    recordCrossResult(app.state, ci, r, c, sp, col, n, state);
    closeResultModal();
    app.markStale(); renderAll();
    toast('已登记实际杂交结果并同步到当日新花（方案待重算）');
  });
  on('resClear', () => {
    if (!resultTarget) return;
    const { ci, r, c } = resultTarget;
    removeCrossResult(app.state, ci, r, c);
    closeResultModal();
    app.markStale(); renderAll();
  });
  const m = $('#resultMask');
  if (m) m.addEventListener('click', (e) => { if (e.target === m) closeResultModal(); });
}

/* ------------------------------------------------------------------ *
 * 上游观测 JSON 弹窗
 * ------------------------------------------------------------------ */

let upLastDoc = null;

function upDeps() {
  return { chunkCount: () => chunkCount(app.state), chunkParentCells: (ci) => chunkParentCells(app.state, ci), currentChunkGrid: (ci) => currentChunkGrid(app.state, ci) };
}

function readUpOptions() {
  const v = (id) => { const el = $('#' + id); return el ? el.value.trim() : ''; };
  return {
    date: v('upDate'), source: v('upSource') || UP_DEFAULT_SOURCE, uid: v('upUid'),
    water: Number(v('upWater')) || 0, mixedMode: v('upMixedBlocks') || 'split',
    sampling: v('upSampling') || '不确定', collection: v('upCollection') || '自己的账号直接记录',
  };
}

function buildUpNow() {
  const o = readUpOptions();
  const deps = upDeps();
  const r = buildUpstreamDoc(app.state, o, deps);
  const gridText = buildUpGridText(app.state, o, deps);
  upLastDoc = { ...r, gridText };
  return { ...r, o, gridText };
}

/** 合并同类警告，避免提示区过长（混种拆地块 / 省略网格 / 白品质子代不计入） */
function summarizeUpWarns(warns) {
  const mixed = [], omit = [], white = new Map(), other = [];
  for (const w of warns || []) {
    let m;
    if ((m = w.match(/^区块 (\d+) 混种（(\d+) 种花）：/))) mixed.push(`区块 ${m[1]}（${m[2]} 种花）`);
    else if ((m = w.match(/^区块 (\d+) 省略亲本网格/))) omit.push('区块 ' + m[1]);
    else if ((m = w.match(/^区块 (\d+) 登记的白品质子代不计入/))) white.set(m[1], (white.get(m[1]) || 0) + 1);
    else other.push(w);
  }
  const out = [];
  if (mixed.length) out.push(`混种区块（${mixed.join('、')}）：按「区块 + 花种」拆成多个地块，各自提交实测数量与落点备注`);
  if (omit.length) out.push(`省略亲本网格（${omit.join('、')}）：不把其他花种格伪装成空地，完整布局请到 GitHub Issue 附截图或 16×16 网格文本`);
  if (white.size) out.push(`白品质子代不计入 results（上游只收蓝/紫/金）：${[...white.entries()].map(([ci, n]) => `区块 ${ci} ×${n}`).join('、')}`);
  return out.concat(other);
}

function renderUpstreamPreview() {
  const { doc, warns, errors, registered, gridText } = buildUpNow();
  const warnTxt = summarizeUpWarns(warns);
  const ta = $('#upJson'); if (ta) ta.value = formatUpDoc(doc);
  const tot = doc.plots.reduce((a, p) => a + p.results.reduce((b, r) => b + r.children, 0), 0);
  const newTot = doc.plots.reduce((a, p) => a + p.results.reduce((b, r) => b + r.new_color, 0), 0);
  const sum = $('#upSummary');
  if (sum) sum.innerHTML = `<b>${esc(doc.date || '—')}</b> · 代号 <b>${esc(doc.source || '未填')}</b> · 浇水 <b>${doc.plots[0] ? doc.plots[0].water : '—'} 次</b> · ${doc.plots.length} 个地块 · 图上登记子代 <b>${registered}</b> 株（results 合计 ${tot} 株，新色 ${newTot} 株）· 结算前布局文本 ${gridText.split('\n').length} 行`;
  const box = $('#upCheck');
  if (box) {
    if (errors.length) {
      box.className = 'note danger';
      box.innerHTML = '<b>⚠ 需先修正：</b><br>' + errors.map((e) => '· ' + esc(e)).join('<br>') + (warnTxt.length ? '<br><span class="sub">' + warnTxt.map((w) => '· ' + esc(w)).join('<br>') + '</span>' : '');
    } else {
      box.className = 'note ok';
      box.innerHTML = '<b>✓ 已通过上游格式自检</b>（同账号当日新色上限、网格字符、备注安全与 256 KiB 限制）' +
        (warnTxt.length ? '<br><span class="sub">提示：<br>' + warnTxt.map((w) => '· ' + esc(w)).join('<br>') + '</span>' : '');
    }
  }
}

function openUpstreamModal() {
  const d = $('#upDate'), s = $('#upSource');
  if (d) d.value = bjToday();
  if (s && !s.value) s.value = UP_DEFAULT_SOURCE;
  renderUpstreamPreview();
  const m = $('#upstreamMask'); if (m) m.style.display = 'flex';
}
function closeUpstreamModal() { const m = $('#upstreamMask'); if (m) m.style.display = 'none'; }

function bindUpstreamModal() {
  ['upDate', 'upSource', 'upUid', 'upWater', 'upMixedBlocks'].forEach((id) => {
    const el = $('#' + id); if (el) el.addEventListener('input', renderUpstreamPreview);
  });
  const on = (id, fn) => { const el = $('#' + id); if (el) el.addEventListener('click', fn); };
  on('upCancel', closeUpstreamModal);
  const m = $('#upstreamMask');
  if (m) m.addEventListener('click', (e) => { if (e.target === m) closeUpstreamModal(); });
  on('upCopy', async () => {
    const ta = $('#upJson'); if (!ta) return;
    const ok = await copyText(ta.value);
    toast(ok ? '已复制 JSON' : '复制失败，请手动选择文本', !ok);
  });
  on('upCopyGrid', async () => {
    const { gridText } = buildUpNow();
    const ok = await copyText(gridText);
    toast(ok ? '已复制「结算前布局、子代位置与备注」文本' : '复制失败，请重试', !ok);
  });
  on('upDownload', () => {
    const { doc, errors } = buildUpNow();
    if (errors.length) { alert('请先修正校验问题：\n' + errors.join('\n')); return; }
    downloadText(`${doc.date}_${doc.source}.json`, formatUpDoc(doc) + '\n');
  });
  on('upReport', () => {
    const { errors } = buildUpNow();
    if (errors.length) { alert('请先修正校验问题：\n' + errors.join('\n')); return; }
    window.open('https://kazari-qwp.github.io/petit-planet-flower-breeding/', '_blank', 'noopener,noreferrer');
  });
  on('upOpen', async () => {
    const { doc, errors, o, gridText } = buildUpNow();
    if (errors.length) { alert('请先修正校验问题：\n' + errors.join('\n')); return; }
    const base = { sampling: o.sampling, collection: o.collection };
    const mk = (withResult, withGrid) => buildIssueUrl(doc, { ...base, grid: withGrid ? gridText : '', withResult });
    const LIMIT = 7000; // GitHub 对超长 URL 会拒绝（414），超过时把放不下的那栏复制到剪贴板
    let url = mk(true, true);
    let paste = []; // 需要手动粘贴的栏
    if (url.length > LIMIT) {
      if (mk(false, true).length <= LIMIT) { url = mk(false, true); paste = ['result']; }
      else if (mk(true, false).length <= LIMIT) { url = mk(true, false); paste = ['grid']; }
      else { url = mk(false, false); paste = ['result', 'grid']; }
    }
    const tips = [];
    if (paste.includes('result')) {
      const ok = await copyText(formatUpDoc(doc));
      tips.push(`已${ok ? '' : '尝试'}复制 JSON：请粘贴到「地块、花种、亲本配方、好友浇水次数、目标品质、子代总数、新色数」栏`);
    }
    if (paste.includes('grid')) {
      if (!paste.includes('result')) {
        const ok = await copyText(gridText);
        tips.push(`已${ok ? '' : '尝试'}复制「结算前布局」文本：请粘贴到「结算前布局、子代位置与备注」栏`);
      } else tips.push('「结算前布局、子代位置与备注」文本请回到本页点「复制布局文本」再粘贴');
    }
    // GitHub 不支持通过链接预填下拉框与勾选框（社区 #5288），提醒手动选择
    const remind = `GitHub 不支持链接预填下拉框与勾选框，请手动选择：「看到结果前是否已选定这个账号…」= ${o.sampling}；「数据采集方式」= ${o.collection}；并勾选「公开确认」。`;
    if (tips.length) alert(`记录较长，部分栏位改为复制粘贴：\n· ${tips.join('\n· ')}\n\n${remind}\n另请附上当天花田原图。`);
    else toast('已打开 GitHub：下拉框与公开确认需手动选择（GitHub 不支持链接预填）');
    window.open(url, '_blank', 'noopener,noreferrer');
  });
}

/* ------------------------------------------------------------------ *
 * 云端同步（手动拉取 / 手动上传；沿用 JsonSync 协议）
 * ------------------------------------------------------------------ */

let cloud = { server: 'https://sync.ycitus.top', username: '', token: '', ts: 0, lastSyncAt: '', note: '', cache: null };
let cloudBusy = false, cloudSyncBusy = false;

function cloudProgress(title, pct, text) {
  const t = $('#cloudProgTitleTxt'), bar = $('#cloudProgBar'), tx = $('#cloudProgressText'), m = $('#cloudProgressMask');
  if (t) t.textContent = title || '云端同步中…';
  if (bar) { bar.style.width = Math.max(0, Math.min(100, pct || 0)) + '%'; bar.classList.toggle('done', (pct || 0) >= 100); }
  if (text && tx) tx.textContent = text;
  if (m) m.style.display = 'flex';
}
function closeCloudProgress() {
  const t = $('#cloudProgTitleTxt'), bar = $('#cloudProgBar'), tx = $('#cloudProgressText'), m = $('#cloudProgressMask');
  if (t) t.textContent = '云端同步中…';
  if (bar) { bar.style.width = '0%'; bar.classList.remove('done'); }
  if (tx) tx.textContent = '';
  if (m) m.style.display = 'none';
}
function cloudStatus(msg, isErr) {
  const el = $('#cloudStatus');
  if (el) { el.className = 'note ' + (isErr ? 'danger' : 'ok'); el.textContent = msg; }
  const btn = $('#cloudBtn');
  if (btn) btn.textContent = '☁ 云端同步';
}

function cloudApplyDoc(doc) {
  if (!doc || typeof doc !== 'object') return false;
  cloudBusy = true;
  try {
    const parsed = stateFromCloudDoc(doc);
    if (!parsed) return false;
    const st = swapState(parsed.state);
    const grids = parsed.grids;
    if (typeof doc.note === 'string') cloud.note = doc.note;
    if (validGrids(grids)) {
      st.params.chunks = Math.min(8, grids.length);
      st.baseline = cloneGrids(grids);
      syncMapCells(st);
      app.refreshZone();
      renderAll();
      restorePlanFromBaseline(st, grids);
      renderAll();
    } else {
      app.recalc(); renderAll();
    }
    app.stale = false; syncStaleHint();
    return true;
  } finally { cloudBusy = false; }
}

/** 手动上传：把本地当前数据（带简介）提交为新版本 */
async function cloudUpload(noteInput) {
  if (cloudSyncBusy) return 'busy';
  if (!cloud.username || !cloud.token) throw new Error('请先填写用户名与授权 token');
  cloudSyncBusy = true;
  const note = String(noteInput ?? '').trim() || bjFormat(bjNowISO());
  cloudProgress('上传云端…', 20, '正在比较云端状态…');
  try {
    let probe = null;
    try { probe = await cloudRequest(cloud, '/api/data?ts=' + (Number(cloud.ts) || 0), 'GET'); } catch (e) { probe = null; }
    if (probe && probe.status === 'behind' && probe.ts && probe.ts !== Number(cloud.ts)) {
      const ok = confirm(`云端已有更新的版本（云端 ts=${probe.ts}，本地记录 ts=${cloud.ts}）。\n继续上传会用本地数据覆盖云端最新版（旧版本仍可在历史里回退），确认上传？`);
      if (!ok) return 'cancelled';
    }
    const doc = cloudDoc(app.state, note);
    const ts = Math.max(Number(cloud.ts) || 0, Date.now()) + 1;
    cloudProgress('上传云端…', 60, '正在提交本地数据…');
    const out = await cloudRequest(cloud, '/api/data', 'PUT', { ts, data: doc });
    if (out.status !== 'saved') throw new Error('服务端返回异常：' + JSON.stringify(out));
    cloud.ts = out.ts; cloud.cache = doc; cloud.note = note; cloud.lastSyncAt = bjNowISO();
    cloudProgress('上传云端…', 96, '正在保存同步时间戳…');
    saveCloud(cloud);
    const n = $('#cloudNote'); if (n) n.value = note;
    cloudStatus(`上传成功：已生成版本 ts=${cloud.ts} · 简介：${note}`);
    return 'saved';
  } catch (e) {
    const msg = e.name === 'AbortError' ? '请求超时' : e.message;
    cloudStatus('上传失败：' + msg + (/fetch|Failed|CORS/i.test(msg) ? '（服务端未开启 CORS 时请重新部署支持 CORS 的 server.py）' : ''), true);
    throw e;
  } finally { cloudSyncBusy = false; closeCloudProgress(); }
}

/** 手动拉取：把云端较新的数据应用到本地 */
async function cloudPull() {
  if (cloudSyncBusy) return 'busy';
  if (!cloud.username || !cloud.token) throw new Error('请先填写用户名与授权 token');
  cloudSyncBusy = true;
  cloudProgress('拉取云端…', 30, '正在获取云端数据…');
  try {
    let probe;
    try {
      probe = await cloudRequest(cloud, '/api/data?ts=' + (Number(cloud.ts) || 0) + '&full=1', 'GET');
    } catch (e) {
      if (e.status === 400 && e.body && e.body.error === 'missing_data') {
        cloudStatus('云端没有比本地更新的版本（本地时间戳更新）。若确认以本地为准，请点「上传同步」把本地存上去。');
        return 'up_to_date';
      }
      throw e;
    }
    if (probe.status === 'up_to_date') {
      cloudStatus('云端没有比本地更新的版本（已是最新）。');
      return 'up_to_date';
    }
    if (probe.status !== 'behind') throw new Error('服务端返回异常：' + JSON.stringify(probe));
    const doc = probe.data || cloudApplyPatch(cloud.cache || {}, probe.patch || []);
    cloudProgress('拉取云端…', 70, '正在应用云端数据…');
    cloudApplyDoc(doc);
    cloud.ts = probe.ts; cloud.cache = doc; cloud.lastSyncAt = bjNowISO();
    if (typeof doc.note === 'string') cloud.note = doc.note;
    saveCloud(cloud);
    const n = $('#cloudNote'); if (n && cloud.note) n.value = cloud.note;
    cloudStatus(`拉取成功：已应用云端版本 ts=${cloud.ts}${cloud.note ? ' · 简介：' + cloud.note : ''}`);
    return 'pulled';
  } catch (e) {
    const msg = e.name === 'AbortError' ? '请求超时' : e.message;
    cloudStatus('拉取失败：' + msg + (/fetch|Failed|CORS/i.test(msg) ? '（服务端未开启 CORS 时请重新部署支持 CORS 的 server.py）' : ''), true);
    throw e;
  } finally { cloudSyncBusy = false; closeCloudProgress(); }
}

async function cloudLoadHistory(inner) {
  if (!inner && cloudSyncBusy) return [];
  if (!cloud.username || !cloud.token) throw new Error('请先配置用户名与授权 token');
  if (!inner) { cloudSyncBusy = true; cloudProgress('读取版本历史…', 40, '正在向服务端请求近 10 条版本…'); }
  try {
    const out = await cloudRequest(cloud, '/api/history?limit=50', 'GET');
    const all = Array.isArray(out.history) ? out.history : [];
    const list = historyLatest(all, 10); // 最近 10 条版本（含最新，第一条即最新）
    const box = $('#cloudHistoryList');
    if (!box) return list;
    if (!list.length) {
      box.innerHTML = '<div class="sub">云端暂无历史版本。</div>';
      return list;
    }
    // 简介：优先用 /api/history 返回的 note；旧服务端没有该字段时回退到 /api/commit 的 patch 里找 /note
    const notes = await Promise.all(list.map(async (h) => {
      if (typeof h.note === 'string') return h.note;
      try {
        const c = await cloudRequest(cloud, '/api/commit/' + h.ts, 'GET');
        let n = '';
        for (const op of (c.commit && c.commit.patch) || []) {
          if (op.path === '/note') n = op.op === 'remove' ? '' : String(op.value || '');
        }
        return n;
      } catch (e) { return ''; }
    }));
    box.innerHTML = list.map((h, i) =>
      `<div class="stat-line"><span><b>${i === 0 ? '最新 · 当前版本' : (i === 1 ? '上一步' : '前 ' + i + ' 步')}</b> · ${esc(bjFormat(h.created_at))} · ${h.ops ?? 0} 处变更 · ts=${h.ts}` +
      `<br><span class="sub">简介：${esc(notes[i] || '（无）')}</span></span>` +
      (i === 0
        ? `<span class="badge ok">最新</span><button class="btn sm primary" data-pull="${h.ts}">拉取此版本</button>`
        : `<button class="btn sm" data-rollback="${h.ts}">回退到此版本</button>`) + '</div>').join('');
    box.querySelectorAll('[data-rollback]').forEach((b) => b.addEventListener('click', () => cloudRollback(Number(b.dataset.rollback))));
    box.querySelectorAll('[data-pull]').forEach((b) => b.addEventListener('click', () => cloudPullVersion(Number(b.dataset.pull))));
    return list;
  } finally { if (!inner) { cloudSyncBusy = false; closeCloudProgress(); } }
}

/**
 * 历史第一条（云端最新版本）的「拉取此版本」按钮：
 * 强制取云端当前最新完整数据覆盖本地（即使本地时间戳领先或相等）。
 */
async function cloudPullVersion(ts) {
  if (cloudSyncBusy) return;
  if (!cloud.username || !cloud.token) { cloudStatus('请先填写用户名与授权 token', true); return; }
  cloudSyncBusy = true;
  cloudProgress('拉取云端版本…', 30, '正在获取云端最新数据…');
  try {
    // ts=0 + full=1：无论本地时间戳处于什么状态，都返回服务器当前最新的完整数据
    let out;
    try {
      out = await cloudRequest(cloud, '/api/data?ts=0&full=1', 'GET');
    } catch (e) {
      if (e.status === 400 && e.body && e.body.error === 'missing_data') {
        cloudStatus('云端还没有上传过数据。', true);
        return;
      }
      throw e;
    }
    if (out.status !== 'behind' || !out.data) throw new Error('服务端返回异常：' + JSON.stringify(out));
    cloudProgress('拉取云端版本…', 70, '正在应用云端数据…');
    cloudApplyDoc(out.data);
    cloud.ts = out.ts; cloud.cache = out.data; cloud.lastSyncAt = bjNowISO();
    if (typeof out.data.note === 'string') cloud.note = out.data.note;
    saveCloud(cloud);
    const n = $('#cloudNote'); if (n && cloud.note) n.value = cloud.note;
    cloudProgress('拉取云端版本…', 90, '正在刷新版本历史…');
    await cloudLoadHistory(true);
    cloudStatus(`已拉取云端最新版本 ts=${out.ts}${cloud.note ? ' · 简介：' + cloud.note : ''}`);
  } catch (e) {
    const msg = e.name === 'AbortError' ? '请求超时' : e.message;
    cloudStatus('拉取失败：' + msg, true);
  } finally {
    cloudSyncBusy = false;
    closeCloudProgress();
  }
}

async function cloudRollback(toTs) {
  if (cloudSyncBusy) return;
  if (!confirm(`确认回退服务端到 ts=${toTs}？\n将生成一条新提交（旧历史保留），并把回退后的数据同步到本页。`)) return;
  cloudSyncBusy = true;
  cloudProgress('服务端版本回退中…', 30, '正在提交回退请求，请勿重复点击…');
  try {
    const out = await cloudRequest(cloud, '/api/rollback', 'POST', { to_ts: toTs });
    if (out.status !== 'rolled_back' || !out.data) throw new Error('回退响应异常：' + JSON.stringify(out));
    cloudProgress('服务端版本回退中…', 70, '正在恢复本地数据…');
    cloudApplyDoc(out.data);
    cloud.ts = out.ts; cloud.cache = out.data; cloud.lastSyncAt = bjNowISO();
    if (typeof out.data.note === 'string') cloud.note = out.data.note;
    saveCloud(cloud);
    cloudProgress('服务端版本回退中…', 90, '正在刷新版本历史…');
    await cloudLoadHistory(true);
    cloudStatus(`已回退到 ts=${toTs}，生成新提交 ts=${out.ts} · 本地已同步`, false);
  } catch (e) {
    cloudStatus('回退失败：' + e.message, true);
  } finally {
    cloudSyncBusy = false;
    closeCloudProgress();
  }
}

function openCloudModal() {
  const s = $('#cloudServer'), u = $('#cloudUser'), t = $('#cloudToken'), btn = $('#cloudSaveSync'), note = $('#cloudNote');
  if (s) s.value = cloud.server || 'https://sync.ycitus.top';
  if (u) u.value = cloud.username || '';
  if (t) t.value = '';
  if (note) {
    note.value = '';
    note.placeholder = cloud.note
      ? `留空默认为当前北京时间（上次：${cloud.note}）`
      : '留空默认为当前北京时间，上传后显示在云端历史预览里';
  }
  const has = !!(cloud.username && cloud.token);
  if (btn) btn.textContent = has ? '上传同步' : '保存并上传';
  cloudStatus(has
    ? `已配置账号 ${cloud.username} · 上次同步 ${bjFormat(cloud.lastSyncAt) || '尚未同步'} · 云端 ts=${cloud.ts}。拉取与上传均为手动：点「拉取云端」拿最新版本，或点「上传同步」把本地存上去（时间均为北京时间）。`
    : '尚未配置凭据。向管理员获取服务地址、用户名与 token 后填入；凭据仅保存在本浏览器，不写入导出数据。');
  const m = $('#cloudMask'); if (m) m.style.display = 'flex';
}
function closeCloudModal() { const m = $('#cloudMask'); if (m) m.style.display = 'none'; }

function initCloud() {
  cloud = loadCloud();
  const on = (id, ev, fn) => { const el = $('#' + id); if (el) el.addEventListener(ev, fn); };
  const withCreds = async (fn) => {
    const srv = ($('#cloudServer') && $('#cloudServer').value.trim()) || 'https://sync.ycitus.top';
    const usr = ($('#cloudUser') && $('#cloudUser').value.trim()) || '';
    const tok = ($('#cloudToken') && $('#cloudToken').value.trim()) || cloud.token || '';
    if (!usr || !tok) { cloudStatus('请填写用户名与授权 token', true); return; }
    cloud.server = srv; cloud.username = usr; cloud.token = tok;
    try { await fn(); } catch (e) { cloudStatus(e.message, true); }
  };
  on('cloudBtn', 'click', openCloudModal);
  on('cloudHistoryBtn', 'click', () => withCreds(() => cloudLoadHistory()));
  on('cloudPull', 'click', () => withCreds(() => cloudPull()));
  on('cloudSaveSync', 'click', () => withCreds(async () => {
    const btn = $('#cloudSaveSync'); if (btn) btn.disabled = true;
    try { await cloudUpload($('#cloudNote') ? $('#cloudNote').value : ''); }
    finally { if (btn) btn.disabled = false; }
  }));
  on('cloudClear', 'click', () => {
    if (!confirm('清除本浏览器保存的用户名、token 与云端缓存？本地花田数据不受影响。')) return;
    cloud = { server: 'https://sync.ycitus.top', username: '', token: '', ts: 0, lastSyncAt: '', note: '', cache: null };
    try { localStorage.removeItem(CLOUD_KEY); localStorage.removeItem(CLOUD_CACHE_KEY); } catch (e) { /* 忽略 */ }
    openCloudModal();
  });
  const m = $('#cloudMask');
  if (m) m.addEventListener('click', (e) => { if (e.target === m) closeCloudModal(); });
  const pm = $('#cloudProgressMask');
  if (pm) pm.addEventListener('click', (e) => { if (e.target === pm && !cloudSyncBusy) closeCloudProgress(); });
  cloudStatus('云端同步为手动模式：点「☁ 云端同步」后，用「拉取云端」获取最新版本，或用「上传同步」把本地存上去。');
}

/* ------------------------------------------------------------------ *
 * 数据导入 / 导出
 * ------------------------------------------------------------------ */

function doExportJson() {
  const st = app.state;
  if (!st.currentPlan) return;
  const doc = buildExportDoc(st);
  downloadText(`星布谷地花田完整数据_${bjFileStamp()}.json`, JSON.stringify(doc, null, 2));
  toast('已导出完整数据 JSON');
}

function doImportJson(raw) {
  const parsed = parseExportDoc(raw);
  if (!parsed.ok) { alert('导入失败：' + parsed.msg); return; }
  const st = parsed.state;
  const grids = parsed.grids;
  if (!grids) {
    alert('导入失败：缺少有效的 16×16 网格（grids / chunks）');
    return;
  }
  if (invTotal(st.inv) === 0) {
    const fromGrid = usedInGrids(grids);
    if (invTotal(fromGrid) > 0) {
      const inv = decodeInv({ ...defaultInv(), ...fromGrid }, true);
      st.inv = inv;
      st.baseInv = null;
    }
  }
  const cur = swapState(st);
  cur.params.chunks = Math.min(8, grids.length);
  cur.baseline = cloneGrids(grids);
  syncMapCells(cur);
  app.refreshZone();
  renderAll();
  restorePlanFromBaseline(cur, grids);
  app.stale = false;
  renderAll();
  persist();
  toast(`导入成功：已原样还原 ${grids.length} 块摆放、库存、录入条目、采摘状态、地图与参数`);
}

function bindImportExport() {
  const exp = () => doExportJson();
  const imp = () => { const f = $('#importFile'); if (f) f.click(); };
  const on = (id, fn) => { const el = $('#' + id); if (el) el.addEventListener('click', fn); };
  on('exportJson', exp);
  on('importJson', imp);
  const f = $('#importFile');
  if (f) f.addEventListener('change', (e) => {
    const file = e.target.files[0]; if (!file) return;
    const rd = new FileReader();
    rd.onload = () => {
      try { doImportJson(rd.result); } catch (err) { alert('导入失败：' + err.message); }
      e.target.value = '';
    };
    rd.readAsText(file, 'utf-8');
  });
  // 顶栏快捷动作
  $$('[data-act]').forEach((b) => b.addEventListener('click', () => {
    const act = b.dataset.act;
    if (act === 'calc') askFreshReplan();
    else if (act === 'minimalUpdate') withProgress('最少改动更新摆放', () => {
      const plan = app.recalcMinimal(); renderAll();
      const zn = plan && plan.diff && plan.diff.zoneChanges ? plan.diff.zoneChanges.length : 0;
      return `已按最少改动更新摆放${zn ? `（区域调整 ${zn} 种）` : '（区域无变化）'}`;
    }, UPDATE_FRAMES, 100);
    else if (act === 'advanceDay') advanceDayWithReplan();
    else if (act === 'exportJson') doExportJson();
    else if (act === 'importJson') imp();
    if (['calc', 'minimalUpdate'].includes(act)) setPane('board', false);
    else if (act === 'advanceDay') setPane('pick', false);
  }));
}

/* ------------------------------------------------------------------ *
 * 折叠 / 工作台模式 / 侧栏
 * ------------------------------------------------------------------ */

function applyFoldState() {
  const st = app.state;
  const fold = st.foldState || {};
  $$('section.card').forEach((sec, i) => {
    const key = sec.dataset.foldKey || (sec.id || ('sec' + i));
    sec.dataset.foldKey = key;
    sec.classList.toggle('collapsed', !!fold[key]);
  });
}
function initFolds() {
  const st = app.state;
  if (!st.foldState || !Object.keys(st.foldState).length) st.foldState = loadFold() || {};
  // 事件委托：模块内容会被整体重绘（如参数面板），委托在 document 上避免监听丢失
  document.addEventListener('click', (e) => {
    const h = e.target.closest('section.card > h2');
    if (!h) return;
    if (e.target.closest('button, a, input, select, label')) return;
    const sec = h.parentElement;
    if (!sec) return;
    const key = sec.dataset.foldKey || sec.id;
    if (!key) return;
    setFold(key, !sec.classList.contains('collapsed'));
  });
  applyFoldState();
}
function setFold(key, collapsed) {
  const sec = document.querySelector(`section.card[data-fold-key="${key}"]`);
  if (sec) sec.classList.toggle('collapsed', collapsed);
  const st = app.state;
  if (!st.foldState) st.foldState = {};
  st.foldState[key] = collapsed;
  saveFold(st.foldState);
}
function foldAll(v) { $$('section.card').forEach((sec) => setFold(sec.dataset.foldKey, v)); }

const PANE_NAME = { board: '今日摆田', data: '库存与录入', islands: '星海采集', pick: '采摘与退化', zones: '分区清单', routes: '路线与说明' };
let ui = { mode: 'workbench', pane: 'board', navCollapsed: false };

function applyMode() {
  document.body.classList.toggle('workbench', ui.mode === 'workbench');
  document.body.classList.toggle('nav-collapsed', !!ui.navCollapsed);
  const mt = $('#modeToggle'), ml = $('#modeToggleLong'), nl = $('#navLongMode'), nt = $('#navToggle'), vn = $('#viewName');
  if (mt) mt.textContent = ui.mode === 'workbench' ? '长页面' : '工作台';
  if (ml) ml.style.display = ui.mode === 'workbench' ? 'inline-flex' : 'none';
  const lh = $('#longModeHint'); if (lh) lh.style.display = ui.mode === 'workbench' ? 'none' : 'inline';
  if (nl) { const sp = nl.querySelector('span'); if (sp) sp.textContent = ui.mode === 'workbench' ? '长页面模式' : '工作台模式'; }
  if (nt) nt.textContent = ui.navCollapsed ? '⇥' : '⇤';
  if (vn) vn.textContent = ui.mode === 'workbench' ? (PANE_NAME[ui.pane] || '') : '长页面（全展开）';
}
function setPane(p, scroll) {
  if (!PANE_NAME[p]) return;
  ui.pane = p;
  $$('.nav-item[data-pane]').forEach((b) => b.classList.toggle('active', b.dataset.pane === p));
  const ws = $('#workspace'); if (ws) ws.dataset.activePane = p;
  const vn = $('#viewName'); if (vn && ui.mode === 'workbench') vn.textContent = PANE_NAME[p];
  if (scroll && ui.mode === 'workbench') window.scrollTo(0, 0);
  saveUI(ui);
}
function setMode(m) {
  ui.mode = m; applyMode(); saveUI(ui);
  if (m === 'workbench') setPane(ui.pane, true);
}
function initWorkbench() {
  const saved = loadUI();
  if (saved && typeof saved === 'object') ui = { ...ui, ...saved };
  if (!PANE_NAME[ui.pane]) ui.pane = 'board';
  $$('.nav-item[data-pane]').forEach((b) => b.addEventListener('click', () => setPane(b.dataset.pane, true)));
  const on = (id, ev, fn) => { const el = $('#' + id); if (el) el.addEventListener(ev, fn); };
  on('modeToggle', 'click', () => setMode(ui.mode === 'workbench' ? 'long' : 'workbench'));
  on('modeToggleLong', 'click', () => setMode('workbench'));
  on('navLongMode', 'click', () => setMode(ui.mode === 'workbench' ? 'long' : 'workbench'));
  on('navToggle', 'click', () => { ui.navCollapsed = !ui.navCollapsed; applyMode(); saveUI(ui); });
  on('foldAll', 'click', () => foldAll(true));
  on('unfoldAll', 'click', () => foldAll(false));
  on('navFoldAll', 'click', () => foldAll(true));
  on('navUnfoldAll', 'click', () => foldAll(false));
  applyMode();
  setPane(ui.pane, false);
}

/* ------------------------------------------------------------------ *
 * 其他按钮绑定
 * ------------------------------------------------------------------ */

function bindMisc() {
  const st = () => app.state;
  // 上游与导出
  const eu = $('#exportUpstream'); if (eu) eu.addEventListener('click', openUpstreamModal);
  const ec = $('#exportCross'); if (ec) ec.addEventListener('click', () => {
    const { csv, rows } = exportCrossCSV(st(), bjFormat);
    if (!rows.length) { toast('尚未登记任何杂交结果', true); return; }
    downloadText(`星布谷地杂交结果与父本_${bjFileStamp()}.csv`, csv, 'text/csv');
    toast(`已导出 ${rows.length} 条杂交记录`);
  });
  // 重算弹窗
  const on = (id, fn) => { const el = $('#' + id); if (el) el.addEventListener('click', fn); };
  on('recalcCancel', closeRecalcModal);
  on('recalcBackup', () => { doExportJson(); const b = $('#recalcBackup'); if (b) b.textContent = '已导出备份 ✓'; });
  on('recalcConfirm', () => withProgress('完全重算', doFreshReplan, FRESH_FRAMES, 120));
  const rm = $('#recalcMask');
  if (rm) rm.addEventListener('click', (e) => { if (e.target === rm && !progressBusy) closeRecalcModal(); });
  // 模块内按钮后切回摆田页
  ['minimalUpdate', 'freshReplan'].forEach((id) => {
    const el = $('#' + id);
    if (el) el.addEventListener('click', () => { if (ui.mode === 'workbench') setPane('board', true); });
  });
  // Escape 关闭弹窗
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    const vis = (id) => { const el = $('#' + id); return el && el.style.display !== 'none'; };
    if (vis('resultMask')) closeResultModal();
    else if (vis('codexMask')) closeCodexModal();
    else if (vis('upstreamMask')) closeUpstreamModal();
    else if (vis('cloudProgressMask') && !cloudSyncBusy) closeCloudProgress();
    else if (vis('cloudMask')) closeCloudModal();
    else if (vis('recalcMask') && !progressBusy) closeRecalcModal();
  });
}

/* ------------------------------------------------------------------ *
 * 下拉初始化
 * ------------------------------------------------------------------ */

function fillSelects() {
  const spSel = (id, def) => { const el = $('#' + id); if (el) el.innerHTML = speciesOptions(def); };
  spSel('adjSp', 'ice'); spSel('newSp', 'ice'); spSel('degSp', 'ice'); spSel('resSp', 'ice');
  const adjC = $('#adjColor'), newC = $('#newColor');
  if (adjC) adjC.innerHTML = colorOptions($('#adjSp').value, null, DEPTH_NAME);
  if (newC) newC.innerHTML = colorOptions($('#newSp').value, null, DEPTH_NAME);
  fillDegColors();
  const resC = $('#resColor');
  if (resC) resC.innerHTML = colorOptions($('#resSp').value, null, DEPTH_NAME);
  // 默认把「当日新花」「手动调整」指向第一个星海/季节花，便于操作
  const adjSp = $('#adjSp'), newSp = $('#newSp'), degSp = $('#degSp');
  if (adjSp) { adjSp.value = 'ice'; adjC.innerHTML = colorOptions('ice', 'W', DEPTH_NAME); }
  if (newSp) { newSp.value = 'ice'; newC.innerHTML = colorOptions('ice', 'H', DEPTH_NAME); }
  if (degSp) { degSp.value = 'ice'; fillDegColors(); }
}

/* ------------------------------------------------------------------ *
 * 初始化
 * ------------------------------------------------------------------ */

function initState() {
  const local = loadLocal();
  if (local) {
    app.state = local.state;
    app.refreshZone();
    syncMapCells(app.state);
    if (validGrids(local.grids)) {
      app.state.baseline = cloneGrids(local.grids);
      restorePlanFromBaseline(app.state, local.grids);
    } else {
      freshReplan(app.state);
    }
  } else {
    app.state = createState();
    app.refreshZone();
    syncMapCells(app.state);
    freshReplan(app.state);
  }
  if (!app.state.currentPlan) freshReplan(app.state);
  app.refreshZone();
}

function init() {
  initState();
  fillSelects();
  initWorkbench();
  bindMapEvents(app);
  bindPanelEvents(app);
  bindBoardEvents(app);
  bindCodexModal();
  bindResultModal();
  bindUpstreamModal();
  bindImportExport();
  bindMisc();
  initCloud();
  renderAll();
  initFolds();
  persist();
}

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
else init();


  },
};
function __require(id) {
  if (__cache.has(id)) return __cache.get(id);
  const e = {};
  __cache.set(id, e);
  const m = __modules[id];
  if (!m) throw new Error('未知模块：' + id);
  m(e, __require, __def);
  return e;
}
__require("js/app/main.js");
})();

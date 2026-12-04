// The forge's dictionary: every compound word the game knows, as its fragments.
// A two-part entry [A, B] forges the word A+B. A three-part entry [A, B, C] forges A+B
// first (it is itself a real word) and then (A+B)+C, so long words are built in stages.
// Only real English compound words are listed here; a pair of fragments fuses exactly
// when their concatenation (in either order) appears in VALID_WORDS below.
//
// Tiers keep the rack fair as the heat rises: tier 1 is short everyday words, tier 2
// longer ones, tier 3 the longest. The dealer draws from the tier the heat allows.
export const COMPOUNDS = [
  // Tier 1 — short, everyday (4–7 letters)
  ['SUN', 'BEAM'], ['SUN', 'TAN'], ['SUN', 'SET'], ['MOON', 'BEAM'], ['STAR', 'FISH'],
  ['RAIN', 'BOW'], ['SNOW', 'MAN'], ['SNOW', 'BALL'], ['FIRE', 'FLY'], ['FIRE', 'BALL'],
  ['SEA', 'SIDE'], ['SEA', 'FOOD'], ['SAND', 'BOX'], ['TEA', 'POT'], ['TEA', 'CUP'],
  ['CUP', 'CAKE'], ['POP', 'CORN'], ['HOT', 'DOG'], ['HOT', 'CAKE'], ['PAN', 'CAKE'],
  ['KEY', 'BOARD'], ['PASS', 'WORD'], ['PASS', 'PORT'], ['GATE', 'WAY'], ['DOOR', 'BELL'],
  ['DOOR', 'MAT'], ['BOOK', 'MARK'], ['BOOK', 'WORM'], ['NOTE', 'BOOK'], ['NOTE', 'PAD'],
  ['MAIL', 'BOX'], ['MAIL', 'MAN'], ['POST', 'CARD'], ['POST', 'MAN'], ['AIR', 'BAG'],
  ['AIR', 'LINE'], ['DAY', 'CARE'], ['DAY', 'TIME'], ['MID', 'DAY'], ['MID', 'WAY'],
  ['WEEK', 'END'], ['BIRTH', 'DAY'], ['PLAY', 'TIME'], ['PLAY', 'DATE'], ['PLAY', 'ROOM'],
  ['WORK', 'DAY'], ['WORK', 'OUT'], ['TEAM', 'WORK'], ['TEAM', 'MATE'], ['WORD', 'PLAY'],
  ['HEAD', 'ACHE'], ['HEAD', 'BAND'], ['HEART', 'BEAT'], ['FOOT', 'BALL'], ['FOOT', 'PATH'],
  ['BASE', 'BALL'], ['SOFT', 'BALL'], ['HAND', 'BAG'], ['HAND', 'MADE'], ['HAND', 'OUT'],
  ['HAND', 'SHAKE'], ['EYE', 'BALL'], ['EYE', 'LID'], ['TOOTH', 'ACHE'], ['HAIR', 'CUT'],
  ['BACK', 'PACK'], ['BACK', 'UP'], ['BACK', 'YARD'], ['SIDE', 'KICK'], ['SIDE', 'SHOW'],
  ['HIGH', 'WAY'], ['LOW', 'TIDE'], ['HIGH', 'TIDE'], ['RAIL', 'WAY'], ['RAIL', 'CAR'],
  ['CROSS', 'BOW'], ['OUT', 'LAW'], ['OUT', 'SIDE'], ['IN', 'SIDE'], ['IN', 'BOX'],
  ['UP', 'TOWN'], ['UP', 'LOAD'], ['UP', 'DATE'], ['DOWN', 'TOWN'], ['DOWN', 'LOAD'],
  ['OVER', 'COAT'], ['OVER', 'TIME'], ['UNDER', 'DOG'], ['UNDER', 'WEAR'], ['SOME', 'THING'],
  ['ANY', 'THING'], ['EVERY', 'THING'], ['NO', 'THING'], ['SOME', 'ONE'], ['ANY', 'ONE'],
  ['EVERY', 'ONE'], ['SOME', 'DAY'], ['ANY', 'WAY'], ['FOR', 'EVER'], ['HOW', 'EVER'],
  ['WHEN', 'EVER'], ['WHERE', 'EVER'], ['LADY', 'BUG'], ['BUTTER', 'FLY'],
  ['HONEY', 'BEE'], ['HONEY', 'MOON'], ['SEA', 'HORSE'], ['SEA', 'SHELL'], ['STAR', 'LIGHT'],
  ['MOON', 'LIGHT'], ['MOON', 'WALK'], ['SUN', 'LIGHT'], ['SUN', 'RISE'], ['SUN', 'SHINE'],
  ['RAIN', 'COAT'], ['RAIN', 'FALL'], ['SNOW', 'FLAKE'], ['SNOW', 'BOARD'], ['WILD', 'FIRE'],
  ['CAMP', 'FIRE'], ['FIRE', 'WOOD'], ['FIRE', 'WORK'], ['FIRE', 'MAN'],
  ['FIRE', 'PLACE'], ['FIRE', 'HOUSE'], ['GUN', 'FIRE'], ['WATER', 'FALL'], ['WATER', 'WAY'],
  ['SAND', 'CASTLE'], ['SAND', 'PAPER'], ['SAND', 'STONE'], ['BUTTER', 'CUP'], ['BUTTER', 'MILK'],
  ['HONEY', 'COMB'], ['HONEY', 'DEW'], ['DRAGON', 'FLY'], ['STRAW', 'BERRY'], ['BLUE', 'BERRY'],
  ['BLACK', 'BERRY'], ['GOOSE', 'BERRY'], ['PINE', 'APPLE'], ['GRAPE', 'FRUIT'], ['GRAPE', 'VINE'],
  ['PEA', 'NUT'], ['CHEST', 'NUT'], ['HAZEL', 'NUT'], ['COCO', 'NUT'], ['DOUGH', 'NUT'],
  ['CHEESE', 'CAKE'], ['SHORT', 'CAKE'], ['MILK', 'SHAKE'], ['MILK', 'MAN'], ['MILK', 'WEED'],
  ['TEA', 'SPOON'], ['TABLE', 'SPOON'], ['TEA', 'TIME'], ['COFFEE', 'CAKE'], ['TABLE', 'CLOTH'],
  ['TABLE', 'TOP'], ['TABLE', 'WARE'], ['DISH', 'WASHER'], ['DISH', 'CLOTH'], ['TOOTH', 'BRUSH'],
  ['TOOTH', 'PASTE'], ['HAIR', 'BRUSH'], ['HAIR', 'LINE'], ['HAIR', 'SPRAY'], ['HAIR', 'STYLE'],
  ['EYE', 'BROW'], ['EYE', 'LASH'], ['EYE', 'SIGHT'], ['EYE', 'GLASSES'], ['SUN', 'GLASSES'],
  ['HAND', 'CUFF'], ['HAND', 'RAIL'], ['HAND', 'STAND'], ['HAND', 'WRITING'], ['HAND', 'HELD'],
  ['HAND', 'SOME'], ['HAND', 'BOOK'], ['HAND', 'BALL'], ['FINGER', 'NAIL'], ['FINGER', 'PRINT'],
  ['FINGER', 'TIP'], ['KEY', 'CHAIN'], ['KEY', 'HOLE'], ['KEY', 'NOTE'], ['KEY', 'STONE'],
  ['PASS', 'CODE'], ['PASS', 'BOOK'], ['GATE', 'HOUSE'], ['PATH', 'WAY'], ['DOOR', 'WAY'],
  ['DOOR', 'KNOB'], ['DOOR', 'STEP'], ['WINDOW', 'SILL'], ['WINDOW', 'PANE'], ['WALL', 'PAPER'],
  ['WALL', 'FLOWER'], ['FLOOR', 'BOARD'], ['FLOOR', 'PLAN'], ['STAIR', 'CASE'], ['STAIR', 'WAY'],
  ['STAIR', 'WELL'], ['BOOK', 'STORE'], ['BOOK', 'SHOP'], ['BOOK', 'SHELF'], ['BOOK', 'CASE'],
  ['TEXT', 'BOOK'], ['STORY', 'BOOK'], ['SKETCH', 'BOOK'], ['SCRAP', 'BOOK'], ['WORK', 'BOOK'],
  ['POCKET', 'BOOK'], ['CHECK', 'BOOK'], ['CHECK', 'POINT'], ['CHECK', 'LIST'], ['CHECK', 'OUT'],
  ['CHECK', 'MARK'], ['CHECK', 'MATE'], ['CHECK', 'UP'], ['NEWS', 'PAPER'], ['NEWS', 'ROOM'],
  ['NEWS', 'STAND'], ['NEWS', 'LETTER'], ['NEWS', 'FLASH'], ['MAIL', 'ROOM'], ['MAIL', 'BAG'],
  ['POST', 'CODE'], ['POST', 'MARK'], ['POST', 'BOX'], ['AIR', 'PORT'], ['AIR', 'PLANE'],
  ['AIR', 'MAIL'], ['AIR', 'CRAFT'], ['AIR', 'FIELD'], ['AIR', 'SPACE'], ['AIR', 'WAVES'],
  ['SPACE', 'SHIP'], ['SPACE', 'CRAFT'], ['SPACE', 'PORT'], ['SPACE', 'SUIT'], ['STAR', 'SHIP'],
  ['MOON', 'STONE'], ['SUN', 'BURN'], ['SUN', 'ROOF'], ['DAY', 'LIGHT'], ['DAY', 'DREAM'],
  ['DAY', 'BREAK'], ['NIGHT', 'MARE'], ['NIGHT', 'TIME'], ['NIGHT', 'FALL'], ['NIGHT', 'LIGHT'],
  ['NIGHT', 'GOWN'], ['NIGHT', 'CLUB'], ['MID', 'NIGHT'], ['MID', 'WEEK'], ['MID', 'POINT'],
  ['MID', 'TOWN'], ['MID', 'LAND'], ['WEEK', 'DAY'], ['AFTER', 'NOON'],
  ['AFTER', 'GLOW'], ['AFTER', 'MATH'], ['AFTER', 'THOUGHT'], ['AFTER', 'SHOCK'], ['AFTER', 'LIFE'],
  ['BEFORE', 'HAND'], ['OUT', 'DOOR'], ['IN', 'DOOR'], ['OUT', 'BACK'], ['OUT', 'LINE'],
  ['OUT', 'COME'], ['OUT', 'POST'], ['OUT', 'RUN'], ['IN', 'LAND'], ['IN', 'COME'], ['IN', 'SIGHT'],
  ['IN', 'TAKE'], ['UP', 'STAIRS'], ['DOWN', 'STAIRS'], ['UP', 'GRADE'], ['UP', 'TIGHT'],
  ['UP', 'RIGHT'], ['UP', 'KEEP'], ['UP', 'ROAR'], ['UP', 'SHOT'], ['BACK', 'BONE'], ['BACK', 'DROP'],
  ['BACK', 'FIRE'], ['BACK', 'GROUND'], ['BACK', 'SEAT'], ['BACK', 'STAGE'], ['BACK', 'LOG'],
  ['BACK', 'WARD'], ['SIDE', 'WALK'], ['SIDE', 'WAYS'], ['SIDE', 'LINE'], ['SIDE', 'STEP'],
  ['HIGH', 'LIGHT'], ['HIGH', 'RISE'], ['HIGH', 'LAND'], ['RAIL', 'ROAD'], ['CROSS', 'WORD'],
  ['CROSS', 'WALK'], ['CROSS', 'ROADS'], ['CROSS', 'FIRE'], ['CROSS', 'OVER'], ['FOOT', 'STEP'],
  ['FOOT', 'PRINT'], ['FOOT', 'REST'], ['BASKET', 'BALL'], ['VOLLEY', 'BALL'], ['GOAL', 'POST'],
  ['TOUCH', 'DOWN'], ['HOME', 'MADE'], ['HOME', 'WORK'], ['HOME', 'SICK'], ['HOME', 'TOWN'],
  ['HOME', 'LESS'], ['HOME', 'STEAD'], ['HOUSE', 'BOAT'], ['HOUSE', 'HOLD'], ['HOUSE', 'KEEPER'],
  ['HOUSE', 'PLANT'], ['HOUSE', 'WORK'], ['PLAY', 'GROUND'], ['PLAY', 'HOUSE'], ['PLAY', 'MATE'],
  ['PLAY', 'BOOK'], ['WORK', 'PLACE'], ['WORK', 'SHOP'], ['WORK', 'LOAD'], ['WORK', 'FORCE'],
  ['WORK', 'BENCH'], ['GAME', 'PLAY'], ['HEAD', 'LINE'], ['HEAD', 'LIGHT'], ['HEAD', 'PHONE'],
  ['HEAD', 'SET'], ['HEAD', 'MASTER'], ['HEAD', 'START'], ['HEART', 'ACHE'], ['HEART', 'BREAK'],
  ['HEART', 'FELT'], ['HEART', 'LAND'], ['EARTH', 'QUAKE'], ['EARTH', 'WORM'], ['EARTH', 'WORK'],
  ['UNDER', 'GROUND'], ['UNDER', 'LINE'], ['UNDER', 'PASS'], ['UNDER', 'STAND'], ['UNDER', 'WATER'],
  ['UNDER', 'COVER'], ['OVER', 'HEAD'], ['OVER', 'LOOK'], ['OVER', 'NIGHT'], ['OVER', 'PASS'],
  ['OVER', 'FLOW'], ['OVER', 'BOARD'], ['OVER', 'COME'], ['SEA', 'SHORE'], ['SEA', 'WATER'],
  ['SEA', 'PORT'], ['SNOW', 'STORM'], ['SNOW', 'PLOW'], ['SNOW', 'SHOE'], ['THUNDER', 'STORM'],
  ['THUNDER', 'BOLT'], ['LIGHT', 'HOUSE'], ['LIGHT', 'WEIGHT'], ['LIGHT', 'BULB'], ['FLASH', 'LIGHT'],
  ['FLASH', 'BACK'], ['FLASH', 'CARD'], ['WATER', 'PROOF'], ['WATER', 'FRONT'], ['WATER', 'MELON'],
  ['DRAGON', 'FRUIT'], ['LADY', 'FINGER'], ['COOK', 'BOOK'], ['SUN', 'FLOWER'],

  // Tier 3 — the long ones (11+ letters), dealt only when the heat is high
  ['SUN', 'FLOWER', 'SEED'],
];

/** Every word a fusion may produce: each compound joined, plus each two-part prefix of a three-part compound. */
export const VALID_WORDS = new Set();
for (const parts of COMPOUNDS) {
  for (let n = 2; n <= parts.length; n += 1) VALID_WORDS.add(parts.slice(0, n).join(''));
}

/** All fragments that can appear on the rack, with the compounds they belong to. */
export const FRAGMENTS = new Set();
for (const parts of COMPOUNDS) for (const part of parts) FRAGMENTS.add(part);

/** Tier of a compound, by the length of the word it forges. */
export function tierOf(parts) {
  const len = parts.join('').length;
  if (len <= 7) return 1;
  if (len <= 10) return 2;
  return 3;
}

/** Compounds of a given tier (tier 3 also includes the three-part build). */
export function compoundsOfTier(tier) {
  return COMPOUNDS.filter((parts) => tierOf(parts) === tier);
}

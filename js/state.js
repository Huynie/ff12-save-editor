import {
  MAIN_CHARS, ESPERS, LICENSES, CONSUMABLE_ITEMS,
  EQUIPMENT_WEAPONS, EQUIPMENT_ARMOR, EQUIPMENT_ACCESSORIES,
  LOOT_ITEMS, STATUS_EFFECTS, MAPS,
  KEY_ITEMS, BAZAAR_GOODS, BESTIARY_ENTRIES, SKY_PIRATES_DEN,
} from './data.js';

// Active save file buffer and metadata
export let saveData     = null;
export let saveFormat   = 'raw';
export let saveOriginal = null;
export let saveFilename = '';

export function setSaveData(data, format, original, filename) {
  saveData     = data;
  saveFormat   = format;
  saveOriginal = original;
  saveFilename = filename;
}

function makeChar(name) {
  return {
    name,
    job: 0, level: 1, exp: 0, lp: 0,
    maxHp: 100, maxMp: 10,
    strength: 10, magPwr: 8, vitality: 20, speed: 22,
    gambitSlots: 3,
    weapon: 'Dagger', offHand: 'None', helm: 'None',
    armor: 'None', accessory: 'None',
    licenses: new Array(LICENSES.length).fill(false),
    gambits: Array(12).fill(null).map(() => ({ enabled: false, conditionId: 0xFFFF, actionId: 0xFFFF })),
    effects: new Array(STATUS_EFFECTS.length).fill(false),
  };
}

export const state = {
  gil: 0, clanPts: 0, hours: 0, mins: 0, secs: 0,
  weakMode: false, allGambits: false, allTeleports: false,
  espers:       new Array(ESPERS.length).fill(false),
  chars:        MAIN_CHARS.map(makeChar),
  party:        ['Vaan', 'Fran', 'Balthier'],
  equipment:    Object.fromEntries([...EQUIPMENT_WEAPONS, ...EQUIPMENT_ARMOR, ...EQUIPMENT_ACCESSORIES].filter(Boolean).map(i => [i, 0])),
  items:        Object.fromEntries(CONSUMABLE_ITEMS.map(i => [i, 0])),
  loot:         Object.fromEntries(LOOT_ITEMS.filter(Boolean).map(i => [i, 0])),
  magicks:      new Array(81).fill(false),
  technicks:    new Array(24).fill(false),
  maps:         new Array(MAPS.length).fill(false),
  keyItems:     new Array(KEY_ITEMS.length).fill(false),
  bazaar:       new Array(BAZAAR_GOODS.length).fill(null).map(() => ({ activated: false, historyReset: false })),
  bestiary:     new Array(BESTIARY_ENTRIES.length).fill(false),
  skyPiratesDen:new Array(SKY_PIRATES_DEN.length).fill(false),
};

import { OFF } from './offsets.js';
import { readU8, readU16, readI32, readU32, readF32, writeU8, writeU16, writeI32, writeF32, charBase, detectAndExtract } from './binary.js';
import { state, setSaveData, saveData, saveFormat, saveOriginal, saveFilename } from './state.js';
import {
  MAIN_CHARS, ESPERS, LICENSES, CONSUMABLE_ITEMS,
  EQUIPMENT_WEAPONS, EQUIPMENT_ARMOR, EQUIPMENT_ACCESSORIES,
  LOOT_ITEMS, MAPS, KEY_ITEMS, BESTIARY_ENTRIES, SKY_PIRATES_DEN, STATUS_EFFECTS, BAZAAR_GOODS,
} from './data.js';
import { notify, showPage } from './render.js';

function setFileBanner(filename, format, byteLen) {
  const banner = document.getElementById('file-banner');
  if (!banner) return;
  banner.innerHTML = `
    <div class="status-dot loaded"></div>
    <span>${filename} &middot; ${format.toUpperCase()} &middot; ${(byteLen / 1024).toFixed(1)} KB</span>
  `;
  banner.classList.remove('hidden');
}

// ============================================================
// SESSION STORAGE
// ============================================================

function uint8ToBase64(bytes) {
  let binary = '';
  for (let i = 0; i < bytes.length; i++) binary += String.fromCharCode(bytes[i]);
  return btoa(binary);
}

function base64ToUint8(b64) {
  const binary = atob(b64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
  return bytes;
}

function persistToSession(data, format, original, filename) {
  try {
    sessionStorage.setItem('ff12_format',   format);
    sessionStorage.setItem('ff12_filename', filename);
    sessionStorage.setItem('ff12_data',     uint8ToBase64(data));
    if (original && original !== data) {
      sessionStorage.setItem('ff12_original', uint8ToBase64(original));
    } else {
      sessionStorage.removeItem('ff12_original');
    }
  } catch (e) {
    // quota exceeded — skip silently
  }
}

export function restoreFromSession() {
  const storedData = sessionStorage.getItem('ff12_data');
  if (!storedData) return;
  try {
    const format   = sessionStorage.getItem('ff12_format')   || 'raw';
    const filename = sessionStorage.getItem('ff12_filename') || 'save';
    const data     = base64ToUint8(storedData);
    const origB64  = sessionStorage.getItem('ff12_original');
    const original = origB64 ? base64ToUint8(origB64) : data;

    if (data.length < 0x8000) return;

    setSaveData(data, format, original, filename);
    readSaveIntoState();

    document.getElementById('statusDot').classList.add('loaded');
    document.getElementById('statusText').textContent =
      `${filename} (${format.toUpperCase()}) — ${(data.length / 1024).toFixed(1)} KB`;
    setFileBanner(filename, format, data.length);
    notify('Session restored.', 'success');
    showPage('general');
    return true;
  } catch (e) {
    sessionStorage.removeItem('ff12_data');
    sessionStorage.removeItem('ff12_original');
    sessionStorage.removeItem('ff12_format');
    sessionStorage.removeItem('ff12_filename');
  }
}

// ============================================================
// FILE LOADING
// ============================================================

export function handleDrop(e) {
  e.preventDefault();
  document.getElementById('dropzone').classList.remove('drag-over');
  const file = e.dataTransfer.files[0];
  if (file) processFile(file);
}

export function loadFile(input) {
  const file = input.files[0];
  if (file) processFile(file);
}

export function processFile(file) {
  const reader = new FileReader();
  reader.onload = (e) => {
    const rawBytes = new Uint8Array(e.target.result);
    const ext = '.' + file.name.split('.').pop().toLowerCase();
    const parsed = detectAndExtract(rawBytes, ext);

    setSaveData(parsed.data, parsed.format, parsed.original, file.name);

    if (parsed.data.length < 0x8000) {
      notify('File too small — may not be a valid FFXII IZJS save.', 'error');
      return;
    }

    persistToSession(parsed.data, parsed.format, parsed.original, file.name);
    readSaveIntoState();

    document.getElementById('statusDot').classList.add('loaded');
    document.getElementById('statusText').textContent =
      `${file.name} (${parsed.format.toUpperCase()}) — ${(parsed.data.length / 1024).toFixed(1)} KB`;
    setFileBanner(file.name, parsed.format, parsed.data.length);
    notify('Save loaded! All values read from file.', 'success');
    showPage('general');
  };
  reader.readAsArrayBuffer(file);
}

// ============================================================
// READ SAVE → STATE
// ============================================================

export function readSaveIntoState() {
  const buf = saveData;

  state.gil     = readU32(buf, OFF.GIL);
  state.clanPts = readU32(buf, OFF.CLAN_POINTS);

  state.hours   = readU16(buf, OFF.GAME_DSPL_HOURS);
  state.mins    = readU8(buf,  OFF.GAME_DSPL_MINS);
  state.secs    = readU8(buf,  OFF.GAME_DSPL_SECS);

  const weakByte = readU8(buf, OFF.WEAKMODE);
  state.weakMode = (weakByte & 0x40) !== 0;

  // Espers stored as bits starting at bit 18 of QCKNG_AND_ESPERS
  const esperBits = readI32(buf, OFF.QCKNG_AND_ESPERS);
  state.espers = ESPERS.map((_, i) => ((esperBits >>> (18 + i)) & 1) === 1);

  MAIN_CHARS.forEach((_, ci) => {
    const base = charBase(ci);
    const ch   = state.chars[ci];

    ch.maxHp       = readI32(buf, base + OFF.CHAR_MAX_HP);
    ch.maxMp       = readI32(buf, base + OFF.CHAR_MAX_MP);
    ch.strength    = Math.round(readF32(buf, base + OFF.CHAR_STRENGTH));
    ch.magPwr      = Math.round(readF32(buf, base + OFF.CHAR_MAGPWR));
    ch.vitality    = Math.round(readF32(buf, base + OFF.CHAR_VITALITY));
    ch.speed       = Math.round(readF32(buf, base + OFF.CHAR_SPEED));
    ch.exp         = readI32(buf, base + OFF.CHAR_EXP);
    ch.lp          = readI32(buf, base + OFF.CHAR_LP);
    ch.level       = readU8(buf,  base + OFF.CHAR_LEVEL);
    ch.job         = readU8(buf,  base + OFF.CHAR_JOB);
    ch.gambitSlots = readU8(buf,  base + OFF.CHAR_GAMBIT_COUNT);

    for (let li = 0; li < LICENSES.length; li++) {
      const bi = LICENSES[li].bitIndex;
      ch.licenses[li] = ((readU8(buf, base + OFF.CHAR_LB + Math.floor(bi / 8)) >> (bi % 8)) & 1) === 1;
    }

    for (let ei = 0; ei < Math.min(STATUS_EFFECTS.length, 96); ei++) {
      const byteIdx = Math.floor(ei / 8);
      const bitIdx  = ei % 8;
      if (byteIdx < 12) {
        ch.effects[ei] = ((readU8(buf, base + OFF.CHAR_PRMNT_EFFECTS + byteIdx) >> bitIdx) & 1) === 1;
      }
    }

    const onOff = readU16(buf, base + OFF.CHAR_GAMBIT_ON_OFF);
    for (let gi = 0; gi < 12; gi++) {
      const slotBase   = base + OFF.CHAR_GAMBIT_SLOTS + gi * 4;
      ch.gambits[gi] = {
        enabled:     ((onOff >> gi) & 1) === 1,
        conditionId: readU16(buf, slotBase),
        actionId:    readU16(buf, slotBase + 2),
      };
    }
  });

  for (let bit = 0; bit < 81; bit++) {
    state.magicks[bit]  = ((readU8(buf, OFF.MAGICK_BIT_ARRAY + Math.floor(bit / 8)) >> (bit % 8)) & 1) === 1;
  }
  for (let bit = 0; bit < 24; bit++) {
    state.technicks[bit] = ((readU8(buf, OFF.TECH_BIT_ARRAY + Math.floor(bit / 8)) >> (bit % 8)) & 1) === 1;
  }

  CONSUMABLE_ITEMS.forEach((item, i) => { state.items[item] = readU8(buf, OFF.CITEM_QNTY_ARRAY + i); });
  LOOT_ITEMS.forEach((item, i) => { if (item) state.loot[item] = readU8(buf, OFF.LOOT_QNTY_ARRAY + i * 2); });
  EQUIPMENT_WEAPONS.forEach((item, i) => { state.equipment[item] = readU8(buf, OFF.WEAPON_QNTY_ARRAY  + i * 2); });
  EQUIPMENT_ARMOR.forEach((item, i)   => { state.equipment[item] = readU8(buf, OFF.ARMOR_QNTY_ARRAY   + i * 2); });
  EQUIPMENT_ACCESSORIES.forEach((item, i) => { state.equipment[item] = readU8(buf, OFF.ACSRY_QNTY_ARRAY + i * 2); });

  BESTIARY_ENTRIES.forEach((_, i) => {
    state.bestiary[i] = ((readU8(buf, OFF.BESTIARY + Math.floor(i / 8)) >> (i % 8)) & 1) === 1;
  });

  const denBits = readI32(buf, OFF.SKY_PIRATES_DEN);
  state.skyPiratesDen = SKY_PIRATES_DEN.map((_, i) => ((denBits >>> i) & 1) === 1);

  MAPS.forEach((name, i) => {
    if (name) state.maps[i] = ((readU8(buf, OFF.MAP_BIT_ARRAY + Math.floor(i / 8)) >> (i % 8)) & 1) === 1;
  });
  KEY_ITEMS.forEach((name, i) => {
    if (name) state.keyItems[i] = ((readU8(buf, OFF.KEYITEM_BIT_ARRAY + Math.floor(i / 8)) >> (i % 8)) & 1) === 1;
  });

  BAZAAR_GOODS.forEach((_, i) => {
    const b = readU8(buf, OFF.BAZAAR_GOODS + i);
    state.bazaar[i] = { activated: (b & 0x01) !== 0, historyReset: (b & 0x02) !== 0 };
  });

  // Sync general-page DOM inputs
  document.getElementById('edit-gil').value    = state.gil;
  document.getElementById('edit-clanpts').value = state.clanPts;
  document.getElementById('edit-hours').value  = state.hours;
  document.getElementById('edit-mins').value   = state.mins;
  document.getElementById('edit-secs').value   = state.secs;
  document.getElementById('toggle-weak').classList.toggle('on', state.weakMode);
}

// ============================================================
// WRITE STATE → SAVE BUFFER + DOWNLOAD
// ============================================================

export function saveChanges() {
  // Pull latest values from the General page DOM
  state.gil          = Math.min(99999999, Math.max(0, +document.getElementById('edit-gil')?.value     || 0));
  state.clanPts      = Math.min(99999999, Math.max(0, +document.getElementById('edit-clanpts')?.value || 0));
  state.hours        = +document.getElementById('edit-hours')?.value || 0;
  state.mins         = Math.min(59, +document.getElementById('edit-mins')?.value || 0);
  state.secs         = Math.min(59, +document.getElementById('edit-secs')?.value || 0);
  state.weakMode     = document.getElementById('toggle-weak')?.classList.contains('on')      || false;
  state.allTeleports = document.getElementById('toggle-teleports')?.classList.contains('on') || false;

  if (!saveData) {
    notify('No save file loaded — please open a save file first.', 'error');
    return;
  }

  const buf = saveData;

  writeI32(buf, OFF.GIL,        state.gil);
  writeI32(buf, OFF.CLAN_POINTS, state.clanPts);

  const gt = ((state.hours * 3600) + (state.mins * 60) + state.secs) * 100;
  writeI32(buf, OFF.GAME_TIME,      gt);
  writeI32(buf, OFF.GAME_TIME_SYNC, gt);
  writeU16(buf, OFF.GAME_DSPL_HOURS, state.hours);
  writeU8(buf,  OFF.GAME_DSPL_MINS,  state.mins);
  writeU8(buf,  OFF.GAME_DSPL_SECS,  state.secs);

  let weakByte = readU8(buf, OFF.WEAKMODE);
  weakByte = state.weakMode ? (weakByte | 0x40) : (weakByte & ~0x40);
  writeU8(buf, OFF.WEAKMODE, weakByte);

  if (document.getElementById('toggle-gambits')?.classList.contains('on')) {
    writeU16(buf, OFF.BATTLE_MENU, readU16(buf, OFF.BATTLE_MENU) | 0x1ff);
  }

  let esperBits = readI32(buf, OFF.QCKNG_AND_ESPERS);
  state.espers.forEach((on, i) => {
    const bit = 1 << (18 + i);
    esperBits = on ? (esperBits | bit) : (esperBits & ~bit);
  });
  writeI32(buf, OFF.QCKNG_AND_ESPERS, esperBits);

  MAIN_CHARS.forEach((_, ci) => {
    const base = charBase(ci);
    const ch   = state.chars[ci];

    writeI32(buf, base + OFF.CHAR_MAX_HP,      Math.min(99999, Math.max(1,  ch.maxHp)));
    writeI32(buf, base + OFF.CHAR_MAX_MP,      Math.min(9999,  Math.max(0,  ch.maxMp)));
    writeF32(buf, base + OFF.CHAR_STRENGTH,    Math.min(99,    Math.max(0,  ch.strength)));
    writeF32(buf, base + OFF.CHAR_MAGPWR,      Math.min(99,    Math.max(0,  ch.magPwr)));
    writeF32(buf, base + OFF.CHAR_VITALITY,    Math.min(99,    Math.max(0,  ch.vitality)));
    writeF32(buf, base + OFF.CHAR_SPEED,       Math.min(99,    Math.max(0,  ch.speed)));
    writeI32(buf, base + OFF.CHAR_EXP,         Math.min(99999999, Math.max(0, ch.exp)));
    writeI32(buf, base + OFF.CHAR_LP,          Math.min(99999, Math.max(0,  ch.lp)));
    writeU8(buf,  base + OFF.CHAR_LEVEL,       Math.min(99,    Math.max(1,  ch.level)));
    writeU8(buf,  base + OFF.CHAR_JOB,         ch.job);
    writeU8(buf,  base + OFF.CHAR_GAMBIT_COUNT, Math.min(12,   Math.max(1,  ch.gambitSlots)));

    for (let li = 0; li < LICENSES.length; li++) {
      const bi = LICENSES[li].bitIndex;
      const byteIdx = Math.floor(bi / 8);
      if (byteIdx < 45) {
        let b = readU8(buf, base + OFF.CHAR_LB + byteIdx);
        b = ch.licenses[li] ? (b | (1 << (bi % 8))) : (b & ~(1 << (bi % 8)));
        writeU8(buf, base + OFF.CHAR_LB + byteIdx, b);
      }
    }

    for (let ei = 0; ei < Math.min(ch.effects.length, 96); ei++) {
      const byteIdx = Math.floor(ei / 8);
      const bitIdx  = ei % 8;
      if (byteIdx < 12) {
        let b = readU8(buf, base + OFF.CHAR_PRMNT_EFFECTS + byteIdx);
        b = ch.effects[ei] ? (b | (1 << bitIdx)) : (b & ~(1 << bitIdx));
        writeU8(buf, base + OFF.CHAR_PRMNT_EFFECTS + byteIdx, b);
      }
    }

    let onOff = 0;
    for (let gi = 0; gi < 12; gi++) {
      if (ch.gambits[gi].enabled) onOff |= (1 << gi);
      const slotBase = base + OFF.CHAR_GAMBIT_SLOTS + gi * 4;
      writeU16(buf, slotBase,     ch.gambits[gi].conditionId ?? 0xFFFF);
      writeU16(buf, slotBase + 2, ch.gambits[gi].actionId    ?? 0xFFFF);
    }
    writeU16(buf, base + OFF.CHAR_GAMBIT_ON_OFF, onOff);
  });

  for (let bit = 0; bit < 81; bit++) {
    const byteIdx = Math.floor(bit / 8), bitIdx = bit % 8;
    let b = readU8(buf, OFF.MAGICK_BIT_ARRAY + byteIdx);
    b = state.magicks[bit] ? (b | (1 << bitIdx)) : (b & ~(1 << bitIdx));
    writeU8(buf, OFF.MAGICK_BIT_ARRAY + byteIdx, b);
  }
  for (let bit = 0; bit < 24; bit++) {
    const byteIdx = Math.floor(bit / 8), bitIdx = bit % 8;
    let b = readU8(buf, OFF.TECH_BIT_ARRAY + byteIdx);
    b = state.technicks[bit] ? (b | (1 << bitIdx)) : (b & ~(1 << bitIdx));
    writeU8(buf, OFF.TECH_BIT_ARRAY + byteIdx, b);
  }

  CONSUMABLE_ITEMS.forEach((item, i) => { writeU8(buf, OFF.CITEM_QNTY_ARRAY + i, Math.min(99, Math.max(0, state.items[item] || 0))); });
  LOOT_ITEMS.forEach((item, i) => { if (item) writeU8(buf, OFF.LOOT_QNTY_ARRAY + i * 2, Math.min(99, Math.max(0, state.loot[item] || 0))); });
  EQUIPMENT_WEAPONS.forEach((item, i) => { writeU8(buf, OFF.WEAPON_QNTY_ARRAY  + i * 2, Math.min(99, Math.max(0, state.equipment[item] || 0))); });
  EQUIPMENT_ARMOR.forEach((item, i)   => { writeU8(buf, OFF.ARMOR_QNTY_ARRAY   + i * 2, Math.min(99, Math.max(0, state.equipment[item] || 0))); });
  EQUIPMENT_ACCESSORIES.forEach((item, i) => { writeU8(buf, OFF.ACSRY_QNTY_ARRAY + i * 2, Math.min(99, Math.max(0, state.equipment[item] || 0))); });

  BESTIARY_ENTRIES.forEach((_, i) => {
    const b = Math.floor(i / 8), bit = i % 8;
    let byteVal = readU8(buf, OFF.BESTIARY + b);
    byteVal = state.bestiary[i] ? (byteVal | (1 << bit)) : (byteVal & ~(1 << bit));
    writeU8(buf, OFF.BESTIARY + b, byteVal);
  });

  let denBits = 0;
  state.skyPiratesDen.forEach((on, i) => { if (on) denBits |= (1 << i); });
  writeI32(buf, OFF.SKY_PIRATES_DEN, denBits);

  MAPS.forEach((name, i) => {
    if (!name) return;
    const byi = Math.floor(i / 8), bii = i % 8;
    let b = readU8(buf, OFF.MAP_BIT_ARRAY + byi);
    b = state.maps[i] ? (b | (1 << bii)) : (b & ~(1 << bii));
    writeU8(buf, OFF.MAP_BIT_ARRAY + byi, b);
  });
  KEY_ITEMS.forEach((name, i) => {
    if (!name) return;
    const byi = Math.floor(i / 8), bii = i % 8;
    let b = readU8(buf, OFF.KEYITEM_BIT_ARRAY + byi);
    b = state.keyItems[i] ? (b | (1 << bii)) : (b & ~(1 << bii));
    writeU8(buf, OFF.KEYITEM_BIT_ARRAY + byi, b);
  });

  BAZAAR_GOODS.forEach((_, i) => {
    const entry = state.bazaar[i] || {};
    let b = 0;
    if (entry.activated)    b |= 0x01;
    if (entry.historyReset) b |= 0x02;
    writeU8(buf, OFF.BAZAAR_GOODS + i, b);
  });

  downloadSave();
}

function downloadSave() {
  let outputBytes;
  if (saveFormat === 'psu' && saveOriginal) {
    outputBytes = new Uint8Array(saveOriginal);
    outputBytes.set(saveData, 1024);
  } else {
    outputBytes = new Uint8Array(saveData);
  }

  const ext     = saveFilename ? saveFilename.split('.').pop() : 'psu';
  const outName = (saveFilename || 'save').replace(/\.[^.]+$/, '') + '_edited.' + ext;

  const blob = new Blob([outputBytes], { type: 'application/octet-stream' });
  const url  = URL.createObjectURL(blob);
  const a    = document.createElement('a');
  a.href     = url;
  a.download = outName;
  a.click();
  URL.revokeObjectURL(url);
  notify(`Save written and downloaded as ${outName}`, 'success');
}

import { state } from './state.js';
import {
  MAIN_CHARS, CHARACTERS, JOBS, ESPERS, LICENSES, DEFAULT_LICENSES, BOARD_LAYOUTS, AOZ_WEAPON_ALIASES,
  EQUIPMENT_WEAPONS, EQUIPMENT_ARMOR, EQUIPMENT_ACCESSORIES,
  CONSUMABLE_ITEMS, LOOT_ITEMS, ABILITIES, STATUS_EFFECTS,
  MAPS, KEY_ITEMS, BAZAAR_GOODS, BESTIARY_ENTRIES, SKY_PIRATES_DEN,
} from './data.js';

// License name → LICENSES index (built once at load)
const licNameToIdx = new Map();
LICENSES.forEach((lic, i) => { if (!licNameToIdx.has(lic.name)) licNameToIdx.set(lic.name, i); });

// ============================================================
// NAVIGATION
// ============================================================

export function showPage(page) {
  document.querySelectorAll('[id^="page-"]').forEach(p => p.classList.add('hidden'));
  document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
  document.getElementById('page-' + page).classList.remove('hidden');
  const nav = document.getElementById('nav-' + page);
  if (nav) nav.classList.add('active');

  const renderers = {
    general:      renderEspers,
    characters:   renderCharacters,
    party:        renderParty,
    licenses:     () => { licCurrentJob = state.chars[licCurrentChar].job; renderLicenses(); },
    gambits:      renderGambits,
    effects:      renderEffects,
    equipment:    renderEquipment,
    items:        renderItems,
    loot:         renderLoot,
    abilities:    renderAbilities,
    maps:         renderMaps,
    keyitems:     renderKeyItems,
    bazaar:       renderBazaar,
    bestiary:     renderBestiary,
    skypiratesden:renderDen,
  };
  renderers[page]?.();
}

// ============================================================
// NOTIFICATIONS
// ============================================================

export function notify(msg, type = '') {
  const el = document.getElementById('notification');
  el.textContent = msg;
  el.className = 'notification show ' + type;
  clearTimeout(el._t);
  el._t = setTimeout(() => el.classList.remove('show'), 3500);
}

// ============================================================
// SHARED HELPERS
// ============================================================

let licCurrentChar = 0, licCurrentJob = 0;
let licRefundLP = false, licSpendLP = false;
let charCurrentChar = 0, gamCurrentChar = 0, effCurrentChar = 0;

function renderCharacterTabs(containerId, onClickFn, currentIdx) {
  document.getElementById(containerId).innerHTML = MAIN_CHARS.map((c, i) =>
    `<div class="char-tab ${i === currentIdx ? 'active' : ''}" onclick="${onClickFn}(${i})">${c}</div>`
  ).join('');
}

// ============================================================
// GENERAL PAGE
// ============================================================

export function renderEspers() {
  document.getElementById('esper-grid').innerHTML = ESPERS.map((e, i) => `
    <div class="esper-card ${state.espers[i] ? 'active' : ''}" onclick="toggleEsper(${i})">
      <div class="esper-active-badge"></div>
      <div class="esper-icon">${e.icon}</div>
      <div class="esper-name">${e.name}</div>
    </div>
  `).join('');
}

export function toggleEsper(i) {
  state.espers[i] = !state.espers[i];
  renderEspers();
}

export function setAllEspers(val) {
  state.espers.fill(val);
  renderEspers();
}

// ============================================================
// CHARACTERS PAGE
// ============================================================

export function renderCharacters() {
  renderCharacterTabs('char-tabs', 'selectChar', charCurrentChar);
  const char = state.chars[charCurrentChar];
  const ci   = charCurrentChar;

  const weaponOptions  = ['None', ...EQUIPMENT_WEAPONS].map(w => `<option ${char.weapon    === w ? 'selected' : ''}>${w}</option>`).join('');
  const armorOptions   = ['None', ...EQUIPMENT_ARMOR].map(a  => `<option ${char.armor      === a ? 'selected' : ''}>${a}</option>`).join('');
  const accOptions     = ['None', ...EQUIPMENT_ACCESSORIES].map(a => `<option ${char.accessory === a ? 'selected' : ''}>${a}</option>`).join('');
  const offHandOptions = ['None', ...EQUIPMENT_WEAPONS, ...EQUIPMENT_ARMOR.filter(a => a.includes('Shield'))].map(w => `<option ${char.offHand === w ? 'selected' : ''}>${w}</option>`).join('');
  const helmOptions    = ['None', ...EQUIPMENT_ARMOR].map(a  => `<option ${char.helm       === a ? 'selected' : ''}>${a}</option>`).join('');
  const jobOptions     = JOBS.map((j, i) => `<option value="${i}" ${char.job === i ? 'selected' : ''}>${j}</option>`).join('');

  document.getElementById('char-editor').innerHTML = `
    <div class="panel">
      <div class="panel-header"><span class="panel-title">${char.name} — Core Stats</span></div>
      <div class="panel-body">
        <div class="stat-group">
          <div class="stat-item"><label>Job</label>
            <select style="background:none;border:none;color:var(--text-bright);font-size:15px;padding:0;outline:none;width:100%;" onchange="state.chars[${ci}].job=+this.value">${jobOptions}</select>
          </div>
          <div class="stat-item"><label>Level</label><input type="number" value="${char.level}" min="1" max="99" onchange="state.chars[${ci}].level=+this.value"></div>
          <div class="stat-item"><label>EXP</label><input type="number" value="${char.exp}" min="0" onchange="state.chars[${ci}].exp=+this.value"></div>
          <div class="stat-item"><label>LP</label><input type="number" value="${char.lp}" min="0" max="9999" onchange="state.chars[${ci}].lp=+this.value"></div>
          <div class="stat-item"><label>Max HP</label><input type="number" value="${char.maxHp}" min="1" onchange="state.chars[${ci}].maxHp=+this.value"></div>
          <div class="stat-item"><label>Max MP</label><input type="number" value="${char.maxMp}" min="0" onchange="state.chars[${ci}].maxMp=+this.value"></div>
          <div class="stat-item"><label>Strength</label><input type="number" value="${char.strength}" min="0" max="99" onchange="state.chars[${ci}].strength=+this.value"></div>
          <div class="stat-item"><label>Magick Pwr</label><input type="number" value="${char.magPwr}" min="0" max="99" onchange="state.chars[${ci}].magPwr=+this.value"></div>
          <div class="stat-item"><label>Vitality</label><input type="number" value="${char.vitality}" min="0" max="99" onchange="state.chars[${ci}].vitality=+this.value"></div>
          <div class="stat-item"><label>Speed</label><input type="number" value="${char.speed}" min="0" max="99" onchange="state.chars[${ci}].speed=+this.value"></div>
          <div class="stat-item"><label>Gambit Slots</label><input type="number" value="${char.gambitSlots}" min="1" max="12" onchange="state.chars[${ci}].gambitSlots=+this.value"></div>
        </div>
      </div>
    </div>
    <div class="panel">
      <div class="panel-header"><span class="panel-title">Equipment</span></div>
      <div class="panel-body">
        <div class="form-grid">
          <div class="form-group"><label>Weapon</label><select onchange="state.chars[${ci}].weapon=this.value">${weaponOptions}</select></div>
          <div class="form-group"><label>Off-Hand / Shield</label><select onchange="state.chars[${ci}].offHand=this.value">${offHandOptions}</select></div>
          <div class="form-group"><label>Helm</label><select onchange="state.chars[${ci}].helm=this.value">${helmOptions}</select></div>
          <div class="form-group"><label>Body Armor</label><select onchange="state.chars[${ci}].armor=this.value">${armorOptions}</select></div>
          <div class="form-group"><label>Accessory</label><select onchange="state.chars[${ci}].accessory=this.value">${accOptions}</select></div>
        </div>
      </div>
    </div>
  `;
}

export function selectChar(i) { charCurrentChar = i; renderCharacters(); }

// ============================================================
// PARTY PAGE
// ============================================================

export function renderParty() {
  document.getElementById('party-slots').innerHTML = [0, 1, 2].map(i => `
    <div class="form-group">
      <label>Party Slot ${i + 1}</label>
      <select onchange="state.party[${i}]=this.value">
        <option value="">— Empty —</option>
        ${CHARACTERS.map(c => `<option ${state.party[i] === c ? 'selected' : ''}>${c}</option>`).join('')}
      </select>
    </div>
  `).join('');
}

// ============================================================
// LICENSE BOARD PAGE
// ============================================================

export function renderLicenses() {
  renderCharacterTabs('lic-char-tabs', 'selectLicChar', licCurrentChar);

  document.getElementById('lic-job-tabs').innerHTML = JOBS.map((j, i) =>
    `<div class="job-tab ${i === licCurrentJob ? 'active' : ''}" onclick="selectLicJob(${i})">${j}</div>`
  ).join('');

  const char = state.chars[licCurrentChar];
  const lpEl = document.getElementById('lic-lp-display');
  if (licRefundLP || licSpendLP) {
    lpEl.textContent = `${char.name.toUpperCase()} — ${char.lp} LP`;
    lpEl.style.display = '';
  } else {
    lpEl.style.display = 'none';
  }

  const board = BOARD_LAYOUTS[licCurrentJob];
  if (!board) { document.getElementById('license-grid').innerHTML = ''; return; }

  let html = '<table class="lic-table"><tbody>';
  for (const row of board) {
    html += '<tr>';
    for (const cellName of row) {
      if (!cellName) {
        html += '<td class="lic-cell lic-empty"></td>';
      } else {
        // Resolve AoZ board cell name → IZJS license name via alias map
        const izjsName = AOZ_WEAPON_ALIASES[cellName] ?? cellName;
        const aozName  = izjsName !== cellName ? cellName : null;
        const idx = licNameToIdx.get(izjsName);
        if (idx === undefined) {
          html += `<td class="lic-cell lic-special"><div class="lic-cname">${izjsName}</div></td>`;
        } else {
          const lic  = LICENSES[idx];
          const on   = char.licenses[idx];
          const safeName = izjsName.replace(/\\/g,'\\\\').replace(/'/g,"\\'");
          const safeAoz  = aozName ? aozName.replace(/\\/g,'\\\\').replace(/'/g,"\\'") : '';
          const nameCell = aozName
            ? `<div class="lic-cname">${izjsName}</div><div class="lic-aoz">${aozName}</div>`
            : `<div class="lic-cname">${izjsName}</div>`;
          html += `<td class="lic-cell ${on ? 'lic-on' : 'lic-off'}" onclick="toggleLicense(${idx})" onmouseenter="showLicTooltip(event,'${safeName}',${lic.lp},'${safeAoz}')" onmouseleave="hideLicTooltip()">${nameCell}<div class="lic-clp">${lic.lp}</div></td>`;
        }
      }
    }
    html += '</tr>';
  }
  html += '</tbody></table>';

  document.getElementById('license-grid').innerHTML = html;
}

export function showLicTooltip(e, name, lp, aozName = '') {
  const tip = document.getElementById('lic-tooltip');
  const aozLine = aozName ? `<br><span class="tip-aoz">AoZ: ${aozName}</span>` : '';
  tip.innerHTML = `<strong>${name}</strong>${aozLine}<br>${lp} LP`;
  tip.style.display = 'block';
  const x = e.clientX + 14, y = e.clientY + 14;
  tip.style.left = (x + tip.offsetWidth > window.innerWidth ? e.clientX - tip.offsetWidth - 8 : x) + 'px';
  tip.style.top  = y + 'px';
}

export function hideLicTooltip() {
  document.getElementById('lic-tooltip').style.display = 'none';
}

export function selectLicChar(i) { licCurrentChar = i; licCurrentJob = state.chars[i].job; renderLicenses(); }
export function selectLicJob(i)  { licCurrentJob  = i; renderLicenses(); }

export function toggleLicense(idx) {
  const ch  = state.chars[licCurrentChar];
  const lic = LICENSES[idx];
  const enabling = !ch.licenses[idx];
  if (enabling && licSpendLP) {
    if (ch.lp < lic.lp) { notify(`Not enough LP (need ${lic.lp}, have ${ch.lp})`, 'error'); return; }
    ch.lp -= lic.lp;
  } else if (!enabling && licSpendLP) {
    ch.lp = Math.min(99999, ch.lp + lic.lp);
  }
  ch.licenses[idx] = enabling;
  renderLicenses();
}

export function setAllLicenses(val) {
  const ch = state.chars[licCurrentChar];
  if (!val && licRefundLP) {
    const refund = ch.licenses.reduce((sum, on, i) => on ? sum + LICENSES[i].lp : sum, 0);
    ch.lp = Math.min(99999, ch.lp + refund);
  }
  ch.licenses.fill(val);
  if (!val) {
    const defaults = DEFAULT_LICENSES[licCurrentChar] || [];
    defaults.forEach(bitIdx => {
      const li = LICENSES.findIndex(l => l.bitIndex === bitIdx);
      if (li !== -1) ch.licenses[li] = true;
    });
  }
  renderLicenses();
}

export function toggleLicLPRefund() {
  licRefundLP = !licRefundLP;
  document.getElementById('toggle-lp-refund').classList.toggle('on', licRefundLP);
  renderLicenses();
}

export function toggleLicLPSpend() {
  licSpendLP = !licSpendLP;
  document.getElementById('toggle-lp-spend').classList.toggle('on', licSpendLP);
  renderLicenses();
}

// ============================================================
// GAMBITS PAGE
// ============================================================

const GAMBIT_CONDITIONS = [
  'Self','Ally: Any','Ally: HP<100%','Ally: HP<70%','Ally: HP<50%','Ally: HP<30%',
  'Ally: Status=KO','Ally: Status=Blind','Ally: Status=Poison',
  'Foe: Any','Foe: HP<100%','Foe: Nearest Visible','Foe: Weakest',
  'Foe: Status=Sleep','Foe: Flying',
];

const GAMBIT_ACTIONS = [
  'Attack','Magick: Cure','Magick: Cura','Magick: Curaga','Magick: Curaja',
  'Magick: Fire','Magick: Thunder','Magick: Blizzard','Magick: Protect','Magick: Shell',
  'Magick: Haste','Magick: Slow','Item: Potion','Item: Hi-Potion','Item: Phoenix Down',
];

export function renderGambits() {
  renderCharacterTabs('gam-char-tabs', 'selectGamChar', gamCurrentChar);
  const char = state.chars[gamCurrentChar];
  const ci   = gamCurrentChar;

  document.getElementById('gambit-slots-ui').innerHTML = char.gambits.map((g, i) => `
    <div class="toggle-row">
      <div class="toggle ${g.enabled ? 'on' : ''}" onclick="toggleGambitSlot(${i})" style="margin-right:12px;"></div>
      <span style="color:var(--text-dim);width:20px;font-family:'Cinzel',serif;font-size:12px;">${i + 1}</span>
      <select style="flex:1;margin:0 8px;" onchange="state.chars[${ci}].gambits[${i}].condition=this.value">
        ${GAMBIT_CONDITIONS.map(c => `<option ${g.condition === c ? 'selected' : ''}>${c}</option>`).join('')}
      </select>
      <select style="flex:1;" onchange="state.chars[${ci}].gambits[${i}].action=this.value">
        ${GAMBIT_ACTIONS.map(a => `<option ${g.action === a ? 'selected' : ''}>${a}</option>`).join('')}
      </select>
    </div>
  `).join('');
}

export function selectGamChar(i) { gamCurrentChar = i; renderGambits(); }

export function toggleGambitSlot(i) {
  state.chars[gamCurrentChar].gambits[i].enabled = !state.chars[gamCurrentChar].gambits[i].enabled;
  renderGambits();
}

// ============================================================
// STATUS EFFECTS PAGE
// ============================================================

export function renderEffects() {
  renderCharacterTabs('eff-char-tabs', 'selectEffChar', effCurrentChar);
  const char = state.chars[effCurrentChar];
  document.getElementById('effects-grid').innerHTML = STATUS_EFFECTS.map((eff, i) => `
    <div class="license-item ${char.effects[i] ? 'active' : ''}" onclick="toggleEffect(${i})" style="margin:2px;">
      <div class="license-check">${char.effects[i] ? '✓' : ''}</div>
      <span>${eff}</span>
    </div>
  `).join('');
}

export function selectEffChar(i) { effCurrentChar = i; renderEffects(); }

export function toggleEffect(i) {
  state.chars[effCurrentChar].effects[i] = !state.chars[effCurrentChar].effects[i];
  renderEffects();
}

export function setAllEffects(val) {
  state.chars[effCurrentChar].effects.fill(val);
  renderEffects();
}

// ============================================================
// INVENTORY PAGES
// ============================================================

// stateProp is 'items' or 'loot' — referenced directly in generated onclick strings via state[stateProp]
function renderInventoryTable(containerId, items, stateProp, label) {
  const stateObj = state[stateProp];
  document.getElementById(containerId).innerHTML = `
    <div class="panel">
      <div class="panel-header"><span class="panel-title">${label}</span></div>
      <div class="panel-body" style="padding:0;">
        <table class="item-table">
          <thead><tr><th>Item</th><th>Quantity</th><th>Actions</th></tr></thead>
          <tbody>
            ${items.map(item => `
              <tr>
                <td>${item}</td>
                <td><input type="number" value="${stateObj[item] || 0}" min="0" max="99" onchange="state.${stateProp}['${item}']=+this.value" style="width:70px;"></td>
                <td>
                  <button class="btn btn-primary" style="padding:3px 10px;font-size:11px;" onclick="state.${stateProp}['${item}']=99;this.closest('tr').querySelector('input').value=99">Max</button>
                  <button class="btn btn-danger"  style="padding:3px 10px;font-size:11px;" onclick="state.${stateProp}['${item}']=0; this.closest('tr').querySelector('input').value=0">×</button>
                </td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    </div>
  `;
}

export function renderEquipment() {
  const weaponRows = EQUIPMENT_WEAPONS.map(item => `
    <tr><td>${item}</td>
    <td><input type="number" value="${state.equipment[item] || 0}" min="0" max="99" onchange="state.equipment['${item}']=+this.value" style="width:60px;"></td>
    <td><button class="btn btn-primary" style="padding:3px 8px;font-size:11px;" onclick="state.equipment['${item}']=1;this.closest('tr').querySelector('input').value=1">+1</button></td>
    </tr>`).join('');

  const armorRows = EQUIPMENT_ARMOR.map(item => `
    <tr><td>${item}</td>
    <td><input type="number" value="${state.equipment[item] || 0}" min="0" max="99" onchange="state.equipment['${item}']=+this.value" style="width:60px;"></td>
    <td><button class="btn btn-primary" style="padding:3px 8px;font-size:11px;" onclick="state.equipment['${item}']=1;this.closest('tr').querySelector('input').value=1">+1</button></td>
    </tr>`).join('');

  const accRows = EQUIPMENT_ACCESSORIES.map(item => `
    <tr><td>${item}</td>
    <td><input type="number" value="${state.equipment[item] || 0}" min="0" max="99" onchange="state.equipment['${item}']=+this.value" style="width:60px;"></td>
    <td><button class="btn btn-primary" style="padding:3px 8px;font-size:11px;" onclick="state.equipment['${item}']=1;this.closest('tr').querySelector('input').value=1">+1</button></td>
    </tr>`).join('');

  document.getElementById('equipment-ui').innerHTML = `
    <div class="panel">
      <div class="panel-header"><span class="panel-title">Weapons</span></div>
      <div class="panel-body" style="padding:0;"><table class="item-table"><thead><tr><th>Weapon</th><th>Qty</th><th></th></tr></thead><tbody>${weaponRows}</tbody></table></div>
    </div>
    <div class="panel">
      <div class="panel-header"><span class="panel-title">Armor & Shields</span></div>
      <div class="panel-body" style="padding:0;"><table class="item-table"><thead><tr><th>Armor</th><th>Qty</th><th></th></tr></thead><tbody>${armorRows}</tbody></table></div>
    </div>
    <div class="panel">
      <div class="panel-header"><span class="panel-title">Accessories</span></div>
      <div class="panel-body" style="padding:0;"><table class="item-table"><thead><tr><th>Accessory</th><th>Qty</th><th></th></tr></thead><tbody>${accRows}</tbody></table></div>
    </div>
  `;
}

export function renderItems() { renderInventoryTable('items-ui', CONSUMABLE_ITEMS, 'items', 'Consumable Items'); }
export function renderLoot()  { renderInventoryTable('loot-ui',  LOOT_ITEMS,       'loot',  'Loot & Materials'); }

export function addAllEquipment() {
  Object.keys(state.equipment).forEach(k => state.equipment[k] = 1);
  renderEquipment();
  notify('All equipment added!', 'success');
}

export function maxAllItems() {
  Object.keys(state.items).forEach(k => state.items[k] = 99);
  renderItems();
  notify('All items maxed!', 'success');
}

export function maxAllLoot() {
  Object.keys(state.loot).forEach(k => state.loot[k] = 99);
  renderLoot();
  notify('All loot maxed!', 'success');
}

// ============================================================
// ABILITIES PAGE
// ============================================================

export function renderAbilities() {
  document.getElementById('abilities-ui').innerHTML = `
    <div class="panel">
      <div class="panel-header"><span class="panel-title">Magicks & Technicks</span></div>
      <div class="panel-body">
        <div class="license-grid">
          ${ABILITIES.map((ab, i) => `
            <div class="license-item ${state.abilities[i] ? 'active' : ''}" onclick="toggleAbility(${i})">
              <div class="license-check">${state.abilities[i] ? '✓' : ''}</div>
              <span>${ab}</span>
            </div>
          `).join('')}
        </div>
      </div>
    </div>
  `;
}

export function toggleAbility(i) { state.abilities[i] = !state.abilities[i]; renderAbilities(); }
export function setAllAbilities(val) { state.abilities.fill(val); renderAbilities(); }

// ============================================================
// TOGGLE-GRID PAGES (Maps, Key Items, Bestiary, Den)
// ============================================================

function renderToggleGrid(containerId, items, stateArr, label, toggleFn) {
  document.getElementById(containerId).innerHTML = `
    <div class="panel">
      <div class="panel-header"><span class="panel-title">${label}</span></div>
      <div class="panel-body">
        <div class="license-grid">
          ${items.map((item, i) => `
            <div class="license-item ${stateArr[i] ? 'active' : ''}" onclick="${toggleFn}(${i})">
              <div class="license-check">${stateArr[i] ? '✓' : ''}</div>
              <span>${item}</span>
            </div>
          `).join('')}
        </div>
      </div>
    </div>
  `;
}

export function renderMaps()     { renderToggleGrid('maps-ui',     MAPS,             state.maps,         'Discovered Maps',     'toggleMap');      }
export function renderKeyItems() { renderToggleGrid('keyitems-ui', KEY_ITEMS,        state.keyItems,     'Key Items',           'toggleKeyItem');  }
export function renderBestiary() { renderToggleGrid('bestiary-ui', BESTIARY_ENTRIES, state.bestiary,     'Bestiary Entries',    'toggleBestiary'); }
export function renderDen()      { renderToggleGrid('den-ui',      SKY_PIRATES_DEN,  state.skyPiratesDen,"Sky Pirate's Den",   'toggleDen');      }

export function toggleMap(i)      { state.maps[i]         = !state.maps[i];         renderMaps();     }
export function toggleKeyItem(i)  { state.keyItems[i]     = !state.keyItems[i];     renderKeyItems(); }
export function toggleBestiary(i) { state.bestiary[i]     = !state.bestiary[i];     renderBestiary(); }
export function toggleDen(i)      { state.skyPiratesDen[i]= !state.skyPiratesDen[i];renderDen();      }

export function setAllMaps(val)      { state.maps.fill(val);         renderMaps();     }
export function setAllKeyItems(val)  { state.keyItems.fill(val);     renderKeyItems(); }
export function setAllBestiary(val)  { state.bestiary.fill(val);     renderBestiary(); }
export function setAllDen(val)       { state.skyPiratesDen.fill(val);renderDen();      }

// ============================================================
// BAZAAR PAGE
// ============================================================

export function renderBazaar() {
  document.getElementById('bazaar-ui').innerHTML = `
    <div class="panel">
      <div class="panel-header"><span class="panel-title">Bazaar Goods</span></div>
      <div class="panel-body" style="padding:0;">
        <table class="item-table">
          <thead><tr><th>Bazaar Item</th><th>Contents</th><th>Activated</th><th>Reset History</th></tr></thead>
          <tbody>
            ${BAZAAR_GOODS.map((good, i) => `
              <tr>
                <td>${good.name}</td>
                <td style="color:var(--text-dim);font-size:13px;">${good.items}</td>
                <td><div class="toggle ${state.bazaar[i]?.activated    ? 'on' : ''}" onclick="toggleBazaar(${i},'activated')"></div></td>
                <td><div class="toggle ${state.bazaar[i]?.historyReset ? 'on' : ''}" onclick="toggleBazaar(${i},'historyReset')"></div></td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    </div>
  `;
}

export function toggleBazaar(i, field) {
  state.bazaar[i] = { ...(state.bazaar[i] || {}), [field]: !state.bazaar[i]?.[field] };
  renderBazaar();
}

export function setAllBazaar(val) {
  state.bazaar = BAZAAR_GOODS.map(() => ({ activated: val, historyReset: false }));
  renderBazaar();
}

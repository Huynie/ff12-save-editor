import { state } from './state.js';
import { showPage, notify,
  renderEspers, toggleEsper, setAllEspers,
  renderCharacters, selectChar,
  renderParty,
  renderLicenses, selectLicChar, selectLicJob, toggleLicense, setAllLicenses,
  toggleLicLPRefund, toggleLicLPSpend,
  showLicTooltip, hideLicTooltip,
  renderGambits, selectGamChar, toggleGambitSlot,
  renderEffects, selectEffChar, toggleEffect, setAllEffects,
  renderEquipment, addAllEquipment, toggleEquipGroup, adjEquip,
  renderItems, maxAllItems,
  renderLoot, maxAllLoot,
  renderAbilities, toggleMagick, toggleTechnick, setAllAbilities,
  renderMaps, toggleMap, setAllMaps,
  renderKeyItems, toggleKeyItem, setAllKeyItems,
  renderBazaar, toggleBazaar, setAllBazaar,
  renderBestiary, toggleBestiary, setAllBestiary,
  renderDen, toggleDen, setAllDen,
} from './render.js';
import { saveChanges, handleDrop, loadFile, restoreFromSession } from './save.js';

// Expose functions called from inline onclick handlers in HTML templates
Object.assign(window, {
  // nav
  showPage,
  // general
  toggleEsper, setAllEspers,
  // characters
  selectChar,
  // licenses
  selectLicChar, selectLicJob, toggleLicense, setAllLicenses,
  toggleLicLPRefund, toggleLicLPSpend,
  showLicTooltip, hideLicTooltip,
  // gambits
  selectGamChar, toggleGambitSlot,
  // effects
  selectEffChar, toggleEffect, setAllEffects,
  // equipment / items / loot
  renderEquipment, addAllEquipment, toggleEquipGroup, adjEquip,
  maxAllItems, maxAllLoot,
  // abilities
  toggleMagick, toggleTechnick, setAllAbilities,
  // maps / keyitems / bestiary / den
  toggleMap, setAllMaps,
  toggleKeyItem, setAllKeyItems,
  toggleBestiary, setAllBestiary,
  toggleDen, setAllDen,
  // bazaar
  toggleBazaar, setAllBazaar,
  // save
  saveChanges,
  // file drop handlers
  handleDrop, loadFile,
  // state (needed by inline onchange handlers in rendered HTML)
  state,
});

// Prevent the browser from navigating away when a file is dropped outside the dropzone
document.addEventListener('dragover', e => e.preventDefault());
document.addEventListener('drop',     e => e.preventDefault());

// Wire up drag-and-drop on the dropzone
document.addEventListener('DOMContentLoaded', () => {
  if (!restoreFromSession()) showPage('home');

  const dz = document.getElementById('dropzone');
  dz.addEventListener('dragover',  e => { e.preventDefault(); dz.classList.add('drag-over'); });
  dz.addEventListener('dragleave', () => dz.classList.remove('drag-over'));
  dz.addEventListener('drop',      e => handleDrop(e));
  dz.addEventListener('click',     () => document.getElementById('fileInput').click());

  document.getElementById('fileInput').addEventListener('change', e => loadFile(e.target));
});

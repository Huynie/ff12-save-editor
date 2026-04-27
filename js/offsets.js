// Binary offsets extracted from FFXII_IZJS save format.
// All values are relative to the save data start (after the 8-byte editing header).

export const SAVE_HEADER_SIZE = 8;

export const OFF = {
  // Global fields
  GIL:               0x00000000,
  STEPS_TAKEN:       0x00000004,
  GAME_TIME:         0x00000008,
  GAME_DSPL_HOURS:   0x00000010,
  GAME_DSPL_MINS:    0x00000012,
  GAME_DSPL_SECS:    0x00000013,
  GAME_TIME_SYNC:    0x0000c9e0,
  BATTLE_MENU:       0x000021fc,
  WEAKMODE:          0x000021fd,
  QCKNG_AND_ESPERS:  0x000070d8,
  TELEPORT_LIST:     0x00000dea,
  BESTIARY:          0x0000b5fc,
  CLAN_POINTS:       0x0000ba60,
  SKY_PIRATES_DEN:   0x0000ba3c,
  BAZAAR_GOODS:      0x00007b20,
  PARTY_LEADER:      0x00007bfc,
  PARTY_SLOT1:       0x00007ba0,
  PARTY_SLOT2:       0x00007bd6,
  KEYITEM_BIT_ARRAY: 0x00007098,  // 16 bytes (128 bits), bits 0–118 used
  MAP_BIT_ARRAY:     0x000070a8,  // 6 bytes (48 bits), bits 0–47 used
  MAGICK_BIT_ARRAY:  0x00007068,
  TECH_BIT_ARRAY:    0x00007074,
  GAMBIT_BIT_ARRAY:  0x00007078,
  CITEM_QNTY_ARRAY:  0x000068a0,
  LOOT_QNTY_ARRAY:   0x00006c68,
  WEAPON_QNTY_ARRAY: 0x00006922,
  ARMOR_QNTY_ARRAY:  0x00006ab0,
  ACSRY_QNTY_ARRAY:  0x00006bc8,

  // Character block layout
  FIRST_CHARACTER:   0x00002200,
  CHAR_SIZE:         0x000001c4,

  // Per-character field offsets (relative to each character's block start)
  CHAR_MAX_HP:       0x08,
  CHAR_MAX_MP:       0x0c,
  CHAR_STRENGTH:     0x10,
  CHAR_MAGPWR:       0x14,
  CHAR_VITALITY:     0x18,
  CHAR_SPEED:        0x1c,
  CHAR_WEAPON:       0x50,
  CHAR_OFFHAND:      0x52,
  CHAR_HELM:         0x54,
  CHAR_ARMOR:        0x56,
  CHAR_ACCESSORY:    0x58,
  CHAR_PRMNT_EFFECTS:0x38,
  CHAR_TEMP_EFFECTS:  0x64,
  CHAR_NTRL_EFFECTS:  0x68,
  CHAR_GAMBIT_SLOTS:  0x88,
  CHAR_GAMBIT_ON_OFF: 0xb8,
  CHAR_GAMBIT_COUNT:  0xba,
  CHAR_EXP:          0x18c,
  CHAR_LP:           0x190,
  CHAR_LB:           0x194,
  CHAR_LEVEL:        0x1c1,
  CHAR_JOB:          0x1c2,
};

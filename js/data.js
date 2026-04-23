export const CHARACTERS = [
  'Vaan','Fran','Balthier','Basch','Ashe','Penelo',
  'Reks','Basch2','Basch3','Vossler','Vossler2',
  'Larsa','Reddas','Montblanc'
];

export const MAIN_CHARS = ['Vaan','Fran','Balthier','Basch','Ashe','Penelo'];

export const JOBS = [
  'White Mage','Uhlan','Machinist','Red Mage','Knight','Monk',
  'Time Mage','Foebreaker','Archer','Black Mage','Bushi','Shikari'
];

export const ESPERS = [
  {name:'Belias',icon:'🔥'},{name:'Mateus',icon:'❄️'},{name:'Adrammelech',icon:'⚡'},
  {name:'Hashmal',icon:'🌿'},{name:'Cuchulainn',icon:'☠️'},{name:'Famfrit',icon:'💧'},
  {name:'Zalera',icon:'💀'},{name:'Shemhazai',icon:'🌀'},{name:'Chaos',icon:'🌪️'},
  {name:'Zeromus',icon:'🌑'},{name:'Exodus',icon:'✨'},{name:'Ultima',icon:'🌟'},
  {name:'Zodiark',icon:'🌌'}
];

export const LICENSES = [
  // Weapons
  {name:'Swords 1',lp:15,jobs:[4]},{name:'Swords 2',lp:25,jobs:[4]},{name:'Swords 3',lp:35,jobs:[4]},
  {name:'Swords 4',lp:50,jobs:[4]},{name:'Swords 5',lp:55,jobs:[4]},{name:'Swords 6',lp:60,jobs:[4]},
  {name:'Swords 7',lp:70,jobs:[4,6]},{name:'Swords 8',lp:80,jobs:[4,6]},{name:'Swords 9',lp:90,jobs:[4,6]},
  {name:'Blood Sword',lp:50,jobs:[4,9]},{name:'Greatswords 1',lp:50,jobs:[0,3,4]},{name:'Greatswords 2',lp:70,jobs:[0,3,4]},
  {name:'Greatswords 3',lp:80,jobs:[3,4]},{name:'Greatswords 4',lp:100,jobs:[3,4]},{name:'Excalibur',lp:135,jobs:[4]},
  {name:'Tournesol',lp:225,jobs:[4]},{name:'Katana 1',lp:35,jobs:[9]},{name:'Katana 2',lp:50,jobs:[9]},
  {name:'Katana 3',lp:70,jobs:[9]},{name:'Katana 4',lp:90,jobs:[9]},{name:'Masamune',lp:130,jobs:[9]},
  {name:'Masamune I',lp:200,jobs:[9]},{name:'Ninja Swords 1',lp:100,jobs:[11]},{name:'Ninja Swords 2',lp:120,jobs:[11]},
  {name:'Yagyu Darkblade',lp:180,jobs:[11]},{name:'Spears 1',lp:20,jobs:[1]},{name:'Spears 2',lp:25,jobs:[1]},
  {name:'Spears 3',lp:35,jobs:[1]},{name:'Spears 4',lp:50,jobs:[1]},{name:'Spears 5',lp:60,jobs:[1]},
  {name:'Dragon Whisker',lp:70,jobs:[1]},{name:'Zodiac Spear',lp:240,jobs:[1]},{name:'Poles 1',lp:20,jobs:[5]},
  {name:'Poles 2',lp:30,jobs:[5]},{name:'Poles 3',lp:35,jobs:[5]},{name:'Poles 4',lp:40,jobs:[5]},
  {name:'Poles 5',lp:50,jobs:[5]},{name:'Whale Whisker',lp:90,jobs:[5]},{name:'Bows 1',lp:20,jobs:[8]},
  {name:'Bows 2',lp:30,jobs:[8]},{name:'Bows 3',lp:35,jobs:[8]},{name:'Bows 4',lp:45,jobs:[8]},
  {name:'Bows 5',lp:60,jobs:[8]},{name:'Bows 6',lp:70,jobs:[8]},{name:'Sagittarius',lp:130,jobs:[8]},
  {name:'Crossbows 1',lp:25,jobs:[6]},{name:'Crossbows 2',lp:40,jobs:[6]},{name:'Crossbows 3',lp:60,jobs:[6]},
  {name:'Gastrophetes',lp:115,jobs:[6]},{name:'Guns 1',lp:30,jobs:[2]},{name:'Guns 2',lp:50,jobs:[2]},
  {name:'Guns 3',lp:60,jobs:[2]},{name:'Guns 4',lp:70,jobs:[2]},{name:'Guns 5',lp:90,jobs:[2,11]},
  {name:'Guns 6',lp:110,jobs:[2,11]},{name:'Axes & Hammers 1',lp:20,jobs:[7]},{name:'Axes & Hammers 2',lp:25,jobs:[7]},
  {name:'Axes & Hammers 3',lp:35,jobs:[7]},{name:'Axes & Hammers 4',lp:50,jobs:[7]},{name:'Axes & Hammers 5',lp:60,jobs:[7]},
  {name:'Axes & Hammers 6',lp:65,jobs:[7]},{name:'Axes & Hammers 7',lp:85,jobs:[7]},{name:'Daggers 1',lp:15,jobs:[11]},
  {name:'Daggers 2',lp:20,jobs:[11]},{name:'Daggers 3',lp:35,jobs:[11]},{name:'Daggers 4',lp:45,jobs:[11]},
  {name:'Daggers 5',lp:60,jobs:[0,11]},{name:"Hunter's Blade",lp:220,jobs:[11]},
  // Armor
  {name:'Heavy Armor 1',lp:25,jobs:[1,4,6,7]},{name:'Heavy Armor 2',lp:30,jobs:[1,4,6,7]},
  {name:'Heavy Armor 3',lp:35,jobs:[1,4,6,7]},{name:'Heavy Armor 4',lp:40,jobs:[1,4,6,7]},
  {name:'Heavy Armor 5',lp:50,jobs:[1,4,6,7]},{name:'Genji Armor',lp:190,jobs:[4,7,9]},
  {name:'Light Armor 1',lp:10,jobs:[2,5,8,11]},{name:'Light Armor 2',lp:15,jobs:[2,5,8,11]},
  {name:'Light Armor 3',lp:20,jobs:[2,5,8,11]},{name:'Minerva Bustier',lp:75,jobs:[2,5,8,11]},
  {name:'Mystic Armor 1',lp:10,jobs:[0,3,9,10]},{name:'Mystic Armor 2',lp:15,jobs:[0,3,9,10]},
  {name:'Mystic Armor 3',lp:20,jobs:[0,3,9,10]},{name:'White Robes',lp:80,jobs:[0,3,9,10]},
  {name:'Black Robes',lp:80,jobs:[0,3,9,10]},
  // Shields
  {name:'Shields 1',lp:15,jobs:[3,4,7,11]},{name:'Shields 2',lp:20,jobs:[3,4,7,11]},
  {name:'Shields 3',lp:25,jobs:[3,4,7,11]},{name:'Zodiac Escutcheon',lp:235,jobs:[3,4,7]},
  // Accessories
  {name:'Accessories 1',lp:5,jobs:[0,1,2,3,4,5,6,7,8,9,10,11]},{name:'Accessories 5',lp:35,jobs:[0,1,2,3,4,5,6,7,8,9,10,11]},
  {name:'Accessories 10',lp:40,jobs:[0,1,2,3,4,5,6,7,8,9,10,11]},{name:'Ribbon',lp:215,jobs:[0,1,2,3,4,5,6,7,8,9,10,11]},
  // Magicks
  {name:'White Magick 1',lp:15,jobs:[0]},{name:'White Magick 2',lp:20,jobs:[0,3]},
  {name:'White Magick 3',lp:25,jobs:[0,3]},{name:'White Magick 4',lp:30,jobs:[0,3,5,6,8]},
  {name:'White Magick 6',lp:50,jobs:[0,3,4]},{name:'White Magick 7',lp:60,jobs:[0,3,4]},
  {name:'White Magick 10',lp:90,jobs:[0,5]},{name:'Holy',lp:100,jobs:[0,5]},
  {name:'Black Magick 1',lp:15,jobs:[9]},{name:'Black Magick 2',lp:20,jobs:[9]},
  {name:'Black Magick 3',lp:25,jobs:[3,9]},{name:'Black Magick 5',lp:40,jobs:[1,3,9]},
  {name:'Firaga/Thundaga',lp:90,jobs:[3,9]},{name:'Scourge/Flare',lp:120,jobs:[9]},{name:'Scathe',lp:165,jobs:[9]},
  {name:'Time Magick 1',lp:20,jobs:[3,6]},{name:'Time Magick 2',lp:30,jobs:[3,6]},
  {name:'Time Magick 4',lp:50,jobs:[6]},{name:'Hastega/Graviga',lp:125,jobs:[2,6]},
  {name:'Green Magick 1',lp:40,jobs:[0,2,3,6,9]},{name:'Green Magick 3',lp:90,jobs:[0,3,6,9]},
  {name:'Arcane Magick 1',lp:40,jobs:[3]},{name:'Death/Darkga',lp:50,jobs:[3]},{name:'Ardor',lp:110,jobs:[3]},
  // Technicks
  {name:'Steal',lp:20,jobs:[2,3,8,9]},{name:'Libra',lp:25,jobs:[0,2,5,8,9,11]},
  {name:'Gil Toss',lp:30,jobs:[2,8,9,11]},{name:'Souleater',lp:35,jobs:[0,1,3,4,5,9]},
  {name:'Numerology',lp:40,jobs:[0,2,5,6]},{name:'Traveler',lp:50,jobs:[2,5,7,8,11]},
  {name:'Horology',lp:50,jobs:[2,6,7]},{name:'Achilles',lp:40,jobs:[0,1,2,5,8]},
  {name:'Shades of Black',lp:70,jobs:[1,5,7,8,9,11]},{name:'Telekinesis',lp:80,jobs:[4,9,11]},
  // Augments
  {name:'Battle Lore x3',lp:30,jobs:[0,1,2,3,4,5,6,7,8,9,11]},{name:'Battle Lore x3 (extra)',lp:50,jobs:[0,1,4,5,6,7,9]},
  {name:'Magick Lore x3',lp:30,jobs:[0,1,2,3,6,7,8,9,10,11]},{name:'Magick Lore x3 (extra)',lp:50,jobs:[0,2,3,6,9,10]},
  {name:'+110 HP',lp:40,jobs:[0,1,2,3,4,5,6,7,8,9,11]},{name:'+270 HP',lp:80,jobs:[0,1,2,3,4,5,6,7,8,9,10,11]},
  {name:'Adrenaline',lp:65,jobs:[1,4,5,7,11]},{name:'Focus',lp:70,jobs:[1,4,5,7,8,11]},
  {name:'Serenity',lp:70,jobs:[0,3,6,9,10]},{name:'Spellbreaker',lp:65,jobs:[0,3,6,9,10]},
  {name:'Last Stand',lp:70,jobs:[1,2,4,5,6,7,8,10,11]},{name:'Spellbound',lp:30,jobs:[0,1,2,3,4,5,6,7,8,9,10,11]},
  {name:'Swiftness',lp:30,jobs:[0,1,2,3,4,5,6,7,8,9,10,11]},{name:'Swiftness 2',lp:50,jobs:[0,2,5,6,7,8,9,10,11]},
  {name:'Channeling',lp:30,jobs:[0,3,6,9,10]},{name:'Shield Block',lp:25,jobs:[4,7,9,11]},
  {name:'Warmage',lp:30,jobs:[0,3,6,9]},{name:'Martyr',lp:30,jobs:[0,1,2,3,4,5,6,7,8,9,10,11]},
  {name:'Inquisitor',lp:30,jobs:[0,1,2,3,4,5,6,7,8,9,10,11]},{name:'Headsman',lp:30,jobs:[0,1,2,3,4,5,6,7,8,9,10,11]},
  // Gambit Slots
  {name:'Gambit Slot x10',lp:15,jobs:[0,1,2,3,4,5,6,7,8,9,10,11]},
  // Quickenings & Espers
  {name:'Quickening 1',lp:50,jobs:[0,1,2,3,4,5,6,7,8,9,10,11]},{name:'Quickening 2',lp:75,jobs:[0,1,2,3,4,5,6,7,8,9,10,11]},
  {name:'Quickening 3',lp:100,jobs:[0,1,2,3,4,5,6,7,8,9,10,11]},{name:'Quickening 4',lp:125,jobs:[0,1,2,3,4,5,6,7,8,9,10,11]},
  {name:'Belias (License)',lp:20,jobs:[0,1,2,3,4,5,6,7,8,9,10,11]},{name:'Mateus (License)',lp:30,jobs:[0,1,2,3,4,5,6,7,8,9,10,11]},
  {name:'Adrammelech (License)',lp:35,jobs:[0,1,2,3,4,5,6,7,8,9,10,11]},{name:'Hashmal (License)',lp:50,jobs:[0,1,2,3,4,5,6,7,8,9,10,11]},
  {name:'Cuchulainn (License)',lp:50,jobs:[0,1,2,3,4,5,6,7,8,9,10,11]},{name:'Famfrit (License)',lp:100,jobs:[0,1,2,3,4,5,6,7,8,9,10,11]},
  {name:'Zalera (License)',lp:30,jobs:[0,1,2,3,4,5,6,7,8,9,10,11]},{name:'Shemhazai (License)',lp:50,jobs:[0,1,2,3,4,5,6,7,8,9,10,11]},
  {name:'Chaos (License)',lp:100,jobs:[0,1,2,3,4,5,6,7,8,9,10,11]},{name:'Zeromus (License)',lp:65,jobs:[0,1,2,3,4,5,6,7,8,9,10,11]},
  {name:'Exodus (License)',lp:65,jobs:[0,1,2,3,4,5,6,7,8,9,10,11]},{name:'Ultima (License)',lp:115,jobs:[0,1,2,3,4,5,6,7,8,9,10,11]},
  {name:'Zodiark (License)',lp:200,jobs:[0,1,2,3,4,5,6,7,8,9,10,11]},
];

export const CONSUMABLE_ITEMS = [
  'Potion','Hi-Potion','X-Potion','Mega-Potion','Elixir','Megalixir',
  'Phoenix Down','Mega Phoenix','Antidote','Eye Drops','Echo Herbs',
  'Gold Needle','Alarm Clock','Smelling Salts',"Prince's Kiss",
  'Chronos Tear',"Bacchus's Wine",'Vaccine','Handkerchief',
  'Remedy','Ether','Hi-Ether','Dry Ether','Turbo Ether',
  'Knot of Rust','Teleport Stone','Warp Mote','Scathe Mote',
  'Hastega Mote','Slowga Mote','Protectga Mote','Shellga Mote',
  'Bravery Mote','Faith Mote','Float Mote','Bubble Mote',
  'Sleep Mote','Blind Mote','Silence Mote','Poison Mote',
];

export const EQUIPMENT_WEAPONS = [
  'Dagger','Mage Masher','Chopper','Gladius','Orichalcum Dirk',"Hunter's Blade",
  'Broadsword','Longsword','Ancient Sword','Lohengrin','Demonsbane','Bastard Sword',
  'Diamond Sword','Deathbringer','Durandal','Blood Sword','Excalibur','Tournesol',
  'Claymore','Defender','Save the Queen','Ultima Blade','Ragnarok',
  'Kotetsu','Masamune','Masamune I','Yagyu Darkblade',
  'Javelin','Partisan','Holy Lance','Gungnir','Dragon Whisker','Zodiac Spear',
  'Oaken Pole','Cypress Pole','Gokuu Pole','Whale Whisker',
  'Shortbow','Silver Bow','Killer Bow','Yoichi Bow','Artemis Bow','Sagittarius',
  'Bowgun','Paramina Crossbow','Gastrophetes',
  'Altair','Capella','Sirius','Ras Algethi','Spica','Arcturus','Fomalhaut',
  'Handaxe','War Hammer','Sledgehammer','Greataxe','Scorpion Tail',
  'Hornito','Fumarole','Caldera','Volcano',
  'Rod','Serpent Rod','Healing Rod','Holy Rod','Rod of Faith',
  'Oak Staff','Flame Staff','Glacial Staff','Staff of the Magi',
  'Mace','Bronze Mace','Doom Mace','Zeus Mace','Grand Mace',
];

export const EQUIPMENT_ARMOR = [
  'Leather Cap','Leather Clothing','Headgear','Chromed Leathers','Balaclava','Windbreaker',
  'Green Beret','Survival Vest','Headband','Jujitsu Gi',"Officer's Hat",'Barrel Coat',
  "Thief's Cap",'Ninja Gear','Crown of Laurels','Rubber Suit','Minerva Bustier','Renewing Morion',
  'Cotton Cap','Cotton Shirt',"Wizard's Hat","Wizard's Robes","Mage's Hat","Mage's Habit",
  "Sorcerer's Hat","Sorcerer's Habit",'Black Mask','Black Robes','White Mask','White Robes',
  'Golden Skullcap','Glimmering Robes','Circlet','Lordly Robes',
  'Leather Helm','Leather Armor','Bronze Helm','Bronze Armor','Iron Helm','Iron Armor',
  'Barbut','Chainmail','Golden Helm','Golden Armor','Close Helmet','Demon Mail',
  'Diamond Helm','Diamond Armor','Steel Mask','Mirror Mail','Platinum Helm','Platinum Armor',
  'Dragon Helm','Dragon Mail','Grand Helm','Grand Armor',
  'Genji Helm','Genji Armor','Genji Gloves','Genji Shield',
  'Leather Shield','Buckler','Bronze Shield','Round Shield','Diamond Shield','Kaiser Shield',
  'Crystal Shield','Aegis Shield','Shell Shield','Ensanguined Shield','Zodiac Escutcheon',
];

export const EQUIPMENT_ACCESSORIES = [
  'Orrachea Armlet','Firefly','Bangle','Diamond Armlet','Argyle Armlet',
  'Battle Harness','Steel Gorget','Embroidered Tippet','Golden Amulet','Leather Gorget',
  'Turtleshell Choker',"Thief's Cuffs",'Gauntlets','Amber Armlet','Black Belt',
  'Jade Collar','Nishijin Belt','Pheasant Netsuke','Blazer Gloves','Gillie Boots',
  'Steel Poleyns',"Sage's Ring",'Agate Ring','Ruby Ring','Bowline Sash',
  'Cameo Belt','Cat-ear Hood','Bubble Belt','Sash','Power Armlet',
  'Indigo Pendant','Winged Boots','Opal Ring','Hermes Sandals',
  'Quasimodo Boots','Nihopalaoa','Jackboots','Ring of Renewal','Ribbon',
];

export const LOOT_ITEMS = [
  'Arcana','Dark Matter','Electrum','Feystone','Demon Feather','Beastlord Horn',
  'Quality Pelt','Prime Pelt','Aged Turtle Shell','Salamand Halcyon',
  'Dragon Aevis Scale','Dorsal Fin','Wyvern Fang','Serpentarius',
  'Tattered Garment','Red Fang','Windslicer Pinion','Wyrm Carapace',
  'Slaven Harness','Ancient Turtle Shell','Tyrant Hide','Behemoth Steak',
  'Quality Hide','Iron Carapace','Steel Carapace','Quality Stone','Quality Lumber',
  'Bone Fragment','Charger Barding','Wolf Pelt','Wind Crystal','Earth Crystal',
  'Fire Crystal','Ice Crystal','Holy Crystal','Dark Crystal','Blood-darkened Bone',
];

export const ABILITIES = [
  'Cure','Blindna','Vox','Poisona','Cura','Raise','Curaga','Stona','Regen',
  'Cleanse','Esuna','Curaja','Dispel','Dispelga','Renew','Arise','Esunaga','Holy',
  'Protect','Shell','Bravery','Faith','Protectga','Shellga',
  'Fire','Thunder','Blizzard','Water','Aero','Fira','Thundara','Blizzara',
  'Bio','Aeroga','Firaga','Thundaga','Blizzaga','Shock','Scourge','Flare','Scathe',
  'Haste','Float','Hastega','Slow','Immobilize','Disable','Bleed','Break','Stop','Slowga',
  'Countdown','Reflect','Reflectga','Balance','Warp','Berserk','Vanish','Vanishga',
  'Gravity','Graviga','Oil','Reverse','Decoy','Drain','Syphon','Bubble',
  'Ardor','Death','Dark','Darkra','Darkga',
  'Steal','Libra','First Aid','Poach','Charge','Horology','Souleater',
  'Traveler','Numerology','Shear','Achilles','Gil Toss','Charm',
  'Sight Unseeing','Infuse','Addle','Bonecrusher','Shades of Black',
  'Stamp','Expose','Revive','1000 Needles','Wither','Telekinesis',
];

export const STATUS_EFFECTS = [
  'Haste','Slow','Stop','Reflect','Bubble','Regen','Protect','Shell',
  'Bravery','Faith','Float','Berserk','Blind','Poison','Silence','Sleep',
  'Oil','Reverse','Decoy','Disease','Immobilize','Disable','Doom','Petrify',
  'Sap','Confuse','Vanish','Bleed','Lure','Charm','Libra','Protect+',
  'Shell+','Regen+','Strike: Fire','Strike: Ice','Strike: Lightning','Strike: Earth',
  'Strike: Water','Strike: Wind','Strike: Holy','Strike: Dark',
  'Absorb: Fire','Absorb: Ice','Absorb: Lightning','Absorb: Earth',
  'Absorb: Water','Absorb: Wind','Absorb: Holy','Absorb: Dark',
  'Weak: Fire','Weak: Ice','Weak: Lightning','Weak: Earth',
  'Weak: Water','Weak: Wind','Weak: Holy','Weak: Dark',
  'Immune: Poison','Immune: Blind','Immune: Silence','Immune: Stop',
  'Immune: Doom','Immune: Petrify','Immune: Sleep','Immune: Confuse',
  'Immune: Immobilize','Immune: Disable','Immune: Berserk','Immune: Oil',
];

export const MAPS = [
  'Rabanastre','Nalbina Fortress','Barheim Passage','Estersand','Westersand',
  'Giza Plains','Garamsythe Waterway','Ogir-Yensa Sandsea','Nam-Yensa Sandsea',
  'Bhujerba','Lhusu Mines','Dreadnought Leviathan','Skycity of Bhujerba',
  'Nalbina Town','The Sandsea','Phon Coast','Tchita Uplands','Sochen Cave Palace',
  'Old Archades','Archades','Imperial City of Archades','Draklor Laboratory',
  'Balfonheim Port','Cerobi Steppe','Giruvegan','Great Crystal','Feywood',
  'Nabreus Deadlands','Nabradia Necrohol','Ridorana Cataract','Pharos - First Ascent',
  'Pharos - Second Ascent','Pharos - Third Ascent','Pharos Subterra',
  'Henne Mines','Golmore Jungle','Ozmone Plain','Jahara','Eruyt Village',
  'Salikawood','Paramina Rift','Stilshrine of Miriam','Mt Bur-Omisace',
];

export const KEY_ITEMS = [
  'Crescent Stone','Dragon Scale','Gnoma Halcyon','Salamand Halcyon (Key)',
  'Sylphi Halcyon','Undine Halcyon','Treaty-Blade','Wyrmfire Shot',
  'Canopic Jar','Sluice Gate Key','Gate Crystal','Sorrow','Ancient Grimoire',
  'Knot of Rust (Key)','Manufacted Nethicite','Levistone','Tombstone',
  'Moonstone','Garif Headpiece','Phials','Phon Certificates',
  'Airship Pass','Bhujerba Passage','Shard of Twilight',
  'Clan Primer','Cockatrice Gem','Ring of the Eft',
  'Valeblossom Dew','Magicite Shard','Lusterless Medallion',
  'Tattered Garment (Key)','Broken Sword','Medallion Piece',
];

export const BAZAAR_GOODS = [
  {name:"Weak-Kneed Soldier's Spear",items:'Javelin x 1'},{name:"Traveler's Garb",items:'Leather Clothing x 1'},
  {name:'Assorted Leathers',items:'Leather Cap x 1; Leather Armor x 1'},{name:'Common Magics Pack',items:'Oak Staff x 1; Cotton Shirt x 1'},
  {name:'Aqua Shot',items:'Altair x 1; 5 Bolts x 30'},{name:"Soldier's Shield",items:'Buckler x 1'},
  {name:"Foot Soldier's Gear",items:'Bronze Helm x 1; Bronze Armor x 1'},{name:'Broken Blade Mended',items:'Iron Sword x 1'},
  {name:'Battlegarb Set',items:'Scale Armor x 1'},{name:"Seer's Vestments",items:'Silken Shirt x 1'},
  {name:"Pauper's Pack",items:'Potion x 5; Antidote x 2; Eye Drops x 2; Phoenix Down x 2'},
  {name:"Beginner's Armory",items:'Dagger x 1; Shortbow x 1; Handaxe x 1; Mace x 1; Rod x 1; Oak Staff x 1'},
  {name:'Healing Set',items:'Potion x 5; Hi-Potion x 2'},{name:"Monk's Garb",items:'Headband x 1; Jujitsu Gi x 1'},
  {name:"Mage's Accessory",items:'Orrachea Armlet x 1'},{name:'Hunting Crossbow',items:'Paramina Crossbow x 1'},
  {name:'Windbreaker',items:'Windbreaker x 1; Headgear x 1'},{name:'Ether Pack',items:'Ether x 3'},
  {name:'Feathered Cap',items:"Feathered Cap x 1; Traveler's Vestment x 1"},{name:'Iron Armor Set',items:'Iron Helm x 1; Iron Armor x 1'},
  {name:'Ninja Blade',items:'Ashura x 1'},{name:'Greatsword Lore',items:'Claymore x 1'},
  {name:"Thief's Gloves",items:"Thief's Cuffs x 1"},{name:'Ultimate Blade',items:'Ultima Blade x 1'},
  {name:'The Sunflower',items:'Tournesol x 1'},{name:"Artisan's Monograph",items:"Artisan's Monograph x 1"},
  {name:'Forgotten Grimoire',items:"Knight's Monograph x 1"},{name:"Sage's Monograph",items:"Sage's Monograph x 1"},
];

export const BESTIARY_ENTRIES = [
  'Wolf','Hyena','Cactite','Cactoid','Wildsnake','Zu','Rimfleur','Flier',
  'Werewolf','Alpha Wolf','Dustia','Grave Lord','Skull Warrior','Zombie Knight',
  'Dark Skeleton','Dark Lord','Bat','Flan','White Flan','Yellow Flan',
  'Ice Flan','Fire Flan','Thunder Flan','Slime','Yellow Jelly','Jelly',
  'Bomb','Grand Bomb','Grenade','Specter','Boggart','Wraith',
  'Ghoul','Reaper','Zombie','Necrofiend','Ghost','Edgemaster',
  'Lizard','Basilisk','Dragon','Wyvern','Tyrant','Behemoth',
  'Mandragora','Alraune','Malboro','Great Malboro','Ochu','Coeurl',
  'Panther','Panzersoldat','Miriam Facer','Clone','Dullahan',
];

export const SKY_PIRATES_DEN = [
  "Vaan: Pirate's Honor",'Vaan: Dashing Stray','Vaan: Chop and Change',
  'Fran: Elusive Partner','Fran: Lady of the Wood','Fran: Master of Fauna',
  'Balthier: Dashing Swordsman',"Balthier: Sky Pirate's Pride",'Balthier: Scion Slayer',
  'Basch: Knight of the Empire','Basch: Headhunter','Basch: Fell Warrior',
  'Ashe: Princess of Dalmasca','Ashe: Legendary Collector','Ashe: Highness Unbroken',
  'Penelo: Desert Rose','Penelo: City Dancer','Penelo: Girl on a Mission',
  'Story: Sunstone','Story: Beyond Dalmasca','Story: Draklor Chamber',
  'Story: Dawn of War','Story: To the Yensa','Story: Leviathan Mission',
  'Story: Ivalice Waters','Story: For the Empire','Story: Giza Rains',
  'Story: Tomb of Raithwall',"Story: Dreadnought's Bridge",'Story: Ridorana',
  'Story: Pharos Summit','Story: Wings of the Empire','Story: Sky Fortress Bahamut',
];

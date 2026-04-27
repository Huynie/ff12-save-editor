export const CHARACTERS = [
  'Vaan','Fran','Balthier','Basch','Ashe','Penelo',
  'Reks','Basch2','Basch3','Vossler','Vossler2',
  'Larsa','Reddas','Montblanc'
];

export const MAIN_CHARS = ['Vaan','Ashe','Fran','Balthier','Basch','Penelo'];

// Default starting license bitIndices per character (matches MAIN_CHARS order)
export const DEFAULT_LICENSES = [
  [90, 137, 276],           // Vaan:     Daggers 1, Light Armor 1, Steal
  [32, 126, 277, 182],      // Ashe:     Swords 1, Heavy Armor 1, Libra, White Magick 1
  [66, 149, 276, 182, 190], // Fran:     Bows 1, Mystic Armor 1, Steal, White Magick 1, Black Magick 1
  [77, 137, 276, 278],      // Balthier: Guns 1, Light Armor 1, Steal, First Aid
  [32, 126, 277, 278],      // Basch:    Swords 1, Heavy Armor 1, Libra, First Aid
  [90, 137, 182],           // Penelo:   Daggers 1, Light Armor 1, White Magick 1
];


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
  // Quickenings (bits 0-3)
  {bitIndex:0,  name:'Quickening 1',      lp:50,  jobs:[0,1,2,3,4,5,6,7,8,9,10,11]},
  {bitIndex:1,  name:'Quickening 2',      lp:75,  jobs:[0,1,2,3,4,5,6,7,8,9,10,11]},
  {bitIndex:2,  name:'Quickening 3',      lp:100, jobs:[0,1,2,3,4,5,6,7,8,9,10,11]},
  {bitIndex:3,  name:'Quickening 4',      lp:125, jobs:[0,1,2,3,4,5,6,7,8,9,10,11]},
  // Espers (bits 18-30)
  {bitIndex:18, name:'Belias',            lp:20,  jobs:[0,1,2,3,4,5,6,7,8,9,10,11]},
  {bitIndex:19, name:'Mateus',            lp:30,  jobs:[0,1,2,3,4,5,6,7,8,9,10,11]},
  {bitIndex:20, name:'Adrammelech',       lp:35,  jobs:[0,1,2,3,4,5,6,7,8,9,10,11]},
  {bitIndex:21, name:'Hashmal',           lp:50,  jobs:[0,1,2,3,4,5,6,7,8,9,10,11]},
  {bitIndex:22, name:'Cúchulainn',        lp:50,  jobs:[0,1,2,3,4,5,6,7,8,9,10,11]},
  {bitIndex:23, name:'Famfrit',           lp:100, jobs:[0,1,2,3,4,5,6,7,8,9,10,11]},
  {bitIndex:24, name:'Zalera',            lp:30,  jobs:[0,1,2,3,4,5,6,7,8,9,10,11]},
  {bitIndex:25, name:'Shemhazai',         lp:50,  jobs:[0,1,2,3,4,5,6,7,8,9,10,11]},
  {bitIndex:26, name:'Chaos',             lp:100, jobs:[0,1,2,3,4,5,6,7,8,9,10,11]},
  {bitIndex:27, name:'Zeromus',           lp:65,  jobs:[0,1,2,3,4,5,6,7,8,9,10,11]},
  {bitIndex:28, name:'Exodus',            lp:65,  jobs:[0,1,2,3,4,5,6,7,8,9,10,11]},
  {bitIndex:29, name:'Ultima',            lp:115, jobs:[0,1,2,3,4,5,6,7,8,9,10,11]},
  {bitIndex:30, name:'Zodiark',           lp:200, jobs:[0,1,2,3,4,5,6,7,8,9,10,11]},
  // Swords
  {bitIndex:32, name:'Swords 1',          lp:15,  jobs:[4]},
  {bitIndex:33, name:'Swords 2',          lp:25,  jobs:[4]},
  {bitIndex:34, name:'Swords 3',          lp:35,  jobs:[4]},
  {bitIndex:35, name:'Swords 4',          lp:50,  jobs:[4]},
  {bitIndex:36, name:'Swords 5',          lp:55,  jobs:[4]},
  {bitIndex:37, name:'Swords 6',          lp:60,  jobs:[4]},
  {bitIndex:38, name:'Swords 7',          lp:70,  jobs:[4,6]},
  {bitIndex:329,name:'Swords 8',          lp:80,  jobs:[4,6]},
  {bitIndex:330,name:'Swords 9',          lp:90,  jobs:[4,6]},
  {bitIndex:39, name:'Blood Sword',       lp:50,  jobs:[4,10]},
  {bitIndex:331,name:'Karkata',           lp:80,  jobs:[4,10]},
  // Greatswords
  {bitIndex:40, name:'Greatswords 1',     lp:50,  jobs:[0,3,4]},
  {bitIndex:41, name:'Greatswords 2',     lp:70,  jobs:[0,3,4]},
  {bitIndex:42, name:'Greatswords 3',     lp:80,  jobs:[3,4]},
  {bitIndex:332,name:'Greatswords 4',     lp:100, jobs:[3,4]},
  {bitIndex:43, name:'Excalibur',         lp:135, jobs:[4]},
  {bitIndex:333,name:'Excalipur',         lp:150, jobs:[4]},
  {bitIndex:44, name:'Tournesol',         lp:225, jobs:[4]},
  // Katana
  {bitIndex:45, name:'Katana 1',          lp:35,  jobs:[10]},
  {bitIndex:46, name:'Katana 2',          lp:50,  jobs:[10]},
  {bitIndex:47, name:'Katana 3',          lp:70,  jobs:[10]},
  {bitIndex:48, name:'Katana 4',          lp:90,  jobs:[10]},
  {bitIndex:334,name:'Katana 5',          lp:100, jobs:[10]},
  {bitIndex:49, name:'Masamune',          lp:130, jobs:[10]},
  {bitIndex:335,name:'Masamune I',         lp:200, jobs:[10]},
  // Ninja Swords
  {bitIndex:50, name:'Ninja Swords 1',    lp:100, jobs:[11]},
  {bitIndex:51, name:'Ninja Swords 2',    lp:120, jobs:[11]},
  {bitIndex:336,name:'Ninja Swords 3',    lp:120, jobs:[11]},
  {bitIndex:52, name:'Yagyu Darkblade',    lp:180, jobs:[11]},
  // Spears
  {bitIndex:53, name:'Spears 1',          lp:20,  jobs:[1]},
  {bitIndex:54, name:'Spears 2',          lp:25,  jobs:[1]},
  {bitIndex:55, name:'Spears 3',          lp:35,  jobs:[1]},
  {bitIndex:56, name:'Spears 4',          lp:50,  jobs:[1]},
  {bitIndex:57, name:'Spears 5',          lp:60,  jobs:[1]},
  {bitIndex:58, name:'Dragon Whisker',    lp:70,  jobs:[1]},
  {bitIndex:337,name:'Vrsabha',           lp:100, jobs:[1]},
  {bitIndex:59, name:'Zodiac Spear',      lp:240, jobs:[1]},
  // Poles
  {bitIndex:60, name:'Poles 1',           lp:20,  jobs:[5]},
  {bitIndex:61, name:'Poles 2',           lp:30,  jobs:[5]},
  {bitIndex:62, name:'Poles 3',           lp:35,  jobs:[5]},
  {bitIndex:63, name:'Poles 4',           lp:40,  jobs:[5]},
  {bitIndex:64, name:'Poles 5',           lp:50,  jobs:[5]},
  {bitIndex:338,name:'Poles 6',           lp:60,  jobs:[5]},
  {bitIndex:65, name:'Whale Whisker',     lp:90,  jobs:[5]},
  {bitIndex:339,name:'Kanya',             lp:180, jobs:[5]},
  // Bows
  {bitIndex:66, name:'Bows 1',            lp:20,  jobs:[8]},
  {bitIndex:67, name:'Bows 2',            lp:30,  jobs:[8]},
  {bitIndex:68, name:'Bows 3',            lp:35,  jobs:[8]},
  {bitIndex:69, name:'Bows 4',            lp:45,  jobs:[8]},
  {bitIndex:70, name:'Bows 5',            lp:60,  jobs:[8]},
  {bitIndex:71, name:'Bows 6',            lp:70,  jobs:[8]},
  {bitIndex:340,name:'Bows 7',            lp:90,  jobs:[8]},
  {bitIndex:72, name:'Sagittarius',       lp:130, jobs:[8]},
  {bitIndex:341,name:'Dhanusha',          lp:200, jobs:[8]},
  // Crossbows
  {bitIndex:73, name:'Crossbows 1',       lp:25,  jobs:[6]},
  {bitIndex:74, name:'Crossbows 2',       lp:40,  jobs:[6]},
  {bitIndex:75, name:'Crossbows 3',       lp:60,  jobs:[6]},
  {bitIndex:76, name:'Crossbows 4',       lp:115, jobs:[6]},
  // Guns
  {bitIndex:77, name:'Guns 1',            lp:30,  jobs:[2]},
  {bitIndex:78, name:'Guns 2',            lp:50,  jobs:[2]},
  {bitIndex:79, name:'Guns 3',            lp:60,  jobs:[2]},
  {bitIndex:80, name:'Guns 4',            lp:70,  jobs:[2]},
  {bitIndex:81, name:'Guns 5',            lp:90,  jobs:[2,11]},
  {bitIndex:82, name:'Guns 6',            lp:110, jobs:[2,11]},
  {bitIndex:342,name:'Fomalhaut',          lp:190, jobs:[2]},
  // Axes & Hammers
  {bitIndex:83, name:'Axes & Hammers 1',  lp:20,  jobs:[7]},
  {bitIndex:84, name:'Axes & Hammers 2',  lp:25,  jobs:[7]},
  {bitIndex:85, name:'Axes & Hammers 3',  lp:35,  jobs:[7]},
  {bitIndex:86, name:'Axes & Hammers 4',  lp:50,  jobs:[7]},
  {bitIndex:87, name:'Axes & Hammers 5',  lp:60,  jobs:[7]},
  {bitIndex:88, name:'Axes & Hammers 6',  lp:65,  jobs:[7]},
  {bitIndex:89, name:'Axes & Hammers 7',  lp:85,  jobs:[7]},
  {bitIndex:343,name:'Caldera',            lp:175, jobs:[7]},
  // Daggers
  {bitIndex:90, name:'Daggers 1',         lp:15,  jobs:[11]},
  {bitIndex:91, name:'Daggers 2',         lp:20,  jobs:[11]},
  {bitIndex:92, name:'Daggers 3',         lp:35,  jobs:[11]},
  {bitIndex:93, name:'Daggers 4',         lp:45,  jobs:[11]},
  {bitIndex:94, name:'Daggers 5',         lp:60,  jobs:[0,11]},
  {bitIndex:344,name:'Daggers 6',         lp:80,  jobs:[11]},
  {bitIndex:95, name:"Hunter's Blade",     lp:220, jobs:[11]},
  // Rods
  {bitIndex:96, name:'Rods 1',            lp:20,  jobs:[0]},
  {bitIndex:97, name:'Rods 2',            lp:30,  jobs:[0]},
  {bitIndex:98, name:'Rods 3',            lp:40,  jobs:[0]},
  {bitIndex:99, name:'Rods 4',            lp:50,  jobs:[0]},
  {bitIndex:100,name:'Rod of Faith',      lp:130, jobs:[0]},
  // Staves
  {bitIndex:101,name:'Staves 1',          lp:15,  jobs:[9]},
  {bitIndex:102,name:'Staves 2',          lp:25,  jobs:[9]},
  {bitIndex:103,name:'Staves 3',          lp:30,  jobs:[9]},
  {bitIndex:104,name:'Staves 4',          lp:40,  jobs:[9]},
  {bitIndex:345,name:'Staves 5',          lp:65,  jobs:[9]},
  {bitIndex:105,name:'Staff of the Magi', lp:110, jobs:[9]},
  // Maces
  {bitIndex:106,name:'Maces 1',           lp:30,  jobs:[3]},
  {bitIndex:107,name:'Maces 2',           lp:40,  jobs:[3]},
  {bitIndex:108,name:'Maces 3',           lp:60,  jobs:[3]},
  {bitIndex:109,name:'Maces 4',           lp:80,  jobs:[3]},
  {bitIndex:110,name:'Maces 5',           lp:130, jobs:[3]},
  // Measures
  {bitIndex:111,name:'Measures 1',        lp:40,  jobs:[2]},
  {bitIndex:112,name:'Measures 2',        lp:50,  jobs:[2]},
  {bitIndex:113,name:'Measures 3',        lp:70,  jobs:[2]},
  {bitIndex:346,name:'Measures 4',        lp:100, jobs:[2]},
  // Hand-bombs
  {bitIndex:114,name:'Hand-bombs 1',      lp:35,  jobs:[7]},
  {bitIndex:115,name:'Hand-bombs 2',      lp:55,  jobs:[7,9]},
  {bitIndex:116,name:'Hand-bombs 3',      lp:75,  jobs:[2,7,9]},
  {bitIndex:347,name:'Hand-bombs 4',      lp:105, jobs:[2,7,9]},
  // Shields
  {bitIndex:117,name:'Shields 1',         lp:15,  jobs:[3,4,7]},
  {bitIndex:118,name:'Shields 2',         lp:20,  jobs:[3,4,7,11]},
  {bitIndex:119,name:'Shields 3',         lp:25,  jobs:[3,4,7,11]},
  {bitIndex:120,name:'Shields 4',         lp:30,  jobs:[3,4,7,11]},
  {bitIndex:121,name:'Shields 5',         lp:35,  jobs:[3,4,7,11]},
  {bitIndex:122,name:'Shields 6',         lp:40,  jobs:[3,4,7,11]},
  {bitIndex:348,name:'Shields 7',         lp:65,  jobs:[3,4,7,11]},
  {bitIndex:124,name:'Shell Shield',      lp:90,  jobs:[3,4,7]},
  {bitIndex:123,name:'Ensanguined Shield',lp:100, jobs:[3,4,7]},
  {bitIndex:125,name:'Zodiac Escutcheon', lp:235, jobs:[3,4,7]},
  // Heavy Armor
  {bitIndex:126,name:'Heavy Armor 1',     lp:25,  jobs:[1,4,6,7]},
  {bitIndex:127,name:'Heavy Armor 2',     lp:30,  jobs:[1,4,6,7]},
  {bitIndex:128,name:'Heavy Armor 3',     lp:35,  jobs:[1,4,6,7]},
  {bitIndex:129,name:'Heavy Armor 4',     lp:40,  jobs:[1,4,6,7]},
  {bitIndex:130,name:'Heavy Armor 5',     lp:50,  jobs:[1,4,6,7]},
  {bitIndex:131,name:'Heavy Armor 6',     lp:55,  jobs:[1,4,6,7]},
  {bitIndex:132,name:'Heavy Armor 7',     lp:60,  jobs:[1,4,6,7,9]},
  {bitIndex:133,name:'Heavy Armor 8',     lp:65,  jobs:[1,3,4,6,7,9]},
  {bitIndex:134,name:'Heavy Armor 9',     lp:70,  jobs:[1,3,4,6,7,9,10]},
  {bitIndex:135,name:'Heavy Armor 10',    lp:80,  jobs:[1,3,4,6,7,8,10]},
  {bitIndex:349,name:'Heavy Armor 11',    lp:90,  jobs:[1,4,6,7,8,10]},
  {bitIndex:350,name:'Heavy Armor 12',    lp:110, jobs:[1,4,6,7,8]},
  {bitIndex:136,name:'Genji Armor',       lp:190, jobs:[4,7,10]},
  // Light Armor
  {bitIndex:137,name:'Light Armor 1',     lp:10,  jobs:[2,5,8,11]},
  {bitIndex:138,name:'Light Armor 2',     lp:15,  jobs:[2,5,8,11]},
  {bitIndex:139,name:'Light Armor 3',     lp:20,  jobs:[2,5,8,11]},
  {bitIndex:140,name:'Light Armor 4',     lp:25,  jobs:[2,5,8,11]},
  {bitIndex:141,name:'Light Armor 5',     lp:30,  jobs:[2,5,8,11]},
  {bitIndex:142,name:'Light Armor 6',     lp:40,  jobs:[2,5,8,11]},
  {bitIndex:143,name:'Light Armor 7',     lp:50,  jobs:[2,5,8,11]},
  {bitIndex:144,name:'Light Armor 8',     lp:60,  jobs:[2,5,8,11]},
  {bitIndex:145,name:'Light Armor 9',     lp:70,  jobs:[2,5,8,11]},
  {bitIndex:146,name:'Light Armor 10',    lp:75,  jobs:[2,5,8,11]},
  {bitIndex:147,name:'Light Armor 11',    lp:80,  jobs:[2,5,8,11]},
  {bitIndex:148,name:'Light Armor 12',    lp:90,  jobs:[2,5,8,11]},
  {bitIndex:351,name:'Light Armor 13',    lp:110, jobs:[2,5,8,11]},
  // Mystic Armor
  {bitIndex:149,name:'Mystic Armor 1',    lp:10,  jobs:[0,3,9,10]},
  {bitIndex:150,name:'Mystic Armor 2',    lp:15,  jobs:[0,3,9,10]},
  {bitIndex:151,name:'Mystic Armor 3',    lp:20,  jobs:[0,3,9,10]},
  {bitIndex:152,name:'Mystic Armor 4',    lp:25,  jobs:[0,3,9,10]},
  {bitIndex:153,name:'Mystic Armor 5',    lp:30,  jobs:[0,3,9,10]},
  {bitIndex:154,name:'Mystic Armor 6',    lp:40,  jobs:[0,3,9,10]},
  {bitIndex:155,name:'Mystic Armor 7',    lp:50,  jobs:[0,3,9,10]},
  {bitIndex:156,name:'Mystic Armor 8',    lp:60,  jobs:[0,3,9,10]},
  {bitIndex:157,name:'Mystic Armor 9',    lp:70,  jobs:[0,3,9,10]},
  {bitIndex:158,name:'Mystic Armor 10',   lp:75,  jobs:[0,3,9,10]},
  {bitIndex:159,name:'Mystic Armor 11',   lp:80,  jobs:[0,3,9,10]},
  {bitIndex:160,name:'Mystic Armor 12',   lp:90,  jobs:[0,3,9,10]},
  {bitIndex:352,name:'Mystic Armor 13',   lp:110, jobs:[0,3,9,10]},
  // Accessories
  {bitIndex:161,name:'Accessories 1',     lp:5,   jobs:[0,1,2,3,4,5,6,7,8,9,10,11]},
  {bitIndex:162,name:'Accessories 2',     lp:20,  jobs:[0,1,2,3,4,5,6,7,8,9,10,11]},
  {bitIndex:163,name:'Accessories 3',     lp:25,  jobs:[0,1,2,3,4,5,6,7,8,9,10,11]},
  {bitIndex:164,name:'Accessories 4',     lp:35,  jobs:[0,1,2,3,4,5,6,7,8,9,10,11]},
  {bitIndex:165,name:'Accessories 5',     lp:35,  jobs:[0,1,2,3,4,5,6,7,8,9,10,11]},
  {bitIndex:166,name:'Accessories 6',     lp:35,  jobs:[0,1,2,3,4,5,6,7,8,9,10,11]},
  {bitIndex:167,name:'Accessories 7',     lp:40,  jobs:[0,1,2,3,4,5,6,7,8,9,10,11]},
  {bitIndex:168,name:'Accessories 8',     lp:45,  jobs:[0,1,2,3,4,5,6,7,8,9,10,11]},
  {bitIndex:169,name:'Accessories 9',     lp:30,  jobs:[0,1,2,3,4,5,6,7,8,9,10,11]},
  {bitIndex:170,name:'Accessories 10',    lp:40,  jobs:[0,1,2,3,4,5,6,7,8,9,10,11]},
  {bitIndex:171,name:'Accessories 11',    lp:45,  jobs:[0,1,2,3,4,5,6,7,8,9,10,11]},
  {bitIndex:172,name:'Accessories 12',    lp:60,  jobs:[0,1,2,3,4,5,6,7,8,9,10,11]},
  {bitIndex:173,name:'Accessories 13',    lp:60,  jobs:[0,1,2,3,4,5,6,7,8,9,10,11]},
  {bitIndex:174,name:'Accessories 14',    lp:70,  jobs:[0,1,2,3,4,5,6,7,8,9,10,11]},
  {bitIndex:175,name:'Accessories 15',    lp:70,  jobs:[0,1,2,3,4,5,6,7,8,9,10,11]},
  {bitIndex:176,name:'Accessories 16',    lp:70,  jobs:[0,1,2,3,4,5,6,7,8,9,10,11]},
  {bitIndex:177,name:'Accessories 17',    lp:80,  jobs:[0,1,2,3,4,5,6,7,8,9,10,11]},
  {bitIndex:178,name:'Accessories 18',    lp:80,  jobs:[0,1,2,3,4,5,6,7,8,9,10,11]},
  {bitIndex:179,name:'Accessories 19',    lp:100, jobs:[0,1,2,3,4,5,6,7,8,9,10,11]},
  {bitIndex:180,name:'Accessories 20',    lp:115, jobs:[0,1,2,3,4,5,6,7,8,9,10,11]},
  {bitIndex:353,name:'Accessories 21',    lp:130, jobs:[0,1,2,3,4,5,6,7,8,9,10,11]},
  {bitIndex:354,name:'Accessories 22',    lp:160, jobs:[0,1,2,3,4,5,6,7,8,9,10,11]},
  {bitIndex:181,name:'Ribbon',            lp:215, jobs:[0,1,2,3,4,5,6,7,8,9,10,11]},
  // White Magick
  {bitIndex:182,name:'White Magick 1',    lp:15,  jobs:[0]},
  {bitIndex:183,name:'White Magick 2',    lp:20,  jobs:[0,3]},
  {bitIndex:184,name:'White Magick 3',    lp:25,  jobs:[0,3]},
  {bitIndex:185,name:'White Magick 4',    lp:30,  jobs:[0,3,5,6,8]},
  {bitIndex:186,name:'White Magick 5',    lp:40,  jobs:[0,3]},
  {bitIndex:187,name:'White Magick 6',    lp:50,  jobs:[0,3,4]},
  {bitIndex:188,name:'White Magick 7',    lp:60,  jobs:[0,3,4]},
  {bitIndex:189,name:'White Magick 8',    lp:70,  jobs:[0,4]},
  {bitIndex:355,name:'White Magick 9',    lp:80,  jobs:[0,4,5]},
  {bitIndex:208,name:'White Magick 10',   lp:90,  jobs:[0,5]},
  {bitIndex:209,name:'White Magick 11',   lp:100, jobs:[0,5]},
  {bitIndex:210,name:'White Magick 12',   lp:110, jobs:[0,5,11]},
  {bitIndex:211,name:'White Magick 13',   lp:155, jobs:[0,5]},
  // Black Magick
  {bitIndex:190,name:'Black Magick 1',    lp:15,  jobs:[9]},
  {bitIndex:191,name:'Black Magick 2',    lp:20,  jobs:[9]},
  {bitIndex:192,name:'Black Magick 3',    lp:25,  jobs:[3,9]},
  {bitIndex:193,name:'Black Magick 4',    lp:30,  jobs:[3,9]},
  {bitIndex:194,name:'Black Magick 5',    lp:40,  jobs:[1,3,9]},
  {bitIndex:195,name:'Black Magick 6',    lp:50,  jobs:[1,3,9]},
  {bitIndex:196,name:'Black Magick 7',    lp:60,  jobs:[1,9]},
  {bitIndex:197,name:'Black Magick 8',    lp:70,  jobs:[1,9]},
  {bitIndex:356,name:'Black Magick 9',    lp:90,  jobs:[3,9]},
  {bitIndex:358,name:'Black Magick 10',   lp:90,  jobs:[3,9]},
  {bitIndex:215,name:'Black Magick 11',   lp:100, jobs:[9]},
  {bitIndex:216,name:'Black Magick 12',   lp:120, jobs:[9]},
  {bitIndex:217,name:'Black Magick 13',   lp:165, jobs:[9]},
  // Time Magick
  {bitIndex:198,name:'Time Magick 1',     lp:20,  jobs:[3,6]},
  {bitIndex:199,name:'Time Magick 2',     lp:30,  jobs:[3,6]},
  {bitIndex:200,name:'Time Magick 3',     lp:40,  jobs:[3,6]},
  {bitIndex:201,name:'Time Magick 4',     lp:50,  jobs:[6]},
  {bitIndex:202,name:'Time Magick 5',     lp:60,  jobs:[6]},
  {bitIndex:203,name:'Time Magick 6',     lp:70,  jobs:[6]},
  {bitIndex:204,name:'Time Magick 7',     lp:80,  jobs:[6]},
  {bitIndex:357,name:'Time Magick 8',     lp:90,  jobs:[2,6]},
  {bitIndex:218,name:'Time Magick 9',     lp:100, jobs:[2,6]},
  {bitIndex:359,name:'Time Magick 10',    lp:125, jobs:[2,6]},
  // Green Magick
  {bitIndex:205,name:'Green Magick 1',    lp:40,  jobs:[0,2,3,6,9]},
  {bitIndex:206,name:'Green Magick 2',    lp:50,  jobs:[0,3,6,9]},
  {bitIndex:207,name:'Green Magick 3',    lp:90,  jobs:[0,3,6,9]},
  // Arcane Magick
  {bitIndex:212,name:'Arcane Magick 1',   lp:40,  jobs:[3]},
  {bitIndex:213,name:'Arcane Magick 2',   lp:50,  jobs:[3]},
  {bitIndex:214,name:'Arcane Magick 3',   lp:110, jobs:[3]},
  // Augments
  {bitIndex:219,name:'Warmage',           lp:30,  jobs:[0,3,6,9]},
  {bitIndex:220,name:'Martyr',            lp:30,  jobs:[0,1,2,3,4,5,6,7,8,9,10,11]},
  {bitIndex:221,name:'Inquisitor',        lp:30,  jobs:[0,1,2,3,4,5,6,7,8,9,10,11]},
  {bitIndex:222,name:'Headsman',          lp:30,  jobs:[0,1,2,3,4,5,6,7,8,9,10,11]},
  {bitIndex:223,name:'Adrenaline',        lp:65,  jobs:[1,4,5,7,11]},
  {bitIndex:224,name:'Spellbreaker',      lp:65,  jobs:[0,3,6,9,10]},
  {bitIndex:225,name:'Focus',             lp:70,  jobs:[1,4,5,7,8,11]},
  {bitIndex:226,name:'Serenity',          lp:70,  jobs:[0,3,6,9,10]},
  {bitIndex:227,name:'Last Stand',        lp:70,  jobs:[1,2,4,5,6,7,8,10,11]},
  {bitIndex:228,name:'Spellbound',        lp:30,  jobs:[0,1,2,3,4,5,6,7,8,9,10,11]},
  {bitIndex:229,name:'Brawler',           lp:90,  jobs:[5,10,11]},
  {bitIndex:230,name:'Shield Block 1',    lp:25,  jobs:[4,7,10,11]},
  {bitIndex:231,name:'Shield Block 2',    lp:45,  jobs:[4,7,11]},
  {bitIndex:232,name:'Shield Block 3',    lp:75,  jobs:[4,7]},
  {bitIndex:233,name:'Channeling 1',      lp:30,  jobs:[0,3,6,9]},
  {bitIndex:234,name:'Channeling 2',      lp:50,  jobs:[0,3,6,9]},
  {bitIndex:235,name:'Channeling 3',      lp:80,  jobs:[0,3,6,9]},
  {bitIndex:236,name:'Swiftness 1',       lp:30,  jobs:[0,1,2,3,4,5,6,7,8,9,10,11]},
  {bitIndex:237,name:'Swiftness 2',       lp:50,  jobs:[0,1,2,5,6,7,8,9,10,11]},
  {bitIndex:238,name:'Swiftness 3',       lp:80,  jobs:[2,5,6,7,8,10,11]},
  {bitIndex:239,name:'Remedy Lore 1',     lp:20,  jobs:[1,2,6,8,9,10,11]},
  {bitIndex:240,name:'Remedy Lore 2',     lp:30,  jobs:[1,2,6,8,9,10,11]},
  {bitIndex:241,name:'Remedy Lore 3',     lp:70,  jobs:[2,8,11]},
  {bitIndex:242,name:'Potion Lore 1',     lp:20,  jobs:[1,2,4,5,8,11]},
  {bitIndex:243,name:'Potion Lore 2',     lp:35,  jobs:[1,2,4,5,8,11]},
  {bitIndex:244,name:'Potion Lore 3',     lp:70,  jobs:[1,2,5,8,11]},
  {bitIndex:245,name:'Ether Lore 1',      lp:20,  jobs:[0,2,3,6,9]},
  {bitIndex:246,name:'Ether Lore 2',      lp:35,  jobs:[0,6,9]},
  {bitIndex:247,name:'Ether Lore 3',      lp:70,  jobs:[6,9]},
  {bitIndex:248,name:'Phoenix Lore 1',    lp:30,  jobs:[1,2,5,8,11]},
  {bitIndex:249,name:'Phoenix Lore 2',    lp:50,  jobs:[1,5,8,11]},
  {bitIndex:250,name:'Phoenix Lore 3',    lp:90,  jobs:[8]},
  // Battle Lore (each entry = +1 physical damage)
  {bitIndex:251,name:'Battle Lore 1',     lp:30,  jobs:[0,1,2,3,4,5,6,7,8,10,11]},
  {bitIndex:252,name:'Battle Lore 2',     lp:30,  jobs:[0,1,2,3,4,5,6,7,8,10,11]},
  {bitIndex:253,name:'Battle Lore 3',     lp:30,  jobs:[0,1,2,3,4,5,6,7,10,11]},
  {bitIndex:254,name:'Battle Lore 4',     lp:30,  jobs:[0,1,4,5,6,7,10,11]},
  {bitIndex:255,name:'Battle Lore 5',     lp:50,  jobs:[0,1,4,5,6,7,10,11]},
  // Magick Lore (each entry = +1 magick potency)
  {bitIndex:256,name:'Magick Lore 1',     lp:30,  jobs:[0,1,2,3,6,7,8,9,10,11]},
  {bitIndex:257,name:'Magick Lore 2',     lp:30,  jobs:[0,1,2,3,6,7,8,9,10,11]},
  {bitIndex:258,name:'Magick Lore 3',     lp:30,  jobs:[0,1,2,3,6,7,8,9,10,11]},
  {bitIndex:259,name:'Magick Lore 4',     lp:30,  jobs:[0,1,2,3,6,7,8,9,10,11]},
  {bitIndex:260,name:'Magick Lore 5',     lp:50,  jobs:[0,1,2,3,6,7,8,9,10,11]},
  // HP Bonuses
  {bitIndex:261,name:'+30 HP',            lp:20,  jobs:[0,1,2,4,5,7,8,11]},
  {bitIndex:262,name:'+70 HP',            lp:30,  jobs:[0,1,2,4,5,7,8,9,10,11]},
  {bitIndex:263,name:'+110 HP',           lp:40,  jobs:[0,1,2,3,4,5,6,7,8,10,11]},
  {bitIndex:264,name:'+150 HP',           lp:50,  jobs:[0,1,2,4,5,6,7,8,9,10,11]},
  {bitIndex:265,name:'+190 HP',           lp:60,  jobs:[0,1,2,3,4,5,6,7,8,9,10,11]},
  {bitIndex:300,name:'+230 HP',           lp:70,  jobs:[0,1,2,3,4,5,6,7,8,9,10,11]},
  {bitIndex:301,name:'+270 HP',           lp:80,  jobs:[0,1,2,3,4,5,6,7,8,9,10,11]},
  {bitIndex:302,name:'+310 HP',           lp:90,  jobs:[0,1,2,4,5,7,8,9,10,11]},
  {bitIndex:303,name:'+350 HP',           lp:100, jobs:[1,2,4,5,7,10,11]},
  {bitIndex:304,name:'+390 HP',           lp:115, jobs:[2,4,5,7,8,9,10,11]},
  {bitIndex:305,name:'+435 HP',           lp:130, jobs:[3,5,8,10,11]},
  {bitIndex:306,name:'+500 HP',           lp:220, jobs:[5,10]},
  // More Battle Lore
  {bitIndex:307,name:'Battle Lore 6',     lp:50,  jobs:[0,1,4,5,6,7,10,11]},
  {bitIndex:308,name:'Battle Lore 7',     lp:50,  jobs:[0,1,4,5,6,7,10]},
  {bitIndex:309,name:'Battle Lore 8',     lp:50,  jobs:[1,4,5,6,7,10]},
  {bitIndex:310,name:'Battle Lore 9',     lp:70,  jobs:[1,4,5,6,7]},
  {bitIndex:311,name:'Battle Lore 10',    lp:70,  jobs:[1,4,5,6,7]},
  {bitIndex:312,name:'Battle Lore 11',    lp:70,  jobs:[1,4,5,6,7]},
  {bitIndex:313,name:'Battle Lore 12',    lp:70,  jobs:[1,4,5,6,7]},
  {bitIndex:314,name:'Battle Lore 13',    lp:100, jobs:[1,5,7]},
  {bitIndex:315,name:'Battle Lore 14',    lp:100, jobs:[1,5,7]},
  {bitIndex:316,name:'Battle Lore 15',    lp:100, jobs:[5]},
  {bitIndex:317,name:'Battle Lore 16',    lp:100, jobs:[5]},
  // More Magick Lore
  {bitIndex:318,name:'Magick Lore 6',     lp:50,  jobs:[0,1,2,3,6,8,9,10]},
  {bitIndex:319,name:'Magick Lore 7',     lp:50,  jobs:[0,2,3,6,9,10]},
  {bitIndex:320,name:'Magick Lore 8',     lp:50,  jobs:[0,3,6,9,10]},
  {bitIndex:321,name:'Magick Lore 9',     lp:70,  jobs:[0,3,6,9,10]},
  {bitIndex:322,name:'Magick Lore 10',    lp:70,  jobs:[0,3,9,10]},
  {bitIndex:323,name:'Magick Lore 11',    lp:70,  jobs:[0,3,9,10]},
  {bitIndex:324,name:'Magick Lore 12',    lp:70,  jobs:[0,3,9,10]},
  {bitIndex:325,name:'Magick Lore 13',    lp:100, jobs:[0,9,10]},
  {bitIndex:326,name:'Magick Lore 14',    lp:100, jobs:[0,9,10]},
  {bitIndex:327,name:'Magick Lore 15',    lp:100, jobs:[0,9]},
  {bitIndex:328,name:'Magick Lore 16',    lp:100, jobs:[9]},
  // Gambit Slots
  {bitIndex:266,name:'Gambit Slot 1',     lp:15,  jobs:[0,1,2,3,4,5,6,7,8,9,10,11]},
  {bitIndex:267,name:'Gambit Slot 2',     lp:20,  jobs:[0,1,2,3,4,5,6,7,8,9,10,11]},
  {bitIndex:268,name:'Gambit Slot 3',     lp:25,  jobs:[0,1,2,3,4,5,6,7,8,9,10,11]},
  {bitIndex:269,name:'Gambit Slot 4',     lp:30,  jobs:[0,1,2,3,4,5,6,7,8,9,10,11]},
  {bitIndex:270,name:'Gambit Slot 5',     lp:35,  jobs:[0,1,2,3,4,5,6,7,8,9,10,11]},
  {bitIndex:271,name:'Gambit Slot 6',     lp:40,  jobs:[0,1,2,3,4,5,6,7,8,9,10,11]},
  {bitIndex:272,name:'Gambit Slot 7',     lp:45,  jobs:[0,1,2,3,4,5,6,7,8,9,10,11]},
  {bitIndex:273,name:'Gambit Slot 8',     lp:50,  jobs:[0,1,2,3,4,5,6,7,8,9,10,11]},
  {bitIndex:274,name:'Gambit Slot 9',     lp:70,  jobs:[0,1,2,3,4,5,6,7,8,9,10,11]},
  {bitIndex:275,name:'Gambit Slot 10',    lp:100, jobs:[0,1,2,3,4,5,6,7,8,9,10,11]},
  // Technicks
  {bitIndex:276,name:'Steal',             lp:20,  jobs:[2,3,8,9]},
  {bitIndex:277,name:'Libra',             lp:25,  jobs:[0,2,5,8,10,11]},
  {bitIndex:278,name:'First Aid',         lp:20,  jobs:[1,4,5,8,11]},
  {bitIndex:279,name:'Poach',             lp:30,  jobs:[1,2,6,8,9]},
  {bitIndex:280,name:'Charge',            lp:30,  jobs:[0,3,6,9]},
  {bitIndex:281,name:'Horology',          lp:50,  jobs:[2,6,7]},
  {bitIndex:282,name:'Souleater',         lp:35,  jobs:[0,1,3,4,5,10]},
  {bitIndex:283,name:'Traveler',          lp:50,  jobs:[2,5,7,8,11]},
  {bitIndex:284,name:'Numerology',        lp:40,  jobs:[0,2,5,6]},
  {bitIndex:285,name:'Shear',             lp:50,  jobs:[6,7,8]},
  {bitIndex:286,name:'Achilles',          lp:40,  jobs:[0,1,2,5,8]},
  {bitIndex:287,name:'Gil Toss',          lp:30,  jobs:[2,8,10,11]},
  {bitIndex:288,name:'Charm',             lp:30,  jobs:[1,2,8,9]},
  {bitIndex:289,name:'Sight Unseeing',    lp:40,  jobs:[4,5,7,10]},
  {bitIndex:290,name:'Infuse',            lp:30,  jobs:[1,4,7,8,10]},
  {bitIndex:291,name:'Addle',             lp:50,  jobs:[6,7,8]},
  {bitIndex:292,name:'Bonecrusher',       lp:30,  jobs:[1,5,10,11]},
  {bitIndex:293,name:'Shades of Black',   lp:70,  jobs:[1,5,7,8,10,11]},
  {bitIndex:294,name:'Stamp',             lp:40,  jobs:[0,2,6,10,11]},
  {bitIndex:295,name:'Expose',            lp:50,  jobs:[1,5,7]},
  {bitIndex:296,name:'Revive',            lp:40,  jobs:[1,4,5,8,11]},
  {bitIndex:297,name:'1000 Needles',      lp:35,  jobs:[8,10,11]},
  {bitIndex:298,name:'Wither',            lp:50,  jobs:[1,5,7]},
  {bitIndex:299,name:'Telekinesis',       lp:80,  jobs:[4,9,11]},
];

// 2D board layouts for each job (matches JOBS array order, from ff12characterplanner source)
// null = empty cell, string = license name matching LICENSES[].name
export const BOARD_LAYOUTS = [
  // 0: White Mage
  [
    [null,null,null,null,null,"Libra",null,null,null,null,null,"+230 HP"],
    [null,null,null,null,null,"Cúchulainn",null,null,null,null,null,"Shemhazai",null,"Quickening 4"],
    [null,null,"Accessories 22","Accessories 20","Accessories 18","Accessories 16","Accessories 14",null,"+190 HP",null,"Accessories 13","Accessories 15","Accessories 17","Battle Lore 1","Ribbon"],
    ["+270 HP","Zeromus","Mystic Armor 13","Magick Lore 13","Stamp","Inquisitor","Accessories 12",null,"Quickening 2",null,"Accessories 11","Spellbreaker","Accessories 19","Accessories 21","Rod of Faith","Chaos","+310 HP"],
    [null,null,"Mystic Armor 12","Serenity","Ether Lore 2","Magick Lore 5","Accessories 10","Accessories 8","Accessories 6","Accessories 7","Accessories 9","Magick Lore 6","Headsman","Magick Lore 9","+110 HP",null,"Greatswords 2"],
    [null,null,"Mystic Armor 11","Mystic Armor 10","Mystic Armor 9","Mystic Armor 8","Mystic Armor 7","Mystic Armor 6","Accessories 5","Charge","Rods 3","Channeling 2","Rods 4","Channeling 3","Battle Lore 2"],
    [null,null,"Magick Lore 14","Swiftness 2","Magick Lore 10",null,null,"Mystic Armor 5","Accessories 4","Ether Lore 1",null,null,"Battle Lore 4","Magick Lore 11","Magick Lore 15","Ultima"],
    [null,"Zodiark","White Magick 13","Magick Lore 12","+70 HP",null,"Mateus","Mystic Armor 4","Accessories 3","Rods 2","Belias",null,"Warmage","Swiftness 1","Achilles"],
    [null,"Greatswords 1",null,null,"Famfrit",null,null,"Mystic Armor 3","Accessories 2","Battle Lore 3",null,null,"Exodus"],
    [null,null,null,"Numerology","Daggers 5",null,null,"Mystic Armor 2","Accessories 1","Rods 1",null,null,"Battle Lore 6"],
    [null,null,null,null,null,null,null,"Mystic Armor 1","Essentials","Gambit Slot 1"],
    [null,null,null,null,null,null,null,"Gambit Slot 2","White Magick 1","Magick Lore 1"],
    [null,null,null,null,"+150 HP","Quickening 1","Gambit Slot 4","Martyr","White Magick 2","Gambit Slot 3","Magick Lore 2"],
    [null,null,null,null,null,null,"Magick Lore 3","+30 HP","White Magick 3","Channeling 1","Gambit Slot 5"],
    [null,null,null,"Battle Lore 7","Adrammelech","Magick Lore 7","Gambit Slot 7","Magick Lore 4","White Magick 4","Magick Lore 8","Green Magick 3","Gambit Slot 6"],
    [null,null,null,"Souleater",null,"Gambit Slot 10","Gambit Slot 9","Green Magick 1","White Magick 5","Green Magick 2","Gambit Slot 8","Spellbound","Zalera"],
    [null,null,null,null,null,"White Magick 12","White Magick 10","White Magick 8","White Magick 6","White Magick 7","White Magick 9","White Magick 11"],
    [null,null,null,null,null,null,null,"Hashmal",null,null,"Quickening 3"],
    [null,null,null,null,null,null,null,null,null,null,"Battle Lore 5"],
  ],
  // 1: Uhlan
  [
    [null,null,"Zeromus",null,null,null,null,null,null,"Quickening 4"],
    [null,null,"Heavy Armor 12","Poach","Phoenix Lore 2",null,"Black Magick 6",null,"Adrenaline","Accessories 21","Ribbon"],
    [null,null,"Heavy Armor 11","Heavy Armor 10","Swiftness 1",null,"Black Magick 5","Quickening 3","Swiftness 2","Accessories 19","Accessories 22","Zodiark"],
    [null,null,null,"Heavy Armor 9","Shades of Black",null,null,null,"+350 HP","Accessories 17"],
    [null,null,null,"Heavy Armor 8","Headsman","Shemhazai",null,null,"+310 HP","Accessories 15","Ultima","Expose"],
    [null,null,null,"Heavy Armor 7","Infuse",null,null,"Exodus","+270 HP","Accessories 13"],
    ["Battle Lore 15","Adrammelech",null,"Heavy Armor 6","Phoenix Lore 1",null,null,null,"+230 HP","Accessories 11"],
    [null,"Charm","Heavy Armor 4","Heavy Armor 5","+30 HP","+70 HP","+110 HP","+150 HP","+190 HP","Focus","Accessories 12","Accessories 14"],
    ["Quickening 1","Remedy Lore 1","Heavy Armor 3","Accessories 4","Accessories 5","Accessories 6","Accessories 7","Accessories 8","Accessories 9","Accessories 10","Remedy Lore 2","Accessories 16","Chaos","Black Magick 7"],
    [null,"Battle Lore 4","Heavy Armor 2","Accessories 3",null,"Belias",null,null,null,"Last Stand","Battle Lore 6","Accessories 18",null,"Black Magick 8"],
    [null,"Martyr","Heavy Armor 1","Accessories 2",null,null,null,null,null,"Battle Lore 1","Battle Lore 8","Accessories 20"],
    [null,"Spears 1","Essentials","Accessories 1",null,null,null,"Bonecrusher","Hashmal","Achilles","Battle Lore 12","Magick Lore 1"],
    [null,"Spears 2","Battle Lore 3","Gambit Slot 1",null,null,null,null,null,"Battle Lore 10","Battle Lore 9","Magick Lore 2","Famfrit","Potion Lore 3"],
    [null,"Spears 3","First Aid","Gambit Slot 2","Gambit Slot 3","Gambit Slot 4","Quickening 2","Gambit Slot 8","Gambit Slot 9","Gambit Slot 10","Battle Lore 11","Magick Lore 4"],
    [null,"Spears 5","Spears 4","Inquisitor","Potion Lore 1","Gambit Slot 5","Gambit Slot 6","Gambit Slot 7","Battle Lore 2","Battle Lore 7","Battle Lore 13","Magick Lore 3"],
    [null,null,"Dragon Whisker","Vrsabha","Zodiac Spear","Revive","Zalera","Potion Lore 2","Battle Lore 5","Spellbound","Souleater"],
    [null,"Magick Lore 7","Mateus",null,null,null,null,null,null,null,"Cúchulainn","Wither"],
    [null,null,"Magick Lore 8"],
  ],
  // 2: Machinist
  [
    [null,"Green Magick 1",null,"Quickening 2",null,null,null,null,null,null,null,null,null,"+350 HP","Chaos"],
    [null,"Exodus","Gambit Slot 10","Gambit Slot 7",null,"Belias",null,null,null,null,null,null,null,null,"Battle Lore 4","Mithuna"],
    [null,null,"Gambit Slot 9","Gambit Slot 5","Gambit Slot 4","Gambit Slot 3","Gambit Slot 2",null,null,"Adrammelech",null,"Poach","Magick Lore 1","Magick Lore 2","Battle Lore 3","Battle Lore 2"],
    [null,null,"Gambit Slot 8","Gambit Slot 6","Martyr","Accessories 2","Accessories 1","Light Armor 1","Light Armor 2","Light Armor 3","Potion Lore 1","Light Armor 4","Light Armor 5","Guns 5","Magick Lore 4","Guns 6"],
    [null,null,null,"Mateus",null,"Accessories 3","Essentials","Guns 1","Guns 2","Inquisitor","Guns 3","Guns 4","Headsman"],
    [null,null,null,null,null,"Accessories 4","Gambit Slot 1",null,null,"Quickening 1",null,"Potion Lore 2","Light Armor 6"],
    [null,null,null,null,null,"Accessories 5","Measures 1",null,null,null,null,"Achilles","Light Armor 7","Quickening 3"],
    [null,null,null,null,"Zalera","Accessories 6","Libra",null,null,null,null,"Ether Lore 1","Light Armor 8"],
    [null,null,null,null,null,"Accessories 7","Measures 2",null,null,null,null,"Gil Toss","Last Stand",null,"Time Magick 9","Time Magick 10"],
    [null,null,null,null,null,"Accessories 8","Steal","Hashmal",null,null,null,"Potion Lore 3","Light Armor 9","Famfrit","Time Magick 8"],
    [null,null,null,null,null,"Accessories 9","Measures 3",null,null,null,null,"Numerology","Light Armor 10"],
    ["Hand-bombs 4",null,null,null,"Phoenix Lore 1","Accessories 10","Charm","Remedy Lore 1","Traveler","Remedy Lore 2","Horology","Remedy Lore 3","Light Armor 11","Swiftness 1",null,null,"Zodiark","+390 HP"],
    ["Zeromus","+310 HP","+190 HP","+150 HP","+30 HP","Accessories 11","Accessories 12","Accessories 13","Accessories 14","Accessories 15","Accessories 16","Accessories 17","Light Armor 12","Light Armor 13","Swiftness 2","Stamp","Swiftness 3"],
    [null,"+270 HP","+230 HP","+110 HP","+70 HP","Spellbound","Measures 4",null,null,"Cúchulainn",null,"Accessories 18","Accessories 19","Accessories 20","Accessories 21","Accessories 22","Ribbon"],
    [null,null,null,null,null,"Shemhazai",null,null,null,"Magick Lore 3",null,null,null,"Ultima",null,"Quickening 4"],
    [null,null,null,null,null,"Hand-bombs 3",null,null,null,null,null,null,null,"Magick Lore 8","Magick Lore 7","Magick Lore 6"],
  ],
  // 3: Red Battlemage
  [
    [null,null,null,"Steal",null,"White Magick 2"],
    [null,null,null,"Hashmal",null,"Quickening 1",null,"Mateus",null,null,"White Magick 7",null,"+230 HP",null,"Heavy Armor 9","Heavy Armor 10"],
    [null,null,"Accessories 16","Accessories 11","Gambit Slot 6","Gambit Slot 4","Gambit Slot 3","Time Magick 2",null,null,"Shemhazai",null,"Quickening 2",null,"Heavy Armor 8"],
    [null,null,"Accessories 14","Accessories 10","Gambit Slot 5","Martyr","Gambit Slot 2","White Magick 3","Black Magick 3","Green Magick 2","Black Magick 4","Black Magick 5","Black Magick 6","Time Magick 3","Exodus"],
    [null,null,"Accessories 22","Accessories 13",null,"Belias","Gambit Slot 1","Green Magick 1","White Magick 4","Arcane Magick 2","White Magick 5","Green Magick 3","White Magick 6","Arcane Magick 3"],
    ["Channeling 3","Zeromus","Ribbon","Accessories 20",null,null,"Arcane Magick 1","Time Magick 1",null,null,null,"Cúchulainn"],
    [null,null,"Accessories 21","Accessories 19",null,null,"Essentials","Mystic Armor 1",null,null,null,"Black Magick 9","Black Magick 10",null,"Battle Lore 4","Battle Lore 2"],
    [null,null,"Accessories 18","Accessories 12",null,null,"Accessories 1","Maces 1",null,null,null,null,null,null,"Famfrit"],
    [null,null,"Accessories 15","Accessories 8","Accessories 6","Accessories 4","Accessories 2","Mystic Armor 2","Mystic Armor 3","Mystic Armor 4","Shields 2","Gambit Slot 7","Shields 3","Gambit Slot 8","Gambit Slot 9","Gambit Slot 10"],
    [null,"Zalera","Accessories 17","Accessories 9","Accessories 7","Accessories 5","Accessories 3","Charge","Shields 1","Maces 2","Warmage","Mystic Armor 5","Mystic Armor 6","Mystic Armor 7","Mystic Armor 8","Shields 4"],
    [null,null,null,null,"Adrammelech",null,null,null,null,null,"Battle Lore 1","+110 HP",null,null,"Mystic Armor 9","Shields 5"],
    [null,null,null,null,null,null,"Greatswords 4",null,null,null,"Maces 3","Ether Lore 1",null,null,"Mystic Armor 10","Shields 6",null,"Greatswords 2"],
    [null,null,null,"+435 HP",null,null,"Zodiark",null,null,null,"Inquisitor","Spellbreaker",null,null,"Mystic Armor 11","Shields 7","Ultima","Greatswords 1"],
    [null,null,null,"Quickening 4","Ensanguined Shield","Magick Lore 11","Magick Lore 10","Magick Lore 6","Magick Lore 7","Magick Lore 2","Maces 4","Channeling 1",null,null,"Mystic Armor 12","Shell Shield"],
    [null,null,null,null,"Zodiac Escutcheon","Magick Lore 12","Magick Lore 9","Magick Lore 5","Magick Lore 8","Magick Lore 3","Magick Lore 1","+190 HP","Swiftness 1","Serenity","Mystic Armor 13","Souleater"],
    [null,null,null,null,null,null,null,null,"Quickening 3",null,"Magick Lore 4","Maces 5","Channeling 2","Headsman","+270 HP","Spellbound"],
    [null,null,null,null,null,null,null,null,null,null,null,null,null,"Chaos"],
    [null,null,null,null,null,null,null,null,null,null,null,null,null,"Greatswords 3"],
  ],
  // 4: Knight
  [
    [null,null,null,null,null,null,null,null,null,null,"Potion Lore 2"],
    [null,null,"Souleater","Adrenaline","Headsman",null,"Quickening 2",null,null,null,"Shemhazai"],
    [null,null,"+270 HP","Heavy Armor 4","Shield Block 1","Heavy Armor 5","Battle Lore 3","Heavy Armor 6","Battle Lore 4","Heavy Armor 7","Battle Lore 2","Heavy Armor 8"],
    ["White Magick 7",null,"Gambit Slot 6","Martyr","Swords 3","Shields 3","Swords 4","Shields 4","Swords 5","Shields 5","Swords 6","Battle Lore 1"],
    ["White Magick 6","Mateus","Gambit Slot 5","Heavy Armor 3","Shields 2",null,null,null,null,null,"Shields 6","Heavy Armor 9","Quickening 3"],
    [null,null,"Gambit Slot 4","+230 HP","Swords 2","Belias","Potion Lore 1",null,null,null,"Swords 7","Battle Lore 5"],
    [null,null,"Gambit Slot 3","Heavy Armor 2","Shields 1",null,null,null,"Battle Lore 15","Cúchulainn","Shields 7","Greatswords 1"],
    [null,null,"Gambit Slot 2","Inquisitor","Swords 1",null,null,null,null,null,"Swords 8","Heavy Armor 10","Exodus","+350 HP"],
    ["+190 HP","+110 HP","+70 HP","Heavy Armor 1","Essentials","Accessories 1","Accessories 2",null,null,null,"Shield Block 2","Greatswords 2"],
    ["Gambit Slot 7","Last Stand","+30 HP","Gambit Slot 1","First Aid","Accessories 3","Accessories 4",null,null,null,"Swords 9","Battle Lore 6",null,"Famfrit"],
    ["Gambit Slot 8","+150 HP",null,null,null,"Accessories 5","Accessories 6","Quickening 1",null,null,"+310 HP","Greatswords 3","Heavy Armor 11","Greatswords 4","Heavy Armor 12"],
    ["Gambit Slot 9","Infuse",null,null,null,"Accessories 7","Accessories 8",null,null,"Zeromus","Spellbound","Battle Lore 7","Shell Shield","Battle Lore 10","Excalibur","Battle Lore 12","Battle Lore 11"],
    ["Gambit Slot 10","Focus",null,"Zalera",null,"Accessories 9","Accessories 10",null,null,null,"Shield Block 3","Sight Unseeing","Battle Lore 8","Battle Lore 9","Genji Armor","Ultima","Telekinesis"],
    ["Blood Sword","Accessories 21","Accessories 19","Accessories 17","Accessories 13","Accessories 11","Accessories 12","Adrammelech",null,null,"Karkata","Ensanguined Shield","Swiftness 1","Zodiac Escutcheon","Tournesol"],
    ["Ribbon","Accessories 22","Accessories 20","Accessories 18","Accessories 16","Accessories 14","Accessories 15",null,null,null,null,"Chaos","Quickening 4","Zodiark"],
    [null,"Hashmal",null,null,null,null,null,null,null,null,null,"+390 HP","Revive","Excalipur"],
    [null,"White Magick 8","White Magick 9"],
  ],
  // 5: Monk
  [
    [null,null,null,"Cúchulainn",null,null,null,null,"Belias",null],
    [null,null,"Brawler","Battle Lore 1",null,"Inquisitor","Martyr",null,"First Aid","Libra"],
    [null,null,"Battle Lore 5","Light Armor 4","Light Armor 3","Light Armor 2","Light Armor 1","Gambit Slot 1","Gambit Slot 2","Gambit Slot 3","Quickening 1"],
    ["Traveler","Zalera","Battle Lore 2","Light Armor 5","Battle Lore 3","+30 HP","Essentials","Accessories 1","Accessories 2","Gambit Slot 4"],
    [null,null,"Battle Lore 4","Light Armor 6",null,"+70 HP","Poles 1",null,"Accessories 3","Gambit Slot 5",null,"Adrammelech",null,null,"Phoenix Lore 2"],
    ["White Magick 9","Quickening 2","Numerology","Light Armor 7",null,"+110 HP","Poles 2",null,"Accessories 4","Potion Lore 1","Gambit Slot 6","Focus","Gambit Slot 7","Gambit Slot 8","Quickening 4"],
    [null,null,"Battle Lore 6","Light Armor 8",null,"+150 HP","Poles 3",null,"Accessories 5","Phoenix Lore 1","Last Stand","Spellbound","+310 HP","Gambit Slot 9","Zeromus","Sight Unseeing"],
    ["White Magick 4","Hashmal","Headsman","Light Armor 9",null,"+190 HP","Poles 4",null,"Accessories 6","Accessories 7",null,null,"+350 HP","Gambit Slot 10"],
    [null,null,"Battle Lore 7","Light Armor 10",null,"Potion Lore 2","Poles 5",null,"Accessories 8","Accessories 9",null,"Quickening 3","+390 HP","Swiftness 1","Chaos","White Magick 11"],
    ["Potion Lore 3","Shemhazai","Battle Lore 8","Light Armor 11",null,"+230 HP","Poles 6",null,"Accessories 10","Accessories 11","Mateus",null,"+500 HP","Battle Lore 9",null,"White Magick 12"],
    [null,null,"Battle Lore 10","Light Armor 12",null,"Revive","Bonecrusher",null,"Accessories 12","Accessories 13",null,null,"Accessories 22","Battle Lore 11"],
    [null,null,"Battle Lore 12","Light Armor 13",null,"+270 HP","Whale Whisker",null,"Achilles","Accessories 14","Accessories 15","Accessories 17","Accessories 19","Ribbon","Battle Lore 13","Ultima","Swiftness 2"],
    [null,null,"Wither","+435 HP",null,"Expose","Kanya",null,"Adrenaline","Shades of Black","Accessories 16","Accessories 18","Accessories 20","Accessories 21","Battle Lore 14",null,"Swiftness 3"],
    [null,null,null,null,null,"Exodus",null,null,null,"Famfrit",null,null,"Battle Lore 15","Battle Lore 16"],
    [null,null,null,null,null,"Souleater",null,null,null,"White Magick 10",null,"White Magick 13","Zodiark"],
  ],
  // 6: Time Battlemage
  [
    [null,null,null,null,null,"Channeling 3",null,"+150 HP",null,"White Magick 4"],
    [null,null,null,null,null,"Hashmal",null,"Quickening 2",null,"Adrammelech"],
    [null,null,null,"Gambit Slot 8","Channeling 1","Magick Lore 7","Warmage","Magick Lore 8","Charge","Magick Lore 3","Magick Lore 4","Poach","Spellbreaker"],
    [null,"Battle Lore 12","Exodus","Gambit Slot 9","Headsman","Heavy Armor 6","Time Magick 6","Swiftness 1","Heavy Armor 5","Time Magick 5","Heavy Armor 4","Ether Lore 2","Gambit Slot 7"],
    [null,null,null,"Gambit Slot 10","Magick Lore 6","Time Magick 7",null,"Zalera",null,null,"Magick Lore 2","Time Magick 4","Gambit Slot 6","Mateus","+230 HP"],
    [null,null,null,"+190 HP","Remedy Lore 2","Heavy Armor 7",null,"Ether Lore 3",null,null,"Heavy Armor 3","Time Magick 3","Gambit Slot 5"],
    [null,null,"Quickening 3","Horology","Last Stand","Heavy Armor 8",null,null,null,"Belias","Heavy Armor 2","Time Magick 2","Gambit Slot 4","Quickening 1"],
    [null,null,null,"Spellbound","Magick Lore 5","Time Magick 8",null,null,null,null,"Magick Lore 1","Time Magick 1","Gambit Slot 2"],
    ["Battle Lore 9","Famfrit",null,"Ether Lore 1","Serenity","Heavy Armor 9","Zeromus","Addle","Shear",null,"Heavy Armor 1","Essentials","Gambit Slot 1"],
    [null,"Magick Lore 9","Heavy Armor 12","Stamp","Time Magick 9","Heavy Armor 10",null,null,null,null,"Martyr","Accessories 1","Accessories 2","Inquisitor","Remedy Lore 1"],
    [null,"Swiftness 3","Time Magick 10","Heavy Armor 11","Channeling 2","Swiftness 2",null,"+270 HP",null,null,"Gambit Slot 3","Crossbows 1","Accessories 3","Accessories 4","Crossbows 2"],
    [null,null,null,null,null,null,null,"Chaos",null,null,null,null,null,"Accessories 5"],
    [null,null,"Accessories 20","Accessories 18","Accessories 16","Accessories 14","Accessories 13","Accessories 12","Accessories 11","Accessories 10","Accessories 9","Accessories 8","Accessories 7","Accessories 6"],
    [null,"Accessories 22","Accessories 21","Accessories 19","Accessories 17","Accessories 15","Crossbows 4","Battle Lore 7","Battle Lore 6","Battle Lore 5","Battle Lore 1","Battle Lore 2","Battle Lore 4","Battle Lore 3","+110 HP"],
    [null,"Ribbon","Battle Lore 10","Battle Lore 8","Green Magick 3",null,"Ultima",null,null,"Cúchulainn",null,"Green Magick 2","Crossbows 3","Green Magick 1","Numerology","Shemhazai"],
    [null,null,"Zodiark",null,"Quickening 4",null,"Swords 7"],
    [null,null,"Swords 9",null,null,null,"Swords 8"],
  ],
  // 7: Foebreaker
  [
    [null,null,null,"Shades of Black",null,"Swiftness 2"],
    [null,null,null,"Cúchulainn",null,"Hashmal","Quickening 2",null,null,"Quickening 1"],
    [null,null,"Shell Shield","Last Stand",null,"Shear","Martyr",null,"Gambit Slot 3","Gambit Slot 4"],
    [null,"Shemhazai","Gambit Slot 9","Gambit Slot 8","Gambit Slot 7","Gambit Slot 6","Gambit Slot 5","Infuse","Gambit Slot 1","Gambit Slot 2"],
    [null,null,"Heavy Armor 6","Heavy Armor 5","Heavy Armor 4","Heavy Armor 3","Heavy Armor 2","Heavy Armor 1","Essentials","Accessories 1"],
    ["+390 HP","Quickening 3","Heavy Armor 7","Axes & Hammers 6","Axes & Hammers 5","Axes & Hammers 4","Axes & Hammers 3","Axes & Hammers 2","Axes & Hammers 1","Accessories 2"],
    [null,null,"Heavy Armor 8","Axes & Hammers 7",null,"Inquisitor","Shields 1",null,"+30 HP","Accessories 3","Belias","Horology"],
    [null,null,"Heavy Armor 9","Vrscika",null,"Shield Block 1","Shields 2",null,"Battle Lore 3","Accessories 4",null,null,null,null,"Swiftness 3"],
    [null,null,"Heavy Armor 10","Gambit Slot 10",null,"Adrenaline","Shields 3",null,"+70 HP","Accessories 5",null,null,null,null,"Ultima"],
    ["Magick Lore 1","Exodus","Heavy Armor 11","Sight Unseeing",null,"Shield Block 2","Shields 4",null,"Battle Lore 4","Accessories 6",null,null,"Accessories 17","Accessories 18","Accessories 19","Zodiark"],
    ["Magick Lore 2",null,"Heavy Armor 12","Spellbound",null,"Headsman","Shields 5",null,"+110 HP","Accessories 7","Mateus",null,"Accessories 16","Battle Lore 9","Accessories 22"],
    ["Magick Lore 4",null,"Genji Armor","Expose",null,"Shield Block 3","Shields 6",null,"Battle Lore 2","Accessories 8",null,null,"Accessories 15","Battle Lore 11","Accessories 21"],
    ["Magick Lore 3","Zeromus","Swiftness 1","Ensanguined Shield",null,"Focus","Shields 7",null,"+150 HP","Accessories 9",null,null,"Accessories 14","Battle Lore 10","Accessories 20"],
    [null,null,"Addle","Wither",null,"Hand-bombs 2","Hand-bombs 1",null,"Battle Lore 1","Accessories 10","Accessories 11","Accessories 12","Accessories 13","+310 HP","+350 HP"],
    [null,null,"Ribbon","Zodiac Escutcheon",null,"Hand-bombs 4","Hand-bombs 3",null,"+190 HP","Battle Lore 5","+230 HP","Battle Lore 6","+270 HP","Battle Lore 7","Battle Lore 8","Chaos"],
    [null,null,null,"Quickening 4",null,null,"Adrammelech",null,null,"Zalera",null,null,null,null,"Famfrit"],
    [null,null,null,"Battle Lore 15",null,null,"Battle Lore 12",null,null,"Traveler",null,null,null,null,"Magick Lore 8"],
  ],
  // 8: Archer
  [
    [null,null,null,null,null,null,"Quickening 4",null,null,"Hashmal"],
    [null,null,null,null,null,null,"+230 HP","Revive","Gambit Slot 10","Gambit Slot 9","Gambit Slot 8"],
    [null,null,"+435 HP","+390 HP","Famfrit","+310 HP","+270 HP","Focus","Traveler","+110 HP","Gambit Slot 7","Gambit Slot 6"],
    [null,null,null,null,null,null,"Ribbon","+190 HP","+150 HP","Charm","+70 HP","Gambit Slot 5","Zalera"],
    [null,null,null,null,null,null,null,null,null,null,"+30 HP","Gambit Slot 4"],
    [null,null,null,null,null,"Battle Lore 4","Accessories 19",null,null,"Mateus","Poach","Gambit Slot 3","Quickening 1","White Magick 4"],
    [null,null,null,null,null,"Accessories 21","Accessories 13","Zeromus",null,null,"Libra","Gambit Slot 2"],
    [null,null,"Quickening 3",null,null,"Accessories 16","Accessories 9",null,null,null,"First Aid","Gambit Slot 1",null,null,null,null,"Exodus"],
    ["Infuse","Ultima","Remedy Lore 3","Shear","Accessories 15","Accessories 11","Accessories 7","Accessories 5","Accessories 3","Accessories 1","Essentials","Bows 1","Martyr","Headsman","Remedy Lore 1","Phoenix Lore 1","Spellbound","Potion Lore 2"],
    ["1000 Needles","Zodiark","Phoenix Lore 3","Addle","Accessories 17","Accessories 12","Accessories 8","Accessories 6","Accessories 4","Accessories 2","Light Armor 1","Bows 2","Inquisitor","Swiftness 1","Potion Lore 1","Remedy Lore 2","Battle Lore 3","Potion Lore 3"],
    [null,null,null,null,null,"Shades of Black","Accessories 10",null,null,null,"Light Armor 2","Steal",null,null,"Cúchulainn"],
    [null,null,null,"Magick Lore 2","Chaos","Accessories 18","Accessories 14",null,null,"Belias","Light Armor 3","Bows 3"],
    [null,"Magick Lore 8","Magick Lore 3","Magick Lore 4",null,"Accessories 22","Accessories 20","Quickening 2",null,null,"Light Armor 4","Last Stand"],
    [null,"Magick Lore 7",null,null,null,null,null,null,null,null,"Light Armor 5","Bows 4","Adrammelech"],
    [null,null,null,null,null,null,"Light Armor 10","Light Armor 9","Light Armor 8","Light Armor 7","Light Armor 6","Gil Toss"],
    [null,null,null,null,null,"Light Armor 12","Light Armor 11","Swiftness 3","Bows 7","Achilles","Bows 5","Magick Lore 1"],
    [null,null,null,null,null,"Light Armor 13","Dhanusha","Sagittarius","Phoenix Lore 2","Bows 6","Swiftness 2"],
    [null,null,null,null,null,null,null,null,"Shemhazai"],
    [null,null,null,null,null,null,"Heavy Armor 12","Heavy Armor 11","Heavy Armor 10"],
  ],
  // 9: Black Mage
  [
    [null,null,null,null,null,null,null,null,"+70 HP"],
    [null,null,null,null,"Zodiark",null,"Hand-bombs 3",null,"Quickening 1"],
    [null,null,null,"Mystic Armor 13","Mystic Armor 12",null,"Mateus","Magick Lore 4","Gambit Slot 5","Adrammelech","Hand-bombs 2"],
    [null,"+390 HP","Quickening 4","Mystic Armor 11","Staves 5",null,null,"Channeling 1","Gambit Slot 4"],
    [null,null,null,"Magick Lore 11","Mystic Armor 10",null,null,"Magick Lore 2","Gambit Slot 2"],
    [null,null,null,"Magick Lore 10","Mystic Armor 9",null,null,"Magick Lore 1","Gambit Slot 1","Gambit Slot 3","Gambit Slot 6","Martyr"],
    [null,null,null,"Magick Lore 9","Staves 4","Quickening 3",null,"Mystic Armor 1","Essentials","Accessories 1","Accessories 2","Accessories 4"],
    [null,null,null,"Magick Lore 5","Mystic Armor 8",null,null,"Mystic Armor 2","Black Magick 1",null,"Accessories 3","Gambit Slot 7",null,"Poach"],
    [null,null,null,"Black Magick 13","Mystic Armor 7",null,"Belias","Staves 1","Black Magick 2",null,"Ether Lore 1","Accessories 5","Zalera","Steal"],
    [null,null,null,"Black Magick 12","Staves 3",null,null,"Mystic Armor 3","Black Magick 3",null,"Accessories 6","Magick Lore 3",null,null,"Hand-bombs 4"],
    [null,null,null,"Black Magick 11","Mystic Armor 6","Mystic Armor 5","Staves 2","Mystic Armor 4","Black Magick 4",null,"Warmage","Accessories 7",null,null,"Hashmal"],
    [null,null,null,"Black Magick 10","Black Magick 9","Black Magick 8","Black Magick 7","Black Magick 6","Black Magick 5",null,"Accessories 8","Inquisitor","Magick Lore 8","Green Magick 1","Channeling 2","+270 HP"],
    [null,null,null,null,null,null,null,null,null,null,"Charge","Accessories 9","Ether Lore 2","Spellbreaker","Magick Lore 7","Magick Lore 6"],
    ["Telekinesis","Ultima","Magick Lore 14","Magick Lore 15","Ribbon","Channeling 3","Accessories 19","Gambit Slot 9","Accessories 15","Remedy Lore 1","Accessories 10","+150 HP",null,null,"Remedy Lore 2","Headsman","Shemhazai","Heavy Armor 7"],
    [null,null,"Magick Lore 16","Magick Lore 13","Magick Lore 12","Accessories 21","Green Magick 2","Accessories 17","Charm","Accessories 12","Serenity","Accessories 11",null,null,"Ether Lore 3","Green Magick 3"],
    [null,null,null,"Chaos",null,"Famfrit",null,null,"Zeromus",null,"Accessories 13","Gambit Slot 8","Accessories 16","Gambit Slot 10","Accessories 20","Staff of the Magi"],
    [null,null,null,null,"+230 HP","+190 HP",null,null,"Heavy Armor 9",null,"Spellbound","Accessories 14","Swiftness 1","Accessories 18","Swiftness 2","Accessories 22"],
    [null,null,null,null,"+310 HP",null,null,null,null,null,"Quickening 2",null,"Cúchulainn",null,"Exodus"],
    [null,null,null,null,null,null,null,null,null,null,null,null,null,null,"Heavy Armor 8"],
  ],
  // 10: Bushi
  [
    [null,null,null,null,null,null,null,null,null,null,"Karkata",null,"Masamune","Kumbha"],
    [null,null,null,null,null,null,null,null,"Souleater",null,"Blood Sword","Zalera","Magick Lore 7","Serenity",null,"Battle Lore 7"],
    [null,null,null,null,null,null,null,null,"Adrammelech",null,null,null,"Magick Lore 8","Katana 5","Quickening 3","+390 HP"],
    [null,null,null,null,null,null,null,"Magick Lore 2","+230 HP","Magick Lore 4","+270 HP","Spellbreaker","Magick Lore 3","+310 HP"],
    [null,null,null,null,null,null,null,"+190 HP","Inquisitor","Katana 2","Swiftness 2","Katana 3","Headsman","Katana 4",null,null,"Gambit Slot 9","Gambit Slot 10"],
    [null,null,null,null,null,"Libra","Belias","Magick Lore 1","Swiftness 1",null,"Mateus",null,"Hashmal",null,null,null,"Gambit Slot 8","Sight Unseeing"],
    [null,null,null,null,null,null,null,"+150 HP","Katana 1",null,null,null,null,null,null,null,"Gambit Slot 7","1000 Needles"],
    [null,null,null,"Shield Block 1",null,null,null,"+70 HP","Essentials","Accessories 1","Accessories 2","Last Stand","Gambit Slot 1","Gambit Slot 3","Gambit Slot 4","Gambit Slot 5","Gambit Slot 6","Gil Toss"],
    [null,null,null,"Shemhazai",null,null,null,"+110 HP","Mystic Armor 1",null,null,"Accessories 3","Gambit Slot 2","Infuse","Bonecrusher","Remedy Lore 2","Shades of Black","Spellbound"],
    [null,null,"Magick Lore 5","Magick Lore 6","Mystic Armor 9","Mystic Armor 7","Mystic Armor 5","Mystic Armor 3","Mystic Armor 2",null,null,"Accessories 4","Remedy Lore 1",null,"Quickening 2"],
    [null,null,"Magick Lore 9","Mystic Armor 11","Mystic Armor 10","Mystic Armor 8","Mystic Armor 6","Mystic Armor 4","Martyr","Quickening 1",null,"Accessories 5","Accessories 6",null,"+350 HP"],
    ["+500 HP","Exodus","Magick Lore 10","Mystic Armor 12",null,null,null,null,null,null,null,"Accessories 7","Accessories 8",null,"Battle Lore 8"],
    [null,null,"Magick Lore 11","Mystic Armor 13","Cúchulainn","Stamp","Ultima",null,null,"Famfrit",null,"Accessories 9","Accessories 10"],
    [null,null,"Magick Lore 12","Genji Armor",null,null,"Ribbon","Accessories 21","Accessories 19","Accessories 17","Accessories 14","Accessories 11","Accessories 13"],
    [null,null,"Zeromus",null,null,null,"Battle Lore 3","Accessories 22","Accessories 20","Accessories 18","Accessories 16","Accessories 15","Accessories 12"],
    [null,"Magick Lore 13","Magick Lore 15",null,"+435 HP","Quickening 4","Battle Lore 2","Battle Lore 4"],
    [null,null,null,null,null,null,"Battle Lore 5","Battle Lore 1","Chaos","Brawler"],
    [null,null,null,"Heavy Armor 10","Heavy Armor 9","Zodiark","Swiftness 3","Battle Lore 6"],
    [null,null,null,"Heavy Armor 11"],
  ],
  // 11: Shikari
  [
    [null,null,null,"Shades of Black",null,null,null,null,null,null,null,null,null,"Phoenix Lore 1","Phoenix Lore 2"],
    [null,null,null,"Adrammelech",null,null,null,null,null,null,null,null,null,"Ultima"],
    [null,null,"Gambit Slot 10","Gambit Slot 8","Remedy Lore 2","Gambit Slot 7",null,null,null,null,null,"Light Armor 10","Daggers 6","Light Armor 12","Shikari Nagasa & Mina","Chaos"],
    [null,"Quickening 2","Gambit Slot 9","Swiftness 1","Gambit Slot 6","Gambit Slot 5","Mateus","Gil Toss",null,"White Magick 12","Cúchulainn","Daggers 5","Light Armor 11","Shields 7","Light Armor 13"],
    [null,"Ninja Swords 2",null,null,"Gambit Slot 4","Gambit Slot 3",null,null,null,null,null,"Light Armor 9","Shields 6"],
    [null,null,null,"Belias","Gambit Slot 2","Gambit Slot 1",null,null,null,null,null,"Daggers 4","Light Armor 8","Exodus","Stamp"],
    ["Ninja Swords 1",null,null,null,"First Aid","Daggers 1","Light Armor 2","Daggers 2","Shields 2","Light Armor 5","Shields 3","Light Armor 7","Shields 5"],
    ["Quickening 1","Adrenaline","Last Stand","+30 HP","Martyr","Essentials","Light Armor 1","Light Armor 3","Light Armor 4","Daggers 3","Light Armor 6","Shields 4","Shield Block 2","Accessories 19","Accessories 22","Telekinesis"],
    [null,"Spellbound","+230 HP","+110 HP","Libra","Accessories 1",null,null,null,null,null,"Shield Block 1","Focus","Accessories 18","Accessories 21","Ribbon"],
    [null,"+310 HP","Headsman","+190 HP","+70 HP","Accessories 2","Accessories 3","Accessories 6","Accessories 8","Accessories 10","Accessories 12","Accessories 14","Accessories 16","Accessories 17","Accessories 20","+390 HP"],
    [null,null,"Hashmal",null,"+150 HP","Accessories 4","Accessories 5","Accessories 7","Accessories 9","Accessories 11","Accessories 13","Accessories 15","+350 HP"],
    [null,null,"Bonecrusher",null,"Battle Lore 3","Inquisitor",null,null,null,null,null,"Potion Lore 1","Traveler","Famfrit"],
    [null,null,null,null,"Battle Lore 4","+270 HP","Zalera","+435 HP",null,null,"Zeromus","Potion Lore 2","Magick Lore 1"],
    [null,null,"Remedy Lore 3","Battle Lore 1","Battle Lore 2","Remedy Lore 1",null,null,null,null,null,"Swiftness 3","Magick Lore 2","Magick Lore 4","Magick Lore 8","Zodiark"],
    ["Ninja Swords 3","Quickening 3","Revive","Swiftness 2","Battle Lore 5","Battle Lore 6",null,null,null,null,null,"1000 Needles","Potion Lore 3","Magick Lore 3","Brawler"],
    [null,null,null,"Shemhazai",null,null,null,null,null,null,null,null,null,"Quickening 4"],
    [null,null,"Guns 6","Guns 5",null,null,null,null,null,null,null,null,null,"Yagyu Darkblade & Mesa"],
  ],
];

// Maps Age of Zodiac (AoZ/PS4) board cell names → IZJS (PS2) license names
// Used so BOARD_LAYOUTS (sourced from AoZ planner) resolve to correct LICENSES entries,
// while the cell displays the IZJS name players know.
export const AOZ_WEAPON_ALIASES = {
  "Shikari Nagasa & Mina": "Hunter's Blade",
  "Yagyu Darkblade & Mesa": "Yagyu Darkblade",
  "Kumbha":                 "Masamune I",
  "Mithuna":                "Fomalhaut",
  "Vrscika":                "Caldera",
};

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

// Weapons: 199 items in save file order (IDs 4097–4295, index = ID − 4097)
export const EQUIPMENT_WEAPONS = [
  // Swords 4097–4113
  'Broadsword','Longsword','Iron Sword','Zwill Blade','Ancient Sword','Blood Sword',
  'Lohengrin','Flametongue','Demonsbane','Icebrand','Platinum Sword','Bastard Sword',
  'Diamond Sword','Runeblade','Deathbringer','Stoneblade','Durandal',
  // Great Swords 4114–4120
  'Claymore','Defender','Save the Queen','Ragnarok','Ultima Blade','Excalibur','Tournesol',
  // Katana 4121–4130
  'Kotetsu','Osafune','Kogarasumaru','Magoroku','Murasame','Kiku-ichimonji',
  'Yakei','Ame-no-Murakumo','Muramasa','Masamune',
  // Ninja Swords 4131–4137
  'Ashura','Sakura-saezuri','Kagenui','Koga Blade','Iga Blade','Orochi','Yagyu Darkblade',
  // Spears 4138–4149
  'Javelin','Spear','Partisan','Heavy Lance','Storm Spear','Obelisk',
  'Halberd','Trident','Holy Lance','Gungnir','Dragon Whisker','Zodiac Spear',
  // Poles 4150–4161
  'Oaken Pole','Cypress Pole','Battle Bamboo','Musk Stick','Iron Pole','Six-fluted Pole',
  'Gokuu Pole','Zephyr Pole','Ivory Pole','Sweep','Eight-fluted Pole','Whale Whisker',
  // Bows 4162–4175
  'Shortbow','Silver Bow','Aevis Killer','Killer Bow','Longbow','Elfin Bow','Loxley Bow',
  'Giant Stonebow','Burning Bow',"Traitor's Bow",'Yoichi Bow','Perseus Bow','Artemis Bow','Sagittarius',
  // Crossbows 4176–4182
  'Bowgun','Crossbow','Paramina Crossbow','Recurve Crossbow','Hunting Crossbow',
  'Penetrator Crossbow','Gastrophetes',
  // Guns 4183–4193
  'Altair','Capella','Vega','Sirius','Betelgeuse','Ras Algethi','Aldebaran',
  'Spica','Antares','Arcturus','Fomalhaut',
  // Axes 4194–4200
  'Handaxe','Broadaxe','Slasher','Hammerhead','Francisca','Greataxe','Golden Axe',
  // Hammers 4201–4205
  'Iron Hammer','War Hammer','Sledgehammer','Morning Star','Scorpion Tail',
  // Daggers 4206–4216
  'Dagger','Mage Masher',"Assassin's Dagger",'Chopper','Main Gauche','Gladius','Avenger',
  'Orichalcum Dirk','Platinum Dagger','Zwill Crossblade',"Hunter's Blade",
  // Rods 4217–4224
  'Rod','Serpent Rod','Healing Rod','Gaia Rod','Power Rod','Empyrean Rod','Holy Rod','Rod of Faith',
  // Staves 4225–4234
  'Oak Staff','Cherry Staff',"Wizard's Staff",'Flame Staff','Storm Staff',
  'Glacial Staff','Golden Staff',"Judicer's Staff",'Cloud Staff','Staff of the Magi',
  // Maces 4235–4243
  'Mace','Bronze Mace','Bhuj','Miter','Thorned Mace','Chaos Mace','Doom Mace','Zeus Mace','Grand Mace',
  // Measures 4244–4249
  'Gilt Measure','Arc Scale','Multiscale','Cross Scale','Caliper',"Euclid's Sextant",
  // Hand-bombs 4250–4254
  'Hornito','Fumarole','Tumulus','Caldera','Volcano',
  // Special 4255–4274
  'Cudgel','Mythril Sword',"Hero's Blade",'Treaty-Blade','Sword of Kings','Joyeuse',
  'Chirijiraden','Nightmare','Flimsy Blade','Mythril Blade','Nightmare (2)','Masamune I',
  'Orochi N',"Hunter's Blade F",'Wyrmhero Blade','Dragon Whisker L','Bone of Byblos',
  'Gastrophetes S','Trango Tower','Seitengrat',
  // Reserve slots 4275–4287
  'Reserve-1','Reserve-2','Reserve-3','Reserve-4','Reserve-5','Reserve-6','Reserve-7',
  'Reserve-8','Reserve-9','Reserve-10','Reserve-11','Reserve-12','Reserve-13',
  // Variant / debug 4288–4295
  'Blood Sword A','Excalipoor','Durandal A','Volcano T','Scorpion Tail F',
  'Aldebaran Y','Whale Whisker N','Sagittarius A',
];

// Armor: 140 items in save file order (IDs 4296–4435, index = ID − 4296)
export const EQUIPMENT_ARMOR = [
  // Shields 4296–4315
  'Gendarme','Leather Shield','Buckler','Bronze Shield','Round Shield','Shell Shield',
  'Golden Shield','Ice Shield','Flame Shield','Diamond Shield','Platinum Shield','Dragon Shield',
  'Crystal Shield','Genji Shield','Kaiser Shield','Aegis Shield','Demon Shield',
  'Venetian Shield','Zodiac Escutcheon','Ensanguined Shield',
  // Light Helms 4316–4336
  'Leather Cap','Headgear','Headguard','Leather Headgear','Horned Hat','Balaclava',
  "Soldier's Cap",'Green Beret','Red Cap','Headband','Pirate Hat','Goggle Mask',
  'Adamant Hat',"Officer's Hat",'Chakra Band',"Thief's Cap",'Gigas Hat',
  'Chaperon','Crown of Laurels','Renewing Morion','Dueling Mask',
  // Mystic Helms 4337–4357
  'Cotton Cap','Magick Curch','Pointy Hat','Topkapi Hat','Calot Hat',"Wizard's Hat",
  'Lambent Hat','Feathered Cap',"Mage's Hat","Lamia's Tiara","Sorcerer's Hat",
  'Black Cowl','Astrakhan Hat','Gaia Hat','Hypnocrown','Gold Hairpin',
  "Celebrant's Miter",'Black Mask','White Mask','Golden Skullcap','Circlet',
  // Heavy Helms 4358–4375
  'Leather Helm','Bronze Helm','Sallet','Iron Helm','Barbut','Winged Helm',
  'Golden Helm','Burgonet','Close Helmet','Bone Helm','Diamond Helm','Steel Mask',
  'Platinum Helm',"Giant's Helmet",'Dragon Helm','Genji Helm','Magepower Shishak','Grand Helm',
  // Light Armor 4376–4396
  'Leather Clothing','Chromed Leathers','Leather Breastplate','Bronze Chestplate',
  'Ringmail','Windbreaker','Heavy Coat','Survival Vest','Brigandine','Jujitsu Gi',
  'Viking Coat','Metal Jerkin','Adamant Vest','Barrel Coat','Power Vest','Ninja Gear',
  'Gigas Chestplate','Minerva Bustier','Rubber Suit','Mirage Vest','Brave Suit',
  // Mystic Armor 4397–4417
  'Cotton Shirt','Light Woven Shirt','Silken Shirt','Kilimweave Shirt',"Shepherd's Bolero",
  "Wizard's Robes","Chanter's Djellaba","Traveler's Vestment","Mage's Habit",
  "Enchanter's Habit","Sorcerer's Habit",'Black Garb','Carmagnole','Maduin Gear',
  'Jade Gown','Gaia Gear',"Cleric's Robes",'White Robes','Black Robes',
  'Glimmering Robes','Lordly Robes',
  // Heavy Armor 4418–4435
  'Leather Armor','Bronze Armor','Scale Armor','Iron Armor','Linen Cuirass','Chainmail',
  'Golden Armor','Shielded Armor','Demon Mail','Bone Mail','Diamond Armor','Mirror Mail',
  'Platinum Armor','Carabineer Mail','Dragon Mail','Genji Armor','Maximillian','Grand Armor',
];

// Accessories + Ammo: 80 items in save file order (IDs 4436–4515, index = ID − 4436)
export const EQUIPMENT_ACCESSORIES = [
  // Rings 4436–4441
  'Opal Ring','Ruby Ring','Tourmaline Ring',"Sage's Ring",'Ring of Renewal','Agate Ring',
  // Armlets & Gloves 4442–4453
  'Bangle','Orrachea Armlet','Power Armlet','Argyle Armlet','Diamond Armlet','Amber Armlet',
  'Armguard','Magick Gloves',"Thief's Cuffs",'Blazer Gloves','Genji Gloves','Gauntlets',
  // Necklaces, Belts & Boots 4454–4481
  'Turtleshell Choker','Nihopalaoa','Embroidered Tippet','Leather Gorget','Jade Collar',
  'Steel Gorget','Rose Corsage','Pheasant Netsuke','Indigo Pendant','Golden Amulet',
  'Bowline Sash','Firefly','Sash','Bubble Belt','Cameo Belt','Nishijin Belt','Black Belt',
  'Battle Harness','Jackboots','Hermes Sandals','Gillie Boots','Steel Poleyns',
  'Winged Boots','Quasimodo Boots','Manufacted Nethicite','Cat-ear Hood','Fuzzy Miter','Ribbon',
  // Special 4482–4483
  "Goddess's Magicite",'Dawn Shard',
  // Arrows 4484–4491
  'Onion Arrows','Parallel Arrows','Fiery Arrows','Bamboo Arrows',
  'Lightning Arrows',"Assassin's Arrows",'Icecloud Arrows','Artemis Arrows',
  // Bolts 4492–4499
  'Onion Bolts','Long Bolts','Stone Bolts','Lead Bolts','Black Bolts','Time Bolts','Sapping Bolts','Grand Bolts',
  // Shots 4500–4507
  'Onion Shot','Silent Shot','Aqua Shot','Wyrmfire Shot','Mud Shot','Windslicer Shot','Dark Shot','Stone Shot',
  // Bombs 4508–4515
  'Onion Bombs','Poison Bombs','Stun Bombs','Oil Bombs','Chaos Bombs','Stink Bombs','Water Bombs','Castellanos',
];

export const WEAPON_GROUPS = [
  { label: 'Swords',       items: ['Broadsword','Longsword','Iron Sword','Zwill Blade','Ancient Sword','Blood Sword','Lohengrin','Flametongue','Demonsbane','Icebrand','Platinum Sword','Bastard Sword','Diamond Sword','Runeblade','Deathbringer','Stoneblade','Durandal'] },
  { label: 'Great Swords', items: ['Claymore','Defender','Save the Queen','Ragnarok','Ultima Blade','Excalibur','Tournesol'] },
  { label: 'Katana',       items: ['Kotetsu','Osafune','Kogarasumaru','Magoroku','Murasame','Kiku-ichimonji','Yakei','Ame-no-Murakumo','Muramasa','Masamune'] },
  { label: 'Ninja Swords', items: ['Ashura','Sakura-saezuri','Kagenui','Koga Blade','Iga Blade','Orochi','Yagyu Darkblade'] },
  { label: 'Spears',       items: ['Javelin','Spear','Partisan','Heavy Lance','Storm Spear','Obelisk','Halberd','Trident','Holy Lance','Gungnir','Dragon Whisker','Zodiac Spear'] },
  { label: 'Poles',        items: ['Oaken Pole','Cypress Pole','Battle Bamboo','Musk Stick','Iron Pole','Six-fluted Pole','Gokuu Pole','Zephyr Pole','Ivory Pole','Sweep','Eight-fluted Pole','Whale Whisker'] },
  { label: 'Bows',         items: ['Shortbow','Silver Bow','Aevis Killer','Killer Bow','Longbow','Elfin Bow','Loxley Bow','Giant Stonebow','Burning Bow',"Traitor's Bow",'Yoichi Bow','Perseus Bow','Artemis Bow','Sagittarius'] },
  { label: 'Crossbows',    items: ['Bowgun','Crossbow','Paramina Crossbow','Recurve Crossbow','Hunting Crossbow','Penetrator Crossbow','Gastrophetes'] },
  { label: 'Guns',         items: ['Altair','Capella','Vega','Sirius','Betelgeuse','Ras Algethi','Aldebaran','Spica','Antares','Arcturus','Fomalhaut'] },
  { label: 'Axes',         items: ['Handaxe','Broadaxe','Slasher','Hammerhead','Francisca','Greataxe','Golden Axe'] },
  { label: 'Hammers',      items: ['Iron Hammer','War Hammer','Sledgehammer','Morning Star','Scorpion Tail'] },
  { label: 'Daggers',      items: ['Dagger','Mage Masher',"Assassin's Dagger",'Chopper','Main Gauche','Gladius','Avenger','Orichalcum Dirk','Platinum Dagger','Zwill Crossblade',"Hunter's Blade"] },
  { label: 'Rods',         items: ['Rod','Serpent Rod','Healing Rod','Gaia Rod','Power Rod','Empyrean Rod','Holy Rod','Rod of Faith'] },
  { label: 'Staves',       items: ['Oak Staff','Cherry Staff',"Wizard's Staff",'Flame Staff','Storm Staff','Glacial Staff','Golden Staff',"Judicer's Staff",'Cloud Staff','Staff of the Magi'] },
  { label: 'Maces',        items: ['Mace','Bronze Mace','Bhuj','Miter','Thorned Mace','Chaos Mace','Doom Mace','Zeus Mace','Grand Mace'] },
  { label: 'Measures',     items: ['Gilt Measure','Arc Scale','Multiscale','Cross Scale','Caliper',"Euclid's Sextant"] },
  { label: 'Hand-bombs',   items: ['Hornito','Fumarole','Tumulus','Caldera','Volcano'] },
  { label: 'Special / IZJS', items: ['Cudgel','Mythril Sword',"Hero's Blade",'Treaty-Blade','Sword of Kings','Joyeuse','Chirijiraden','Nightmare','Flimsy Blade','Mythril Blade','Nightmare (2)','Masamune I','Orochi N',"Hunter's Blade F",'Wyrmhero Blade','Dragon Whisker L','Bone of Byblos','Gastrophetes S','Trango Tower','Seitengrat','Blood Sword A','Excalipoor','Durandal A','Volcano T','Scorpion Tail F','Aldebaran Y','Whale Whisker N','Sagittarius A'] },
  { label: 'Reserve Slots', items: ['Reserve-1','Reserve-2','Reserve-3','Reserve-4','Reserve-5','Reserve-6','Reserve-7','Reserve-8','Reserve-9','Reserve-10','Reserve-11','Reserve-12','Reserve-13'] },
];

export const ARMOR_GROUPS = [
  { label: 'Shields',      items: ['Gendarme','Leather Shield','Buckler','Bronze Shield','Round Shield','Shell Shield','Golden Shield','Ice Shield','Flame Shield','Diamond Shield','Platinum Shield','Dragon Shield','Crystal Shield','Genji Shield','Kaiser Shield','Aegis Shield','Demon Shield','Venetian Shield','Zodiac Escutcheon','Ensanguined Shield'] },
  { label: 'Light Helms',  items: ['Leather Cap','Headgear','Headguard','Leather Headgear','Horned Hat','Balaclava',"Soldier's Cap",'Green Beret','Red Cap','Headband','Pirate Hat','Goggle Mask','Adamant Hat',"Officer's Hat",'Chakra Band',"Thief's Cap",'Gigas Hat','Chaperon','Crown of Laurels','Renewing Morion','Dueling Mask'] },
  { label: 'Mystic Helms', items: ['Cotton Cap','Magick Curch','Pointy Hat','Topkapi Hat','Calot Hat',"Wizard's Hat",'Lambent Hat','Feathered Cap',"Mage's Hat","Lamia's Tiara","Sorcerer's Hat",'Black Cowl','Astrakhan Hat','Gaia Hat','Hypnocrown','Gold Hairpin',"Celebrant's Miter",'Black Mask','White Mask','Golden Skullcap','Circlet'] },
  { label: 'Heavy Helms',  items: ['Leather Helm','Bronze Helm','Sallet','Iron Helm','Barbut','Winged Helm','Golden Helm','Burgonet','Close Helmet','Bone Helm','Diamond Helm','Steel Mask','Platinum Helm',"Giant's Helmet",'Dragon Helm','Genji Helm','Magepower Shishak','Grand Helm'] },
  { label: 'Light Armor',  items: ['Leather Clothing','Chromed Leathers','Leather Breastplate','Bronze Chestplate','Ringmail','Windbreaker','Heavy Coat','Survival Vest','Brigandine','Jujitsu Gi','Viking Coat','Metal Jerkin','Adamant Vest','Barrel Coat','Power Vest','Ninja Gear','Gigas Chestplate','Minerva Bustier','Rubber Suit','Mirage Vest','Brave Suit'] },
  { label: 'Mystic Armor', items: ['Cotton Shirt','Light Woven Shirt','Silken Shirt','Kilimweave Shirt',"Shepherd's Bolero","Wizard's Robes","Chanter's Djellaba","Traveler's Vestment","Mage's Habit","Enchanter's Habit","Sorcerer's Habit",'Black Garb','Carmagnole','Maduin Gear','Jade Gown','Gaia Gear',"Cleric's Robes",'White Robes','Black Robes','Glimmering Robes','Lordly Robes'] },
  { label: 'Heavy Armor',  items: ['Leather Armor','Bronze Armor','Scale Armor','Iron Armor','Linen Cuirass','Chainmail','Golden Armor','Shielded Armor','Demon Mail','Bone Mail','Diamond Armor','Mirror Mail','Platinum Armor','Carabineer Mail','Dragon Mail','Genji Armor','Maximillian','Grand Armor'] },
];

export const ACCESSORY_GROUPS = [
  { label: 'Rings',            items: ['Opal Ring','Ruby Ring','Tourmaline Ring',"Sage's Ring",'Ring of Renewal','Agate Ring'] },
  { label: 'Armlets & Gloves', items: ['Bangle','Orrachea Armlet','Power Armlet','Argyle Armlet','Diamond Armlet','Amber Armlet','Armguard','Magick Gloves',"Thief's Cuffs",'Blazer Gloves','Genji Gloves','Gauntlets'] },
  { label: 'Necklaces & Belts',items: ['Turtleshell Choker','Nihopalaoa','Embroidered Tippet','Leather Gorget','Jade Collar','Steel Gorget','Rose Corsage','Pheasant Netsuke','Indigo Pendant','Golden Amulet','Bowline Sash','Firefly','Sash','Bubble Belt','Cameo Belt','Nishijin Belt','Black Belt','Battle Harness','Jackboots','Hermes Sandals','Gillie Boots','Steel Poleyns','Winged Boots','Quasimodo Boots','Manufacted Nethicite','Cat-ear Hood','Fuzzy Miter','Ribbon'] },
  { label: 'Special',          items: ["Goddess's Magicite",'Dawn Shard'] },
  { label: 'Arrows',           items: ['Onion Arrows','Parallel Arrows','Fiery Arrows','Bamboo Arrows','Lightning Arrows',"Assassin's Arrows",'Icecloud Arrows','Artemis Arrows'] },
  { label: 'Bolts',            items: ['Onion Bolts','Long Bolts','Stone Bolts','Lead Bolts','Black Bolts','Time Bolts','Sapping Bolts','Grand Bolts'] },
  { label: 'Shots',            items: ['Onion Shot','Silent Shot','Aqua Shot','Wyrmfire Shot','Mud Shot','Windslicer Shot','Dark Shot','Stone Shot'] },
  { label: 'Bombs',            items: ['Onion Bombs','Poison Bombs','Stun Bombs','Oil Bombs','Chaos Bombs','Stink Bombs','Water Bombs','Castellanos'] },
];

// LOOT_ITEMS: sparse array indexed by (ID - 8192), stride 2 in save file.
// Undefined slots are gaps; only truthy entries are read/written/rendered.
export const LOOT_ITEMS = (() => {
  const a = [];
  const s = (id, name) => { a[id - 8192] = name; };
  s(8192, 'Teleport Stone');
  // Stones 8224–8231
  s(8224,'Earth Stone');  s(8225,'Wind Stone');  s(8226,'Water Stone'); s(8227,'Fire Stone');
  s(8228,'Ice Stone');    s(8229,'Storm Stone'); s(8230,'Holy Stone');  s(8231,'Dark Stone');
  // Magicite 8232–8239
  s(8232,'Earth Magicite'); s(8233,'Wind Magicite'); s(8234,'Water Magicite'); s(8235,'Fire Magicite');
  s(8236,'Ice Magicite');   s(8237,'Storm Magicite'); s(8238,'Holy Magicite'); s(8239,'Dark Magicite');
  // Crystals 8240–8247
  s(8240,'Earth Crystal'); s(8241,'Wind Crystal'); s(8242,'Water Crystal'); s(8243,'Fire Crystal');
  s(8244,'Ice Crystal');   s(8245,'Storm Crystal'); s(8246,'Holy Crystal'); s(8247,'Dark Crystal');
  // Zodiac Gems 8248–8259
  s(8248,'Aries Gem'); s(8249,'Taurus Gem'); s(8250,'Gemini Gem'); s(8251,'Cancer Gem');
  s(8252,'Leo Gem');   s(8253,'Virgo Gem');  s(8254,'Libra Gem'); s(8255,'Scorpio Gem');
  s(8256,'Sagittarius Gem'); s(8257,'Capricorn Gem'); s(8258,'Aquarius Gem'); s(8259,'Pisces Gem');
  // Halcyons 8260–8267
  s(8260,'Salamand Halcyon'); s(8261,'Mardu Halcyon'); s(8262,'Leshach Halcyon'); s(8263,'Gnoma Halcyon');
  s(8264,'Undin Halcyon');    s(8265,'Sylphi Halcyon'); s(8266,'Diakon Halcyon'); s(8267,'Leamonde Halcyon');
  // Arcana / High Arcana 8268–8269
  s(8268,'Arcana'); s(8269,'High Arcana');
  // Shells & Carapaces 8270–8277
  s(8270,'Turtle Shell'); s(8271,'Aged Turtle Shell'); s(8272,'Ancient Turtle Shell'); s(8273,'Molting');
  s(8274,'Iron Carapace'); s(8275,'Wyrm Carapace'); s(8276,'Insect Husk'); s(8277,'Battlewyrm Carapace');
  // Barding & Scales 8278–8283
  s(8278,'Destrier Barding'); s(8279,'Charger Barding');
  s(8280,'Fish Scale'); s(8281,'Yensa Scale'); s(8282,'Ichthon Scale'); s(8283,'Ring Wyrm Scale');
  // Wool 8284–8287
  s(8284,'Drab Wool'); s(8285,'Braid Wool'); s(8286,'Fine Wool'); s(8287,'Blood Wool');
  // Pelts & Hides 8288–8300
  s(8288,'Rat Pelt');    s(8289,'Snake Skin');   s(8290,'Tyrant Hide');      s(8291,'Quality Hide');
  s(8292,'Beastlord Hide'); s(8293,'Tanned Hide'); s(8294,'Tanned Giantskin');
  s(8295,'Tanned Tyrant Hide'); s(8296,'Prime Tanned Hide');
  s(8297,'Wolf Pelt'); s(8298,'Coeurl Pelt'); s(8299,'Quality Pelt'); s(8300,'Prime Pelt');
  // Feathers 8301–8306
  s(8301,'Small Feather'); s(8302,'Large Feather'); s(8303,'Chocobo Feather');
  s(8304,'Giant Feather'); s(8305,'Bundle of Feathers'); s(8306,'Windslicer Pinion');
  // Horns & Fangs 8307–8313
  s(8307,'Horn'); s(8308,'Pointed Horn'); s(8309,'Solid Horn');
  s(8310,'Bat Fang'); s(8311,'Crooked Fang'); s(8312,'Spiral Incisor'); s(8313,'Wyvern Fang');
  // Fruit & Plants 8314–8319
  s(8314,'Cactus Fruit'); s(8315,'Succulent Fruit'); s(8316,'Screamroot');
  s(8317,'Malboro Vine'); s(8318,'Malboro Fruit'); s(8319,'Malboro Flower');
  // Bone / Lumber / Stone 8320–8328
  s(8320,'Bone Fragment'); s(8321,'Sturdy Bone'); s(8322,'Blood-darkened Bone');
  s(8323,'Lumber'); s(8324,'Quality Lumber'); s(8325,'Solid Stone'); s(8326,'Quality Stone');
  s(8327,'Iron Scraps'); s(8328,'Iron Ore');
  // Liquids & Jewels 8329–8333
  s(8329,'Green Liquid'); s(8330,'Yellow Liquid'); s(8331,'Silver Liquid');
  s(8332,'Glass Jewel'); s(8333,'Sky Jewel');
  // Demon parts 8334–8336
  s(8334,'Demon Eyeball'); s(8335,'Demon Feather'); s(8336,'Demon Tail');
  // Grimoires & Books 8337–8343
  s(8337,'Grimoire Togail'); s(8338,'Grimoire Aidhed');
  s(8339,'Bomb Ashes'); s(8340,'Bomb Shell');
  s(8341,'Book of Orgain'); s(8342,'Book of Orgain-Cent'); s(8343,'Book of Orgain-Mille');
  // Flesh 8344–8347
  s(8344,'Foul Flesh'); s(8345,'Festering Flesh'); s(8346,'Maggoty Flesh'); s(8347,'Forbidden Flesh');
  // Feystone & Junk 8348–8357
  s(8348,'Feystone'); s(8349,'Pebble');
  s(8350,'Broken Sword'); s(8351,'Broken Greataxe'); s(8352,'Broken Spear'); s(8353,'Bent Staff');
  s(8354,'Moon Ring'); s(8355,'Bundle of Needles'); s(8356,'Coeurl Whisker'); s(8357,'Mallet');
  // Monster drops 8358–8375
  s(8358,'Tattered Garment'); s(8359,'Split Armor'); s(8360,'Chimera Head'); s(8361,'Rat Tail');
  s(8362,'Slaven Harness'); s(8363,'Blood-stained Necklace'); s(8364,'Destrier Mane');
  s(8365,"Wardog's Band"); s(8366,'Soul of Thamasa');
  s(8367,'Beastlord Horn'); s(8368,'Vampyr Fang'); s(8369,"Great Serpent's Fang");
  s(8370,"Death's-Head"); s(8371,'Ancient Bone'); s(8372,'Wyrm Bone'); s(8373,'Tyrant Bone');
  s(8374,'Mirror Scale'); s(8375,'Emperor Scale');
  // Rare metals 8376–8383
  s(8376,'Mythril'); s(8377,'Adamantite'); s(8378,'Scarletite'); s(8379,'Damascus Steel');
  s(8380,'Orichalcum'); s(8381,'Mystletainn'); s(8382,'Einherjarium'); s(8383,'Electrum');
  // Fins / eyes / organs 8384–8389
  s(8384,'Dorsal Fin'); s(8385,'Yensa Fin'); s(8386,'Ring Wyrm Liver');
  s(8387,'Eye of the Hawk'); s(8388,'Serpent Eye'); s(8389,'Ambrosia');
  // Liquids & Powders 8390–8398
  s(8390,'Foul Liquid'); s(8391,'Putrid Liquid'); s(8392,'Caramel'); s(8393,'Slime Oil');
  s(8394,'Unpurified Ether'); s(8395,'Demon Drink');
  s(8396,'Death Powder'); s(8397,'Soul Powder'); s(8398,'Zombie Powder');
  // Insects & Wings 8399–8406
  s(8399,'Snowfly'); s(8400,'Corpse Fly'); s(8401,'Bat Wing'); s(8402,'Wyvern Wing');
  s(8403,'Bomb Fragment'); s(8404,'Throat Wolf Blood'); s(8405,'Frogspawn'); s(8406,'Frog Oil');
  // Food & Consumable loot 8407–8421
  s(8407,'Behemoth Steak'); s(8408,'Gysahl Greens'); s(8409,'White Incense');
  s(8410,'Antarctic Wind'); s(8411,'Arctic Wind'); s(8412,'Wrath of the Gods');
  s(8413,'Charged Gizzard'); s(8414,'Lifewick'); s(8415,'Ketu Board');
  s(8416,'Magick Lamp'); s(8417,"Hell-Gate's Flame"); s(8418,'Sickle-Blade');
  s(8419,'Stardust'); s(8420,'Moondust'); s(8421,'Rainbow Egg');
  // Misc drops 8422–8427
  s(8422,'Four-leaf Clover'); s(8423,'Gimble Stalk'); s(8424,'Onion');
  s(8425,"Jack-o'-Lantern"); s(8426,'Tomato Stalk'); s(8427,"Demon's Sigh");
  // Special / endgame 8428–8437
  s(8428,'Omega Badge'); s(8429,'Empyreal Soul'); s(8430,'Serpentarius');
  s(8431,'Gemsteel'); s(8432,"Centurio Hero's Badge"); s(8433,"Horakhty's Flame");
  s(8434,'Phobos Glaze'); s(8435,'Deimos Clay'); s(8436,"Godslayer's Badge"); s(8437,"Lu Shang's Badge");
  // Fishing / Bazaar exclusive 8448–8461 (gap 8438–8447)
  s(8448,'Empty Bottle'); s(8449,'Common Fish'); s(8450,'Delicious Fish');
  s(8451,'Nebra Succulent'); s(8452,'Peach Tuft'); s(8453,'Green Tuft');
  s(8454,'Orange Tuft'); s(8455,'Brown Tuft'); s(8456,'White Tuft');
  s(8457,'Valeblossom Dew'); s(8458,'Semclam Shell'); s(8459,'Nebralim');
  s(8460,'Great Serpentskin'); s(8461,'Bhujerban Madhu');
  // Misc 8466–8471 (gap 8462–8465)
  s(8466,'Sandalwood Chop'); s(8467,'Pinewood Chop'); s(8468,'Small Package');
  s(8469,'Dewdrop Pebble'); s(8470,'Black Orb'); s(8471,'Jaya Stick');
  return a;
})();

// Magick bit index = ID - 12288 (stored in MAGICK_BIT_ARRAY, 12 bytes = 96 bits)
export const MAGICK_GROUPS = [
  { label: 'White Magick', items: [
    { bit:  0, name: 'Cure' },       { bit:  1, name: 'Blindna' },   { bit:  2, name: 'Vox' },
    { bit:  3, name: 'Poisona' },    { bit:  4, name: 'Cura' },      { bit:  5, name: 'Raise' },
    { bit:  6, name: 'Curaga' },     { bit:  7, name: 'Stona' },     { bit:  8, name: 'Regen' },
    { bit:  9, name: 'Cleanse' },    { bit: 10, name: 'Esuna' },     { bit: 11, name: 'Curaja' },
    { bit: 12, name: 'Dispel' },     { bit: 13, name: 'Dispelga' },  { bit: 14, name: 'Renew' },
    { bit: 15, name: 'Arise' },      { bit: 16, name: 'Esunaga' },   { bit: 17, name: 'Holy' },
    { bit: 51, name: 'Protect' },    { bit: 52, name: 'Shell' },     { bit: 53, name: 'Bravery' },
    { bit: 54, name: 'Faith' },      { bit: 55, name: 'Protectga' }, { bit: 56, name: 'Shellga' },
  ]},
  { label: 'Black Magick', items: [
    { bit: 18, name: 'Fire' },       { bit: 19, name: 'Thunder' },   { bit: 20, name: 'Blizzard' },
    { bit: 21, name: 'Water' },      { bit: 22, name: 'Aero' },      { bit: 23, name: 'Fira' },
    { bit: 24, name: 'Thundara' },   { bit: 25, name: 'Blizzara' },  { bit: 26, name: 'Bio' },
    { bit: 27, name: 'Aeroga' },     { bit: 28, name: 'Firaga' },    { bit: 29, name: 'Thundaga' },
    { bit: 30, name: 'Blizzaga' },   { bit: 31, name: 'Shock' },     { bit: 32, name: 'Scourge' },
    { bit: 33, name: 'Flare' },      { bit: 34, name: 'Ardor' },     { bit: 35, name: 'Scathe' },
  ]},
  { label: 'Time Magick', items: [
    { bit: 36, name: 'Haste' },      { bit: 37, name: 'Float' },     { bit: 38, name: 'Hastega' },
    { bit: 39, name: 'Slow' },       { bit: 40, name: 'Immobilize' },{ bit: 41, name: 'Disable' },
    { bit: 42, name: 'Bleed' },      { bit: 43, name: 'Break' },     { bit: 44, name: 'Stop' },
    { bit: 45, name: 'Slowga' },     { bit: 46, name: 'Countdown' }, { bit: 47, name: 'Reflect' },
    { bit: 48, name: 'Reflectga' },  { bit: 49, name: 'Balance' },   { bit: 50, name: 'Warp' },
  ]},
  { label: 'Green Magick', items: [
    { bit: 57, name: 'Blind' },      { bit: 58, name: 'Oil' },       { bit: 59, name: 'Poison' },
    { bit: 60, name: 'Silence' },    { bit: 61, name: 'Sleep' },     { bit: 62, name: 'Blindga' },
    { bit: 63, name: 'Toxify' },     { bit: 64, name: 'Silencega' }, { bit: 65, name: 'Sleepga' },
    { bit: 66, name: 'Reverse' },    { bit: 67, name: 'Berserk' },   { bit: 69, name: 'Confuse' },
    { bit: 70, name: 'Decoy' },      { bit: 71, name: 'Vanish' },    { bit: 72, name: 'Vanishga' },
  ]},
  { label: 'Arcane Magick', items: [
    { bit: 68, name: 'Death' },      { bit: 73, name: 'Drain' },     { bit: 74, name: 'Syphon' },
    { bit: 75, name: 'Bubble' },     { bit: 76, name: 'Dark' },      { bit: 77, name: 'Darkra' },
    { bit: 78, name: 'Darkga' },     { bit: 79, name: 'Gravity' },   { bit: 80, name: 'Graviga' },
  ]},
];

// Technick bit index = ID - 16384 (stored in TECH_BIT_ARRAY, 4 bytes = 32 bits)
export const TECHNICK_GROUP = { label: 'Technicks', items: [
  { bit:  0, name: 'First Aid' },      { bit:  1, name: 'Shades of Black' }, { bit:  2, name: 'Horology' },
  { bit:  3, name: 'Stamp' },          { bit:  4, name: 'Achilles' },        { bit:  5, name: 'Charge' },
  { bit:  6, name: 'Infuse' },         { bit:  7, name: 'Souleater' },       { bit:  8, name: 'Wither' },
  { bit:  9, name: 'Addle' },          { bit: 10, name: 'Bonecrusher' },     { bit: 11, name: 'Steal' },
  { bit: 12, name: 'Telekinesis' },    { bit: 13, name: 'Expose' },          { bit: 14, name: 'Shear' },
  { bit: 15, name: 'Charm' },          { bit: 16, name: 'Revive' },          { bit: 17, name: 'Sight Unseeing' },
  { bit: 18, name: 'Numerology' },     { bit: 19, name: 'Libra' },           { bit: 20, name: 'Poach' },
  { bit: 21, name: '1000 Needles' },   { bit: 22, name: 'Traveler' },        { bit: 23, name: 'Gil Toss' },
]};

// 96 entries matching CHAR_PRMNT_EFFECTS bits 0-95 exactly (from exe XML)
export const STATUS_EFFECTS = [
  // bits 0-31: Status immunities
  { name: 'Immune: KO',          comment: 'Stay alive even with HP 0.' },
  { name: 'Immune: Stone',       comment: 'Does not work.' },
  { name: 'Immune: Petrify',     comment: '' },
  { name: 'Immune: Stop',        comment: '' },
  { name: 'Immune: Sleep',       comment: '' },
  { name: 'Immune: Confuse',     comment: '' },
  { name: 'Immune: Doom',        comment: '' },
  { name: 'Immune: Blind',       comment: '' },
  { name: 'Immune: Poison',      comment: '' },
  { name: 'Immune: Silence',     comment: '' },
  { name: 'Immune: Sap',         comment: '' },
  { name: 'Immune: Oil',         comment: '' },
  { name: 'Immune: Reverse',     comment: '' },
  { name: 'Immune: Disable',     comment: '' },
  { name: 'Immune: Immobilize',  comment: '' },
  { name: 'Immune: Slow',        comment: '' },
  { name: 'Immune: Disease',     comment: '' },
  { name: 'Immune: Lure',        comment: '' },
  { name: 'Immune: Protect',     comment: '' },
  { name: 'Immune: Shell',       comment: '' },
  { name: 'Immune: Haste',       comment: '' },
  { name: 'Immune: Bravery',     comment: '' },
  { name: 'Immune: Faith',       comment: '' },
  { name: 'Immune: Reflect',     comment: '' },
  { name: 'Immune: Invisible',   comment: '' },
  { name: 'Immune: Regen',       comment: '' },
  { name: 'Immune: Float',       comment: '' },
  { name: 'Immune: Berserk',     comment: '' },
  { name: 'Immune: Bubble',      comment: '' },
  { name: 'Immune: HP Critical', comment: 'Does not work.' },
  { name: 'Immune: Libra',       comment: '' },
  { name: 'Immune: X-Zone(!)',   comment: '' },
  // bits 32-63: Active status effects
  { name: 'KO',         comment: '' },
  { name: 'Stone',      comment: '' },
  { name: 'Petrify',    comment: '' },
  { name: 'Stop',       comment: '' },
  { name: 'Sleep',      comment: '' },
  { name: 'Confuse',    comment: '' },
  { name: 'Doom',       comment: '' },
  { name: 'Blind',      comment: '' },
  { name: 'Poison',     comment: '' },
  { name: 'Silence',    comment: '' },
  { name: 'Sap',        comment: '' },
  { name: 'Oil',        comment: '' },
  { name: 'Reverse',    comment: '' },
  { name: 'Disable',    comment: '' },
  { name: 'Immobilize', comment: '' },
  { name: 'Slow',       comment: '' },
  { name: 'Disease',    comment: '' },
  { name: 'Lure',       comment: '' },
  { name: 'Protect',    comment: '' },
  { name: 'Shell',      comment: '' },
  { name: 'Haste',      comment: '' },
  { name: 'Bravery',    comment: '' },
  { name: 'Faith',      comment: '' },
  { name: 'Reflect',    comment: '' },
  { name: 'Invisible',  comment: '' },
  { name: 'Regen',      comment: '' },
  { name: 'Float',      comment: '' },
  { name: 'Berserk',    comment: '' },
  { name: 'Bubble',     comment: '' },
  { name: 'HP Critical', comment: '' },
  { name: 'Libra',      comment: '' },
  { name: 'X-Zone',     comment: '' },
  // bits 64-71: Elemental weakness
  { name: 'Weak: Fire',      comment: '' },
  { name: 'Weak: Lightning', comment: '' },
  { name: 'Weak: Ice',       comment: '' },
  { name: 'Weak: Earth',     comment: '' },
  { name: 'Weak: Water',     comment: '' },
  { name: 'Weak: Wind',      comment: '' },
  { name: 'Weak: Holy',      comment: '' },
  { name: 'Weak: Dark',      comment: '' },
  // bits 72-79: Elemental absorption
  { name: 'Absorb: Fire',      comment: '' },
  { name: 'Absorb: Lightning', comment: '' },
  { name: 'Absorb: Ice',       comment: '' },
  { name: 'Absorb: Earth',     comment: '' },
  { name: 'Absorb: Water',     comment: '' },
  { name: 'Absorb: Wind',      comment: '' },
  { name: 'Absorb: Holy',      comment: '' },
  { name: 'Absorb: Dark',      comment: '' },
  // bits 80-87: Elemental half damage
  { name: 'Half Damage: Fire',      comment: '' },
  { name: 'Half Damage: Lightning', comment: '' },
  { name: 'Half Damage: Ice',       comment: '' },
  { name: 'Half Damage: Earth',     comment: '' },
  { name: 'Half Damage: Water',     comment: '' },
  { name: 'Half Damage: Wind',      comment: '' },
  { name: 'Half Damage: Holy',      comment: '' },
  { name: 'Half Damage: Dark',      comment: '' },
  // bits 88-95: Elemental immunity
  { name: 'Immune: Fire',      comment: '' },
  { name: 'Immune: Lightning', comment: '' },
  { name: 'Immune: Ice',       comment: '' },
  { name: 'Immune: Earth',     comment: '' },
  { name: 'Immune: Water',     comment: '' },
  { name: 'Immune: Wind',      comment: '' },
  { name: 'Immune: Holy',      comment: '' },
  { name: 'Immune: Dark',      comment: '' },
];

// Sparse array: index = ID − 32768. Bit stored in MAP_BIT_ARRAY at that bit position.
export const MAPS = (() => {
  const a = []; const s = (id, n) => { a[id - 32768] = n; };
  s(32768,'Rabanastre');         s(32769,'Nalbina Fortress');    s(32770,'Bhujerba');
  s(32771,'Jahara');             s(32772,'Eruyt Village');        s(32773,'Mt Bur-Omisace');
  s(32774,'Archades');           s(32775,'Balfonheim Port');
  s(32776,'Dalmasca Estersand'); s(32777,'Dalmasca Westersand'); s(32778,'Giza Plains');
  s(32779,'Ogir-Yensa Sandsea'); s(32780,'Nam-Yensa Sandsea');   s(32781,'Mosphoran Highwaste');
  s(32782,'Salikawood');         s(32783,'Nabreus Deadlands');    s(32784,'Ozmone Plain');
  s(32785,'Golmore Jungle');     s(32786,'Feywood');              s(32787,'Paramina Rift');
  s(32788,'Phon Coast');         s(32789,'Tchita Uplands');       s(32790,'Cerobi Steppe');
  s(32791,'Ridorana Cataract');  s(32792,'Garamsythe Waterway'); s(32793,'Barheim Passage');
  s(32794,'Zertinan Caverns');   s(32795,'Lhusu Mines');          s(32796,'Tomb of Raithwall');
  s(32797,'Necrohol of Nabudis');s(32798,'Henne Mines');          s(32799,'Giruvegan');
  s(32800,'Stilshrine of Miriam');s(32801,'Sochen Cave Palace'); s(32802,'Draklor Laboratories');
  // 32803 unassigned
  s(32804,'Leviathan');          s(32805,'Bahamut');              s(32806,'Royal Palace of Rabanastre');
  // Candles (bits 39–43)
  s(32807,'Garamsythe Candle');  s(32808,'Barheim Candle');       s(32809,'Lhusu Candle');
  s(32810,'Henne Candle');       s(32811,'Feywood Candle');
  // Extra maps (bits 44–47)
  s(32812,'Nalbina Dungeons');   s(32813,'Pharos: First Ascent'); s(32814,'Pharos: Second Ascent');
  s(32815,'Pharos: Third Ascent');
  return a;
})();

// Sparse array: index = ID − 32864. Bit stored in KEYITEM_BIT_ARRAY at that bit position.
export const KEY_ITEMS = (() => {
  const a = []; const s = (id, n) => { a[id - 32864] = n; };
  // Bottles (bits 0–4)
  s(32864,'Blue Bottle');        s(32865,'Green Bottle');        s(32866,'Red Bottle');
  s(32867,'Yellow Bottle');      s(32868,'Black Bottle');
  // Monographs (bits 5–11)
  s(32869,"Sage's Monograph");   s(32870,"Hunter's Monograph");  s(32871,"Knight's Monograph");
  s(32872,"Dragoon's Monograph");s(32873,"Mage's Monograph");    s(32874,"Warmage's Monograph");
  s(32875,"Scholar's Monograph");
  // Misc (bit 12)
  s(32876,'Canopic Jar');
  // Keys / Medallions (bits 30–51)
  s(32894,'Site 3 Key');         s(32895,'Site 11 Key');
  s(32897,'Medallion of Bravery');s(32898,'Medallion of Might'); s(32899,'Medallion of Love');
  s(32901,'Stone of the Condemner');s(32915,'Barheim Key');
  s(32943,'Sluice Gate Key');    s(32949,'Ageworn Key');         s(32950,'Soul Ward Key');
  // Messages (bits 68–72)
  s(32932,'Wanly-limned Message');s(32933,'Green-hued Message'); s(32934,'Vermillion Message');
  s(32935,'Auric Message');      s(32936,'Onyx Message');
  // Trophies (bits 88–118)
  s(32952,'Shelled Trophy');     s(32953,'Fur-scaled Trophy');   s(32954,'Bony Trophy');
  s(32955,'Fanged Trophy');      s(32956,'Hide-covered Trophy'); s(32957,'Maned Trophy');
  s(32958,'Fell Trophy');        s(32959,'Accursed Trophy');     s(32960,'Beaked Trophy');
  s(32961,'Maverick Trophy');    s(32962,'Soulless Trophy');     s(32963,'Leathern Trophy');
  s(32964,'Sickle Trophy');      s(32965,'Vengeful Trophy');     s(32966,'Gravesoil Trophy');
  s(32967,'Metallic Trophy');    s(32968,'Slimy Trophy');        s(32969,'Scythe Trophy');
  s(32970,'Feathered Trophy');   s(32971,'Skull Trophy');        s(32972,'Mind Trophy');
  s(32973,'Eternal Trophy');     s(32974,'Clawed Trophy');       s(32975,'Odiferous Trophy');
  s(32976,'Whiskered Trophy');   s(32977,'Frigid Trophy');       s(32978,'Ensanguined Trophy');
  s(32979,'Cruel Trophy');       s(32980,'Adamantine Trophy');   s(32981,'Reptilian Trophy');
  s(32982,'Vile Trophy');
  return a;
})();

export const BAZAAR_GOODS = [
  {name:'Antidote Set',             items:'Antidote x 3'},
  {name:'Unassuming Surcoat',       items:'Chromed Leathers x 1'},
  {name:'Gilt Shield',              items:'Buckler x 1'},
  {name:'Tail of the Phoenix',      items:'Phoenix Down x 2'},
  {name:'First-aid Kit',            items:'Phoenix Down x 2; Potion x 2'},
  {name:'Assorted Leathers',        items:'Leather Breastplate x 1; Leather Headgear x 1'},
  {name:'Bow & Bodkin',             items:'Parallel Arrows x 1; Shortbow x 1'},
  {name:'Eye Drop Set',             items:'Eye Drops x 3'},
  {name:"Marksman's Delight",       items:'Silent Shot x 1; Capella x 1'},
  {name:'Light Spear',              items:'Javelin x 1'},
  {name:'Iron-forged Blade',        items:'Iron Sword x 1'},
  {name:'Tinctures & Tonics',       items:'Potion x 5; Handkerchief x 3; Gold Needle x 3'},
  {name:'Arrows Alight',            items:'Fiery Arrows x 1; Longbow x 1'},
  {name:'Rain of Tears',            items:'Aqua Shot x 1; Vega x 1'},
  {name:'Wooden Pole',              items:'Cypress Pole x 1'},
  {name:'Eye Openers',              items:'Phoenix Down x 5; Alarm Clock x 5'},
  {name:'Crimson Blade',            items:'Blood Sword A x 1'},
  {name:"Traveler's Garb",          items:"Feathered Cap x 1; Traveler's Vestment x 1"},
  {name:'Golden Garb',              items:'Golden Helm x 1; Golden Armor x 1; Golden Shield x 1'},
  {name:'Matching Reds',            items:'Red Cap x 1; Brigandine x 1'},
  {name:'Smelling Salts, &c.',      items:'Hi-Potion x 4; Smelling Salts x 2'},
  {name:'Burning Blade',            items:'Flametongue x 1'},
  {name:'Sipping Wine',             items:"Bacchus's Wine x 3"},
  {name:'Hollow-shaft Arrows',      items:'Bamboo Arrows x 1; Loxley Bow x 1'},
  {name:'Burnished Protectives',    items:'Burgonet x 1; Shielded Armor x 1; Ice Shield x 1'},
  {name:'Burning Fangs',            items:'Red Fang x 5'},
  {name:'Alluring Finery',          items:"Lamia's Tiara x 1; Enchanter's Habit x 1"},
  {name:"Monk's Garb",              items:'Headband x 1; Jujitsu Gi x 1'},
  {name:"Ranger's Crossbow",        items:'Long Bolts x 1; Crossbow x 1'},
  {name:'Iron-forged Pole',         items:'Iron Pole x 1'},
  {name:'Triage Kit',               items:'Phoenix Down x 12; Hi-Potion x 3'},
  {name:'Magick Shards',            items:'Water Mote x 5'},
  {name:'Ninja Garb',               items:'Black Cowl x 1; Black Garb x 1'},
  {name:'Light & Sturdy Garb',      items:'Adamant Hat x 1; Adamant Vest x 1'},
  {name:"Huntsman's Crossbow",      items:'Stone Bolts x 1; Recurve Crossbow x 1'},
  {name:'Jag-tooth Ninja Sword',    items:'Kagenui x 1'},
  {name:'Survival Set',             items:'Antidote x 12; Eye Drops x 12; Echo Herbs x 12'},
  {name:"Soul of the Fire-bird",    items:'Phoenix Down x 25'},
  {name:'Emboldening Arms',         items:'Chakra Band x 1; Power Vest x 1'},
  {name:'Platinum Gear',            items:'Platinum Helm x 1; Platinum Armor x 1; Platinum Shield x 1'},
  {name:'Noisome Incendiaries',     items:'Poison Bombs x 1; Fumarole x 1'},
  {name:'War Axe',                  items:'Francisca x 1'},
  {name:'Warped Blade',             items:'Diamond Sword x 1'},
  {name:'Forked Spear',             items:'Trident x 1'},
  {name:'Mudslinger',               items:'Mud Shot x 1; Aldebaran Y x 1'},
  {name:'Oil-soaked Incendiaries',  items:'Oil Bombs x 1; Tumulus x 1'},
  {name:'Blindflight Quarrels',     items:'Black Bolts x 1; Hunting Crossbow x 1'},
  {name:'Phials & Philtres',        items:'Vaccine x 8; Smelling Salts x 16'},
  {name:'Potion Crate',             items:'Potion x 30; Hi-Potion x 20; X-Potion x 10'},
  {name:'Gigas Gear',               items:'Gigas Hat x 1; Gigas Chestplate x 1'},
  {name:'Armor-piercing Shot',      items:'Windslicer Shot x 1; Spica x 1'},
  {name:'Permafrost Bow & Quiver',  items:'Icecloud Arrows x 1; Perseus Bow x 1'},
  {name:'Befuddling Incendiaries',  items:'Chaos Bombs x 1; Caldera x 1'},
  {name:'Mystic Staff',             items:'Cloud Staff x 1'},
  {name:'Elegant Pole',             items:'Ivory Pole x 1'},
  {name:'Phoenix Flight',           items:'Phoenix Down x 50'},
  {name:'Black Vestments',          items:'Black Mask x 1; Black Robes x 1'},
  {name:'White Vestments',          items:'White Mask x 1; White Robes x 1'},
  {name:"Nature's Armory",          items:'Crown of Laurels x 1; Rubber Suit x 1'},
  {name:'Forbidding Shield',        items:'Demon Shield x 1'},
  {name:'Sturdy Battle Gear',       items:'Maximillian x 1'},
  {name:'Magepower Helm',           items:'Magepower Shishak x 1'},
  {name:"Scout's Crossbow",         items:'Time Bolts x 1; Penetrator Crossbow x 1'},
  {name:'Water-drop Munitions',     items:'Water Bombs x 1'},
  {name:"Samurai's Katana",         items:'Ame-no-Murakumo x 1'},
  {name:'Double-bladed Knife',      items:'Zwill Crossblade x 1'},
  {name:'The Leering Blade',        items:'Deathbringer x 1'},
  {name:'Attenuated Greatsword',    items:'Save the Queen x 1'},
  {name:'Memories of Yore',         items:'Pebble x 99'},
  {name:'Devastating Incendiaries', items:'Castellanos x 1'},
  {name:'Darksteel Blade',          items:'Stoneblade x 1'},
  {name:'Arrows of the Moon Goddess',items:'Artemis Arrows x 1'},
  {name:'Serpent Blade',            items:'Orochi N x 1'},
  {name:'Well-forged Blade',        items:'Durandal A x 1'},
  {name:'Comfy Headgear',           items:'Cat-ear Hood x 1'},
  {name:'Stone Shot',               items:'Stone Shot x 1'},
  {name:'The Scorpion',             items:'Scorpion Tail F x 1'},
  {name:'Silver Bow',               items:'Sagittarius A x 1'},
  {name:'Piercing Bolts',           items:'Grand Bolts x 1'},
  {name:'Cursed Necklace',          items:'Nihopalaoa x 1'},
  {name:'Whisker of the Beast',     items:'Whale Whisker N x 1'},
  {name:'Late-model Rifle',         items:'Arcturus x 1'},
  {name:'Ultimate Blade',           items:'Ultima Blade x 1'},
  {name:'Bow of the Moon Goddess',  items:'Artemis Bow x 1'},
  {name:'Brilliant Shield',         items:'Venetian Shield x 1'},
  {name:'Engraved Spear',           items:'Gungnir x 1'},
  {name:'Golden Battle Axe',        items:'Golden Axe x 1'},
  {name:'Flask of Oily Liquid',     items:'Ether x 1'},
  {name:'Flask of Viscous Liquid',  items:'Hi-Ether x 1'},
  {name:"Saint's Draught",          items:'Elixir x 1'},
  {name:'Esoteric Draught',         items:'Megalixir x 1'},
  {name:'Life Crystal',             items:'High Arcana x 1'},
  {name:'Jewel of the Serpent',     items:'Serpentarius x 1'},
  {name:'Jewel of Creation',        items:'Empyreal Soul x 1'},
  {name:'Matchless Metal',          items:'Gemsteel x 1'},
  {name:'Master-crafted Blade',     items:'Masamune I x 1'},
  {name:'The Sunflower',            items:'Tournesol x 1'},
  {name:'Dragon Crest',             items:'Wyrmhero Blade x 1'},
  {name:'Mysterious Substance',     items:'Dark Energy x 1'},
  {name:'Forgotten Grimoire',       items:"Hunter's Monograph"},
  {name:'Forgotten Grimoire',       items:"Knight's Monograph"},
  {name:'Forgotten Grimoire',       items:"Dragoon's Monograph"},
  {name:'Forgotten Grimoire',       items:"Sage's Monograph"},
  {name:'Magick Shard',             items:'Holy Mote x 1'},
  {name:'Magick Shard',             items:'Scathe Mote x 1'},
  {name:'Potion Pack',              items:'Potion x 2'},
  {name:'Hi-Potion Pack',           items:'Hi-Potion x 10'},
  {name:'Chronos Tear Pack',        items:'Chronos Tear x 10'},
  {name:"Fire-bird's Whisper",      items:'Phoenix Down x 10'},
  {name:'Vaccine Pack',             items:'Vaccine x 10'},
  {name:'X-Potion Pack',            items:'X-Potion x 10'},
  {name:'Shell-worked Collar',      items:'Turtleshell Choker x 1'},
  {name:'Ninja Footgear',           items:'Gillie Boots x 1'},
  {name:"Brawler's Fetish",         items:'Amber Armlet x 1'},
  {name:'Blush of Light',           items:'Firefly x 1'},
  {name:'Shoes of the Dead',        items:'Quasimodo Boots x 1'},
  {name:'Back Harness',             items:'Battle Harness x 1'},
  {name:'Large Gloves',             items:'Blazer Gloves x 1'},
  {name:'Chain-link Belt',          items:'Bubble Belt x 1'},
  {name:'Wind Walkers',             items:'Hermes Sandals x 1'},
  {name:'Wing Cord',                items:'Pheasant Netsuke x 1'},
  {name:'Gilt Phylactery',          items:'Golden Amulet x 1'},
  {name:'Exquisite Ring',           items:'Opal Ring x 1'},
  {name:'Feathered Boots',          items:'Winged Boots x 1'},
  {name:'Forgotten Grimoire',       items:"Mage's Monograph"},
  {name:'Forgotten Grimoire',       items:"Warmage's Monograph"},
  {name:'Forgotten Grimoire',       items:"Scholar's Monograph"},
  {name:'Morbid Urn',               items:'Canopic Jar'},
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

export const GAMBIT_CONDITIONS = [
  { id: 0xFFFF, name: '(empty)' },
  // Foe
  { id: 24576, name: "Foe: party leader's target" },
  { id: 24577, name: 'Foe: nearest visible' },
  { id: 24578, name: 'Foe: any' },
  { id: 24579, name: 'Foe: targeting leader' },
  { id: 24580, name: 'Foe: targeting self' },
  { id: 24581, name: 'Foe: targeting ally' },
  { id: 24582, name: 'Foe: furthest' },
  { id: 24583, name: 'Foe: nearest' },
  { id: 24584, name: 'Foe: highest HP' },
  { id: 24585, name: 'Foe: lowest HP' },
  { id: 24586, name: 'Foe: highest max HP' },
  { id: 24587, name: 'Foe: lowest max HP' },
  { id: 24588, name: 'Foe: highest MP' },
  { id: 24589, name: 'Foe: lowest MP' },
  { id: 24590, name: 'Foe: highest max MP' },
  { id: 24591, name: 'Foe: lowest max MP' },
  { id: 24592, name: 'Foe: highest level' },
  { id: 24593, name: 'Foe: lowest level' },
  { id: 24594, name: 'Foe: highest strength' },
  { id: 24595, name: 'Foe: lowest strength' },
  { id: 24596, name: 'Foe: highest magick power' },
  { id: 24597, name: 'Foe: lowest magick power' },
  { id: 24598, name: 'Foe: highest speed' },
  { id: 24599, name: 'Foe: lowest speed' },
  { id: 24600, name: 'Foe: highest defence' },
  { id: 24601, name: 'Foe: highest magick resist' },
  { id: 24602, name: 'Foe: HP >= 100,000' },
  { id: 24603, name: 'Foe: HP >= 50,000' },
  { id: 24604, name: 'Foe: HP >= 10,000' },
  { id: 24605, name: 'Foe: HP >= 5,000' },
  { id: 24606, name: 'Foe: HP >= 3,000' },
  { id: 24607, name: 'Foe: HP >= 2,000' },
  { id: 24608, name: 'Foe: HP >= 1,000' },
  { id: 24609, name: 'Foe: HP >= 500' },
  { id: 24610, name: 'Foe: HP < 100,000' },
  { id: 24611, name: 'Foe: HP < 50,000' },
  { id: 24612, name: 'Foe: HP < 10,000' },
  { id: 24613, name: 'Foe: HP < 5,000' },
  { id: 24614, name: 'Foe: HP < 3,000' },
  { id: 24615, name: 'Foe: HP < 2,000' },
  { id: 24616, name: 'Foe: HP < 1,000' },
  { id: 24617, name: 'Foe: HP < 500' },
  { id: 24618, name: 'Foe: HP = 100%' },
  { id: 24619, name: 'Foe: HP >= 70%' },
  { id: 24620, name: 'Foe: HP >= 50%' },
  { id: 24621, name: 'Foe: HP >= 30%' },
  { id: 24823, name: 'Foe: HP >= 90%' },
  { id: 24824, name: 'Foe: HP >= 10%' },
  { id: 24825, name: 'Foe: HP < 90%' },
  { id: 24826, name: 'Foe: HP < 70%' },
  { id: 24827, name: 'Foe: HP < 50%' },
  { id: 24828, name: 'Foe: HP < 30%' },
  { id: 24829, name: 'Foe: HP < 10%' },
  { id: 24622, name: 'Foe: status = Petrify' },
  { id: 24623, name: 'Foe: status = Stop' },
  { id: 24624, name: 'Foe: status = Sleep' },
  { id: 24625, name: 'Foe: status = Confuse' },
  { id: 24626, name: 'Foe: status = Doom' },
  { id: 24627, name: 'Foe: status = Blind' },
  { id: 24628, name: 'Foe: status = Poison' },
  { id: 24629, name: 'Foe: status = Silence' },
  { id: 24630, name: 'Foe: status = Sap' },
  { id: 24631, name: 'Foe: status = Oil' },
  { id: 24632, name: 'Foe: status = Reverse' },
  { id: 24633, name: 'Foe: status = Disable' },
  { id: 24634, name: 'Foe: status = Immobilize' },
  { id: 24635, name: 'Foe: status = Slow' },
  { id: 24636, name: 'Foe: status = Disease' },
  { id: 24637, name: 'Foe: status = Protect' },
  { id: 24638, name: 'Foe: status = Shell' },
  { id: 24639, name: 'Foe: status = Haste' },
  { id: 24640, name: 'Foe: status = Bravery' },
  { id: 24641, name: 'Foe: status = Faith' },
  { id: 24642, name: 'Foe: status = Reflect' },
  { id: 24644, name: 'Foe: status = Regen' },
  { id: 24646, name: 'Foe: status = Berserk' },
  { id: 24648, name: 'Foe: status = HP Critical' },
  { id: 24649, name: 'Foe: fire-weak' },
  { id: 24650, name: 'Foe: lightning-weak' },
  { id: 24651, name: 'Foe: ice-weak' },
  { id: 24652, name: 'Foe: earth-weak' },
  { id: 24653, name: 'Foe: water-weak' },
  { id: 24654, name: 'Foe: wind-weak' },
  { id: 24655, name: 'Foe: holy-weak' },
  { id: 24656, name: 'Foe: dark-weak' },
  { id: 24657, name: 'Foe: fire-vulnerable' },
  { id: 24658, name: 'Foe: lightning-vulnerable' },
  { id: 24659, name: 'Foe: ice-vulnerable' },
  { id: 24660, name: 'Foe: earth-vulnerable' },
  { id: 24661, name: 'Foe: water-vulnerable' },
  { id: 24662, name: 'Foe: wind-vulnerable' },
  { id: 24663, name: 'Foe: holy-vulnerable' },
  { id: 24664, name: 'Foe: dark-vulnerable' },
  { id: 24665, name: 'Foe: undead' },
  { id: 24666, name: 'Foe: flying' },
  { id: 24647, name: 'Foe: Distributed Attack' },
  { id: 24830, name: 'Foe: Concentrated Attack' },
  { id: 24831, name: 'Foe: Daring Attack' },
  { id: 24668, name: 'Foe: character HP = 100%' },
  { id: 24669, name: 'Foe: item AMT >= 10' },
  { id: 24670, name: 'Foe: character status = Blind' },
  { id: 24671, name: 'Foe: character status = Silence' },
  { id: 24672, name: 'Foe: character status = Bravery' },
  { id: 24673, name: 'Foe: character status = Faith' },
  { id: 24674, name: 'Foe: character status = HP Critical' },
  { id: 24675, name: 'Foe: character MP >= 90%' },
  { id: 24676, name: 'Foe: character MP >= 70%' },
  { id: 24677, name: 'Foe: character MP >= 50%' },
  { id: 24678, name: 'Foe: character MP >= 30%' },
  { id: 24679, name: 'Foe: character MP >= 10%' },
  { id: 24680, name: 'Foe: character MP < 90%' },
  { id: 24681, name: 'Foe: character MP < 70%' },
  { id: 24682, name: 'Foe: character MP < 50%' },
  { id: 24683, name: 'Foe: character MP < 30%' },
  { id: 24684, name: 'Foe: character MP < 10%' },
  { id: 24685, name: 'Foe: character HP >= 90%' },
  { id: 24686, name: 'Foe: character HP >= 70%' },
  { id: 24687, name: 'Foe: character HP >= 50%' },
  { id: 24688, name: 'Foe: character HP >= 30%' },
  { id: 24689, name: 'Foe: character HP >= 10%' },
  { id: 24690, name: 'Foe: character HP < 90%' },
  { id: 24691, name: 'Foe: character HP < 70%' },
  { id: 24692, name: 'Foe: character HP < 50%' },
  { id: 24693, name: 'Foe: character HP < 30%' },
  { id: 24694, name: 'Foe: character HP < 10%' },
  { id: 24802, name: 'Foe: targeting Vaan' },
  { id: 24803, name: 'Foe: targeting Ashe' },
  { id: 24804, name: 'Foe: targeting Fran' },
  { id: 24805, name: 'Foe: targeting Balthier' },
  { id: 24806, name: 'Foe: targeting Basch' },
  { id: 24807, name: 'Foe: targeting Penelo' },
  { id: 24816, name: 'Foe: count >= 2' },
  { id: 24817, name: 'Foe: count >= 3' },
  { id: 24818, name: 'Foe: count >= 4' },
  { id: 24819, name: 'Foe: count >= 5' },
  { id: 24820, name: 'Foe: ally count >= 2' },
  { id: 24821, name: 'Foe: ally count >= 3' },
  // Self
  { id: 24695, name: 'Self' },
  { id: 24696, name: 'Self: HP < 100%' },
  { id: 24697, name: 'Self: HP < 90%' },
  { id: 24698, name: 'Self: HP < 80%' },
  { id: 24699, name: 'Self: HP < 70%' },
  { id: 24700, name: 'Self: HP < 60%' },
  { id: 24701, name: 'Self: HP < 50%' },
  { id: 24702, name: 'Self: HP < 40%' },
  { id: 24703, name: 'Self: HP < 30%' },
  { id: 24704, name: 'Self: HP < 20%' },
  { id: 24705, name: 'Self: HP < 10%' },
  { id: 24706, name: 'Self: MP < 100%' },
  { id: 24707, name: 'Self: MP < 90%' },
  { id: 24708, name: 'Self: MP < 80%' },
  { id: 24709, name: 'Self: MP < 70%' },
  { id: 24710, name: 'Self: MP < 60%' },
  { id: 24711, name: 'Self: MP < 50%' },
  { id: 24712, name: 'Self: MP < 40%' },
  { id: 24713, name: 'Self: MP < 30%' },
  { id: 24714, name: 'Self: MP < 20%' },
  { id: 24715, name: 'Self: MP < 10%' },
  { id: 24716, name: 'Self: status = Petrify' },
  { id: 24717, name: 'Self: status = Doom' },
  { id: 24718, name: 'Self: status = Blind' },
  { id: 24719, name: 'Self: status = Poison' },
  { id: 24720, name: 'Self: status = Silence' },
  { id: 24721, name: 'Self: status = Sap' },
  { id: 24722, name: 'Self: status = Oil' },
  { id: 24723, name: 'Self: status = Reverse' },
  { id: 24724, name: 'Self: status = Immobilize' },
  { id: 24725, name: 'Self: status = Slow' },
  { id: 24726, name: 'Self: status = Disease' },
  { id: 24727, name: 'Self: status = Lure' },
  { id: 24728, name: 'Self: status = Protect' },
  { id: 24729, name: 'Self: status = Shell' },
  { id: 24730, name: 'Self: status = Haste' },
  { id: 24731, name: 'Self: status = Bravery' },
  { id: 24732, name: 'Self: status = Faith' },
  { id: 24733, name: 'Self: status = Reflect' },
  { id: 24734, name: 'Self: status = Invisible' },
  { id: 24735, name: 'Self: status = Regen' },
  { id: 24736, name: 'Self: status = Float' },
  { id: 24737, name: 'Self: status = Bubble' },
  { id: 24738, name: 'Self: status = HP Critical' },
  { id: 24643, name: 'Self: foe targeting ally' },
  { id: 24645, name: 'Self: targeted by foe' },
  { id: 24808, name: 'Self: foe count >= 2' },
  { id: 24809, name: 'Self: foe count >= 3' },
  { id: 24810, name: 'Self: foe count >= 4' },
  { id: 24811, name: 'Self: foe count >= 5' },
  { id: 24822, name: 'Self: item AMT >= 10' },
  // Ally
  { id: 24739, name: 'Ally: any' },
  { id: 24740, name: 'Ally: party leader' },
  { id: 24741, name: 'Ally: Vaan' },
  { id: 24742, name: 'Ally: Ashe' },
  { id: 24743, name: 'Ally: Fran' },
  { id: 24744, name: 'Ally: Balthier' },
  { id: 24745, name: 'Ally: Basch' },
  { id: 24746, name: 'Ally: Penelo' },
  { id: 24747, name: 'Ally: Guest' },
  { id: 24748, name: 'Ally: lowest HP' },
  { id: 24749, name: 'Ally: strongest weapon' },
  { id: 24750, name: 'Ally: lowest defence' },
  { id: 24751, name: 'Ally: lowest magick resist' },
  { id: 24752, name: 'Ally: HP < 100%' },
  { id: 24753, name: 'Ally: HP < 90%' },
  { id: 24754, name: 'Ally: HP < 80%' },
  { id: 24755, name: 'Ally: HP < 70%' },
  { id: 24756, name: 'Ally: HP < 60%' },
  { id: 24757, name: 'Ally: HP < 50%' },
  { id: 24758, name: 'Ally: HP < 40%' },
  { id: 24759, name: 'Ally: HP < 30%' },
  { id: 24760, name: 'Ally: HP < 20%' },
  { id: 24761, name: 'Ally: HP < 10%' },
  { id: 24762, name: 'Ally: MP < 100%' },
  { id: 24763, name: 'Ally: MP < 90%' },
  { id: 24764, name: 'Ally: MP < 80%' },
  { id: 24765, name: 'Ally: MP < 70%' },
  { id: 24766, name: 'Ally: MP < 60%' },
  { id: 24767, name: 'Ally: MP < 50%' },
  { id: 24768, name: 'Ally: MP < 40%' },
  { id: 24769, name: 'Ally: MP < 30%' },
  { id: 24770, name: 'Ally: MP < 20%' },
  { id: 24771, name: 'Ally: MP < 10%' },
  { id: 24772, name: 'Ally: status = KO' },
  { id: 24773, name: 'Ally: status = Stone' },
  { id: 24774, name: 'Ally: status = Petrify' },
  { id: 24775, name: 'Ally: status = Stop' },
  { id: 24776, name: 'Ally: status = Sleep' },
  { id: 24777, name: 'Ally: status = Confuse' },
  { id: 24778, name: 'Ally: status = Doom' },
  { id: 24779, name: 'Ally: status = Blind' },
  { id: 24780, name: 'Ally: status = Poison' },
  { id: 24781, name: 'Ally: status = Silence' },
  { id: 24782, name: 'Ally: status = Sap' },
  { id: 24783, name: 'Ally: status = Oil' },
  { id: 24784, name: 'Ally: status = Reverse' },
  { id: 24785, name: 'Ally: status = Disable' },
  { id: 24786, name: 'Ally: status = Immobilize' },
  { id: 24787, name: 'Ally: status = Slow' },
  { id: 24788, name: 'Ally: status = Disease' },
  { id: 24789, name: 'Ally: status = Lure' },
  { id: 24790, name: 'Ally: status = Protect' },
  { id: 24791, name: 'Ally: status = Shell' },
  { id: 24792, name: 'Ally: status = Haste' },
  { id: 24793, name: 'Ally: status = Bravery' },
  { id: 24794, name: 'Ally: status = Faith' },
  { id: 24795, name: 'Ally: status = Reflect' },
  { id: 24796, name: 'Ally: status = Invisible' },
  { id: 24797, name: 'Ally: status = Regen' },
  { id: 24798, name: 'Ally: status = Float' },
  { id: 24799, name: 'Ally: status = Berserk' },
  { id: 24800, name: 'Ally: status = Bubble' },
  { id: 24801, name: 'Ally: status = HP Critical' },
  { id: 24667, name: 'Ally: item AMT >= 10' },
  { id: 24812, name: 'Ally: foe count >= 2' },
  { id: 24813, name: 'Ally: foe count >= 3' },
  { id: 24814, name: 'Ally: foe count >= 4' },
  { id: 24815, name: 'Ally: foe count >= 5' },
];

export const GAMBIT_ACTIONS = [
  { id: 0xFFFF, name: '(empty)' },
  // Misc
  { id: 150, name: 'Attack' },
  { id: 146, name: 'Do nothing.' },
  { id: 275, name: 'Dismiss' },
  // White Magicks
  { id: 0,  name: 'Cure' },
  { id: 1,  name: 'Blindna' },
  { id: 2,  name: 'Vox' },
  { id: 3,  name: 'Poisona' },
  { id: 4,  name: 'Cura' },
  { id: 5,  name: 'Raise' },
  { id: 6,  name: 'Curaga' },
  { id: 7,  name: 'Stona' },
  { id: 8,  name: 'Regen' },
  { id: 9,  name: 'Cleanse' },
  { id: 10, name: 'Esuna' },
  { id: 11, name: 'Curaja' },
  { id: 12, name: 'Dispel' },
  { id: 13, name: 'Dispelga' },
  { id: 14, name: 'Renew' },
  { id: 15, name: 'Arise' },
  { id: 16, name: 'Esunaga' },
  { id: 17, name: 'Holy' },
  { id: 51, name: 'Protect' },
  { id: 52, name: 'Shell' },
  { id: 53, name: 'Bravery' },
  { id: 54, name: 'Faith' },
  { id: 55, name: 'Protectga' },
  { id: 56, name: 'Shellga' },
  { id: 69, name: 'Confuse' },
  // Black Magicks
  { id: 18, name: 'Fire' },
  { id: 19, name: 'Thunder' },
  { id: 20, name: 'Blizzard' },
  { id: 21, name: 'Water' },
  { id: 22, name: 'Aero' },
  { id: 23, name: 'Fira' },
  { id: 24, name: 'Thundara' },
  { id: 25, name: 'Blizzara' },
  { id: 26, name: 'Bio' },
  { id: 27, name: 'Aeroga' },
  { id: 28, name: 'Firaga' },
  { id: 29, name: 'Thundaga' },
  { id: 30, name: 'Blizzaga' },
  { id: 31, name: 'Shock' },
  { id: 32, name: 'Scourge' },
  { id: 33, name: 'Flare' },
  { id: 35, name: 'Scathe' },
  { id: 57, name: 'Blind' },
  { id: 59, name: 'Poison' },
  { id: 60, name: 'Silence' },
  { id: 61, name: 'Sleep' },
  { id: 62, name: 'Blindga' },
  { id: 63, name: 'Toxify' },
  { id: 64, name: 'Silencega' },
  { id: 65, name: 'Sleepga' },
  // Time Magicks
  { id: 36, name: 'Haste' },
  { id: 37, name: 'Float' },
  { id: 38, name: 'Hastega' },
  { id: 39, name: 'Slow' },
  { id: 40, name: 'Immobilize' },
  { id: 41, name: 'Disable' },
  { id: 42, name: 'Bleed' },
  { id: 43, name: 'Break' },
  { id: 44, name: 'Stop' },
  { id: 45, name: 'Slowga' },
  { id: 46, name: 'Countdown' },
  { id: 47, name: 'Reflect' },
  { id: 48, name: 'Reflectga' },
  { id: 49, name: 'Balance' },
  { id: 50, name: 'Warp' },
  { id: 67, name: 'Berserk' },
  { id: 71, name: 'Vanish' },
  { id: 72, name: 'Vanishga' },
  { id: 79, name: 'Gravity' },
  { id: 80, name: 'Graviga' },
  // Green Magicks
  { id: 58, name: 'Oil' },
  { id: 66, name: 'Reverse' },
  { id: 70, name: 'Decoy' },
  { id: 73, name: 'Drain' },
  { id: 74, name: 'Syphon' },
  { id: 75, name: 'Bubble' },
  // Arcane Magicks
  { id: 34, name: 'Ardor' },
  { id: 68, name: 'Death' },
  { id: 76, name: 'Dark' },
  { id: 77, name: 'Darkra' },
  { id: 78, name: 'Darkga' },
  // Technicks
  { id: 158, name: 'First Aid' },
  { id: 159, name: 'Shades of Black' },
  { id: 160, name: 'Horology' },
  { id: 161, name: 'Stamp' },
  { id: 162, name: 'Achilles' },
  { id: 163, name: 'Charge' },
  { id: 164, name: 'Infuse' },
  { id: 165, name: 'Souleater' },
  { id: 166, name: 'Wither' },
  { id: 167, name: 'Addle' },
  { id: 168, name: 'Bonecrusher' },
  { id: 169, name: 'Steal' },
  { id: 170, name: 'Telekinesis' },
  { id: 171, name: 'Expose' },
  { id: 172, name: 'Shear' },
  { id: 173, name: 'Charm' },
  { id: 174, name: 'Revive' },
  { id: 175, name: 'Sight Unseeing' },
  { id: 176, name: 'Numerology' },
  { id: 177, name: 'Libra' },
  { id: 178, name: 'Poach' },
  { id: 179, name: '1000 Needles' },
  { id: 180, name: 'Traveler' },
  { id: 181, name: 'Gil Toss' },
  // Items
  { id: 82,  name: 'Item: Potion' },
  { id: 83,  name: 'Item: Hi-Potion' },
  { id: 84,  name: 'Item: X-Potion' },
  { id: 85,  name: 'Item: Ether' },
  { id: 86,  name: 'Item: Hi-Ether' },
  { id: 87,  name: 'Item: Elixir' },
  { id: 88,  name: 'Item: Phoenix Down' },
  { id: 89,  name: 'Item: Gold Needle' },
  { id: 90,  name: 'Item: Echo Herbs' },
  { id: 91,  name: 'Item: Antidote' },
  { id: 92,  name: 'Item: Eye Drops' },
  { id: 93,  name: 'Item: Alarm Clock' },
  { id: 94,  name: 'Item: Handkerchief' },
  { id: 95,  name: 'Item: Chronos Tear' },
  { id: 96,  name: 'Item: Smelling Salts' },
  { id: 97,  name: 'Item: Vaccine' },
  { id: 98,  name: 'Item: Remedy' },
  { id: 99,  name: 'Item: Red Fang' },
  { id: 100, name: 'Item: Blue Fang' },
  { id: 101, name: 'Item: White Fang' },
  { id: 102, name: "Item: Bacchus's Wine" },
  { id: 103, name: 'Item: Megalixir' },
  { id: 104, name: "Item: Baltoro's Seed" },
  { id: 105, name: 'Item: Spirit of Lowtown' },
  { id: 106, name: 'Item: Dark Energy' },
  { id: 107, name: 'Item: Meteorite (A)' },
  { id: 108, name: 'Item: Meteorite (B)' },
  { id: 109, name: 'Item: Meteorite (C)' },
  { id: 110, name: 'Item: Meteorite (D)' },
  { id: 124, name: 'Item: Reverse Mote' },
  { id: 125, name: 'Item: Dark Mote' },
  { id: 126, name: 'Item: Aero Mote' },
  { id: 127, name: 'Item: Water Mote' },
  { id: 128, name: 'Item: Bio Mote' },
  { id: 129, name: 'Item: Shock Mote' },
  { id: 130, name: 'Item: Holy Mote' },
  { id: 131, name: 'Item: Scathe Mote' },
  { id: 132, name: 'Item: Balance Mote' },
  { id: 133, name: 'Item: Gravity Mote' },
  { id: 134, name: 'Item: Cura Mote' },
  { id: 135, name: 'Item: Dispel Mote' },
  { id: 136, name: 'Item: Aeroga Mote' },
  { id: 137, name: 'Item: Warp Mote' },
  { id: 138, name: 'Item: Bubble Mote' },
  { id: 139, name: 'Item: Hastega Mote' },
  { id: 140, name: 'Item: Reflectga Mote' },
  { id: 141, name: 'Item: Vanishga Mote' },
  { id: 142, name: 'Item: Float Mote' },
  { id: 143, name: 'Item: Eksir Berries' },
  { id: 144, name: 'Item: Dark Matter' },
  { id: 145, name: 'Item: Knot of Rust' },
  // Esper Technicks
  { id: 182, name: 'Painflare' },
  { id: 183, name: 'Hellfire' },
  { id: 184, name: 'Flash-Freeze' },
  { id: 185, name: 'Frostwave' },
  { id: 186, name: 'Flash Arc' },
  { id: 187, name: 'Judgment Bolt' },
  { id: 188, name: 'Roxxor' },
  { id: 189, name: "Gaia's Wrath" },
  { id: 190, name: 'Malaise' },
  { id: 191, name: 'Blight' },
  { id: 192, name: 'Briny Cannonade' },
  { id: 193, name: 'Tsunami' },
  { id: 194, name: 'Kill' },
  { id: 195, name: 'Condemnation' },
  { id: 196, name: 'Devour Soul' },
  { id: 197, name: 'Soul Purge' },
  { id: 198, name: 'Whirlwind' },
  { id: 199, name: 'Tornado' },
  { id: 200, name: 'Gravity Well' },
  { id: 201, name: 'Big Bang' },
  { id: 202, name: 'Comet' },
  { id: 203, name: 'Meteor' },
  { id: 204, name: 'Redemption' },
  { id: 205, name: 'Eschaton' },
  { id: 206, name: 'Banish Ray' },
  { id: 207, name: 'Final Eclipse' },
  // Quickenings
  { id: 208, name: 'Red Spiral' },
  { id: 209, name: 'White Whorl' },
  { id: 210, name: 'Pyroclasm' },
  { id: 211, name: 'Feral Strike' },
  { id: 212, name: 'Whip Kick' },
  { id: 213, name: 'Shatterheart' },
  { id: 214, name: 'Fires of War' },
  { id: 215, name: 'Tides of Fate' },
  { id: 216, name: 'Element of Treachery' },
  { id: 217, name: 'Fulminating Darkness' },
  { id: 218, name: 'Ruin Impendent' },
  { id: 219, name: 'Flame Purge' },
  { id: 220, name: "Northswain's Glow" },
  { id: 221, name: "Heaven's Wrath" },
  { id: 222, name: "Maelstrom's Bolt" },
  { id: 223, name: 'Intercession' },
  { id: 224, name: 'Evanescence' },
  { id: 225, name: 'Resplendence' },
  // Summons
  { id: 262, name: 'Summon: Belias' },
  { id: 263, name: 'Summon: Mateus' },
  { id: 264, name: 'Summon: Adrammelech' },
  { id: 265, name: 'Summon: Hashmal' },
  { id: 266, name: 'Summon: Cuchulainn' },
  { id: 267, name: 'Summon: Famfrit' },
  { id: 268, name: 'Summon: Zalera' },
  { id: 269, name: 'Summon: Shemhazai' },
  { id: 270, name: 'Summon: Chaos' },
  { id: 271, name: 'Summon: Zeromus' },
  { id: 272, name: 'Summon: Exodus' },
  { id: 273, name: 'Summon: Ultima' },
  { id: 274, name: 'Summon: Zodiark' },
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

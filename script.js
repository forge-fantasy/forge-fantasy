const generators = {
  darkElf: {
    first: [
      "Aelra", "Drisven", "Faelyth", "Ilvara", "Kaelith", "Lythra", "Maerion", "Nyssra", "Quarion", "Raelith",
      "Sylvar", "Velryss", "Zynrae", "Vaelith", "Orryn", "Shalara", "Draziel", "Mirelith", "Thalra", "Xundris",
      "Erelas", "Nymrae", "Vorniel", "Saelith", "Kryndra", "Auvryn", "Zhaelor", "Lurith", "Myrren", "Talvra",
      "Qilrae", "Veyron", "Ssinra", "Aravae", "Duskryn", "Ilyndra", "Morveth", "Nhalis", "Tazrae", "Yrlith"
    ],
    last: [
      "Duskmire", "Nocthar", "Veylshade", "Mournveil", "Ashryn", "Silkspire", "Thornmire", "Umbravale", "Nightbloom", "Velkyn",
      "Blackweb", "Moonspite", "Gloomspire", "Violetfang", "Hollowthorn", "Shadewhisper", "Deepmantle", "Nightglass", "Sablecourt", "Dreadsilk",
      "Vornmire", "Ebonvale", "Mistcoil", "Ravenspire", "Duskweft", "Velvetbane", "Cryptbloom", "Onyxmantle", "Starless", "Nightsorrow",
      "Mournshade", "Sablethorn", "Drowmere", "Glintfang", "Wyrmveil", "Coldweb", "Vespermire", "Grimlace", "Shadefall", "Umbracrown"
    ],
    meanings: [
      "Keeper of Moonlit Secrets", "Blade Beneath the Silver Bough", "Shadow Born Seeker", "Voice of the Hidden Court", "Wanderer Under the Obsidian Sky",
      "Silken Oath in Darkness", "Daughter of the Violet Moon", "Watcher of the Lower Stars", "Heir to the Quiet Venom", "Song of the Hollow Cavern",
      "Crown of the Starless Court", "Whisper Carried Through Stone", "Sable Light of the Deep Road", "Vow Written in Nightglass", "Thorn Beneath a Noble Smile",
      "Last Flame Below the Earth", "Mist Over the Forgotten Gate", "Moon Fang of the Silent House", "Secret Kept by Black Water", "Hunter of the Pale Lantern",
      "Loyalty Hidden Behind Shadow", "Grace Beneath a Poisoned Veil", "Ash of an Ancient Matron", "Silver Step in the Undercity", "Oathbound Child of Dusk",
      "Veil Weaver of the Deep", "Starless Eye of the Court", "Quiet Knife of the Noble Line", "Echo from a Buried Temple", "Night Bloom After Ruin"
    ],
    lore: [
      "Raised among crystal caverns, this dark elf learned that elegance can be sharper than steel.",
      "Their house vanished during a moonless coup, leaving only a signet and a debt of vengeance.",
      "They speak softly in noble courts, where every compliment hides a second meaning.",
      "A forgotten oracle marked this name as one that would return balance to the deep kingdoms.",
      "Born beneath black stone, they carry a lantern that never burns in honest hands.",
      "Their blade was forged for ceremony, but history keeps asking it to become a weapon.",
      "Exiled from a silk-draped court, they now sell secrets to rulers who fear the dark.",
      "This name belongs to someone who knows the oldest tunnels and the newest lies.",
      "Their family crest was erased, yet its symbol still appears in dreams and sealed letters.",
      "They were trained to listen for truth in the pause between two beautiful words.",
      "A moonlit duel left them with a scar, a title, and an enemy who refuses to die.",
      "The name is whispered in markets where forbidden relics change hands after midnight.",
      "They owe allegiance to a hidden queen whose throne is carved from volcanic glass.",
      "Every step they take seems measured against an oath spoken before they were born.",
      "They once guarded a temple door that opened only for liars and the heartbroken.",
      "Their magic bends around silence, making witnesses doubt what they saw.",
      "This name fits a spy, spellblade, courtier, or exile with unreadable loyalties.",
      "A silver-eyed mentor taught them that mercy is powerful because it is rare.",
      "The old families fear this name because it appears in a prophecy none of them can burn.",
      "They collect broken promises and turn them into leverage.",
      "Their cloak is stitched with thread from a city that collapsed into the earth.",
      "A rival house still keeps an empty chair for them at every feast.",
      "They can name seven poisons by scent and three truths by silence.",
      "This character might be noble by blood, criminal by necessity, and loyal by choice.",
      "Their shadow sometimes moves a breath before they do.",
      "They inherited a map that marks roads no living cartographer admits exist.",
      "The name carries the chill of polished stone and old ambition.",
      "They protect one innocent secret with the same fury others reserve for kingdoms.",
      "In the deep courts, this name means danger dressed as refinement.",
      "Use this name for a dark elf whose beauty, grief, and cunning have all survived betrayal."
    ]
  },
  fantasyMale: {
    first: [
      "Aldric", "Bastian", "Cedric", "Darian", "Eldric", "Faelar", "Garron", "Hadrian", "Ivaron", "Jareth",
      "Kaelen", "Lucan", "Maeron", "Nolan", "Orin", "Percival", "Quentin", "Roderic", "Soren", "Theron",
      "Ulric", "Valen", "Wystan", "Xavian", "Yorick", "Zareth", "Alaric", "Bromwell", "Corwin", "Daven",
      "Eryndor", "Fenric", "Galen", "Hawthorne", "Iskander", "Jorren", "Kieran", "Leoric", "Merek", "Tavian"
    ],
    last: [
      "Ashbourne", "Brightshield", "Crownfall", "Dawnmere", "Emberhall", "Frostvale", "Graysword", "Highcrest", "Ironvale", "Kingsward",
      "Lionmere", "Moonfield", "Northguard", "Oakenshield", "Proudspire", "Queensford", "Ravenhart", "Stormhaven", "Thornfield", "Umberhall",
      "Valebrook", "Westmere", "Yewguard", "Zephyrkeep", "Amberfall", "Blackmere", "Cinderford", "Dragonmere", "Eagleford", "Falconcrest",
      "Goldhaven", "Hearthward", "Ivorybrook", "Jadefield", "Knightvale", "Longstride", "Morningshield", "Nightford", "Oathmere", "Pineward"
    ],
    meanings: [
      "Guardian of the First Dawn", "Shield Beneath the Old Crown", "Wanderer with a Lion Heart", "Keeper of the Broken Oath", "Blade of the Western Gate",
      "Heir to the Ember Hall", "Light Against the Winter Road", "Voice of the Loyal Banner", "Storm Rider of the High Pass", "Friend of Hearth and Sword",
      "The Patient Prince in Exile", "Honor Carried Through Ash", "Oak Root Beneath the Throne", "Bright Hand of the Last Watch", "Courage Under a Quiet Star",
      "The Road-Bound Heir", "Sword That Refuses the Dark", "Lantern of the Fallen Keep", "Faithful Son of the Valley", "The North Wind's Promise",
      "Crownless Knight of Mercy", "Flame Guard of the Old Wall", "Raven Friend at Twilight", "Vow Spoken Before Sunrise", "Hunter of the Silver Trail",
      "The Gentle Hammer of Justice", "Warrior of the Open Gate", "Dreamer Beneath Iron Skies", "Bearer of the Golden Map", "The Last Laugh Before Battle"
    ],
    lore: [
      "Raised near the old border road, he learned that courage often begins as responsibility.",
      "His family lost a keep to treachery, leaving him with a name heavier than armor.",
      "He carries a sword inherited from someone braver than history remembers.",
      "A wandering seer once claimed his shadow would cross three kingdoms before coming home.",
      "He smiles easily, but his oaths are carved into him like runes.",
      "This name suits a knight, ranger, prince, mercenary, scholar, or reluctant heir.",
      "He left court with a sealed letter, a tired horse, and no plan to return unchanged.",
      "A village still tells stories about the winter he stood alone at the bridge.",
      "His greatest strength is not the blade at his side, but the people who trust him.",
      "He knows the difference between glory and duty, though he is still learning the cost.",
      "A bronze ring on his hand marks a promise made beside a dying fire.",
      "He was trained for command but keeps choosing compassion over easy victory.",
      "The name carries warmth, resolve, and the ache of unfinished quests.",
      "He may be noble by blood, humble by choice, and dangerous when cornered.",
      "A raven follows his road whenever old trouble begins to stir.",
      "His homeland remembers him as a boy; the wider world may remember him as a legend.",
      "He trusts maps, old songs, and the instincts of people ignored by kings.",
      "A broken banner in his pack is the only proof of a battle no one admits happened.",
      "He fights best when protecting someone who has no reason to trust him.",
      "This character could begin as a sellsword and end as the heart of a rebellion.",
      "His name belongs in a tavern song, a royal secret, or a battlefield rumor.",
      "He was given a title he never wanted and a burden he could not refuse.",
      "A forgotten shrine glows whenever he speaks his full name.",
      "He knows how to mend tack, sharpen steel, and keep frightened companions moving.",
      "His story starts with a small mercy that changes the shape of a kingdom.",
      "The old road seems to recognize his footsteps.",
      "He is haunted less by enemies than by promises he failed to keep.",
      "A queen once offered him a reward; he asked for safe passage for strangers instead.",
      "He carries hope like a practical tool, not a pretty idea.",
      "Use this name for a fantasy male character with honor, conflict, and room to grow."
    ]
  },
  fantasyFemale: {
    first: [
      "Adelina", "Aurelia", "Brienne", "Celestia", "Elowen", "Fiora", "Isolde", "Liora", "Maribel", "Rowena",
      "Seraphine", "Ysara", "Aveline", "Bryndis", "Calira", "Darianne", "Evania", "Faelina", "Gwynera", "Heliora",
      "Ilyra", "Jasmina", "Kaelina", "Lunara", "Mirelle", "Nerissa", "Oriana", "Petraea", "Quenara", "Rosalind",
      "Selene", "Tavira", "Una", "Valessa", "Wynora", "Xavelle", "Ysolde", "Zarina", "Amaryth", "Bellara"
    ],
    last: [
      "Brightwater", "Dawnwhisper", "Emberlyn", "Moonbrook", "Silverhart", "Starvale", "Stormmere", "Thistlewind", "Valewood", "Winterglen",
      "Rosemere", "Ashfield", "Sunhollow", "Goldbranch", "Mistvale", "Rainspire", "Featherstone", "Willowcrest", "Nightingale", "Duskarden",
      "Hearthvale", "Ivorymere", "Larkspur", "Meadowfall", "Northstar", "Oakensong", "Pearlward", "Queensmere", "Riversong", "Snowbriar",
      "Truevale", "Umberfield", "Violetmere", "Windlore", "Yewbrook", "Zephyrfall", "Amberhollow", "Briarwyn", "Crownmere", "Dreamwater"
    ],
    meanings: [
      "Light of the Eternal Dawn", "Gentle Star with an Iron Will", "Daughter of Dawn and Storm", "Song Carried Across Old Kingdoms", "Bright Guardian of the Vale",
      "Moonlit Healer of the Wild Road", "Rose Crowned by Courage", "Silver Voice of the River", "Keeper of Hearth and Horizon", "Blade Hidden Beneath Mercy",
      "Oath of the Open Sky", "Grace Born from Thunder", "Lantern in the Winter Wood", "Queen of the Quiet Field", "Wanderer with a Lion Heart",
      "Hope Written in Starlight", "Shield of the Last Village", "Bloom After the Long Frost", "Flame Beneath a Velvet Cloak", "Vow of the Morning Bell",
      "Dreamer of the Seven Roads", "Swan of the Hidden Lake", "Crownless Heir of the East", "Pearl of the Rainlit Coast", "Wildflower Against the Storm",
      "Keeper of the Golden Map", "Dawn Song Over Broken Walls", "Mercy with a Warrior Soul", "Secret Flame of the Grove", "Traveler Beneath Lucky Stars"
    ],
    lore: [
      "Born among sunlit towers, she carries the burden of a forgotten oath.",
      "Her kindness has ended more wars than another warrior's blade.",
      "She left a jeweled court behind to follow a map drawn in stormlight.",
      "The villagers remember her as the stranger who stood between them and the fire.",
      "Her name appears in an old song that only birds seem to know completely.",
      "A silver charm at her throat marks her as heir to a vanished promise.",
      "She speaks gently, but kings have learned to listen when she refuses to bow.",
      "Her magic blooms brightest when she protects someone weaker than herself.",
      "Once mistaken for a runaway noble, she became something far more dangerous: free.",
      "The road keeps testing her, and the stars keep answering.",
      "She carries a broken sword not as a weapon, but as proof that tyrants can fall.",
      "A river spirit blessed her name during the first spring after a famine.",
      "Her laughter is remembered in inns, battlefields, and one haunted chapel.",
      "She may be a knight, queen, healer, bard, mage, or wanderer with a hidden legacy.",
      "A prophecy names her only as the woman who opens the final gate.",
      "The old forest lets her pass because it recognizes the mercy in her footsteps.",
      "She wears no crown, yet people keep asking her to lead.",
      "Her story begins with a small act of defiance and grows into a legend.",
      "A fallen star is said to rest beneath her family home.",
      "She knows how to mend cloth, bone, and the courage of frightened friends.",
      "Every place she saves leaves a token tied to her pack.",
      "Her enemies call her stubborn; her allies call her sunrise.",
      "She was raised on border roads where every meal came with a story.",
      "Her name suits a character whose softness is not weakness, but discipline.",
      "She once refused a throne and accidentally inspired a rebellion.",
      "A forgotten library holds a portrait of someone who looks exactly like her.",
      "Her oath is simple: no one gets left behind in the dark.",
      "The name carries warmth, movement, and old-world grace.",
      "She has a talent for finding doors where others see walls.",
      "Use this name when you need a heroine ready for wonder, grief, and courage."
    ]
  },
  villain: {
    first: [
      "Azrak", "Belladrax", "Corvane", "Dreadmere", "Erevos", "Malrec", "Mordessa", "Noxivar", "Ravros", "Sableth",
      "Varkul", "Zorvane", "Asteroth", "Balvane", "Cyrak", "Drazmor", "Ebonric", "Felloran", "Gravessa", "Harkon",
      "Irxos", "Jorveth", "Kaelgor", "Lazren", "Morgrath", "Nyxara", "Orrivar", "Phaedros", "Quillan", "Rhaziel",
      "Syrvane", "Torrak", "Ulcrix", "Vaust", "Wyrven", "Xerath", "Ygraine", "Zalthor", "Mavros", "Nerovak"
    ],
    last: [
      "Blackthorn", "Graves", "Ironveil", "Mourn", "Nightlock", "Ruinmark", "Shadowmere", "Voss", "Wraithborne", "Zar",
      "Ashmantle", "Bonecrown", "Coldspire", "Dreadhollow", "Embergrave", "Frostbane", "Gallowsmere", "Hollowmark", "Ivorydoom", "Jaggedvale",
      "Kingsbane", "Lockewraith", "Miregrave", "Netherfall", "Oathbreaker", "Palehand", "Queenshade", "Ravenscar", "Sablegrave", "Thornwrath",
      "Umberdoom", "Voidmere", "Widowmark", "Xanthorne", "Yewgrave", "Zealbreaker", "Black Regent", "Hollow King", "Ashen Queen", "Doomwright"
    ],
    meanings: [
      "Lord of Broken Oaths", "Shadow Behind the Throne", "Keeper of Ruinous Bargains", "Tyrant Crowned by Fear", "Architect of the Final Betrayal",
      "The Smile Before the Knife", "Voice Beneath the Gallows Bell", "Master of the Ashen Ledger", "Crown of the Unforgiven", "Hand That Locks the Dawn",
      "Serpent in the Council Hall", "Heir to the Empty Kingdom", "Warden of the Last Prison", "Flame That Eats the Banner", "Oracle of Bitter Victories",
      "Patron of the Hollow Feast", "Debt Collector of Fallen Kings", "Blade Turned Against Mercy", "The Name That Ends Alliances", "Breaker of Sacred Doors",
      "Mask Worn by Old Revenge", "Keeper of the Thirteenth Key", "Storm Over the Black Citadel", "Fang of the False Treaty", "Crowned Ash of Ambition",
      "Ruler of the Quiet Siege", "Poison in the Royal Cup", "Herald of the Long Eclipse", "Terror Wearing a Noble Face", "Whisper That Starts the War"
    ],
    lore: [
      "Their legend spreads before they ever enter the room.",
      "Once trusted with a kingdom's future, they chose power over mercy.",
      "They collect promises the way other rulers collect taxes.",
      "A cursed crown answers only to their bloodline.",
      "Their fortress has no banners because every defeated house hangs inside.",
      "They speak softly so listeners must lean closer to danger.",
      "Their first betrayal was survival; every betrayal after that was ambition.",
      "They keep a garden where each thorn is named for an enemy.",
      "The villain's greatest weapon is not magic, but patience.",
      "They were exiled for one crime and returned guilty of many more.",
      "Their signature appears on treaties that always end in disaster.",
      "They believe peace is simply fear with better manners.",
      "A shattered mirror in their chamber shows the future they refused to save.",
      "They are loved by no one, obeyed by many, and feared by all.",
      "This name suits a dark lord, cursed queen, mastermind, or fallen hero.",
      "They can make kindness look foolish and cruelty look inevitable.",
      "Their armies march beneath lamps filled with blue fire.",
      "The old court still lowers its voice when this name is spoken.",
      "Every victory leaves them more alone and more convinced they were right.",
      "They wear grief like armor and call it justice.",
      "A prophecy claims they cannot be killed by any honest blade.",
      "Their enemies do not vanish; they become examples.",
      "The name carries theatrical dread without leaving PG-13 fantasy territory.",
      "They built a throne from the doors of conquered halls.",
      "They never shout, which somehow makes them worse.",
      "Their magic thrives wherever hope has already been wounded.",
      "A hero once spared them, and the world is still paying for it.",
      "Their kindness, when it appears, is always part of a larger trap.",
      "Use this name for an antagonist with style, patience, and a private wound.",
      "Their final plan begins with a feast, a toast, and a locked gate."
    ]
  },
  orc: {
    first: [
      "Gorak", "Brugha", "Maugrin", "Thokka", "Urgash", "Borzha", "Grumak", "Kargan", "Rugra", "Morduk",
      "Shagra", "Dromak", "Urzan", "Gharol", "Brakka", "Thurgan", "Zogrin", "Krulga", "Vorga", "Mugrak",
      "Drazha", "Gromdur", "Hurka", "Krovan", "Lugra", "Morga", "Nargul", "Orzha", "Prug", "Rhokka",
      "Skarn", "Torgha", "Ulgar", "Varkha", "Wrogan", "Yargul", "Zhurga", "Bagrol", "Dugran", "Ghazra"
    ],
    last: [
      "Ironjaw", "Bloodtusk", "Stormhide", "Ashfang", "Skullbreaker", "Grimscar", "Ragehowl", "Stonefist", "Redmaul", "Blacktusk",
      "Thunderbone", "Cinderhide", "Wolfsunder", "Mudfang", "Bonebellow", "Frostscar", "Emberjaw", "Hillcrusher", "Nightmaul", "Oakbreaker",
      "Ravenspike", "Spearhand", "Tuskbanner", "Umberhide", "Vultureclaw", "Warhowl", "Xorngrip", "Yarntusk", "Zagfist", "Brassmaul",
      "Cragtooth", "Doomhide", "Earthshout", "Flintjaw", "Gravelord", "Hearthtusk", "Ironbanner", "Jaggedfist", "Kragborn", "Longscar"
    ],
    meanings: [
      "Strength of the Unbroken Clan", "Tusks Raised Against the Storm", "Breaker of the Red Gate", "Shield of the War Hearth", "Born Beneath Battle Thunder",
      "Voice That Rallies the Hills", "Fang of the Old Bloodline", "Hammer of the Winter Road", "Keeper of the Clan Fire", "Scar Won in Honest Combat",
      "Hunter Under the Ash Moon", "Stone Hand of the High Pass", "Roar Before the Charge", "Guard of the Black Banner", "One Who Never Kneels",
      "Iron Heart of the Camp", "Flame Behind the War Drum", "Defender of the Last Bridge", "Tusk of the Mountain Wind", "Oath Bound by Smoke",
      "Clan Blade at Sunrise", "Courage Written in Scars", "Thunder in a Mortal Chest", "The Long March Remembered", "Fist Against the Falling Wall",
      "Rage Turned Toward Justice", "Fire Carried Through Exile", "Warrior of the Broken Spear", "Guardian of the Ember Trail", "Bloodline Tempered by Stone"
    ],
    lore: [
      "Born beside a war drum, this orc learned that courage is a duty before it is a song.",
      "Their clan remembers them as the child who would not abandon the wounded.",
      "A cracked tusk marks the battle where they earned a chieftain's respect.",
      "They carry a banner stitched from the cloaks of those who survived together.",
      "Their roar can steady a frightened line before the charge begins.",
      "This name suits a warrior, scout, chieftain, smith, or exile seeking honor.",
      "They believe every scar is a story that must be carried honestly.",
      "A mountain spirit once spared them because they refused to drop their shield.",
      "They speak bluntly, laugh loudly, and keep promises with terrifying focus.",
      "Their weapon was made from a broken gate hinge and a family oath.",
      "They are feared by enemies and trusted by children in the camp.",
      "A rival clan still tells exaggerated stories about their strength.",
      "Their greatest victory was not taking a fortress, but bringing everyone home.",
      "They follow old clan law but question any leader without courage.",
      "This orc may be brutal in battle and deeply loyal in peace.",
      "Their name is shouted during contests of strength and winter feasts.",
      "They were raised on smoke, stone, and stories of impossible marches.",
      "Their temper is famous, but so is their refusal to strike the helpless.",
      "A shaman read their future in embers and saw a bridge of spears.",
      "They left home after refusing an order that smelled like cowardice.",
      "Their clan tattoos mark victories, losses, and debts still unpaid.",
      "This name works for PG-13 fantasy without borrowing from protected settings.",
      "They can split timber, armor, and a liar's confidence.",
      "Their silence before battle worries veterans more than any shout.",
      "They keep one polished stone from every land they survive.",
      "A broken horn cup hangs from their belt as a memorial.",
      "They fight like a storm but judge leaders by how they treat the hungry.",
      "The name carries grit, loyalty, and campfire legend.",
      "Their destiny may be to unite clans that have hated each other for generations.",
      "Use this name for an orc with muscle, memory, and a code."
    ]
  },
  dwarf: {
    first: [
      "Borin", "Dagna", "Thrain", "Kelda", "Ormun", "Bromli", "Hilda", "Durvek", "Grenda", "Torbin",
      "Marn", "Rurik", "Svala", "Kargun", "Beldra", "Fornik", "Gilda", "Harbek", "Ingra", "Jorund",
      "Keldaen", "Lodrin", "Mavla", "Norlund", "Oskra", "Peldin", "Qorla", "Ragna", "Storn", "Tilda",
      "Ulfrek", "Vandra", "Wulbin", "Yorla", "Zornik", "Brunni", "Dorin", "Eldra", "Franik", "Grundel"
    ],
    last: [
      "Ironbraid", "Stonehelm", "Goldvein", "Anvilhand", "Deepdelve", "Bronzebeard", "Hammerfall", "Runekeg", "Mithrilmark", "Oakshield",
      "Flintbrow", "Gemwarden", "Copperthane", "Silverpick", "Blackanvil", "Forgeheart", "Alebarrel", "Cragmantle", "Emberdelve", "Frostforge",
      "Graniteboot", "Hillcrown", "Ironkettle", "Jewelgrip", "Keelstone", "Lanternmine", "Moltenhall", "Nickelbraid", "Orekeeper", "Pickthane",
      "Quartzhammer", "Redforge", "Steelroot", "Tunnelborn", "Underhall", "Vaultguard", "Warndrake", "Yewhammer", "Zincmantle", "Cinderpick"
    ],
    meanings: [
      "Heart of the Living Forge", "Keeper of the Deep Hall", "Hammer That Rings at Dawn", "Gold Hidden Under Stone", "Shield of the Mountain Gate",
      "Rune Carved in Honest Iron", "Friend of Hearth and Anvil", "Ale Song After Victory", "Guardian of the Old Mine", "Stone Memory of the Clan",
      "Fire Beneath the Granite", "Vault Key of the Ancestors", "Bronze Oath Never Broken", "Lantern in the Lower Tunnel", "Craftsman of the Last Bell",
      "Heir to the Red Forge", "Gem Bright Under Pressure", "Stubborn Root of the Mountain", "Deep Road Wayfinder", "Anvil Spark of Winter",
      "Clan Voice in the Council", "Iron Beard of Good Fortune", "Pick That Finds the Dawn", "Stone Helm Against Ruin", "Keeper of the Feast Hall",
      "Silver Thread in the Vein", "Builder of Unfallen Walls", "Old Song in New Steel", "Courage Poured Like Bronze", "Faithful Hand of the Forge"
    ],
    lore: [
      "Born near the forge bells, this dwarf learned rhythm from hammer and heart.",
      "Their clan trusts them with keys, maps, and grudges old enough to echo.",
      "They can judge a tunnel's honesty by the way dust settles.",
      "A master smith once said their hands understood metal before language.",
      "Their beard braids record bargains, battles, and one legendary feast.",
      "This name suits a miner, smith, brewer, guard, explorer, or clan heir.",
      "They laugh at danger after measuring it carefully.",
      "Their shield bears dents from battles they insist were only arguments.",
      "A hidden vault opens to a song only their family remembers.",
      "They left the mountain to recover a stolen rune and found a wider world.",
      "Their best work is never signed; the craft itself is signature enough.",
      "They have strong opinions about stonework, soup, and untrustworthy ladders.",
      "A candle in their pack was lit from the ancestral forge.",
      "Their oath is older than the road they now travel.",
      "The name carries warmth, stubbornness, and old mountain pride.",
      "They know which gems are valuable and which ones are listening.",
      "Their clan hall still waits for the hammer they promised to return.",
      "They are slow to trust and nearly impossible to move once loyal.",
      "A cracked anvil in their home village is named after them.",
      "They once rebuilt a bridge while arrows struck the stones around them.",
      "This dwarf may value honor, craft, family, and properly poured ale.",
      "Their boots have crossed tunnels no mapmaker dares publish.",
      "They carry a small chisel for emergencies and insults to architecture.",
      "A forgotten king's crown may lie behind the next sealed door.",
      "Their voice turns every marching song into a tavern anthem.",
      "They learned that the deepest treasures are not always metal.",
      "Their destiny might be written in a vein of silver no one has found yet.",
      "Use this name for a dwarf whose practicality hides a generous soul.",
      "They can repair armor, friendships, and most bad decisions.",
      "The old halls remember this name with approval."
    ]
  },
  elf: {
    first: [
      "Aelar", "Lethariel", "Caelion", "Mirael", "Thalion", "Elaria", "Vaelorian", "Nimriel", "Syrion", "Arieth",
      "Faeron", "Luneth", "Orial", "Sylwen", "Tirian", "Elyndor", "Maerith", "Queniel", "Raelion", "Serion",
      "Yavanna", "Althir", "Belwen", "Cyrion", "Daelith", "Elunor", "Firael", "Galenor", "Haelith", "Iriandel",
      "Jhaelon", "Kaelwen", "Laerion", "Mythriel", "Naerith", "Oloren", "Phaelyn", "Rhiannon", "Saelwen", "Thelian"
    ],
    last: [
      "Dawnmere", "Silverleaf", "Starwhisper", "Moonvale", "Greenbough", "Lightbrook", "Evenstar", "Mistwood", "Sunspire", "Willowmere",
      "Brightsong", "Cloudbranch", "Dewfall", "Everspring", "Frostleaf", "Goldpetal", "Highbrook", "Ivywind", "Jadewater", "Kindlewood",
      "Larkwhisper", "Morningsong", "Nightbough", "Oakglade", "Pearlstream", "Quietvale", "Rosewind", "Skybloom", "Truebranch", "Umberleaf",
      "Violetstream", "Windflower", "Yearningstar", "Zephyrleaf", "Amberbranch", "Briarbrook", "Crystalmere", "Dreamglade", "Eldersong", "Fernwhisper"
    ],
    meanings: [
      "Light of the Eternal Dawn", "Friend of Leaf and Star", "Song Heard by Ancient Trees", "Silver Path Across the Water", "Grace of the First Spring",
      "Moonbeam on a Quiet River", "Keeper of the Gentle Gate", "Starlight in Mortal Hands", "Bloom Beneath the High Sky", "Wind That Remembers Names",
      "Heart of the Green Realm", "Dawn Over the Old Grove", "Watcher of the Crystal Stream", "Branch That Bends but Never Breaks", "Voice of the Hidden Glade",
      "Promise Made Under Blossoms", "Heir to the Last Sunbeam", "Dream Carried by White Birds", "Lantern of the Forest Road", "Calm Before the Blessed Rain",
      "Crown of Living Leaves", "Step Between Worlds", "Music of the Far Horizon", "Gentle Fire of Renewal", "River Thread Through Memory",
      "Oath of the Open Glade", "Sky Reflected in Deep Water", "Kindness That Outlives War", "The Long Watch in Green Silence", "Hope Rooted in Ancient Soil"
    ],
    lore: [
      "Born where river mist meets old trees, this elf carries calm into troubled places.",
      "Their name is spoken in songs that change slightly each century.",
      "A white deer crossed their path on the morning they chose exile.",
      "They remember a garden that no human map has ever marked.",
      "Their footsteps leave no trace unless they wish to be followed.",
      "This name suits an archer, mage, healer, diplomat, ranger, or quiet prince.",
      "They learned patience from trees and urgency from a dying star.",
      "A crystal pendant at their throat glows when old magic wakes nearby.",
      "They were sent beyond the forest to mend a promise made by ancestors.",
      "The name carries beauty without losing strength.",
      "They can hear the difference between silence and listening.",
      "Their first teacher was a poet who had survived three wars.",
      "A ruined bridge remembers their family crest in carved vines.",
      "They move through courts and wild roads with the same careful grace.",
      "Their kindness is deliberate, not naive.",
      "A forgotten grove opens only when they speak their true name.",
      "They may be young by elven reckoning and ancient by everyone else's.",
      "Their bowstring was woven under a blue moon.",
      "This elf carries a story about memory, duty, and the cost of beauty.",
      "They laugh rarely, but when they do, even stern companions relax.",
      "A prophecy calls them the dawn after a century of mist.",
      "They are more curious about mortals than they admit.",
      "The name works for broad original fantasy settings.",
      "They know old roads where flowers bloom out of season.",
      "Their family expects obedience; the world asks for courage.",
      "A single feather in their journal marks a promise to return.",
      "They can turn a battlefield quiet by singing an ancestral lament.",
      "Use this name for an elf with wonder, restraint, and hidden resolve.",
      "Their story may begin in beauty but will not end there.",
      "The forest remembers them as both child and guardian."
    ]
  },
  highElf: {
    first: [
      "Vaelorian", "Aurelion", "Caelisar", "Seralith", "Thamior", "Elyrion", "Lorathiel", "Miralor", "Oryndel", "Phaerion",
      "Quenath", "Rhaelisar", "Solandor", "Tiravelle", "Ularion", "Valandis", "Wynathor", "Xalior", "Yllariel", "Zeraphon",
      "Alarion", "Belthir", "Cyrelle", "Daerion", "Elisand", "Faelisar", "Galathor", "Helion", "Ithariel", "Jorandor",
      "Kaelisar", "Loraeth", "Maelion", "Nerathiel", "Oshalor", "Perion", "Qirath", "Rhovaniel", "Saerion", "Thelisar"
    ],
    last: [
      "Dawnmere", "Sunspire", "Goldencrown", "Starhall", "Lightmantle", "Crystalward", "Highmere", "Silverthrone", "Brightspire", "Auricvale",
      "Celestmere", "Dawnbanner", "Eaglecrest", "Firstlight", "Gildedbrook", "Highbough", "Ivorysun", "Jewelspire", "Kingsglade", "Luminward",
      "Mooncrown", "Noblebranch", "Opalhall", "Pearlspire", "Queenslight", "Radiantmere", "Sunglass", "Truecrown", "Uppervale", "Velvetstar",
      "Whitebanner", "Xyrisward", "Yllensun", "Zenithmere", "Amberthrone", "Brightwater", "Crownvale", "Dawncrest", "Eversun", "Flameglass"
    ],
    meanings: [
      "Light of the Eternal Dawn", "Heir of the Sunlit Court", "Crown Held in Patient Hands", "Voice of the Crystal Hall", "Radiance Tempered by Duty",
      "First Light on the High Tower", "Oath Beneath the Golden Banner", "Wisdom of the Upper Stars", "Grace of an Ancient Line", "Keeper of the Dawn Archive",
      "Silver Crown Above the Storm", "The Sun Remembered in Exile", "Jewel of the High Realm", "Law Written in Living Light", "Noble Flame That Does Not Fade",
      "Messenger of the Bright Gate", "Star Crown Over Still Water", "Hand of the Radiant Council", "The Last Vow of Morning", "Sky Fire in a Gentle Heart",
      "Crystal Song of the Ancestors", "Golden Leaf of the Old Court", "Dawn Blade of the Western Hall", "Pearl Light After Sorrow", "Calm Star of the Zenith",
      "Keeper of the Sun Mirror", "Pride Softened by Compassion", "Crownless Prince of the First City", "High Oath Against the Dark", "Light Bearing an Ancient Burden"
    ],
    lore: [
      "Born among crystal towers of an ancient sunlit kingdom, Vaelorian carries the burden of a forgotten oath.",
      "Their education included diplomacy, sword forms, astronomy, and the art of never looking surprised.",
      "A council expects perfection from them; the world may need something more human.",
      "Their signet glows in the presence of broken treaties.",
      "This name suits a high elf noble, scholar, knight, envoy, mage, or reluctant heir.",
      "They were raised beneath domes that catch sunrise and turn it into music.",
      "A vanished mentor left them a sealed letter and an impossible task.",
      "Their family history is beautiful, political, and full of carefully hidden mistakes.",
      "They carry themselves like ceremony, even when running for their life.",
      "The name carries refinement, power, and the cost of expectation.",
      "They know every rule of court and exactly when to break one.",
      "A crown was offered to them once, but not for a kind reason.",
      "Their magic burns gold at the edges when their composure cracks.",
      "An ancient mirror shows them the ruler they fear becoming.",
      "They left the high city to learn whether virtue survives outside marble halls.",
      "Their allies discover that arrogance and courage can share the same voice.",
      "The old banners lower when this name is announced.",
      "They can quote seven philosophers and still be wrong about breakfast.",
      "Their story begins with privilege and turns toward responsibility.",
      "A constellation bears their family name, though no one agrees why.",
      "They are haunted by a promise made before a room full of witnesses.",
      "Their blade is ceremonial until the first betrayal.",
      "This high elf may carry sunlight, pride, grief, and duty in equal measure.",
      "A servant once taught them the lesson their tutors could not.",
      "Their name works best for elegant, original fantasy worlds.",
      "They trust old law but are learning to trust living people.",
      "A golden feather marks each message from home.",
      "They were born to inherit a realm and may choose to save one instead.",
      "Their silence can feel like judgment or prayer.",
      "Use this name for a high elf whose brilliance still has room to become wisdom."
    ]
  },
  woodElf: {
    first: [
      "Thornel", "Lirael", "Brynna", "Faelar", "Sylwen", "Oaken", "Miraeth", "Rowaniel", "Tavarin", "Eldwyn",
      "Nimra", "Caelith", "Arboren", "Brielle", "Celandor", "Dapple", "Eryndra", "Fernor", "Glenna", "Hazelar",
      "Ivyra", "Junel", "Kestrel", "Leafar", "Mossiel", "Nettle", "Orlith", "Pinewen", "Quillan", "Reedwyn",
      "Sableleaf", "Tansy", "Ulwen", "Verdan", "Willowen", "Yarrow", "Zelwyn", "Ashira", "Bracken", "Cyrwen"
    ],
    last: [
      "Greenbough", "Fernwhisper", "Oakenshade", "Willowmere", "Mossvale", "Thornbrook", "Wildroot", "Leafsong", "Briarpath", "Rainbark",
      "Acornfall", "Beechwind", "Cedarvale", "Dewbranch", "Elderbloom", "Foxglade", "Grovewatch", "Hazelrun", "Ivybrook", "Juniperfall",
      "Kestrelwood", "Lichenmere", "Mushroomfen", "Nettlebranch", "Otterglade", "Pinehollow", "Quailrun", "Rootwhisper", "Sagebark", "Thistlevale",
      "Underleaf", "Vinewatch", "Wolfsong", "Yewshade", "Zephyrbark", "Ashgrove", "Bramblemere", "Cloverrun", "Driftleaf", "Elmshadow"
    ],
    meanings: [
      "Friend of Root and Rain", "Arrow Beneath the Green Moon", "Song of the Hidden Grove", "Keeper of the Wild Path", "Leaf That Shelters the Lost",
      "Voice of the Mossy Stone", "Hunter Who Honors the Forest", "Dawn Through the Old Branches", "Watcher of the Deer Trail", "Briar Crown of Quiet Courage",
      "Rain on the Summer Canopy", "Step Soft as Falling Leaves", "Shield of the Sleeping Grove", "Wild Heart Under Starlight", "Oath Tied to Living Bark",
      "Lantern in the Green Dark", "Messenger of Fox and Fern", "Bowstring of the Eastern Wood", "Root Deep Against the Storm", "Laughing Wind Through Branches",
      "Bloom After Forest Fire", "Guardian of the Hidden Spring", "Moss Cloak of the Wanderer", "Promise Made to Ancient Oaks", "Peace of the Deep Ferns",
      "Hawk Eye Above the Canopy", "Child of the Secret Trail", "Thorn That Guards the Blossom", "Quiet Rain Before Renewal", "Forest Memory in Mortal Form"
    ],
    lore: [
      "Raised beneath a roof of leaves, this wood elf learned every trail by scent and shadow.",
      "Their arrows are fletched with feathers gathered only after storms.",
      "A grove spirit once taught them the difference between hiding and belonging.",
      "They speak to old trees with the informal tone of family.",
      "This name suits a ranger, scout, herbalist, druidic mage, archer, or guardian.",
      "They distrust stone walls but will defend a village built with honest hands.",
      "Their cloak changes color with the season and their mood.",
      "A fox follows them at a distance, pretending it is coincidence.",
      "Their name is carved in living bark that refuses to scar.",
      "They know which berries heal, which berries curse, and which berries are just rude.",
      "Their first oath was made to a wounded stag in winter.",
      "They move like wind until someone threatens their home.",
      "The name carries wild grace, patience, and watchful warmth.",
      "They were sent beyond the wood to find why the birds stopped migrating.",
      "A thorn ring on their finger marks a promise to return.",
      "They can read weather in leaves and lies in footsteps.",
      "Their magic smells faintly of rain, bark, and crushed mint.",
      "A burned glade made them gentler, not weaker.",
      "They prefer practical jokes to court manners.",
      "This wood elf may become the bridge between forest law and mortal need.",
      "Their bow was grown, not carved.",
      "They carry seeds from a tree no longer standing.",
      "The oldest owl in the forest seems to owe them a favor.",
      "Their enemies learn that the woods are never empty.",
      "Use this name for an elf tied to nature without copying any protected setting.",
      "They can disappear in broad daylight if there is one leaf nearby.",
      "Their songs wake flowers and annoy pompous nobles.",
      "A hidden spring shows them visions during moonless nights.",
      "They guard more graves than treasures.",
      "Their story begins where the path vanishes under green shadow."
    ]
  }
};

function createStarfield() {
  const canvas = document.createElement("canvas");
  const context = canvas.getContext("2d");
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let width = 0;
  let height = 0;
  let stars = [];
  let shootingStars = [];
  let lastTime = 0;
  let nextShootingStar = 900;

  if (!context) {
    return;
  }

  canvas.className = "starfield";
  canvas.setAttribute("aria-hidden", "true");
  document.body.prepend(canvas);

  function randomStar() {
    return {
      x: (Math.random() - 0.5) * width,
      y: (Math.random() - 0.5) * height,
      z: Math.random() * width,
      size: 0.8 + Math.random() * 1.9,
      shimmer: Math.random() * Math.PI * 2,
      speed: 0.18 + Math.random() * 0.42
    };
  }

  function resize() {
    const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);

    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.floor(width * pixelRatio);
    canvas.height = Math.floor(height * pixelRatio);
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
    stars = Array.from({ length: Math.min(130, Math.floor(width / 9)) }, randomStar);
  }

  function addShootingStar() {
    shootingStars.push({
      x: Math.random() * width * 0.75,
      y: 40 + Math.random() * height * 0.35,
      length: 120 + Math.random() * 110,
      speed: 8 + Math.random() * 5,
      life: 0,
      maxLife: 42 + Math.random() * 24
    });
  }

  function drawStar(star, time) {
    star.z -= star.speed;

    if (star.z <= 1) {
      Object.assign(star, randomStar(), { z: width });
    }

    const scale = width / star.z;
    const x = star.x * scale + width / 2;
    const y = star.y * scale + height / 2;

    if (x < -20 || x > width + 20 || y < -20 || y > height + 20) {
      Object.assign(star, randomStar(), { z: width });
      return;
    }

    const shimmer = 0.45 + Math.sin(time * 0.004 + star.shimmer) * 0.35;
    const radius = Math.max(0.4, star.size * scale * 0.08);

    context.beginPath();
    context.fillStyle = `rgba(255, 238, 186, ${Math.min(0.95, shimmer)})`;
    context.shadowBlur = 10 + shimmer * 12;
    context.shadowColor = "rgba(236, 199, 115, 0.75)";
    context.arc(x, y, radius, 0, Math.PI * 2);
    context.fill();
  }

  function drawShootingStars() {
    shootingStars = shootingStars.filter((star) => star.life < star.maxLife);

    shootingStars.forEach((star) => {
      const progress = star.life / star.maxLife;
      const x = star.x + star.speed * star.life;
      const y = star.y + star.speed * star.life * 0.42;
      const opacity = Math.sin(progress * Math.PI);

      context.beginPath();
      context.strokeStyle = `rgba(255, 240, 190, ${opacity})`;
      context.lineWidth = 2;
      context.shadowBlur = 18;
      context.shadowColor = "rgba(213, 162, 83, 0.9)";
      context.moveTo(x, y);
      context.lineTo(x - star.length, y - star.length * 0.42);
      context.stroke();
      star.life += 1;
    });
  }

  function animate(time = 0) {
    const elapsed = time - lastTime;

    lastTime = time;
    context.clearRect(0, 0, width, height);
    context.shadowBlur = 0;
    stars.forEach((star) => drawStar(star, time));

    if (!prefersReducedMotion) {
      nextShootingStar -= elapsed;

      if (nextShootingStar <= 0) {
        addShootingStar();
        nextShootingStar = 1800 + Math.random() * 2400;
      }

      drawShootingStars();
      window.requestAnimationFrame(animate);
    }
  }

  resize();
  window.addEventListener("resize", resize);
  animate();
}

function pick(items) {
  return items[Math.floor(Math.random() * items.length)];
}

function makeName(type) {
  const data = generators[type];

  if (!data) {
    return {
      lore: "",
      meaning: "",
      name: ""
    };
  }

  return {
    lore: pick(data.lore),
    meaning: pick(data.meanings),
    name: `${pick(data.first)} ${pick(data.last)}`
  };
}

function setCopyLabel(text) {
  const copyButton = document.querySelector("#copyBtn");

  if (!copyButton) {
    return;
  }

  copyButton.textContent = text;
  window.setTimeout(() => {
    copyButton.textContent = "Copy";
  }, 1400);
}

document.addEventListener("DOMContentLoaded", () => {
  createStarfield();

  const type = document.body.dataset.generator;
  const result = document.querySelector("#nameResult");
  const meaning = document.querySelector("#meaningResult");
  const lore = document.querySelector("#loreResult");
  const generateButton = document.querySelector("#generateBtn");
  const copyButton = document.querySelector("#copyBtn");

  if (!type || !result || !meaning || !lore || !generateButton) {
    return;
  }

  function generate() {
    const generated = makeName(type);

    result.textContent = generated.name;
    meaning.textContent = generated.meaning;
    lore.textContent = generated.lore;
  }

  generateButton.addEventListener("click", generate);
  generate();

  copyButton?.addEventListener("click", async () => {
    const text = `Name: ${result.textContent}\nMeaning: ${meaning.textContent}\nLore: ${lore.textContent}`;

    try {
      await navigator.clipboard.writeText(text);
      setCopyLabel("Copied");
    } catch {
      setCopyLabel("Select to copy");
    }
  });
});

const fs = require("fs");
const path = require("path");

const root = __dirname;
const domain = "https://forge-fantasy.com";
const assetVersion = "20260529-language-translator";
const contactEmail = "forgefantasy2026@gmail.com";
const adsenseScript = '<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-9964281401178617" crossorigin="anonymous"></script>';
const navItems = [
  ["Dark Elf", "dark-elf-name-generator"],
  ["Orc", "orc-name-generator"],
  ["Dwarf", "dwarf-name-generator"],
  ["High Elf", "high-elf-name-generator"],
  ["Wood Elf", "wood-elf-name-generator"],
  ["Fantasy Male", "fantasy-male-name-generator"],
  ["Fantasy Female", "fantasy-female-name-generator"],
  ["Villain", "villain-name-generator"],
  ["Dragon", "dragon-name-generator"],
  ["Kingdom", "kingdom-name-generator"],
  ["City", "city-name-generator"]
];

const imageFiles = {
  city: "City.webp",
  darkElf: "Dark Elf.webp",
  dragon: "Dragon.webp",
  dwarf: "Dwarf.webp",
  fantasyFemale: "Human Woman.webp",
  fantasyMale: "Human Male.webp",
  highElf: "High Elf.webp",
  kingdom: "Kingdom.webp",
  orc: "Orc.webp",
  villain: "Villain.webp",
  woodElf: "Wood Elf.webp"
};

const pages = {
  "orc-name-generator": {
    type: "Orc",
    data: "orc",
    title: "Orc Name Generator (With Lore) | Forge Fantasy",
    description: "Generate curated orc names with lore for fantasy characters, stories, RPG campaigns, and worldbuilding.",
    intro: "Forge orc names for warriors, clan chiefs, scouts, smiths, exiles, and battle-scarred heroes. Every result includes a name and lore snippet.",
    sampleName: "Grakh",
        sampleLore: "Short and sharp, Grakh sounds like a name barked across a battle line.",
    article: [
      "A strong orc name should feel physical, direct, and memorable. Orc naming works best when the sound of the name carries weight before the reader knows anything else about the character. Hard consonants, short syllables, and grounded imagery give orc names their force. Names such as Thragar or Thokka Stormhide suggest a person shaped by clan life, hard travel, and battles that leave visible marks. The tone can be harsh, but it does not need to be cruel. For Forge Fantasy, orc names are written with a PG-13 heroic fantasy feel: intense, rugged, and dramatic without becoming graphic.",
      "The structure often pairs a blunt name with a clan-style name. names tend to be compact and percussive, while names point to achievements, scars, tools, animals, terrain, or clan identity. A strong example should feel memorable without sounding borrowed. This kind of naming lets the result work for warriors, scouts, smiths, rivals, and honorable leaders instead of only one-note villains.",
      "Culturally, these names draw from broad fantasy ideas of clan banners, oral history, mountain passes, war drums, and survival against harsh landscapes. The best orc name gives the character a code. It can show pride, loss, loyalty, or the burden of a reputation. When you choose a generated orc name, look for the combination that hints at how the character is seen by their people and what story they still need to prove."
    ],
    use: "Use these orc names for story drafts, RPG campaigns, game characters, tavern rivals, clan leaders, and unexpected allies. For writing, choose a name that creates instant silhouette: A strong example should feel memorable without sounding borrowed. For character creation, pair the lore with a flaw, oath, or goal. In campaigns, the lore snippet can become a quest hook, a clan rumor, or the reason a warrior leaves home.",
    related: ["dwarf-name-generator", "villain-name-generator", "dragon-name-generator", "city-name-generator"]
  },
  "dwarf-name-generator": {
    type: "Dwarf",
    data: "dwarf",
    title: "Dwarf Name Generator (With Lore) | Forge Fantasy",
    description: "Generate dwarf names with lore for smiths, miners, brewers, guards, clans, and fantasy worldbuilding.",
    intro: "Create dwarf names for smiths, miners, brewers, vault guards, tunnel scouts, and stubborn heroes of the deep halls.",
    sampleName: "Brokkr",
        sampleLore: "A myth-weighted name tied to the forging of Thor's hammer and the pride of master smiths.",
    article: [
      "A good dwarf name should feel sturdy enough to survive being carved into stone. The tone is grounded, ancestral, practical, and proud. Dwarf names often sound best when they carry the rhythm of craft: hammer strikes, forge bells, mine carts, boot steps in a tunnel, and songs sung over a crowded table. The name can be compact and old-fashioned, while the name often behaves like a family mark, clan title, or inherited reputation.",
      "The generator now favors one strong name built from pronounceable syllables rather than first-and-last combinations. Shorter results can feel blunt or ancient, while longer names can feel courtly, strange, or ceremonial. The best result should be easy to say aloud and distinctive enough to carry a story without needing an added title.",
      "Culturally, dwarf names are inspired by craft societies, clan memory, apprenticeship, old grudges, feast halls, and the idea that work can be sacred. The best dwarf name suggests both personality and place. A brewer, guard, jeweler, tunnel scout, and prince should not all feel the same. When choosing a generated dwarf name, read the name and lore together. If the lore suggests exile, duty, or pride, you have instant tension for a character arc."
    ],
    use: "Use these dwarf names for novels, short stories, campaign NPCs, player characters, guild masters, smiths, guards, and lost royal lines. In writing, a dwarf name can quickly communicate family history or vocation. In RPG campaigns, the name can become a clan, mine, tavern, or ancestral hall. For character creation, combine the lore snippet with a treasured object, old debt, or craft specialty.",
    related: ["orc-name-generator", "kingdom-name-generator", "city-name-generator", "dragon-name-generator", "high-elf-name-generator"]
  },
  "dark-elf-name-generator": {
    type: "Dark Elf",
    data: "darkElf",
    title: "Dark Elf Name Generator (With Lore) | Forge Fantasy",
    description: "Generate dark elf names with lore for shadowy courts, exiles, assassins, mages, and fantasy stories.",
    intro: "Create dark elf names for assassins, mages, exiles, noble houses, spies, shadowcasters, and hidden cities. Female dark elf results are marked in the lore.",
    sampleName: "Vexara",
        sampleLore: "A female dark elf name, Vexara has vex at its root: a problem that cannot be solved.",
    article: [
      "A dark elf name should feel elegant, dangerous, and old. The tone is refined rather than blunt. Dark elf names work well when they combine soft vowels with sharper endings, creating a sound that feels beautiful but edged. A strong example should feel memorable without sounding borrowed.",
      "The structure often pairs a flowing name with a name connected to shadow, silk, stone, moonlight, poison, thorns, or noble houses. Dark elf names can feel like family names, secret titles, or signs of allegiance. Nocthar feels ancient and severe. Duskmire sounds like a place as much as a lineage. Silkspire suggests beauty, height, and danger. This style makes the generator useful for spies, exiles, spellblades, diplomats, and morally complicated nobles.",
      "Culturally, these names are inspired by underground courts, moonlit caverns, hidden temples, masked ceremonies, and the politics of old houses. The goal is not to copy any protected fantasy universe, but to capture a broad literary mood: ambition under pressure, beauty in darkness, and loyalty tested by survival. A good dark elf name should imply a private history. It should make the reader wonder what oath, betrayal, or secret follows the character into the light."
    ],
    use: "Use dark elf names for fantasy fiction, RPG campaigns, rival factions, mysterious allies, noble houses, and underworld cities. For writing, choose names that hint at status and hidden motive. For RPG characters, use the lore snippet as a bond, secret, or reason for exile. For worldbuilding, names can become house names, districts, guilds, or old bloodlines.",
    related: ["high-elf-name-generator", "wood-elf-name-generator", "villain-name-generator"]
  },
  "high-elf-name-generator": {
    type: "High Elf",
    data: "highElf",
    title: "High Elf Name Generator (With Lore) | Forge Fantasy",
    description: "Generate high elf names with noble lore for courts, towers, scholars, knights, mages, and fantasy worlds.",
    intro: "Generate radiant high elf names for nobles, scholars, envoys, spellcasters, bladedancers, ancient lorekeepers, and heirs of sunlit kingdoms. Female high elf results are marked in the lore.",
    sampleName: "Aeltharion",
        sampleLore: "Long and stately, Aeltharion suits a king, high lord, or heir raised beneath ancient banners.",
    article: [
      "A high elf name should sound polished, luminous, and ceremonial. The tone is noble, elegant, and slightly distant, as if the name belongs in a court record, a marble archive, or a song written by someone with excellent posture. High elf names often use longer syllables, open vowels, and names tied to light, towers, crowns, stars, crystal, and ancient lineages. The result should feel graceful without becoming fragile.",
      "The generator now favors one strong name built from pronounceable syllables rather than first-and-last combinations. Shorter results can feel blunt or ancient, while longer names can feel courtly, strange, or ceremonial. The best result should be easy to say aloud and distinctive enough to carry a story without needing an added title.",
      "Culturally, high elf names draw on broad fantasy images of sunlit kingdoms, crystal towers, old councils, refined education, and long memory. The best high elf name suggests history before the character speaks. It can imply privilege, discipline, pride, wisdom, or pressure. When using this generator, look for names that feel like they could appear on a treaty, an ancestral sword, a sealed letter, or a prophecy no one wants to discuss."
    ],
    use: "Use these names for high fantasy stories, RPG nobles, ancient mages, diplomats, royal heirs, and elegant rivals. In writing, a high elf name can establish social rank and cultural distance quickly. In RPG campaigns, the lore snippet can become a court obligation, family secret, or reason for leaving a protected city. For character creation, pair the lore with a conflict between duty and compassion.",
    related: ["wood-elf-name-generator", "dark-elf-name-generator", "kingdom-name-generator", "fantasy-female-name-generator"]
  },
  "wood-elf-name-generator": {
    type: "Wood Elf",
    data: "woodElf",
    title: "Wood Elf Name Generator (With Lore) | Forge Fantasy",
    description: "Generate wood elf names with lore for rangers, archers, herbalists, scouts, druids, and forest guardians.",
    intro: "Create wood elf names for rangers, archers, herbalists, scouts, green mages, and guardians of ancient forests. Female and male results are marked in the lore.",
    sampleName: "Sylvara",
        sampleLore: "A female wood elf name, Sylvara feels silvery, grounded, and real enough to belong beneath old trees.",
    article: [
      "A wood elf name should feel alive with leaves, rain, animal tracks, old paths, and watchful silence. The tone is natural, graceful, alert, and rooted. Unlike high elf names, which often feel formal and courtly, wood elf names work best when they feel close to the ground. They should suggest someone who knows the forest by sound, season, and scent. A strong example should feel memorable without sounding borrowed.",
      "The structure often pairs a lyrical name with a nature-based name. names may refer to trees, herbs, trails, weather, birds, streams, roots, thorns, or hidden groves. Greenbough suggests shelter and growth. Fernwhisper implies stealth and softness. Oakenshade feels old and protective. This naming style can fit rangers, scouts, archers, herbalists, druids, guides, and guardians who know that the wilderness is beautiful but not harmless.",
      "Culturally, these names draw from broad forest fantasy, seasonal rituals, oral tradition, animal signs, and communities that value balance with the land. A good wood elf name should not sound decorative only. It should imply practice: tracking, healing, guarding, remembering, and surviving. When choosing a generated name, think about what part of the forest shaped the character. Were they raised by rivers, high branches, thorn paths, or a burned grove that still blooms?"
    ],
    use: "Use wood elf names for forest campaigns, wilderness guides, archers, herbalists, green mages, and characters who stand between civilization and the wild. In fiction, In RPG campaigns, the lore snippet can become a quest seed, a sacred grove, or a warning from the forest. For character creation, connect the name to an animal, tree, season, or vow.",
    related: ["high-elf-name-generator", "dark-elf-name-generator", "city-name-generator", "orc-name-generator"]
  },
  "villain-name-generator": {
    type: "Villain",
    data: "villain",
    title: "Villain Name Generator (With Lore) | Forge Fantasy",
    description: "Generate villain names with lore for dark lords, tyrants, rivals, masterminds, and fantasy antagonists.",
    intro: "Generate villain and arch-enemy names for conquerors, sorcerers, assassins, cosmic threats, and warlords. Every result includes a dread epithet and lore snippet.",
    sampleName: "Vrael, The Bloodletter",
        sampleLore: "Survivors use this name for a conqueror whose victories are counted in wounds.",
    article: [
      "A strong villain name should be memorable before it is explained. The tone can be ominous, noble, theatrical, cold, tragic, or quietly threatening. The best villain names are easy to say and difficult to forget. They often use hard consonants, dark imagery, titles, family names, or symbolic words tied to ruin, crowns, shadows, thorns, betrayal, ash, and forbidden power. A villain name should feel like it belongs in a warning.",
      "The generator now favors one strong name built from pronounceable syllables rather than first-and-last combinations. Shorter results can feel blunt or ancient, while longer names can feel courtly, strange, or ceremonial. The best result should be easy to say aloud and distinctive enough to carry a story without needing an added title.",
      "Culturally, villain names can borrow broad inspiration from monarchy, old wars, forbidden orders, haunted castles, secret councils, and broken promises. The key is to keep the name original and suited to your world. A good villain is rarely evil in their own mind. Their name should leave room for motive: grief, pride, revenge, fear, ambition, or a belief that cruelty is necessary. That tension makes the name useful for more than a final boss."
    ],
    use: "Use villain names for novels, RPG campaigns, recurring rivals, cursed rulers, corrupt mentors, and shadowy organizations. In writing, the name can set the reader's expectations before the villain appears. In a campaign, the lore snippet can become a rumor, wanted poster, prophecy, or final reveal. For character creation, pair the lore with a sympathetic wound so the antagonist has more depth than a title alone.",
    related: ["dark-elf-name-generator", "orc-name-generator", "dwarf-name-generator", "dragon-name-generator", "kingdom-name-generator"]
  },
  "fantasy-male-name-generator": {
    type: "Fantasy Male",
    data: "fantasyMale",
    title: "Fantasy Male Name Generator (With Lore) | Forge Fantasy",
    description: "Generate fantasy male names with lore for heroes, knights, princes, rangers, mages, and storytellers.",
    intro: "Create fantasy male names for heroes, knights, princes, rangers, mages, mercenaries, scholars, and wanderers. Each result is a male name with a short lore snippet.",
    sampleName: "Aldric",
        sampleLore: "A male hero name, Aldric feels old, solid, and older than the last war.",
    resultLabel: "Male Name",
    buttonLabel: "Generate Male Name",
    article: [
      "A fantasy male name can sound heroic, noble, rugged, scholarly, haunted, or quietly practical depending on the character you want to build. The best names do not only announce strength. They suggest background, pressure, and a role inside the story. A strong name should suggest role and mood without becoming hard to read. Tone matters because a name is often the reader's first clue about status, culture, and expectation.",
      "The generator now favors one strong name built from pronounceable syllables rather than first-and-last combinations. Shorter results can feel blunt or ancient, while longer names can feel courtly, strange, or ceremonial. The best result should be easy to say aloud and distinctive enough to carry a story without needing an added title.",
      "Culturally, these names draw from broad heroic fantasy, medieval romance, frontier roads, royal courts, old houses, and wandering adventurers. The goal is original literary flavor rather than copying any protected setting. A strong fantasy male name should leave room for complexity. The character may be brave but uncertain, noble but exiled, charming but burdened, or ordinary until the story asks something extraordinary of him. The lore helps turn a name into a starting point for conflict."
    ],
    use: "Use these names for fantasy novels, RPG characters, campaign NPCs, noble families, wandering swordsmen, young heirs, rival knights, and mysterious strangers. In writing, the name can suggest homeland, reputation, or an inherited burden. In RPG campaigns, the lore snippet can become a background bond, a secret oath, or a reason for leaving home. For character creation, pair the name with a flaw, keepsake, mentor, and personal vow.",
    related: ["fantasy-female-name-generator", "villain-name-generator", "dragon-name-generator", "kingdom-name-generator", "city-name-generator"]
  },
  "fantasy-female-name-generator": {
    type: "Fantasy Female",
    data: "fantasyFemale",
    title: "Fantasy Female Name Generator (With Lore) | Forge Fantasy",
    description: "Generate fantasy female names with lore for heroines, queens, mages, warriors, healers, and storytellers.",
    intro: "Create clearly female fantasy names for heroines, queens, knights, bards, healers, mages, and wanderers. Each result includes a short lore snippet.",
    sampleName: "Aelindra",
        sampleLore: "A female fantasy name, Aelindra suits a graceful wanderer with old magic in her bloodline.",
    resultLabel: "Female Name",
    buttonLabel: "Generate Female Name",
    article: [
      "A fantasy female name can be elegant, fierce, lyrical, grounded, regal, or strange depending on the story you want to tell. The tone should match the character's role without trapping her inside it. A queen, hedge witch, knight, sailor, bard, and runaway heir can all have beautiful names, but the sound and name should point toward different lives. Names should carry grace while still leaving room for strength.",
      "The generator now favors one strong name built from pronounceable syllables rather than first-and-last combinations. Shorter results can feel blunt or ancient, while longer names can feel courtly, strange, or ceremonial. The best result should be easy to say aloud and distinctive enough to carry a story without needing an added title.",
      "Culturally, these names draw from broad fairy-tale, medieval, mythic, and high fantasy moods without copying protected settings. A strong fantasy female name should feel like it could appear in a song, royal record, battle tale, or traveler's journal. The goal is not only beauty. The goal is story potential. Choose a name that hints at what the character protects, what she has lost, what she wants, or what people wrongly assume about her."
    ],
    use: "Use these names for fantasy novels, RPG characters, campaign NPCs, royal families, wandering mages, knights, healers, and legendary figures. In writing, the lore can guide personality or theme. In RPG campaigns, the lore snippet can become a bond, ideal, secret, or rumor. For character creation, combine the name with a homeland, symbol, and personal vow.",
    related: ["fantasy-male-name-generator", "high-elf-name-generator", "city-name-generator", "kingdom-name-generator", "villain-name-generator"]
  },
  "dragon-name-generator": {
    type: "Dragon",
    data: "dragon",
    title: "Dragon Name Generator (With Lore) | Forge Fantasy",
    description: "Generate dragon names with lore for ancient wyrms, sky tyrants, guardians, and dark fantasy worlds.",
    intro: "Generate dragon names for ancient wyrms, hoard keepers, sky rulers, mountain guardians, sea terrors, and legendary beasts. Female dragon results are marked in the lore.",
    sampleName: "Varrothex",
        sampleLore: "The double-r gives Varrothex a rolling, unstoppable quality fit for a world-ending dragon.",
    article: [
      "A good dragon name should feel ancient before it feels complicated. This generator now favors short roots inspired by Old Norse, Icelandic, and Celtic-sounding words for things like poison, storm, mist, shadow, fire, frost, ravens, serpents, and old waters. The result should feel like something a frightened village might preserve in a warning song.",
      "The structure is intentionally simple. Some names are strong standalone mythic names, while others combine a short descriptive root with a hard mythic ending such as ir, ax, ox, or on. Names like Nidhogg, Beithir, Eiturdreki, Faug, Eiturax, or Taranon feel direct and memorable without becoming long strings of random syllables.",
      "Culturally, these dragon names draw from broad northern and Celtic folklore moods: root-gnawing monsters, lightning serpents, poison dragons, mist-haunting wyrms, sea beasts, curse names, and creatures associated with the dead. The best dragon name should suggest why people remember it. Maybe the dragon fouled a river, guarded a pass, hid in fog, or became the reason no one sleeps near old ruins."
    ],
    use: "Use dragon names for novels, RPG bosses, ancient guardians, world-ending legends, noble mounts, or mysterious patrons. In a campaign, the lore snippet can become a lair rumor, treasure hook, prophecy, or diplomatic threat. In fiction, connect the dragon name to a mountain, ruined kingdom, old oath, or forbidden bargain so the creature feels embedded in the world rather than dropped onto the page.",
    related: ["kingdom-name-generator", "villain-name-generator"]
  },
  "kingdom-name-generator": {
    type: "Kingdom",
    data: "kingdom",
    title: "Kingdom Name Generator (With Lore) | Forge Fantasy",
    description: "Generate kingdom names with lore for fantasy realms, empires, crownlands, borders, and worldbuilding.",
    intro: "Create kingdom names for realms, empires, crownlands, border marches, fallen thrones, and worldbuilding maps. Each result includes lore.",
    sampleName: "Valdenmoor",
        sampleLore: "Valdenmoor rules over wind-scoured moors, ancient barrows, and villages that keep old warnings alive. Its court settles disputes with ceremony first and steel only when ceremony fails, and a lost heir has returned with witnesses no one can easily dismiss.",
    article: [
      "A good kingdom name should sound like it belongs on a map, a treaty, and a battlefield banner. The tone can be noble, harsh, ancient, hopeful, or doomed, but it needs a clear sense of place. Kingdom names often combine images of geography, rule, and identity: valleys, crowns, marches, walls, rivers, thrones, havens, and fields. A strong example should feel memorable without sounding borrowed.",
      "The generator now favors one strong name built from pronounceable syllables rather than first-and-last combinations. Shorter results can feel blunt or ancient, while longer names can feel courtly, strange, or ceremonial. The best result should be easy to say aloud and distinctive enough to carry a story without needing an added title.",
      "Culturally, kingdom names are inspired by royal lineages, border wars, harvest regions, mountain fortresses, river valleys, and the stories people tell to justify power. A strong kingdom name should imply questions. Who founded it? What does its banner show? What does it fear? Which neighboring realm claims it should not exist? The lore helps turn a map label into a living political space with history, conflict, and stakes."
    ],
    use: "Use kingdom names for fantasy maps, campaign settings, royal houses, wars of succession, old empires, and neighboring realms. For writing, choose a name that tells readers what kind of pressure the realm creates. In RPG campaigns, the lore can become a political secret, border dispute, lost heir, or reason the party is summoned. You can also reuse generated kingdom names for provinces, duchies, alliances, or fallen civilizations.",
    related: ["city-name-generator", "dragon-name-generator", "villain-name-generator", "fantasy-male-name-generator"]
  },
  "city-name-generator": {
    type: "Fantasy Town",
    data: "city",
    title: "Fantasy Town Name Generator (With Lore) | Forge Fantasy",
    description: "Generate fantasy town names with lore for villages, trade towns, forest settlements, ports, and campaign maps.",
    intro: "Generate fantasy town names for villages, trade towns, forest settlements, ports, border posts, and campaign maps. Each result includes lore.",
    sampleName: "Mistwood",
        sampleLore: "Mistwood sits where old forest paths meet the last honest road. Its market opens before sunrise and closes only after the watch has counted every wagon, and an old boundary stone has started attracting offerings again.",
    resultLabel: "Town Name",
    buttonLabel: "Generate Town Name",
    article: [
      "A good fantasy town name should feel usable in dialogue and visible on a map. Towns are places of trade, rumor, danger, harvest, local law, old bridges, suspicious inns, and families who remember too much. Their names often come from landmarks, founders, gates, rivers, mills, woods, moors, towers, bells, crossings, harbors, or old magical events. A strong example should feel memorable without sounding borrowed.",
      "The generator now favors one strong name built from pronounceable syllables rather than first-and-last combinations. Shorter results can feel blunt or ancient, while longer names can feel courtly, strange, or ceremonial. The best result should be easy to say aloud and distinctive enough to carry a story without needing an added title.",
      "Culturally, town names draw from trade routes, defensive walls, migration, guild power, religious centers, border roads, old farms, and the practical reasons settlements become important. A strong town name should suggest what people do there. Do they bargain, worship, hide, smuggle, harvest, heal, or survive? The lore provides a seed for local tensions, rumors, landmarks, and visual identity. The best town names make readers wonder what waits beyond the gate."
    ],
    use: "Use fantasy town names for villages, ports, market towns, border posts, magical crossroads, ruined settlements, guild outposts, and adventure hubs. In fiction, the name can establish atmosphere before a character arrives. In RPG campaigns, the lore snippet can become a first quest, local rumor, faction conflict, or reason the town matters. Try pairing a generated town with a mayor, landmark, festival, local crime, and nearby road.",
    related: ["kingdom-name-generator", "dragon-name-generator", "dwarf-name-generator"]
  }
};

function nav(current, prefix = "../") {
  return navItems.map(([label, slug]) => `<a ${slug === current ? 'aria-current="page" ' : ""}href="${prefix}${slug}/">${label}</a>`).join("");
}

function languageControl() {
  return `<div class="language-control" aria-label="Language translator"><span id="languageLabel">Language</span><div class="language-menu"><button id="languageToggle" class="language-toggle" type="button" aria-haspopup="listbox" aria-expanded="false" aria-labelledby="languageLabel languageToggle">English</button><div id="languageOptions" class="language-options" role="listbox" aria-labelledby="languageLabel"><button type="button" role="option" data-lang="">English</button><button type="button" role="option" data-lang="es">Spanish</button><button type="button" role="option" data-lang="fr">French</button><button type="button" role="option" data-lang="nl">Dutch</button><button type="button" role="option" data-lang="zh-CN">Chinese</button><button type="button" role="option" data-lang="ru">Russian</button></div></div><div id="google_translate_element" aria-hidden="true"></div></div>`;
}

function footer(prefix = "../") {
  return `<footer class="site-footer"><nav class="footer-links" aria-label="Footer navigation"><a href="${prefix}privacy-policy/">Privacy Policy</a><a href="${prefix}terms-of-use/">Terms of Use</a><a href="${prefix}disclaimer/">Disclaimer</a><a href="${prefix}contact/">Contact</a><a href="${prefix}about/">About</a><a href="${prefix}sitemap.xml">Sitemap</a></nav><p>Forge Fantasy. Forge Names. Build Worlds.</p></footer>`;
}

function indefiniteArticle(type) {
  return /^(Angel|Elf|Orc)/.test(type) ? "an" : "a";
}

function imagePlaceholder(page) {
  const file = imageFiles[page.data];

  if (file) {
    const src = `../images/${file.replace(/ /g, "%20")}`;
    return `<figure class="generator-image generator-image-placeholder image-${page.data}"><img src="${src}" alt="${page.type} fantasy artwork" loading="lazy" decoding="async"></figure>`;
  }

  return `<figure class="generator-image-placeholder image-${page.data}" role="img" aria-label="${page.type} image placeholder"></figure>`;
}

function faqJson(type) {
  const faqs = [
    [`What are good ${type} names?`, `Good ${type} names match the tone of the character and feel natural inside a fantasy world.`],
    [`How are ${type} names created?`, `The generator combines local syllable pools with short lore snippets written for original fantasy settings.`],
    [`Can I use these names in my book?`, `You can use the generated names for inspiration in books, stories, games, and campaign notes. Review important names before publication.`],
    [`Are these names suitable for RPGs?`, `Yes. The names are designed for RPG characters, NPCs, villains, allies, factions, and campaign worldbuilding.`],
    [`Do these names include lore?`, `Yes. Every generator result includes a name and short lore snippet.`]
  ];
  return JSON.stringify({
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map(([q, a]) => ({
      "@type": "Question",
      name: q,
      acceptedAnswer: { "@type": "Answer", text: a }
    }))
  });
}

function generatorPage(slug, page) {
  const type = page.type;
  const article = indefiniteArticle(type);
  const related = page.related.map((rel) => {
    const label = navItems.find(([ itemSlug]) => itemSlug === rel)?.[0] || rel;
    return `<a href="../${rel}/">${label}</a>`;
  }).join("");
  const resultLabel = page.resultLabel || "Name";
  const buttonLabel = page.buttonLabel || "Generate Name";
  const faqs = [
    [`What are good ${type} names?`, `Good ${type} names fit the character's tone, culture, and role in the story.`],
    [`How are ${type} names created?`, `They are built from local syllable pools and lore snippets.`],
    [`Can I use these names in my book?`, `Yes, use them as creative inspiration and review final names for your own project needs.`],
    [`Are these names suitable for RPGs?`, `Yes. They work well for player characters, NPCs, factions, rivals, and campaign notes.`],
    [`Do these names include lore?`, `Yes. Every result includes a name and short lore snippet.`],
    [`Are these names original?`, `Yes. The word banks and lore are written for Forge Fantasy and avoid protected fantasy universes.`]
  ];

  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>${page.title}</title>
    <meta name="description" content="${page.description}">
    <link rel="canonical" href="${domain}/${slug}/">
    <link rel="stylesheet" href="../styles.css?v=${assetVersion}">
    ${adsenseScript}
    <script src="../script.js?v=${assetVersion}" defer></script>
    <script type="application/ld+json">${faqJson(type)}</script>
  </head>
  <body data-generator="${page.data}">
    <header class="site-header">
      <div class="brand-wrap"><a class="brand" href="../">Forge Fantasy</a><p class="tagline">Forge Names. Build Worlds.</p></div>
      <nav class="nav" aria-label="Main navigation">${nav(slug)}</nav>
      ${languageControl()}
    </header>
    <main class="page-shell">
      <section class="intro"><h1>${type} Name Generator</h1><p>${page.intro}</p></section>
      <div class="content-grid">
        <section class="generator-panel" aria-labelledby="generator-title">
          <h2 id="generator-title">Generate ${article} ${type} Name</h2>
          <div class="result-box" aria-live="polite"><span class="result-label">${resultLabel}</span><strong id="nameResult">${page.sampleName}</strong></div>
          <div class="result-meta"><div class="result-detail"><span class="result-label">Lore</span><p id="loreResult">${page.sampleLore}</p></div></div>
          <div class="actions"><button id="generateBtn" type="button">${buttonLabel}</button><button id="copyBtn" class="secondary" type="button">Copy</button></div>
        </section>
        <aside class="ad-placeholder">Advertisement</aside>
      </div>
      ${imagePlaceholder(page)}
      <section class="content-section"><h2>What Makes ${article} ${type} Name?</h2>${page.article.map((text) => `<p>${text}</p>`).join("")}<p>When refining a generated result, read the name aloud and imagine how it would appear in dialogue, on a map, in a royal record, or in a campaign note. A useful fantasy name should be easy enough to remember but distinctive enough to suggest a culture for readers and players. You can also adjust spelling, shorten a result, or reuse the lore as a title, place note, clan motto, or rumor. The strongest names usually do more than sound interesting: they imply history, status, conflict, and a reason the character belongs in the world.</p></section>
      <section class="content-section"><h2>How to Use These Names</h2><p>${page.use}</p></section>
      <div class="ad-placeholder ad-inline">Advertisement</div>
      <section class="content-section"><h2>FAQ</h2><div class="faq-list">${faqs.map(([q, a]) => `<div class="faq-item"><h3>${q}</h3><p>${a}</p></div>`).join("")}</div></section>
      <section class="content-section"><h2>Try more generators:</h2><div class="internal-links">${related}</div></section>
      <div class="ad-placeholder ad-inline">Advertisement</div>
    </main>
    ${footer()}
  </body>
</html>
`;
}

Object.entries(pages).forEach(([slug, page]) => {
  fs.mkdirSync(path.join(root, slug), { recursive: true });
  fs.writeFileSync(path.join(root, slug, "index.html"), generatorPage(slug, page));
});

["about", "privacy-policy", "contact", "terms-of-use", "disclaimer"].forEach((slug) => {
  fs.mkdirSync(path.join(root, slug), { recursive: true });
});

fs.writeFileSync(path.join(root, "about", "index.html"), `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>About Forge Fantasy | Fantasy Name Generators</title>
    <meta name="description" content="Learn about Forge Fantasy, a fantasy name generator site for writers, RPG creators, and storytellers.">
    <link rel="canonical" href="${domain}/about/">
    <link rel="stylesheet" href="../styles.css?v=${assetVersion}">
    ${adsenseScript}
    <script src="../script.js?v=${assetVersion}" defer></script>
  </head>
  <body>
    <header class="site-header"><div class="brand-wrap"><a class="brand" href="../">Forge Fantasy</a><p class="tagline">Forge Names. Build Worlds.</p></div><nav class="nav" aria-label="Main navigation">${nav("", "../")}</nav>${languageControl()}</header>
    <main class="page-shell"><section class="content-section"><p class="eyebrow">About</p><h1>About Forge Fantasy</h1><p>Forge Fantasy helps writers, RPG creators, and storytellers generate names with lore.</p><p>The site is built for quick inspiration: choose a generator, create a name, and use the lore snippet as a spark for a character, faction, place, or scene.</p></section><div class="ad-placeholder ad-inline">Advertisement</div></main>
    ${footer()}
  </body>
</html>
`);

fs.writeFileSync(path.join(root, "privacy-policy", "index.html"), `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Privacy Policy | Forge Fantasy</title>
    <meta name="description" content="Read the Forge Fantasy privacy policy, including cookies, analytics, Google AdSense, third-party ads, and opt-out choices.">
    <link rel="canonical" href="${domain}/privacy-policy/">
    <link rel="stylesheet" href="../styles.css?v=${assetVersion}">
    ${adsenseScript}
    <script src="../script.js?v=${assetVersion}" defer></script>
  </head>
  <body>
    <header class="site-header"><div class="brand-wrap"><a class="brand" href="../">Forge Fantasy</a><p class="tagline">Forge Names. Build Worlds.</p></div><nav class="nav" aria-label="Main navigation">${nav("", "../")}</nav>${languageControl()}</header>
    <main class="page-shell">
      <section class="content-section"><p class="eyebrow">Privacy policy</p><h1>Privacy Policy</h1><p>Forge Fantasy is a fantasy name generator website. The generator runs in your browser and does not require an account to use.</p><h2>Data Collection</h2><p>Forge Fantasy may collect basic usage information such as pages visited, approximate device type, browser type, referring pages, and general traffic patterns. If you contact us by email, we may use your email address and message content to respond to you.</p><h2>Cookies</h2><p>This site may use cookies or similar technologies to remember preferences, measure traffic, improve performance, and support advertising. You can disable cookies through your browser settings, but some features or ad experiences may work differently.</p><h2>Google AdSense and Advertising</h2><p>Forge Fantasy may use Google AdSense in the future to display advertisements. Google and other third-party ad vendors may use cookies to serve ads based on your prior visits to this and other websites.</p><h2>Third-Party Ad Vendors</h2><p>Third-party vendors, including Google, may use advertising cookies, measurement tools, and similar technologies to personalize ads, limit repeated ads, and measure ad performance. These vendors may collect information according to their own privacy policies.</p><h2>Opting Out of Personalized Ads</h2><p>You can opt out of personalized ads from Google by visiting <a href="https://www.google.com/settings/ads">Google Ads Settings</a>. You can also learn more about advertising choices at <a href="https://www.aboutads.info/choices/">aboutads.info</a>.</p></section>
      <div class="ad-placeholder ad-inline">Advertisement</div>
    </main>
    ${footer()}
  </body>
</html>
`);

fs.writeFileSync(path.join(root, "contact", "index.html"), `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Contact | Forge Fantasy</title>
    <meta name="description" content="Contact Forge Fantasy with questions, feedback, corrections, and fantasy name generator suggestions.">
    <link rel="canonical" href="${domain}/contact/">
    <link rel="stylesheet" href="../styles.css?v=${assetVersion}">
    ${adsenseScript}
    <script src="../script.js?v=${assetVersion}" defer></script>
  </head>
  <body>
    <header class="site-header"><div class="brand-wrap"><a class="brand" href="../">Forge Fantasy</a><p class="tagline">Forge Names. Build Worlds.</p></div><nav class="nav" aria-label="Main navigation">${nav("", "../")}</nav>${languageControl()}</header>
    <main class="page-shell"><section class="content-section"><p class="eyebrow">Contact</p><h1>Contact Forge Fantasy</h1><p>Have a generator request, correction, ad inquiry, or idea for Forge Fantasy?</p><p>Email: <a href="mailto:${contactEmail}">${contactEmail}</a></p></section><div class="ad-placeholder ad-inline">Advertisement</div></main>
    ${footer()}
  </body>
</html>
`);

fs.writeFileSync(path.join(root, "terms-of-use", "index.html"), `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Terms of Use | Forge Fantasy</title>
    <meta name="description" content="Read the Forge Fantasy terms of use for fantasy name generators, generated names, lore, website content, ads, and links.">
    <link rel="canonical" href="${domain}/terms-of-use/">
    <link rel="stylesheet" href="../styles.css?v=${assetVersion}">
    ${adsenseScript}
    <script src="../script.js?v=${assetVersion}" defer></script>
  </head>
  <body>
    <header class="site-header"><div class="brand-wrap"><a class="brand" href="../">Forge Fantasy</a><p class="tagline">Forge Names. Build Worlds.</p></div><nav class="nav" aria-label="Main navigation">${nav("", "../")}</nav>${languageControl()}</header>
    <main class="page-shell">
      <section class="content-section"><p class="eyebrow">Terms</p><h1>Terms of Use</h1><p>By using Forge Fantasy, you agree to use this website and its fantasy name generators responsibly and in accordance with these terms.</p><h2>Use of the Site</h2><p>Forge Fantasy is provided as a creative inspiration tool for writers, RPG creators, worldbuilders, and storytellers. You may use the generators to create ideas for characters, places, factions, campaigns, stories, and personal projects.</p><h2>Generated Names and Lore</h2><p>Generated names and lore snippets are intended as creative starting points. You may adapt generated results for your own projects, including commercial creative projects, but you are responsible for reviewing important names before publication. Forge Fantasy does not guarantee that any generated result is unique, unused elsewhere, or suitable for every legal or publishing need.</p><h2>Original Website Content</h2><p>The website design, written page content, generator structure, and local word banks belong to Forge Fantasy unless otherwise noted. Please do not copy, republish, scrape, or redistribute full pages or large parts of the site as your own competing resource.</p><h2>Acceptable Use</h2><p>You agree not to misuse the site, interfere with its operation, attempt unauthorized access, overload the service with automated requests, or use the content for unlawful purposes.</p><h2>Ads and External Links</h2><p>Forge Fantasy may display advertisements, affiliate links, or links to third-party websites. Those third parties may have their own terms and privacy policies, and Forge Fantasy is not responsible for external websites or services.</p><h2>Changes to These Terms</h2><p>These terms may be updated as Forge Fantasy grows. Continued use of the site after updates means you accept the revised terms.</p><h2>Contact</h2><p>Questions about these terms can be sent to <a href="mailto:${contactEmail}">${contactEmail}</a>.</p></section>
      <div class="ad-placeholder ad-inline">Advertisement</div>
    </main>
    ${footer()}
  </body>
</html>
`);

fs.writeFileSync(path.join(root, "disclaimer", "index.html"), `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Disclaimer | Forge Fantasy</title>
    <meta name="description" content="Read the Forge Fantasy disclaimer about generated names, lore, creative inspiration, ads, affiliate links, and external websites.">
    <link rel="canonical" href="${domain}/disclaimer/">
    <link rel="stylesheet" href="../styles.css?v=${assetVersion}">
    ${adsenseScript}
    <script src="../script.js?v=${assetVersion}" defer></script>
  </head>
  <body>
    <header class="site-header"><div class="brand-wrap"><a class="brand" href="../">Forge Fantasy</a><p class="tagline">Forge Names. Build Worlds.</p></div><nav class="nav" aria-label="Main navigation">${nav("", "../")}</nav>${languageControl()}</header>
    <main class="page-shell">
      <section class="content-section"><p class="eyebrow">Disclaimer</p><h1>Disclaimer</h1><p>Forge Fantasy provides fantasy names and lore snippets for entertainment, writing inspiration, RPG preparation, and worldbuilding. The site does not provide legal, publishing, trademark, or professional advice.</p><h2>Creative Inspiration</h2><p>Generated names and lore are meant to spark ideas. While Forge Fantasy avoids protected fantasy universes and recognizable copyrighted settings, you should still review names before using them in a published or commercial project.</p><h2>No Guarantee of Uniqueness</h2><p>Because names can be created, adapted, or used by many people across the internet and in fiction, Forge Fantasy cannot guarantee that a generated name is unique or free from all possible conflicts.</p><h2>Advertisements and Affiliate Links</h2><p>Forge Fantasy may display advertisements or affiliate links in the future. Advertising networks and external websites may collect data according to their own policies. Sponsored or third-party content does not represent an endorsement of every claim, product, or service shown.</p><h2>External Websites</h2><p>Links to other websites are provided for convenience or context. Forge Fantasy is not responsible for the content, availability, or policies of third-party websites.</p><h2>Contact</h2><p>Questions about this disclaimer can be sent to <a href="mailto:${contactEmail}">${contactEmail}</a>.</p></section>
      <div class="ad-placeholder ad-inline">Advertisement</div>
    </main>
    ${footer()}
  </body>
</html>
`);

const sitemap = ["/", ...Object.keys(pages).map((slug) => `/${slug}/`), "/privacy-policy/", "/terms-of-use/", "/disclaimer/", "/contact/", "/about/"];
fs.writeFileSync(path.join(root, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${sitemap.map((item) => `  <url><loc>${domain}${item}</loc></url>`).join("\n")}
</urlset>
`);

fs.writeFileSync(path.join(root, "robots.txt"), `User-agent: *
Allow: /

Sitemap: ${domain}/sitemap.xml
`);





const fs = require("fs");
const path = require("path");

const root = __dirname;
const domain = "https://forge-fantasy.com";
const assetVersion = "20260521-remove-elf-angel-demon";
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
    description: "Generate original orc names with lore for fantasy characters, stories, RPG campaigns, and worldbuilding.",
    intro: "Forge orc names for warriors, clan chiefs, scouts, smiths, exiles, and battle-scarred heroes. Every result includes a name and lore snippet.",
    sampleName: "Thragar",
        sampleLore: "Born beside a war drum, this orc learned that courage is a duty before it is a song.",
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
    sampleName: "Ketrild",
        sampleLore: "Born near the forge bells, this dwarf learned rhythm from hammer and heart.",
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
    intro: "Create dark elf names for assassins, mages, exiles, noble houses, spies, and hidden cities. Each result includes a name and lore snippet.",
    sampleName: "Velorun",
        sampleLore: "Raised among crystal caverns, this dark elf learned that elegance can be sharper than steel.",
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
    intro: "Generate radiant high elf names for nobles, scholars, envoys, spellcasters, and heirs of sunlit kingdoms.",
    sampleName: "Vaelari",
        sampleLore: "Born among crystal towers of an ancient sunlit kingdom, Vaelari carries the burden of a forgotten oath.",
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
    intro: "Create wood elf names for rangers, archers, herbalists, scouts, green mages, and guardians of ancient forests.",
    sampleName: "Sylwen",
        sampleLore: "Raised beneath a roof of leaves, this wood elf learned every trail by scent and shadow.",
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
    intro: "Generate villain names for tyrants, cursed queens, dark lords, schemers, rivals, and masterminds. Every result includes a lore snippet.",
    sampleName: "Veyren",
        sampleLore: "Their legend spreads before they ever enter the room.",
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
    intro: "Create fantasy male names for heroes, knights, princes, rangers, mages, mercenaries, scholars, and wanderers. Each result includes a short lore snippet.",
    sampleName: "Tavar",
        sampleLore: "Raised near the old border road, he learned that courage often begins as responsibility.",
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
    intro: "Create fantasy female names for heroines, queens, knights, bards, healers, mages, and wanderers. Each result includes a short lore snippet.",
    sampleName: "Calira",
        sampleLore: "Her kindness has ended more wars than another warrior's blade.",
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
    intro: "Generate dragon names for ancient wyrms, hoard keepers, sky rulers, mountain guardians, and legendary beasts. Each result includes lore.",
    sampleName: "Vesperyx",
        sampleLore: "This dragon slept beneath a ruined citadel until the bells of a lost kingdom rang again.",
    article: [
      "A good dragon name should feel ancient before it feels complicated. Dragons are not ordinary creatures in fantasy; they are weather, memory, danger, greed, wisdom, and myth given a body. Their names often benefit from hard consonants, long vowels, and endings that sound older than the kingdoms around them. A strong example should feel memorable without sounding borrowed.",
      "The generator now favors one strong name built from pronounceable syllables rather than first-and-last combinations. Shorter results can feel blunt or ancient, while longer names can feel courtly, strange, or ceremonial. The best result should be easy to say aloud and distinctive enough to carry a story without needing an added title.",
      "Culturally, dragon names draw from broad mythic patterns: mountain caves, hoards, old bargains, volcanic sleep, sky omens, and rulers who fear anything older than their own crowns. The best dragon name should suggest why people remember it. Maybe the dragon destroyed a city, guarded a sacred pass, brokered a treaty, or slept through an age of war. Use the lore to decide whether the dragon is a monster, sovereign, oracle, or force of nature."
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
    sampleName: "Eryndor",
        sampleLore: "This kingdom rose from a battlefield where enemies buried their swords beneath the same hill.",
    article: [
      "A good kingdom name should sound like it belongs on a map, a treaty, and a battlefield banner. The tone can be noble, harsh, ancient, hopeful, or doomed, but it needs a clear sense of place. Kingdom names often combine images of geography, rule, and identity: valleys, crowns, marches, walls, rivers, thrones, havens, and fields. A strong example should feel memorable without sounding borrowed.",
      "The generator now favors one strong name built from pronounceable syllables rather than first-and-last combinations. Shorter results can feel blunt or ancient, while longer names can feel courtly, strange, or ceremonial. The best result should be easy to say aloud and distinctive enough to carry a story without needing an added title.",
      "Culturally, kingdom names are inspired by royal lineages, border wars, harvest regions, mountain fortresses, river valleys, and the stories people tell to justify power. A strong kingdom name should imply questions. Who founded it? What does its banner show? What does it fear? Which neighboring realm claims it should not exist? The lore helps turn a map label into a living political space with history, conflict, and stakes."
    ],
    use: "Use kingdom names for fantasy maps, campaign settings, royal houses, wars of succession, old empires, and neighboring realms. For writing, choose a name that tells readers what kind of pressure the realm creates. In RPG campaigns, the lore can become a political secret, border dispute, lost heir, or reason the party is summoned. You can also reuse generated kingdom names for provinces, duchies, alliances, or fallen civilizations.",
    related: ["city-name-generator", "dragon-name-generator", "villain-name-generator", "fantasy-male-name-generator"]
  },
  "city-name-generator": {
    type: "Fantasy City",
    data: "city",
    title: "Fantasy City Name Generator (With Lore) | Forge Fantasy",
    description: "Generate fantasy city names with lore for capitals, ports, trade hubs, ruins, and campaign maps.",
    intro: "Generate fantasy city names for capitals, ports, trade hubs, ruins, magical crossroads, and campaign maps. Each result includes lore.",
    sampleName: "Saeros",
        sampleLore: "This city began as a bridge toll and grew into a power no king could ignore.",
    article: [
      "A good fantasy city name should feel usable in dialogue and visible on a map. Cities are places of trade, rumor, danger, law, hunger, celebration, and secrets. Their names often come from landmarks, founders, gates, bridges, rivers, towers, markets, bells, harbors, or old magical events. A strong example should feel memorable without sounding borrowed.",
      "The generator now favors one strong name built from pronounceable syllables rather than first-and-last combinations. Shorter results can feel blunt or ancient, while longer names can feel courtly, strange, or ceremonial. The best result should be easy to say aloud and distinctive enough to carry a story without needing an added title.",
      "Culturally, city names draw from trade routes, defensive walls, migration, guild power, religious centers, and the practical reasons settlements become important. A strong city name should suggest what people do there. Do they bargain, worship, hide, rule, smuggle, learn, or survive? The lore provides a seed for districts, local tensions, rumors, and visual identity. The best city names make readers wonder what waits beyond the gate."
    ],
    use: "Use fantasy city names for capitals, ports, market towns, magical universities, ruined cities, guild strongholds, and adventure hubs. In fiction, the name can establish atmosphere before a character arrives. In RPG campaigns, the lore snippet can become a first quest, local rumor, faction conflict, or reason the city matters. Try pairing a generated city with a ruler, district, festival, crime, and landmark.",
    related: ["kingdom-name-generator", "dragon-name-generator", "dwarf-name-generator"]
  }
};

function nav(current, prefix = "../") {
  return navItems.map(([label, slug]) => `<a ${slug === current ? 'aria-current="page" ' : ""}href="${prefix}${slug}/">${label}</a>`).join("");
}

function footer(prefix = "../") {
  return `<footer class="site-footer"><nav class="footer-links" aria-label="Footer navigation"><a href="${prefix}privacy-policy/">Privacy Policy</a><a href="${prefix}contact/">Contact</a><a href="${prefix}about/">About</a><a href="${prefix}sitemap.xml">Sitemap</a></nav><p>Forge Fantasy. Forge Names. Build Worlds.</p></footer>`;
}

function indefiniteArticle(type) {
  return /^(Angel|Elf|Orc)/.test(type) ? "an" : "a";
}

function imagePlaceholder(page) {
  const file = imageFiles[page.data];

  if (file) {
    const src = `../images/${file.replace(/ /g, "%20")}`;
    return `<figure class="generator-image generator-image-placeholder image-${page.data}"><img src="${src}" alt="${page.type} fantasy artwork" loading="lazy" decoding="async"><figcaption><span>${page.type}</span><strong>${page.type} Inspiration</strong></figcaption></figure>`;
  }

  return `<figure class="generator-image-placeholder image-${page.data}" role="img" aria-label="${page.type} image placeholder"><div><span>${page.type}</span><strong>Image Placeholder</strong><p>Replace this area with artwork depicting ${indefiniteArticle(page.type)} ${page.type.toLowerCase()}.</p></div></figure>`;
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
    <link rel="stylesheet" href="../styles.css">
    ${adsenseScript}
    <script src="../script.js?v=${assetVersion}" defer></script>
    <script type="application/ld+json">${faqJson(type)}</script>
  </head>
  <body data-generator="${page.data}">
    <header class="site-header">
      <div class="brand-wrap"><a class="brand" href="../">Forge Fantasy</a><p class="tagline">Forge Names. Build Worlds.</p></div>
      <nav class="nav" aria-label="Main navigation">${nav(slug)}</nav>
    </header>
    <main class="page-shell">
      <section class="intro"><p class="eyebrow">${type} name generator</p><h1>${type} Name Generator</h1><p>${page.intro}</p></section>
      ${imagePlaceholder(page)}
      <div class="content-grid">
        <section class="generator-panel" aria-labelledby="generator-title">
          <h2 id="generator-title">Generate ${article} ${type} Name</h2>
          <div class="result-box" aria-live="polite"><span class="result-label">Name</span><strong id="nameResult">${page.sampleName}</strong></div>
          <div class="result-meta"><div class="result-detail"><span class="result-label">Lore</span><p id="loreResult">${page.sampleLore}</p></div></div>
          <div class="actions"><button id="generateBtn" type="button">Generate Name</button><button id="copyBtn" class="secondary" type="button">Copy</button></div>
        </section>
        <aside class="ad-placeholder">Advertisement</aside>
      </div>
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

fs.mkdirSync(path.join(root, "about"), { recursive: true });
fs.writeFileSync(path.join(root, "about", "index.html"), `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>About Forge Fantasy | Fantasy Name Generators</title>
    <meta name="description" content="Learn about Forge Fantasy, a fantasy name generator site for writers, RPG creators, and storytellers.">
    <link rel="canonical" href="${domain}/about/">
    <link rel="stylesheet" href="../styles.css">
    ${adsenseScript}
    <script src="../script.js?v=${assetVersion}" defer></script>
  </head>
  <body>
    <header class="site-header"><div class="brand-wrap"><a class="brand" href="../">Forge Fantasy</a><p class="tagline">Forge Names. Build Worlds.</p></div><nav class="nav" aria-label="Main navigation">${nav("", "../")}</nav></header>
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
    <link rel="stylesheet" href="../styles.css">
    ${adsenseScript}
    <script src="../script.js?v=${assetVersion}" defer></script>
  </head>
  <body>
    <header class="site-header"><div class="brand-wrap"><a class="brand" href="../">Forge Fantasy</a><p class="tagline">Forge Names. Build Worlds.</p></div><nav class="nav" aria-label="Main navigation">${nav("", "../")}</nav></header>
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
    <link rel="stylesheet" href="../styles.css">
    ${adsenseScript}
    <script src="../script.js?v=${assetVersion}" defer></script>
  </head>
  <body>
    <header class="site-header"><div class="brand-wrap"><a class="brand" href="../">Forge Fantasy</a><p class="tagline">Forge Names. Build Worlds.</p></div><nav class="nav" aria-label="Main navigation">${nav("", "../")}</nav></header>
    <main class="page-shell"><section class="content-section"><p class="eyebrow">Contact</p><h1>Contact Forge Fantasy</h1><p>Have a generator request, correction, or idea for Forge Fantasy?</p><p>Email: <a href="mailto:contact@forge-fantasy.com">contact@forge-fantasy.com</a></p></section><div class="ad-placeholder ad-inline">Advertisement</div></main>
    ${footer()}
  </body>
</html>
`);

const sitemap = ["/", ...Object.keys(pages).map((slug) => `/${slug}/`), "/privacy-policy/", "/contact/", "/about/"];
fs.writeFileSync(path.join(root, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${sitemap.map((item) => `  <url><loc>${domain}${item}</loc></url>`).join("\n")}
</urlset>
`);

fs.writeFileSync(path.join(root, "robots.txt"), `User-agent: *
Allow: /

Sitemap: ${domain}/sitemap.xml
`);





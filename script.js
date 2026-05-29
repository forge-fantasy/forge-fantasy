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

const recentNameHistory = {};
const recentNameLimit = 30;
const generatorHistoryLimits = {
  city: 100,
  darkElf: 50,
  dwarf: 50,
  dragon: 50,
  fantasyFemale: 50,
  fantasyMale: 50,
  highElf: 50,
  orc: 50,
  villain: 49,
  woodElf: 50,
  kingdom: 99
};
const bannedNames = new Set([
  "arwen",
  "bjorn",
  "draco",
  "freydis",
  "gandalf",
  "gondor",
  "hogwarts",
  "kingslanding",
  "legolas",
  "mordor",
  "ragna",
  "ragnar",
  "rivendell",
  "smaug",
  "thorin",
  "winterfell"
]);

function kingdomLoreForName(name) {
  const lower = name.toLowerCase();
  let realm = "stands as an old realm of guarded borders, inherited claims, and banners heavy with history";

  if (lower.includes("march")) {
    realm = "is a border kingdom shaped by watchtowers, levy roads, and wars that never stay buried";
  } else if (lower.includes("hold") || lower.includes("held")) {
    realm = "is remembered as a fortified realm where stone keeps and old oaths carry equal weight";
  } else if (lower.includes("vast")) {
    realm = "sprawls across wide lands where distance itself is part of the crown's power";
  } else if (lower.includes("veil")) {
    realm = "is a mist-veiled kingdom of careful courts, guarded roads, and borders that seem to shift at dusk";
  } else if (lower.includes("moor")) {
    realm = "rules over wind-scoured moors, ancient barrows, and villages that keep old warnings alive";
  } else if (lower.includes("holm")) {
    realm = "is an old northern kingdom of cold halls, island strongholds, and stubborn bloodlines";
  } else if (lower.includes("spire")) {
    realm = "is known for high towers, mountain roads, and rulers who claim to speak from above the clouds";
  } else if (lower.includes("throne")) {
    realm = "is a realm where the crown is more than symbol: it is law, burden, and threat";
  } else if (lower.includes("hollow")) {
    realm = "grew around deep valleys and hidden roads where royal power moves quietly";
  } else if (lower.includes("fall")) {
    realm = "carries a tragic grandeur, as if every triumph is shadowed by a remembered collapse";
  } else if (lower.includes("dusk") || lower.includes("night") || lower.includes("nocth") || lower.includes("dread") || lower.includes("wraith") || lower.includes("shadow") || lower.includes("bleak")) {
    realm = "keeps a dark reputation among neighboring crowns, though its envoys deny every sinister tale";
  } else if (lower.includes("dawn") || lower.includes("golden") || lower.includes("staren") || lower.includes("star") || lower.includes("crystal") || lower.includes("silver") || lower.includes("auren") || lower.includes("sol")) {
    realm = "presents itself as a radiant kingdom of polished courts, bright banners, and carefully edited history";
  } else if (lower.includes("iron") || lower.includes("stone") || lower.includes("crag")) {
    realm = "was built on mines, mountain fortresses, hard roads, and rulers who trust walls more than promises";
  } else if (lower.includes("ember") || lower.includes("cinder") || lower.includes("ashen")) {
    realm = "carries the memory of fire in its succession laws, military rites, and blackened old ruins";
  } else if (lower.includes("thorn") || lower.includes("oak") || lower.includes("wych") || lower.includes("mire")) {
    realm = "draws power from old forests, sacred boundaries, and rural houses older than the throne";
  }

  const courtDetails = [
    "Its court settles disputes with ceremony first and steel only when ceremony fails",
    "The royal archives are sealed beneath the palace, and every dynasty claims the lock is symbolic",
    "Noble houses compete through marriages, road charters, temple patronage, and carefully staged insults",
    "Its army is loyal, but the border captains have begun answering letters more slowly",
    "The crown's festivals are beautiful enough to hide shortages, succession feuds, and unpaid debts",
    "Old law gives the monarch power, while older custom gives the countryside patience to resist it",
    "Merchants praise the roads, priests praise the temples, and spies praise the useful disorder",
    "The realm's banners are famous, though no two provinces agree on what their oldest symbol means",
    "Foreign envoys describe the kingdom as stable, which locals know is a word for well-managed tension",
    "The throne depends on guild money, rural levies, and one treaty nobody reads aloud",
    "Its castles look outward toward enemies, but its songs keep looking inward toward betrayal",
    "Every coronation repeats an oath whose original meaning has become politically inconvenient"
  ];
  const hooks = [
    "a lost heir has returned with witnesses no one can easily dismiss",
    "a border fortress has gone silent during a season when silence means invasion",
    "the royal mint has issued coins bearing the wrong ancestor",
    "an old vassal house is gathering support under the language of tradition",
    "a sacred road has closed itself to the king's soldiers",
    "a marriage treaty meant to end a war may instead begin the next one",
    "the capital's astrologers have refused to name the coming year",
    "a province has paid its taxes in weapons instead of silver",
    "the queen's council has discovered two versions of the same ancient charter",
    "pilgrims are crossing the realm to reach a shrine the crown insists does not exist",
    "a defeated enemy's banner has appeared in three market towns overnight",
    "the royal executioner has vanished before a politically necessary trial",
    "winter stores are missing from castles that officially report abundance",
    "a child in a remote village can recite laws erased from the archives",
    "the kingdom's oldest ally has sent condolences for a death that has not happened",
    "the throne room floor has cracked along the line of an old succession dispute"
  ];

  return `${name} ${realm}. ${seededPick(name, "court", courtDetails)}, and ${seededPick(name, "realm-hook", hooks)}.`;
}

function seededIndex(text, salt, length) {
  let hash = 0;
  const source = `${text}:${salt}`;

  for (let index = 0; index < source.length; index += 1) {
    hash = (hash * 31 + source.charCodeAt(index)) >>> 0;
  }

  return hash % length;
}

function seededPick(text, salt, options) {
  return options[seededIndex(text, salt, options.length)];
}

function townLoreForName(name) {
  const lower = name.toLowerCase();
  let setting = "grew from a crossroads settlement into a place that every mapmaker marks with care";

  if (lower.includes("wood") || lower.includes("oak") || lower.includes("elm") || lower.includes("willow") || lower.includes("thorn") || lower.includes("bracken") || lower.includes("hazel") || lower.includes("blackthorn")) {
    setting = "sits where old forest paths meet the last honest road";
  } else if (lower.includes("moor") || lower.includes("fen") || lower.includes("mire")) {
    setting = "stands on wet lowland where lanterns, causeways, and local knowledge matter more than courage";
  } else if (lower.includes("gate") || lower.includes("watch") || lower.includes("wall")) {
    setting = "guards a road that rulers, smugglers, and armies all pretend belongs to them";
  } else if (lower.includes("water") || lower.includes("mere") || lower.includes("ford") || lower.includes("crossing") || lower.includes("reach") || lower.includes("fall")) {
    setting = "depends on water for trade, rumor, danger, and the shape of daily life";
  } else if (lower.includes("iron") || lower.includes("copper") || lower.includes("stone") || lower.includes("crag") || lower.includes("spire")) {
    setting = "was built around hard labor, quarried stone, and families who measure wealth by what lasts";
  } else if (lower.includes("ember") || lower.includes("cinder") || lower.includes("ash")) {
    setting = "carries the memory of old fire in its roofs, roads, and winter stories";
  } else if (lower.includes("night") || lower.includes("dusk") || lower.includes("gloom") || lower.includes("dread") || lower.includes("wraith") || lower.includes("shadow") || lower.includes("bleak") || lower.includes("sable") || lower.includes("grim") || lower.includes("vex")) {
    setting = "has a reputation that begins before the town walls come into view";
  } else if (lower.includes("dawn") || lower.includes("star") || lower.includes("gold") || lower.includes("silver") || lower.includes("crystal") || lower.includes("auren")) {
    setting = "looks brighter than its history and more polished than its politics";
  } else if (lower.includes("holm") || lower.includes("hollow") || lower.includes("wick") || lower.includes("croft") || lower.includes("hearth")) {
    setting = "keeps close to its founding families, old hearths, and grudges no census records";
  }

  const civicDetails = [
    "Its market opens before sunrise and closes only after the watch has counted every wagon",
    "The innkeepers know which roads are safe, which are cursed, and which questions should cost extra",
    "Local law is written plainly, but everyone knows the older customs decide the harder cases",
    "Travelers remember the bells first, then the food, then the feeling that someone was listening",
    "Its best streets are clean, its alleys are older than they look, and both matter to the story",
    "A small council runs the town by daylight, while older promises guide what happens after dark",
    "Caravans stop here for fresh shoes, strong ale, repaired wheels, and news from places too far away",
    "The townsfolk are polite to strangers because politeness reveals more than suspicion does",
    "Every trade has a patron family, and every patron family has a secret it calls tradition",
    "The weekly fair draws merchants, pilgrims, gamblers, hedge-mages, and people avoiding their real names",
    "Its shrine, mill, bridge, or watchtower is the place locals point to when explaining who they are",
    "The town survives because its people know when to bargain, when to hide, and when to bar the gates"
  ];
  const storyHooks = [
    "a missing tax chest has made the road captains nervous",
    "an old boundary stone has started attracting offerings again",
    "a noble letter arrived sealed in black wax and no one admits receiving it",
    "children have begun skipping a rhyme their grandparents still fear",
    "the oldest well gives clear water by day and whispers after moonrise",
    "the mayor's house keeps one shutter closed in every season",
    "a retired adventurer drinks alone here and pays too much attention to maps",
    "the town guard recently doubled night patrols without explaining why",
    "a festival is approaching, and the preparations feel more like a warding rite",
    "a stranger bought three empty buildings and has not opened any of them",
    "local hunters found tracks that stop at the chapel door",
    "the town archives contain one street name that no longer appears on any sign",
    "someone has been leaving fresh flowers on a grave that is supposed to be empty",
    "the river, road, or forest nearby has changed just enough for locals to notice",
    "a guild dispute is turning ordinary errands into quiet acts of loyalty",
    "the town's most trusted family is suddenly trying to sell land it swore never to abandon"
  ];

  return `${name} ${setting}. ${seededPick(name, "civic", civicDetails)}, and ${seededPick(name, "hook", storyHooks)}.`;
}

const simpleNameProfiles = {
  darkElf: {
    entries: [
      { name: "Vexara", lore: "A female dark elf name, Vexara has vex at its root: a problem that cannot be solved." },
      { name: "Nyrath", lore: "A female dark elf name, Nyrath is short and final, spoken more like a warning than an introduction." },
      { name: "Solvaine", lore: "A female dark elf name, Solvaine has an elegant surface with something cold underneath." },
      { name: "Drethis", lore: "A female dark elf name, Drethis ends with an ancient, slightly venomous sound." },
      { name: "Kolvara", lore: "A female dark elf name, Kolvara has a hard opening and open ending, making it feel unpredictable." },
      { name: "Zevris", lore: "A female dark elf name, Zevris begins cold and deliberate, with nothing wasted." },
      { name: "Mordaine", lore: "A female dark elf name, Mordaine feels death-adjacent without announcing itself." },
      { name: "Thessvex", lore: "A female dark elf name, Thessvex lands like a closed fist in a court of whispers." },
      { name: "Naevris", lore: "A female dark elf name, Naevris is quiet and watchful, which makes it dangerous." },
      { name: "Ulvaine", lore: "A female dark elf name, Ulvaine suggests refinement hiding something worse." },
      { name: "Drevaxis", lore: "A female dark elf name, Drevaxis carries three syllables of controlled menace." },
      { name: "Shelvara", lore: "A female dark elf name, Shelvara is almost beautiful, which is exactly the point." },
      { name: "Zolvris", lore: "A female dark elf name, Zolvris compresses its consonants like a held breath." },
      { name: "Morthaine", lore: "A female dark elf name, Morthaine has made peace with darkness." },
      { name: "Raevaxis", lore: "A female dark elf name, Raevaxis feels raven-dark, precise, and patient." },
      { name: "Kessivaine", lore: "A female dark elf name, Kessivaine has the length and polish of rank." },
      { name: "Nolvris", lore: "A female dark elf name, Nolvris is lean and sharp, with nothing given away." },
      { name: "Draxara", lore: "A female dark elf name, Draxara carries ancient power in a deceptively short form." },
      { name: "Veshkaine", lore: "A female dark elf name, Veshkaine has the ring of something sworn in secret." },
      { name: "Zarthis", lore: "A female dark elf name, Zarthis begins and ends with contained, unreadable force." },
      { name: "Zolvrix", lore: "Zolvrix ends like a door slamming shut in a silent hall." },
      { name: "Mordavex", lore: "Mordavex fuses death and vexation into a name for someone who enjoys both." },
      { name: "Drethrix", lore: "Drethrix has an old authority sharpened by its clipped ending." },
      { name: "Kessivrax", lore: "Kessivrax carries four syllables of layered menace." },
      { name: "Nolvex", lore: "Nolvex is short, cold, and minimal, like its bearer." },
      { name: "Ulvrax", lore: "Ulvrax is blunt and final, the name of someone who does not negotiate." },
      { name: "Shelvrix", lore: "Shelvrix catches in the middle like a snare." },
      { name: "Dravex", lore: "Dravex is compressed and fast, a name for someone who strikes first." },
      { name: "Zarthrix", lore: "Zarthrix is bracketed by cold authority from first sound to last." },
      { name: "Veshrax", lore: "Veshrax ends hard, leaving no room for softness." },
      { name: "Draven", lore: "Draven is the most approachable of this dark set, though still deeply shadowed." },
      { name: "Zolvan", lore: "Zolvan carries an old, slightly aristocratic ending." },
      { name: "Morthon", lore: "Morthon is low and final, a name from deep places." },
      { name: "Kessivon", lore: "Kessivon carries rank without needing to announce it." },
      { name: "Nolvan", lore: "Nolvan is quiet and economical, wasting nothing, not even syllables." },
      { name: "Ulvren", lore: "Ulvren feels watchful, like something crouched just outside the lamplight." },
      { name: "Shelvon", lore: "Shelvon is almost gentle in sound, but only almost." },
      { name: "Draxen", lore: "Draxen softens a dragon-dark root just enough to make it courtly." },
      { name: "Veshkon", lore: "Veshkon is blunt and immovable." },
      { name: "Zarthan", lore: "Zarthan is old and cold, a name worn for centuries." },
      { name: "Vexomrath", lore: "Vexomrath weaves vexation and wrath into a shadowcaster's true name." },
      { name: "Zolvindar", lore: "Zolvindar marks a keeper of forbidden lore." },
      { name: "Mordaveth", lore: "Mordaveth ends like a binding spell, final and irrevocable." },
      { name: "Drethimael", lore: "Drethimael sounds ancient enough to remember the first age." },
      { name: "Kessivryn", lore: "Kessivryn has a rare arcane ending, the kind of name earned rather than given." },
      { name: "Nolvindas", lore: "Nolvindas is long and layered, a name for a mind that catalogues shadows." },
      { name: "Ulvremael", lore: "Ulvremael is long enough for the truly old, carried through ages of secrecy." },
      { name: "Shelvithar", lore: "Shelvithar resonates like a spoken incantation." },
      { name: "Draximael", lore: "Draximael compounds dragon power with an ancient arcane cadence." },
      { name: "Zarthiveth", lore: "Zarthiveth ends with a binding, making the name itself a warning." }
    ],
    starts: ["Va", "Ny", "Zy", "Mor", "Sha", "Vel", "Dra", "Lyr", "Sy", "Thal", "Ves", "Qir"],
    middles: ["el", "ir", "yth", "aen", "or", "is", "ul", "eth", "av", "yn"],
    endings: ["ra", "eth", "is", "un", "ael", "ith", "or", "ys", "en", "ath"],
    lore: ["{name} is whispered in hidden courts where favor changes hands quietly.", "Old houses remember {name} as a figure who survived by patience, not mercy.", "The name carries the hush of candlelit halls and promises made under pressure.", "{name} often belongs to someone elegant enough to be underestimated."]
  },
  highElf: {
    entries: [
      { name: "Aeltharion", lore: "Long and stately, Aeltharion suits a king, high lord, or heir raised beneath ancient banners." },
      { name: "Sylvaeris", lore: "Sylvaeris carries a silver-and-forest resonance, effortlessly noble without sounding fragile." },
      { name: "Caladhriel", lore: "Flowing and luminous, Caladhriel evokes light filtering through leaves in a high court garden." },
      { name: "Elorinde", lore: "Elorinde has an archaic written quality, like a name preserved in older court records." },
      { name: "Thalvoren", lore: "Grounded yet elevated, Thalvoren is a name worn with quiet authority." },
      { name: "Issevryn", lore: "Cool and precise, Issevryn suggests someone who chooses every word carefully." },
      { name: "Aerindhal", lore: "The palatial ending gives Aerindhal an ancient, aristocratic presence." },
      { name: "Valdorien", lore: "Almost musical, Valdorien sounds like a name spoken at court and never shouted." },
      { name: "Thessavel", lore: "Soft but not weak, Thessavel carries refinement without fragility." },
      { name: "Orvanthis", lore: "Orvanthis has scholarly weight, suited to a noble who rules through memory and law." },
      { name: "Zythaerel", lore: "The rare opening sets Zythaerel apart, mysterious and potent in mage circles." },
      { name: "Calimvorn", lore: "Structured and deliberate, Calimvorn suggests a mind that catalogues everything." },
      { name: "Ithrenael", lore: "Ithrenael feels whispered rather than spoken, a fitting name for a keeper of secrets." },
      { name: "Voranthas", lore: "Strong enough for a battle-mage and elegant enough for a sage, Voranthas bridges force and learning." },
      { name: "Selevinde", lore: "Selevinde has an incantatory rhythm, as if shaped by centuries of spellcraft." },
      { name: "Elaryndis", lore: "Layered and complex, Elaryndis feels like a name earned over centuries." },
      { name: "Phaelvorn", lore: "The rare opening gives Phaelvorn an arcane quality fit for a lorekeeper." },
      { name: "Mirthaelion", lore: "Long and powerful, Mirthaelion feels suited to the very old or very formidable." },
      { name: "Azyraveth", lore: "Azyraveth has a binding, spell-like finish that suggests careful magic." },
      { name: "Thessiryn", lore: "Precise consonants make Thessiryn feel disciplined, observant, and exacting." },
      { name: "Vaelthryn", lore: "Compact and swift, Vaelthryn moves like a blade through formal silence." },
      { name: "Sorvandiel", lore: "Elegant but sharp, Sorvandiel balances beauty and danger in equal measure." },
      { name: "Kaelorith", lore: "The hard opening marks Kaelorith as a fighter among more delicate court names." },
      { name: "Thandrivael", lore: "Thandrivael carries an old elven cadence anchored by a martial edge." },
      { name: "Elyssavar", lore: "Fluid syllables give Elyssavar grace, while its ending lands with a decisive strike." },
      { name: "Drevanthor", lore: "Drevanthor has an edge of controlled aggression, suited to a disciplined high elf warrior." },
      { name: "Aelvaris", lore: "Graceful in sound and lethal in practice, Aelvaris fits a refined bladedancer." },
      { name: "Sylrandiel", lore: "Forest-born but battle-hardened, Sylrandiel suits a ranger with courtly blood." },
      { name: "Vorithaen", lore: "Vorithaen suggests an oath or vow carried through long years." },
      { name: "Caelthryn", lore: "Short enough to be a battle cry and elegant enough for peace, Caelthryn is compact and bright." },
      { name: "Lirindea", lore: "A female high elf name, Lirindea feels song-like and luminous without becoming delicate." },
      { name: "Sylvaetha", lore: "A female high elf name, Sylvaetha has a rare ending that feels distinctly feminine." },
      { name: "Amorinde", lore: "A female high elf name, Amorinde carries warm vowels and an almost radiant quality." },
      { name: "Thessilara", lore: "A female high elf name, Thessilara flows like water and suggests perfect composure." },
      { name: "Calavyrn", lore: "A female high elf name, Calavyrn adds unusual sharpness beneath its elegant surface." },
      { name: "Eirendis", lore: "A female high elf name, Eirendis feels old, sorrowful, and rich with memory." },
      { name: "Valaethis", lore: "A female high elf name, Valaethis sounds stately and cool, fit for a diplomat or queen." },
      { name: "Mirindea", lore: "A female high elf name, Mirindea lingers in the air with a bright, melodic finish." },
      { name: "Sorvelyn", lore: "A female high elf name, Sorvelyn feels subtle, watchful, and more than she appears." },
      { name: "Aelthariel", lore: "A female high elf name, Aelthariel is regal and commanding, a counterpart to Aeltharion." },
      { name: "Aervyndal", lore: "Aervyndal carries the accumulated age of a name from the first courts." },
      { name: "Ossithariel", lore: "Ossithariel is long and ancient, suited to an elf whose life spans forgotten dynasties." },
      { name: "Ithalondre", lore: "Ithalondre feels pre-modern, as if written before high elf names were shortened." },
      { name: "Vaelthuris", lore: "Vaelthuris carries the weight of something that has outlasted empires." },
      { name: "Calindavar", lore: "Calindavar has a geological weight, old as stone beneath a polished court." },
      { name: "Erenthoril", lore: "Erenthoril rolls slowly, like deep time turning under moonlit towers." },
      { name: "Sylomaeris", lore: "Sylomaeris blends forest and sea, suggesting a name from before borders hardened." },
      { name: "Dravothaen", lore: "Dark vowels give Dravothaen the sound of someone who has seen too much." },
      { name: "Mirvaelion", lore: "Mirvaelion has one of the oldest-sounding endings in the high elf tradition." },
      { name: "Thessondari", lore: "Thessondari feels unfinished in a haunting way, like a story still being told." }
    ],
    starts: ["Ae", "Eir", "Lio", "Ser", "Vael", "Caer", "Ari", "Elen", "Ora", "Sael", "Ily", "Thae"],
    middles: ["la", "ri", "wen", "ion", "ae", "mir", "th", "or", "iel", "an"],
    endings: ["el", "ion", "a", "eth", "or", "iel", "en", "ari", "wyn", "is"],
    lore: ["{name} sounds at home in bright courts, old archives, and formal oaths.", "Records connect {name} with quiet authority and long memory.", "The name suits someone raised where grace and duty are difficult to separate.", "{name} has the polish of a ceremonial blade: beautiful, useful, and not harmless."]
  },
  woodElf: {
    entries: [
      { name: "Sylvara", lore: "A female wood elf name, Sylvara feels silvery, grounded, and real enough to belong beneath old trees." },
      { name: "Elowyn", lore: "A female wood elf name, Elowyn is musical and light, with an ending that seems to sing." },
      { name: "Thessaly", lore: "A female wood elf name, Thessaly feels almost classical and carries quiet authority." },
      { name: "Caelyn", lore: "A unisex wood elf name with a clean, musical sound, Caelyn is graceful and impossible to mispronounce." },
      { name: "Mireth", lore: "A female wood elf name, Mireth feels ancient without becoming ornate." },
      { name: "Aeryn", lore: "A female wood elf name, Aeryn is airy and swift, well suited to a hunter." },
      { name: "Vellindra", lore: "A female wood elf name, Vellindra is slightly longer, slightly dangerous, and difficult to forget." },
      { name: "Soraya", lore: "A female wood elf name, Soraya feels warm and far-traveled." },
      { name: "Talindra", lore: "A female wood elf name, Talindra is graceful and unhurried, suited to a druid or elder." },
      { name: "Breynis", lore: "A female wood elf name, Breynis has an archaic edge in its ending." },
      { name: "Kassavel", lore: "A female wood elf name, Kassavel bridges nature and elegance with a soft, composed sound." },
      { name: "Lyretha", lore: "A female wood elf name, Lyretha carries song in the sound of it." },
      { name: "Naevyn", lore: "A female wood elf name, Naevyn is rare, quiet, and striking." },
      { name: "Delara", lore: "A female wood elf name, Delara opens like a voice the forest would stop to hear." },
      { name: "Thesswin", lore: "A female wood elf name, Thesswin is clean, memorable, and gently old-fashioned." },
      { name: "Coravel", lore: "A female wood elf name, Coravel feels fleet and composed in equal measure." },
      { name: "Vaelindra", lore: "A female wood elf name, Vaelindra suggests a touch of high elf heritage in a woodland line." },
      { name: "Serryn", lore: "A female wood elf name, Serryn has an edge beneath its softness." },
      { name: "Aevlyn", lore: "A female wood elf name, Aevlyn compresses its vowels into something genuinely elvish." },
      { name: "Drynneth", lore: "A female wood elf name, Drynneth is earthy, strong, and fit for a warrior." },
      { name: "Aldenir", lore: "A male wood elf name, Aldenir feels ancient and slightly melancholy, worn through long years." },
      { name: "Thessir", lore: "A male wood elf name, Thessir has quiet authority and says little while meaning much." },
      { name: "Caelovir", lore: "A male wood elf name, Caelovir carries three syllables of contained mystery." },
      { name: "Drevir", lore: "A male wood elf name, Drevir is short and dark, suited to a scout who moves unseen." },
      { name: "Belvir", lore: "A male wood elf name, Belvir feels grounded, dependable, and easy to trust." },
      { name: "Torrenir", lore: "A male wood elf name, Torrenir has the feel of old lineage." },
      { name: "Sylvir", lore: "A male wood elf name, Sylvir is luminous, lean, and silver at its root." },
      { name: "Raevenir", lore: "A male wood elf name, Raevenir is raven-dark and suited to a ranger or wanderer." },
      { name: "Fendir", lore: "A male wood elf name, Fendir is quick, practical, and made for action." },
      { name: "Corvir", lore: "A male wood elf name, Corvir carries watchful, patient, corvid intelligence." },
      { name: "Fennick", lore: "A male wood elf name, Fennick feels approachable, grounded, and almost human." },
      { name: "Drevick", lore: "A male wood elf name, Drevick places a hard ending on a softer root." },
      { name: "Aldrick", lore: "A male wood elf name, Aldrick feels old, solid, and older than the last war." },
      { name: "Torrwick", lore: "A male wood elf name, Torrwick uses its hard ending to suggest a fighter." },
      { name: "Sylvick", lore: "A male wood elf name, Sylvick is clean and crisp, fit for a young ranger." },
      { name: "Brackick", lore: "A male wood elf name, Brackick is earthy, blunt, and deep-wood grounded." },
      { name: "Caelwick", lore: "A male wood elf name, Caelwick grounds an elvish opening with a practical ending." },
      { name: "Raevick", lore: "A male wood elf name, Raevick is sharp, quick, and suited to a scout or spy." },
      { name: "Belvick", lore: "A male wood elf name, Belvick is compact, reliable, and steady beside danger." },
      { name: "Thornwick", lore: "A male wood elf name, Thornwick is nature-adjacent without becoming a plain description." },
      { name: "Corvyn", lore: "A male wood elf name, Corvyn is light and fleet, moving through trees like shadow." },
      { name: "Faeryn", lore: "A male wood elf name, Faeryn feels fey and touched by something old." },
      { name: "Drevyn", lore: "A male wood elf name, Drevyn is fluid, fast, and made for motion." },
      { name: "Belvyn", lore: "A male wood elf name, Belvyn is soft but not weak, suited to a healer or lorekeeper." },
      { name: "Torryn", lore: "A male wood elf name, Torryn is short, sure, and spoken with confidence." },
      { name: "Sylvyn", lore: "A male wood elf name, Sylvyn carries silver-light and the forest at dawn." },
      { name: "Raevyn", lore: "A male wood elf name, Raevyn is raven-touched, with dark eyes and darker knowledge." },
      { name: "Aldwyn", lore: "A male wood elf name, Aldwyn softens an old root with a gentler ending." },
      { name: "Fenwyn", lore: "A male wood elf name, Fenwyn compresses fen and wind into a name for wild places." }
    ],
    starts: ["Elo", "Ain", "Teli", "Syl", "Mae", "Rho", "Lleu", "An", "Il", "Fen", "Kaa", "Ori"],
    middles: ["wen", "la", "ri", "th", "en", "a", "wyn", "el", "is", "or"],
    endings: ["a", "en", "iel", "wyn", "eth", "ara", "is", "on", "el", "wen"],
    lore: ["{name} feels shaped by green roads, patient watchfulness, and rain on leaves.", "Forest guides speak of {name} as someone who knows when silence is kinder than speech.", "The name fits a wanderer who treats wild places as kin rather than shelter.", "{name} carries the calm of old paths and the warning of thorns."]
  },
  elf: {
    starts: ["Ae", "Elo", "Lumi", "Ser", "Tal", "Kae", "Gwy", "Eir", "Mael", "Ari", "Nym", "Vael"],
    middles: ["la", "wen", "ri", "or", "iel", "an", "th", "is", "ae", "el"],
    endings: ["en", "a", "iel", "or", "eth", "wyn", "is", "el", "ara", "ion"],
    lore: ["{name} carries the sense of old songs remembered after the singer is gone.", "The name belongs easily to long roads, patient grief, and quiet wonder.", "Those called {name} are often imagined as graceful, but not fragile.", "{name} feels like a name spoken beside rivers, under stars, or before an oath."]
  },
  orc: {
    entries: [
      { name: "Grakh", lore: "Short and sharp, Grakh sounds like a name barked across a battle line." },
      { name: "Vorruk", lore: "Heavy and menacing, Vorruk rolls off the tongue like a threat." },
      { name: "Thrazbel", lore: "Layered consonants give Thrazbel a grinding quality fit for a brutal warrior." },
      { name: "Skurnog", lore: "Skurnog evokes something dark crawling out of the earth." },
      { name: "Bolgreth", lore: "Solid and immovable, Bolgreth feels like a name made of stone." },
      { name: "Durgash", lore: "Ancient-feeling and weighty, Durgash belongs to an orc with a long memory." },
      { name: "Krommak", lore: "The hard double consonant gives Krommak a hammering, forceful sound." },
      { name: "Uzzgul", lore: "Low and guttural, Uzzgul has an unsettling sound suited to war camps and dark roads." },
      { name: "Rakhnar", lore: "Rakhnar sounds like a blade drawn across gravel." },
      { name: "Hrothkul", lore: "The heavy opening gives Hrothkul a deeply inhuman, battle-worn presence." },
      { name: "Morgaveth", lore: "Morgaveth commands authority, almost noble in its weight." },
      { name: "Drakhnul", lore: "Drakhnul carries a dragon-adjacent resonance without losing its orcish force." },
      { name: "Voshkaar", lore: "The long echo in Voshkaar makes it feel ominous and commanding." },
      { name: "Balagroth", lore: "Big and booming, Balagroth suits a conqueror or warlord." },
      { name: "Thrakovan", lore: "Thrakovan has the reach and weight of an orc who thinks beyond the next battle." },
      { name: "Gorzuun", lore: "The long vowel in Gorzuun sounds like a war horn over broken ground." },
      { name: "Nakhremor", lore: "Nakhremor carries a sense of doom in its final syllable." },
      { name: "Valdruun", lore: "Valdruun feels imposing enough to be spoken like a title." },
      { name: "Skorriban", lore: "Skorriban opens sharply and ends with the confidence of command." },
      { name: "Zhurkhael", lore: "Rare and memorable, Zhurkhael sounds like a name remembered by enemies." },
      { name: "Ozhmaar", lore: "Mystical and slow, Ozhmaar suits a chanter, seer, or keeper of omens." },
      { name: "Gethrul", lore: "Rough yet rhythmic, Gethrul has the cadence of a ritual chant." },
      { name: "Vrannok", lore: "Vrannok carries something old and unknowable in its sound." },
      { name: "Kurzavel", lore: "Kurzavel has a slightly softened ending, giving it a wiser edge beneath the roughness." },
      { name: "Shadmogur", lore: "Shadmogur suggests shadowed rites without naming them too plainly." },
      { name: "Threximal", lore: "Long and incantatory, Threximal fits a keeper of dark lore." },
      { name: "Bolugash", lore: "Earthy and primal, Bolugash sounds connected to something deep below." },
      { name: "Norzeven", lore: "Norzeven ends with an eerie, whispering quality." },
      { name: "Vrakmael", lore: "Vrakmael carries an ancient echo, roughened by orcish consonants." },
      { name: "Duskhorn", lore: "A rare compound, Duskhorn feels evocative, poetic, and still dangerous." },
      { name: "Vrasha", lore: "A female orc name that feels fierce but fluid, with strength rather than softness." },
      { name: "Kulgreth", lore: "A female orc warrior's name, Kulgreth is as hard and battle-ready as any war cry." },
      { name: "Mozara", lore: "A female orc name that rolls smoothly while keeping a dangerous edge." },
      { name: "Threkka", lore: "Short and striking, Threkka could double as a battle cry." },
      { name: "Darvuuna", lore: "A female orc name whose long vowels give it a haunting quality." },
      { name: "Skarrova", lore: "Skarrova carries a scar-like double consonant at its center." },
      { name: "Zelgharr", lore: "A female orc name with a hard finish that needs no softening." },
      { name: "Burroxa", lore: "Low, rumbling, grounded, and powerful, Burroxa has a deep clan sound." },
      { name: "Nakhreva", lore: "A female orc name with an unmistakably orcish cluster at its heart." },
      { name: "Grommara", lore: "Grommara carries a nightmare echo, making it fierce and memorable." },
      { name: "Snikvel", lore: "Quick and sly, Snikvel sounds like something moving in the dark." },
      { name: "Drazzuk", lore: "Fast, sharp, and sudden, Drazzuk lands like a knife thrust." },
      { name: "Ghorrfang", lore: "Ghorrfang feels earned rather than given, a name carried by a proven raider." },
      { name: "Tuskral", lore: "The tusk reference in Tuskral is subtle but unmistakable." },
      { name: "Vekshnar", lore: "Slippery consonants make Vekshnar hard to pin down, like its bearer." },
      { name: "Krulzig", lore: "Krulzig sounds almost onomatopoeic, like something creaking and furtive." },
      { name: "Oblask", lore: "Blunt and sudden, Oblask lands like a blow from behind." },
      { name: "Yurrath", lore: "The ending of Yurrath hisses with danger." },
      { name: "Fengrul", lore: "Low and watchful, Fengrul suits a patient hunter." },
      { name: "Skavoth", lore: "Skavoth has opportunistic raider energy, dangerous because it waits for weakness." }
    ],
    starts: ["Gor", "Thra", "Dru", "Brug", "Khar", "Urz", "Mog", "Varg", "Skor", "Grim", "Ead", "Wulf"],
    middles: ["a", "ug", "or", "rak", "un", "gar", "ath", "ok", "um", "ar"],
    endings: ["ak", "og", "un", "ar", "uk", "gar", "ath", "um", "ek", "or"],
    lore: ["{name} is known among frontier settlements as a name carried by survivors.", "War camps remember {name} for a voice that did not shake when the line broke.", "The name feels blunt, road-worn, and difficult to frighten.", "{name} suits someone whose loyalty is hard earned and harder broken."]
  },
  dwarf: {
    entries: [
      { name: "Brokkr", lore: "A myth-weighted name tied to the forging of Thor's hammer and the pride of master smiths." },
      { name: "Sindri", lore: "Remembered as Brokkr's brother, this name belongs naturally to a master craftsman of the gods." },
      { name: "Alviss", lore: "Drawn from the Eddas, Alviss means the all-wise dwarf and suits a scholar of deep halls." },
      { name: "Durinn", lore: "From the Voluspa, Durinn is remembered among the first dwarves of old Norse tradition." },
      { name: "Nainn", lore: "An Eddic dwarf name meaning corpse-like, carrying a cold and ancient shadow." },
      { name: "Dainn", lore: "An ancient dwarf of Norse myth, Dainn feels old, severe, and carved from memory." },
      { name: "Billingr", lore: "A Norse dwarf name with old Germanic roots and a sturdy ancestral ring." },
      { name: "Hornbori", lore: "Meaning horn-bearer, this name suggests a dwarf marked by ritual, battle, or clan honor." },
      { name: "Frainn", lore: "A Norse dwarf name meaning eager, suited to a restless maker or bold delver." },
      { name: "Dolgthvari", lore: "Meaning battle-obstruction, this name fits a stubborn defender who refuses to yield ground." },
      { name: "Haugspori", lore: "Meaning mound-treader, Haugspori suggests old burial roads, hills, and hidden paths." },
      { name: "Hlevangr", lore: "An Eddic dwarf name with a solemn sound, suited to ancient halls and deep records." },
      { name: "Gloinn", lore: "Meaning glowing one, this name carries forge-light, ember heat, and craft." },
      { name: "Dvalinn", lore: "From the Voluspa, Dvalinn is one of the primal dwarves and feels deeply mythic." },
      { name: "Modsognir", lore: "Known as the first dwarf created in Norse cosmology, Modsognir carries enormous ancestral weight." },
      { name: "Nidhoggr", lore: "Dark and powerful, this name means the one striking from below." },
      { name: "Vidopnir", lore: "A rare Eddic name with a fierce ring, suited to a dwarf of omen and old fire." },
      { name: "Thorinn", lore: "An Old Norse form with a direct, hammer-strong sound for a proud dwarf." },
      { name: "Fili", lore: "Meaning file, this craft-name belongs naturally to smiths, jewelers, and careful makers." },
      { name: "Ori", lore: "An Eddic dwarf name meaning the raging one, short and full of force." },
      { name: "Broccan", lore: "From Old Irish and related to badger, Broccan suggests grit, burrows, and stubborn survival." },
      { name: "Toradan", lore: "A blended Brythonic-Irish name with a thunderous feel and a strong mountain sound." },
      { name: "Gruaidh", lore: "From Old Irish for cheek or jaw, this name has a rugged, hard-faced quality." },
      { name: "Cernan", lore: "Related to Cernunnos, the horned god, Cernan carries wild, antlered strength." },
      { name: "Dubhan", lore: "Meaning little dark one, this name suits a shadowed scout or quiet delver." },
      { name: "Lorcan", lore: "Meaning little fierce one, Lorcan feels compact, sharp, and brave." },
      { name: "Fergacht", lore: "Built from Old Irish roots of strength and vitality, this name feels vigorous and old." },
      { name: "Oisrec", lore: "A blended Celtic name with a rugged, ancient sound for a hard-traveled dwarf." },
      { name: "Drochan", lore: "A Celtic-flavored name meaning the gloomy one, suited to a grim keeper of grudges." },
      { name: "Culann", lore: "From Irish myth, Culann recalls the legendary smith and the power of the forge." },
      { name: "Morcant", lore: "A Brythonic name meaning sea-circle, good for a coastal clan or tide-bound smith." },
      { name: "Tadhgan", lore: "An Irish name meaning little poet, suited to a dwarf whose words are as shaped as metal." },
      { name: "Breccan", lore: "Meaning the speckled one, Breccan has a weathered, earth-toned character." },
      { name: "Ronchu", lore: "Meaning seal-hound, this name suggests cold shores, loyalty, and hunting skill." },
      { name: "Colgan", lore: "An Old Irish name meaning sword-like or sharp, perfect for a keen-edged dwarf." },
      { name: "Skafti", lore: "A classic Icelandic name meaning shaft or handle, grounded in tools and craft." },
      { name: "Vermundur", lore: "An Old Icelandic name meaning guardian of the weather, suited to stormwise clans." },
      { name: "Thorbergur", lore: "Meaning Thor's mountain, this name feels solid, sacred, and immovable." },
      { name: "Ulfhedinn", lore: "Meaning wolf-skin, Ulfhedinn carries the force of a fierce warrior name." },
      { name: "Grimkell", lore: "Meaning masked kettle, this name feels mysterious, stout, and old-fashioned." },
      { name: "Hrafnkell", lore: "Meaning raven kettle, Hrafnkell suggests dark wit and watchful wisdom." },
      { name: "Steinthor", lore: "Meaning stone Thor, this name is solid as rock and strong as a hammer blow." },
      { name: "Kolbeinn", lore: "Meaning coal-leg, Kolbeinn feels dark, sturdy, and close to the forge." },
      { name: "Egill", lore: "Famous from Egils Saga, Egill feels fierce, poetic, and battle-tested." },
      { name: "Bjorgolfur", lore: "Meaning bear-wolf, this name is doubly fearsome and heavy with northern power." },
      { name: "Agner", lore: "An Old Danish name related to edge or sword, short and keen." },
      { name: "Grimolf", lore: "Meaning masked wolf, Grimolf suggests cunning, ferocity, and hidden intent." },
      { name: "Styrbjorn", lore: "Meaning steering bear, this name suits a powerful leader with a steady hand." },
      { name: "Ragnulf", lore: "Meaning counsel wolf, Ragnulf feels wise, dangerous, and politically sharp." },
      { name: "Halvard", lore: "Meaning rock guardian, Halvard is an ideal name for a steadfast dwarf protector." }
    ],
    starts: ["Hald", "Eir", "Kjell", "Sigr", "Tor", "Run", "Dagn", "Skald", "Bryn", "Ketr", "Vold", "Ingr"],
    middles: ["a", "or", "en", "un", "ir", "al", "ar", "ild", "om", "av"],
    endings: ["en", "or", "a", "un", "ik", "ild", "ar", "om", "is", "und"],
    lore: ["{name} sounds like it belongs near forge smoke, stone ledgers, and old debts.", "Clan halls remember {name} as steady rather than loud.", "The name fits someone who measures promises with the care of a craftsperson.", "{name} carries the weight of work done well and grudges stored neatly."]
  },
  fantasyMale: {
    entries: [
      { name: "Aldric", lore: "A male hero name, Aldric feels old, solid, and older than the last war." },
      { name: "Brenin", lore: "A male hero name with a Welsh kingly root, Brenin carries quiet authority." },
      { name: "Corvyn", lore: "A male hero name, Corvyn is corvid-dark, watchful, and intelligent." },
      { name: "Darek", lore: "A male hero name, Darek is grounded, direct, and without pretense." },
      { name: "Edwyn", lore: "A male hero name, Edwyn softens an old Anglo-Saxon root just enough." },
      { name: "Feryn", lore: "A male hero name, Feryn is fleet, practical, and made for someone who gets things done." },
      { name: "Gareth", lore: "A male hero name with medieval Welsh roots, Gareth feels worn smooth by centuries of use." },
      { name: "Hadyn", lore: "A male hero name, Hadyn is quiet and self-contained, the one nobody underestimates twice." },
      { name: "Idris", lore: "A male hero name rooted in Welsh giant-lore, Idris feels ancient and grounded." },
      { name: "Jorvyn", lore: "A male hero name, Jorvyn tilts just past the everyday while staying readable." },
      { name: "Kendric", lore: "A male hero name with a kingly root, Kendric may not know his own weight yet." },
      { name: "Loryn", lore: "A male hero name, Loryn is lean, clean, and worn without ceremony." },
      { name: "Madoc", lore: "A male hero name from old Welsh tradition, Madoc carries the spirit of a legendary navigator." },
      { name: "Norwyn", lore: "A male hero name, Norwyn has cold winters and northern roads behind it." },
      { name: "Osric", lore: "A male hero name, Osric is Anglo-Saxon, old enough to have been forgotten and rediscovered." },
      { name: "Pendyr", lore: "A male hero name, Pendyr has an untamed edge in its ending." },
      { name: "Quillan", lore: "A male hero name, Quillan is unusual without feeling alien." },
      { name: "Rodyn", lore: "A male hero name, Rodyn is short, sure, and spoken with confidence." },
      { name: "Stevan", lore: "A male hero name, Stevan is a medieval spelling tilted just enough toward fantasy." },
      { name: "Treyvan", lore: "A male hero name, Treyvan carries a faint trace of old nobility." },
      { name: "Aldwyn", lore: "A male hero name, Aldwyn has survived several owners and more than one hard road." },
      { name: "Breccan", lore: "A male hero name from an Irish root, Breccan feels speckled, marked, and scarred by old weather." },
      { name: "Caedyn", lore: "A male hero name with a battle-root, Caedyn has seen the sharp end of things." },
      { name: "Draven", lore: "A male hero name, Draven is raven-dark and the most shadowed name on the hero list." },
      { name: "Eryn", lore: "A male hero name, Eryn is simple and unassuming, which is often the point." },
      { name: "Falcyn", lore: "A male hero name with a falcon root, Falcyn is sharp-eyed and fast." },
      { name: "Gidwyn", lore: "A male hero name, Gidwyn keeps its weight softened by an old gentle ending." },
      { name: "Harken", lore: "A male hero name, Harken listens before he speaks, which makes him rare and valuable." },
      { name: "Ivyn", lore: "A male hero name, Ivyn is short, quiet, easy to overlook, and hard to forget." },
      { name: "Jasper", lore: "A male hero name with a gemstone root, Jasper suits an old merchant family or traveling adventurer." },
      { name: "Keldryn", lore: "A male hero name, Keldryn has the feel of old lineage." },
      { name: "Lochyn", lore: "A male hero name, Lochyn carries water and depth in a single cluster." },
      { name: "Merrik", lore: "A male hero name, Merrik has a grinding, determined quality in its double consonant." },
      { name: "Norvik", lore: "A male hero name, Norvik suggests cold winds and hard choices." },
      { name: "Owyn", lore: "A male hero name with a Welsh root, Owyn is short, clean, and impossible to mispronounce." },
      { name: "Pedryn", lore: "A male hero name with a stone-root, Pedryn does not move unless he chooses to." },
      { name: "Rylan", lore: "A male hero name, Rylan is open and approachable, the kind of name people follow willingly." },
      { name: "Solvyn", lore: "A male hero name, Solvyn carries light without announcing it." },
      { name: "Toryn", lore: "A male hero name with a thunder-root, Toryn feels controlled rather than explosive." },
      { name: "Ulric", lore: "A male hero name with old wolf-power behind it, Ulric feels ancient and serious." },
      { name: "Vance", lore: "A male hero name, Vance is single-syllable, direct, and memorable." },
      { name: "Weylan", lore: "A male hero name, Weylan tilts the legendary smithing sound of Wayland into fantasy." },
      { name: "Xander", lore: "A male hero name, Xander compresses an older heroic root into something quick and strong." },
      { name: "Yoryn", lore: "A male hero name, Yoryn stands out on the page with its rare opening." },
      { name: "Zavan", lore: "A male hero name, Zavan begins cold and deliberate, not quite ordinary." },
      { name: "Brannick", lore: "A male hero name, Brannick grounds a Celtic-rooted sound with a sturdy ending." },
      { name: "Cassyn", lore: "A male hero name, Cassyn softens what could have been a harder name." },
      { name: "Delvyn", lore: "A male hero name, Delvyn belongs to someone who goes deeper than others dare." },
      { name: "Emrick", lore: "A male hero name, Emrick carries an old power-root associated with ancient strength." },
      { name: "Faldric", lore: "A male hero name, Faldric echoes old family branches and inherited duty." }
    ],
    starts: ["Ar", "Kael", "Dar", "Ren", "Mael", "Ced", "Luc", "Var", "Row", "Garr", "Ery", "Tav"],
    middles: ["a", "en", "or", "ian", "eth", "el", "ar", "on", "is", "ul"],
    endings: ["ic", "en", "or", "an", "eth", "is", "on", "ar", "el", "yn"],
    lore: ["{name} is the kind of name heard on border roads and in stories told after dusk.", "The name suits someone carrying more responsibility than they admit.", "{name} feels practical, memorable, and ready for trouble.", "Old companions might describe {name} as dependable until fate asks for more."]
  },
  fantasyFemale: {
    entries: [
      { name: "Aelindra", lore: "A female fantasy name, Aelindra suits a graceful wanderer with old magic in her bloodline." },
      { name: "Seraphyne", lore: "A female fantasy name, Seraphyne carries a bright, almost sacred sound." },
      { name: "Morrwen", lore: "A female fantasy name, Morrwen feels storm-dark, watchful, and difficult to deceive." },
      { name: "Thessaly", lore: "A female fantasy name, Thessaly has a classical poise and quiet authority." },
      { name: "Caliveth", lore: "A female fantasy name, Caliveth feels polished, clever, and court-ready." },
      { name: "Zyraea", lore: "A female fantasy name, Zyraea has a rare, luminous edge suited to prophecy or exile." },
      { name: "Isolde", lore: "A female fantasy name, Isolde carries romance, sorrow, and old vows." },
      { name: "Nyxara", lore: "A female fantasy name, Nyxara feels night-touched and dangerous in silence." },
      { name: "Velloria", lore: "A female fantasy name, Velloria sounds noble, elegant, and built for a long memory." },
      { name: "Thandris", lore: "A female fantasy name, Thandris has a firm, martial sound beneath its grace." },
      { name: "Elowen", lore: "A female fantasy name, Elowen feels rooted in green places and gentle strength." },
      { name: "Syvara", lore: "A female fantasy name, Syvara is swift, silvery, and quietly striking." },
      { name: "Rhoswyn", lore: "A female fantasy name, Rhoswyn feels rose-bright, old, and resilient." },
      { name: "Darvene", lore: "A female fantasy name, Darvene suits someone practical, guarded, and hard to frighten." },
      { name: "Amarith", lore: "A female fantasy name, Amarith has a warm glow with a hidden edge." },
      { name: "Quellyn", lore: "A female fantasy name, Quellyn is unusual, quick-minded, and memorable." },
      { name: "Faelindra", lore: "A female fantasy name, Faelindra feels touched by old fey roads and moonlit bargains." },
      { name: "Briseis", lore: "A female fantasy name, Briseis carries ancient drama and quiet defiance." },
      { name: "Lyranthe", lore: "A female fantasy name, Lyranthe sounds lyrical, poised, and made for court songs." },
      { name: "Oryndra", lore: "A female fantasy name, Oryndra feels strong, bright, and far-traveled." },
      { name: "Maevis", lore: "A female fantasy name, Maevis is grounded, musical, and easy to remember." },
      { name: "Cailistha", lore: "A female fantasy name, Cailistha feels ceremonial and touched by old rites." },
      { name: "Ysolde", lore: "A female fantasy name, Ysolde carries a colder, stranger echo of romance and legend." },
      { name: "Threnody", lore: "A female fantasy name, Threnody sounds like a song for what was lost." },
      { name: "Eirlys", lore: "A female fantasy name, Eirlys feels winter-bright, delicate, and enduring." },
      { name: "Valdris", lore: "A female fantasy name, Valdris has a commanding sound suited to a ruler or captain." },
      { name: "Neritha", lore: "A female fantasy name, Neritha feels sea-cool and watchful." },
      { name: "Saoirse", lore: "A female fantasy name, Saoirse carries the sound of freedom and a stubborn heart." },
      { name: "Calindra", lore: "A female fantasy name, Calindra is graceful, warm, and quietly determined." },
      { name: "Myriven", lore: "A female fantasy name, Myriven feels mist-veiled and difficult to pin down." },
      { name: "Astraea", lore: "A female fantasy name, Astraea carries starlight, justice, and distance." },
      { name: "Wyndrel", lore: "A female fantasy name, Wyndrel feels wind-touched and restless." },
      { name: "Persepha", lore: "A female fantasy name, Persepha has underworld elegance and spring hidden beneath it." },
      { name: "Talindra", lore: "A female fantasy name, Talindra is graceful, patient, and elder-like." },
      { name: "Zephyrine", lore: "A female fantasy name, Zephyrine moves like a soft wind with a sharp purpose." },
      { name: "Bryndis", lore: "A female fantasy name, Bryndis feels shield-bright and northern." },
      { name: "Odalys", lore: "A female fantasy name, Odalys sounds refined, rare, and courtly." },
      { name: "Velindra", lore: "A female fantasy name, Velindra is elegant with a hint of danger beneath it." },
      { name: "Thessara", lore: "A female fantasy name, Thessara feels composed, old, and quietly powerful." },
      { name: "Maerith", lore: "A female fantasy name, Maerith carries sorrow, beauty, and steady resolve." },
      { name: "Cynaeve", lore: "A female fantasy name, Cynaeve is sharp, uncommon, and full of hidden intention." },
      { name: "Lorindra", lore: "A female fantasy name, Lorindra feels noble without losing warmth." },
      { name: "Sylvaren", lore: "A female fantasy name, Sylvaren sounds silver-green, woodland, and watchful." },
      { name: "Daevith", lore: "A female fantasy name, Daevith feels severe, arcane, and hard to read." },
      { name: "Yrsa", lore: "A female fantasy name, Yrsa is short, fierce, and impossible to soften." },
      { name: "Caerwyn", lore: "A female fantasy name, Caerwyn feels bright, Welsh-rooted, and strong." },
      { name: "Nymira", lore: "A female fantasy name, Nymira has a fluid, enchanted sound." },
      { name: "Alurien", lore: "A female fantasy name, Alurien feels luminous, refined, and ancient." },
      { name: "Solindra", lore: "A female fantasy name, Solindra carries sunlit grace and quiet command." },
      { name: "Embris", lore: "A female fantasy name, Embris glows like a coal that refuses to die." }
    ],
    starts: ["Ela", "Mire", "Yse", "Cali", "Vey", "Iso", "Mae", "Ny", "Tali", "Rowe", "Ari", "Ser"],
    middles: ["ra", "len", "is", "an", "eth", "ia", "or", "el", "wyn", "a"],
    endings: ["a", "elle", "ra", "eth", "ia", "en", "is", "wyn", "ora", "el"],
    lore: ["{name} feels suited to a life shaped by wit, nerve, and difficult choices.", "The name is often imagined beside letters, blades, maps, or quiet rebellions.", "{name} has a graceful sound without losing its edge.", "Stories would give {name} a secret, a task, and a reason not to turn back."]
  },
  villain: {
    entries: [
      { name: "Vrael, The Bloodletter", lore: "Survivors use this name for a conqueror whose victories are counted in wounds." },
      { name: "Mordaak, The Fleshrender", lore: "Mordaak is remembered as a battlefield horror, the kind of enemy soldiers pray not to face." },
      { name: "Vorthex, The Gravefiller", lore: "Where Vorthex marches, burial fields grow faster than harvests." },
      { name: "Drekh, The Bonecrusher", lore: "Drekh carries a brutal name spoken by those who have seen shields buckle in his grip." },
      { name: "Gauthren, The Slaughterer", lore: "Gauthren's title is plain because survivors found no softer word for him." },
      { name: "Zulvane, The Skullkeeper", lore: "Zulvane is whispered about in camps where trophies are feared more than weapons." },
      { name: "Thessoth, The Chainmaster", lore: "Thessoth binds armies, prisoners, and promises with the same pitiless discipline." },
      { name: "Kolveth, The Branded", lore: "Kolveth bears a title that sounds less like punishment than ownership." },
      { name: "Azreth, The Scarmaker", lore: "Azreth leaves proof behind on every survivor." },
      { name: "Vorr, The Hollower", lore: "Vorr is feared for what remains after victory: bodies moving, spirits emptied." },
      { name: "Nyraxis, The Poisoner", lore: "Nyraxis kills with patience, rumor, and the cup no one remembers accepting." },
      { name: "Vraelix, The Fleshweaver", lore: "Vraelix is a sorcerer whose work makes healers go silent." },
      { name: "Drevoth, The Eyeless", lore: "Drevoth sees through servants, mirrors, and nightmares, never through his own eyes." },
      { name: "Shaul, The Corruptor", lore: "Shaul ruins vows before bodies, turning loyalty into a weapon." },
      { name: "Zoth, The Soulreaver", lore: "Zoth is the name invoked when death itself seems too merciful." },
      { name: "Gauthimael, The Hexborn", lore: "Gauthimael was shaped by curses old enough to have names of their own." },
      { name: "Ulgraveth, The Mindbreaker", lore: "Ulgraveth leaves victims breathing, obedient, and no longer fully themselves." },
      { name: "Xovranthas, The Voidwalker", lore: "Xovranthas is said to step through empty places where doors refuse to exist." },
      { name: "Azhulvorn, The Dreameater", lore: "Azhulvorn feeds on sleep until whole towns fear the dark behind their eyelids." },
      { name: "Ezolvrath, The Skinwearer", lore: "Ezolvrath's title is never spoken lightly, and never in a room with mirrors." },
      { name: "Nyrr, The Faceless", lore: "Nyrr is an assassin whose witnesses disagree on everything except the fear." },
      { name: "Voss, The Breathless", lore: "Voss leaves silence behind, sudden and complete." },
      { name: "Thex, The Pale", lore: "Thex is seen only briefly, a pale interruption before the end." },
      { name: "Mournevex, The Skinless", lore: "Mournevex belongs to the kind of shadow story told only after doors are barred." },
      { name: "Shaulvara, The Shadowborn", lore: "Shaulvara moves like a rumor given hands." },
      { name: "Drekhara, The Gutted", lore: "Drekhara survived what should have ended her and became worse for it." },
      { name: "Vorrinde, The Hollow", lore: "Vorrinde carries an emptiness others feel before they hear her steps." },
      { name: "Nyrraxis, The Blinded", lore: "Nyrraxis hunts without sight and misses nothing that matters." },
      { name: "Gauthera, The Tongueless", lore: "Gauthera needs no voice to command terror." },
      { name: "Thexara, The Rotting", lore: "Thexara is a slow dread, the kind that arrives before anyone admits the air has changed." },
      { name: "Mourne, The Undying", lore: "Mourne is ancient enough that death sounds like a rumor about someone else." },
      { name: "Orvatheen, The Tideless", lore: "Orvatheen is feared in places where even the sea seems to hold its breath." },
      { name: "Ymordael, The Nameless", lore: "Ymordael's title is a warning that some identities should stay buried." },
      { name: "Uvranthos, The Starless", lore: "Uvranthos is tied to skies gone black and prophecies that refuse dawn." },
      { name: "Ilvorthaan, The Ageless", lore: "Ilvorthaan has watched empires rise, rot, and call it history." },
      { name: "Oxavremael, The Unmoored", lore: "Oxavremael drifts outside law, time, and mercy." },
      { name: "Azovrath, The Godkiller", lore: "Azovrath carries the sort of title even priests lower their voices to repeat." },
      { name: "Ixovremael, The Unchanging", lore: "Ixovremael is terrifying because ages pass and nothing in them softens." },
      { name: "Zulvaneth, The Voidborn", lore: "Zulvaneth feels less born than spilled from the dark between stars." },
      { name: "Nyrolvan, The Lightless", lore: "Nyrolvan is remembered in stories where torches fail first." },
      { name: "Gauth, The Scarred", lore: "Gauth wears old wounds like a campaign map." },
      { name: "Vorthexan, The Wallbreaker", lore: "Vorthexan is a warlord whose name is carved into fallen gates." },
      { name: "Mordakith, The Burnished", lore: "Mordakith shines like polished armor over something crueler beneath." },
      { name: "Drevothan, The Ashmaker", lore: "Drevothan leaves settlements reduced to gray memory." },
      { name: "Shaulviren, The Ironclad", lore: "Shaulviren is the kind of warlord whose advance feels mechanical and inevitable." },
      { name: "Thessovrath, The Bloodied", lore: "Thessovrath carries victory as a stain that never washes out." },
      { name: "Vraelixthor, The Maimed", lore: "Vraelixthor survived ruin and made the injury into a banner." },
      { name: "Zothara, The Crowned in Bones", lore: "Zothara rules through spectacle, fear, and the reminders no one can ignore." },
      { name: "Vraela, The Widow", lore: "Vraela is a warlord whose title follows every household her enemies leave behind." }
    ],
    starts: ["Mal", "Vor", "Sev", "Kaed", "Nyx", "Mord", "Veyr", "Xan", "Lysk", "Rav", "Drax", "Orr"],
    middles: ["a", "or", "eth", "ul", "ain", "ar", "ix", "ov", "en", "yr"],
    endings: ["ec", "ath", "in", "or", "yx", "ar", "ul", "en", "is", "ok"],
    lore: ["{name} is the sort of name people lower their voices to say.", "Rumors around {name} tend to arrive before proof and linger after denial.", "The name suits a rival who believes patience is sharper than rage.", "{name} feels dangerous because it does not need to sound loud."]
  },
  dragon: {
    entries: [
      { name: "Varrothex", lore: "The double-r gives Varrothex a rolling, unstoppable quality fit for a world-ending dragon." },
      { name: "Dulmavaar", lore: "The long ending of Dulmavaar echoes like something vast moving beneath mountains." },
      { name: "Thraxovael", lore: "Thraxovael bridges brutality and antiquity in a single ancient name." },
      { name: "Zormundeth", lore: "Zormundeth carries the weight of an epoch, as if whole ages ended under its shadow." },
      { name: "Kaladrunn", lore: "Kaladrunn feels deliberate and crushing, a name that slows the tongue like a heavy gate." },
      { name: "Ossivrath", lore: "Bone and wrath seem fused in Ossivrath, a dragon name for something that outlasts kingdoms." },
      { name: "Belvharoth", lore: "Belvharoth has an archaic written quality, the sort of name preserved in forbidden histories." },
      { name: "Gulthamaar", lore: "Low vowels make Gulthamaar feel as if it lives in the deep earth." },
      { name: "Rhyvornex", lore: "The rare opening of Rhyvornex gives it an unsettling, ancient force." },
      { name: "Skeldavuur", lore: "Skeldavuur ends like a distant roar carried through stone." },
      { name: "Inferrath", lore: "Infernal at its root, Inferrath is elemental and obvious in the best way." },
      { name: "Caldrexis", lore: "Caldrexis suggests heat and precision, a dragon that burns with intelligence." },
      { name: "Vulmathon", lore: "The ceremonial ending of Vulmathon makes it feel older than the temples that fear it." },
      { name: "Scorraveth", lore: "The double-r scorches through Scorraveth like flame through dry timber." },
      { name: "Pyranduul", lore: "Pyranduul carries fire at the front and an alien finish from before naming had rules." },
      { name: "Embralok", lore: "Ember rests at the heart of Embralok, smoldering rather than raging." },
      { name: "Cendravax", lore: "Cinder and ash are woven into Cendravax, a name for what remains after burning." },
      { name: "Ashmorveth", lore: "Ashmorveth sounds like the remnant left when everything else has burned away." },
      { name: "Karrvulor", lore: "Harsh consonants make Karrvulor crack like splitting stone in a fire." },
      { name: "Flaemdroth", lore: "Flaemdroth begins in flame and ends in destruction." },
      { name: "Noctavrell", lore: "Night-rooted but elegant, Noctavrell suits a dragon that moves unseen." },
      { name: "Vexombrath", lore: "Vex and umbra collapse together in Vexombrath, making darkness feel hostile." },
      { name: "Shuldraveth", lore: "The low opening of Shuldraveth gives it a shadowed, subterranean menace." },
      { name: "Umbrathex", lore: "Umbrathex sounds like shadow made into something with teeth." },
      { name: "Dravenskor", lore: "Raven-dark and scored into the world, Dravenskor feels like a wound in flight." },
      { name: "Mordulvaan", lore: "Mordulvaan is death-adjacent without being too plain, a name spoken carefully." },
      { name: "Ecliphroth", lore: "The eclipse sits inside Ecliphroth, a name for a dragon that blots out light." },
      { name: "Nyxavrath", lore: "Nyxavrath carries old night energy sharpened into wrath." },
      { name: "Gloomvexar", lore: "Gloomvexar is blunt, heavy, and unexpectedly forceful." },
      { name: "Shadowvorn", lore: "Simple and direct, Shadowvorn proves that clarity can be frightening." },
      { name: "Thalvorrex", lore: "Thalvorrex belongs to the deep ocean and the pressure beneath black water." },
      { name: "Maeldruuth", lore: "Maeldruuth compresses the churn of a maelstrom into a dragon's name." },
      { name: "Corvathein", lore: "Cold and corvid-dark, Corvathein feels like a storm crow over the sea." },
      { name: "Stormvexal", lore: "Functional and fierce, Stormvexal names its fury in the telling." },
      { name: "Pelluvrath", lore: "Pelluvrath gives open water a killing instinct." },
      { name: "Galedroxis", lore: "The wind is in the first syllable of Galedroxis and the fangs are in the last." },
      { name: "Ripthorvel", lore: "Ripthorvel compresses riptide force into something with wings." },
      { name: "Abyssovael", lore: "Abyssovael makes the abyss beautiful, which is the most dangerous kind." },
      { name: "Tidevorruk", lore: "Tidevorruk is relentless like the tide, always returning." },
      { name: "Wavedroxin", lore: "Wavedroxin feels deceptively simple, like a wave before it breaks." },
      { name: "Vaelithrax", lore: "A female dragon name, Vaelithrax is regal and lethal in equal measure." },
      { name: "Zulmavera", lore: "A female dragon name, Zulmavera carries an ancient feminine ending with a royal sound." },
      { name: "Thessovrath", lore: "A female dragon name, Thessovrath suggests a matriarch with both court and wrath." },
      { name: "Dravindea", lore: "A female dragon name, Dravindea has four syllables of controlled danger." },
      { name: "Morrevaeth", lore: "A female dragon name, Morrevaeth has dark goddess energy, worshipped as much as feared." },
      { name: "Selvunaax", lore: "A female dragon name, Selvunaax ends like a held note: patient, ancient, and immortal." },
      { name: "Kyrraveth", lore: "A female dragon name, Kyrraveth is short, commanding, and needs no long introduction." },
      { name: "Ossildea", lore: "A female dragon name, Ossildea blends bone and beauty into what remains." },
      { name: "Rhovantara", lore: "A female dragon name, Rhovantara opens with vowels broad enough to make mountains listen." },
      { name: "Valdruena", lore: "A female dragon name, Valdruena carries the sound of something ancient waking." }
    ],
    standalone: ["Nidhogg", "Eitur", "Dreki", "Eiturdreki", "Beithir", "Lotan", "Falak", "Bahamut", "Bolvun", "Faug", "Maldraki", "Naga"],
    starts: ["Eitur", "Drek", "Nid", "Beith", "Lot", "Fal", "Bolv", "Faug", "Mal", "Nag", "Skael", "Myrk", "Eld", "Is", "Hrafn", "Taran", "Bran", "Gorm", "Draug", "Mist", "Storm", "Sark"],
    middles: ["", "", "", "a", "ir", "ul", "ath"],
    endings: ["ir", "ax", "ox", "on"],
    lore: ["{name} sounds old enough to belong in root-tangled myth and storm-dark caves.", "The name is often tied to poison, mist, or old waters in the stories that survive it.", "Those who speak of {name} rarely agree whether the tale is warning or worship.", "{name} carries the weight of buried treasure, dead kings, and weather that seems to remember."]
  },
  kingdom: {
    entries: [
      "Valdenmoor", "Aeltharion", "Duskmore", "Ironvast", "Solvaren", "Thornheld", "Caeldrith", "Embermarch", "Grimvast", "Aurenheld",
      "Wyvernspire", "Noctharion", "Stormveil", "Dawnmarch", "Aldenmoor", "Frostmarch", "Ravenhold", "Crestfall", "Ironmarch", "Sablethrone",
      "Cinderholm", "Starenmoor", "Thalindra", "Vexmarch", "Dreadholm", "Goldenmarch", "Wraithhold", "Eldenspire", "Ashenvast", "Crystalmarch",
      "Bleakholm", "Caeryndra", "Nightveil", "Stonehold", "Mirethron", "Embervast", "Thornmarch", "Gloomhold", "Aelvaris", "Dustmarch",
      "Silvenmoor", "Runehollow", "Cragmarch", "Oakheld", "Shadowvast", "Gildenmoor", "Wychveil", "Coldmarch", "Duskheld", "Eventhorn",
      "Starenmarch", "Ironveil", "Thornhold", "Bleakvast", "Aetherholm", "Galenvast", "Cragheld", "Silvenmarch", "Dawnhold",
      "Wraithvast", "Emberheld", "Nocthmoor", "Stormheld", "Aldenveil", "Frosthold", "Ravenmarch", "Cindervast", "Solveil", "Thornvast",
      "Dreadmarch", "Goldenvast", "Eldenhold", "Ashenmarch", "Crystalveil", "Caelindra", "Nightmarch", "Stonevast", "Mireveil", "Embermoor",
      "Shadowmarch", "Gildenhold", "Wychvast", "Coldveil", "Duskmarch", "Evenhold", "Starmarch", "Ironhold", "Bleachmoor", "Aetherveil",
      "Galenhold", "Morrwatch", "Cragveil", "Silverhold", "Dawnvast", "Wraithmarch", "Emberveil", "Nocthvast", "Stormhold", "Valdris"
    ].map((name) => ({ name, lore: kingdomLoreForName(name) })),
    starts: ["Aver", "Cael", "Eryn", "Mor", "Val", "Bel", "Iver", "Sael", "Lorn", "Rhyd", "Tarn", "Vel", "Aurel", "Bryn", "Cor", "Eld", "Hal", "Maer", "Ner", "Or", "Vael", "Wyn"],
    middles: ["a", "en", "or", "il", "eth", "ar", "wyn", "is", "av", "el", "on", "ir", "al", "em", "oth"],
    endings: ["vale", "dor", "fell", "fall"],
    lore: ["{name} appears in border songs as a realm shaped by weather, law, and old pride.", "Maps mark {name} plainly, though its history is anything but simple.", "The court of {name} is remembered for ceremonies that made politics look like tradition.", "{name} feels like a place whose peace was negotiated more than inherited."]
  },
  city: {
    loreBuilder: townLoreForName,
    entries: [
      { name: "Mistwood", lore: "A forest town known as a home to wood elves and old paths under silver fog." },
      { name: "Briarton", lore: "A bustling trade town where many peoples bargain, argue, and share the same market bells." },
      { name: "Hammerfell", lore: "A dwarven mountain capital where anvils ring above roads cut through stone." },
      { name: "Pinecrest", lore: "A forest town built along high ridges where pine smoke marks the evening sky." },
      { name: "Cedarvale", lore: "A sheltered valley town surrounded by cedar groves and patient old families." },
      { name: "Ashenmoor", lore: "A moorland town where gray reeds grow over the memory of an ancient fire." },
      { name: "Thornhaven", lore: "A guarded town ringed by hedges, briars, and watchful border folk." },
      { name: "Duskwall", lore: "A walled town where sunset lingers strangely against the stones." },
      { name: "Ironhollow", lore: "A mining town sunk into black hills and held together by iron, smoke, and debt." },
      { name: "Silverfen", lore: "A fen town bright with moonlit water and rumors of things moving under the reeds." },
      { name: "Cragspire", lore: "A cliffside town built below a needle of stone used as a beacon tower." },
      { name: "Emberveil", lore: "A warm valley town often hidden beneath woodsmoke and red evening haze." },
      { name: "Wolden", lore: "A plainspoken market town surrounded by old woods and older boundaries." },
      { name: "Stormgate", lore: "A fortified pass town where travelers wait out thunder before crossing the heights." },
      { name: "Ravenmere", lore: "A lakeside town watched by black birds and older local superstitions." },
      { name: "Coldwater Crossing", lore: "A river-crossing town where the water stays winter-cold even in summer." },
      { name: "Dunhallow", lore: "A hill town of old stones, quiet shrines, and names carved too deeply to fade." },
      { name: "Gildenmarch", lore: "A prosperous border town where guild seals matter almost as much as noble law." },
      { name: "Frostholm", lore: "A northern town hardened by long winters and blue-white roads." },
      { name: "Coppergate", lore: "A gate town known for copper roofs, coin scales, and caravan guards." },
      { name: "Wraithfen", lore: "A marsh town where lanterns are kept burning for reasons no one explains to strangers." },
      { name: "Oakhearth", lore: "A warm woodland town built around a great hall and a living sacred oak." },
      { name: "Stonemarrow", lore: "A quarry town said to have taken its strength from the bones of the hills." },
      { name: "Aldenveil", lore: "An old town half-hidden by mist, manners, and the pride of old families." },
      { name: "Brackwater", lore: "A brackish harbor town where river traders and sea captains distrust each other politely." },
      { name: "Sunken Reach", lore: "A lowland town built beside drowned ruins that surface when the water falls." },
      { name: "Mirewood", lore: "A wet forest town where paths shift with rain and memory." },
      { name: "Shadowmere", lore: "A dark lakeside town where reflections seem slower than the people casting them." },
      { name: "Aelworth", lore: "A bright old town with elven traces in its stones and wells." },
      { name: "Cinders Hollow", lore: "A hollow town rebuilt from ashes and stubbornness after a forgotten burning." },
      { name: "Dawnspire", lore: "A hill town crowned by a tower that catches sunrise before the valley wakes." },
      { name: "Greyveil", lore: "A misted town where gray roofs disappear into low cloud and quiet gossip." },
      { name: "Thistledown", lore: "A small, wind-bright town known for hardy fields and sharper tongues." },
      { name: "Bleakholm", lore: "A cold island town where the sea teaches patience and suspicion." },
      { name: "Ambervane", lore: "A weather-vane town known for amber glass, autumn markets, and restless winds." },
      { name: "Runegate", lore: "A fortified town built around an ancient gate carved with unreadable marks." },
      { name: "Crystalmoor", lore: "A moor town where clear stones are dug from black peat and sold as charms." },
      { name: "Dusthaven", lore: "A dry road town where caravans rest before crossing harsher country." },
      { name: "Nighthollow", lore: "A hollow town where evening gathers early and stories last late." },
      { name: "Elmsworth", lore: "A gentle town of elm lanes, mill wheels, and long-settled families." },
      { name: "Ashford", lore: "A ford town marked by ash trees and a road every army seems to need." },
      { name: "Galenveil", lore: "A quiet town where old remedies, hidden gardens, and pale curtains define the streets." },
      { name: "Wychwood", lore: "A woodland town with a reputation for hedge magic and doors left unlocked for spirits." },
      { name: "Ironveil", lore: "A stern town whose ironworks disappear each night beneath smoke and fog." },
      { name: "Starfall", lore: "A town built near a crater where bright stones are still found after rain." },
      { name: "Sablecroft", lore: "A dark-soiled farming town known for black sheep, black roofs, and careful hospitality." },
      { name: "Thornmere", lore: "A waterside town guarded by thorn hedges and old boundary songs." },
      { name: "Gloomhaven", lore: "A shadowed haven town where mercenaries, debtors, and desperate travelers gather." },
      { name: "Dreadmoor", lore: "A moor town whose name keeps fools away and honest folk indoors after dusk." },
      { name: "Eventide", lore: "A twilight town where bells ring at sunset and old promises are renewed." },
      { name: "Hollowgate", lore: "A gate town built through a hill whose tunnel never sounds empty." },
      { name: "Cinderfall", lore: "A town below dark cliffs where ash sometimes drifts down from no visible fire." },
      { name: "Mosswick", lore: "A damp green town of mossy walls, low bridges, and patient craftspeople." },
      { name: "Veildrift", lore: "A river town often hidden in traveling fog that rolls in without wind." },
      { name: "Saltmere", lore: "A saltwater town of gulls, drying nets, and silver marsh grass." },
      { name: "Blackthorn", lore: "A thorn-ringed town with a hard reputation and a talent for surviving raids." },
      { name: "Embermoor", lore: "A moor town where peat fires glow red through long, wet nights." },
      { name: "Duskhaven", lore: "A harbor town where ships arrive at sunset and leave before questions are asked." },
      { name: "Greywatch", lore: "A watch town on a gray ridge, built to spot trouble before trouble spots it." },
      { name: "Ashenford", lore: "A ford town where pale trees line a road used by pilgrims and soldiers alike." },
      { name: "Copperhollow", lore: "A hollow town bright with copper mines, green roofs, and deep shafts." },
      { name: "Wyndmere", lore: "A lakeside town where wind crosses the water with an almost musical sound." },
      { name: "Stonehearth", lore: "A sturdy town built around a stone hall whose fire is never allowed to die." },
      { name: "Frostgate", lore: "A northern gate town where ice forms on hinges before harvest ends." },
      { name: "Ravenscar", lore: "A cliff town marked by black birds and a jagged wound in the rock." },
      { name: "Goldenveil", lore: "A prosperous town where yellow fields vanish each morning under pale mist." },
      { name: "Thornwick", lore: "A small thorn-country town with narrow lanes and stubborn defenders." },
      { name: "Shadewater", lore: "A river town where overhanging trees darken the water even at noon." },
      { name: "Ironwatch", lore: "A fortified watch town with iron bells and a strict curfew." },
      { name: "Willowfen", lore: "A fen town of willow bridges, reed boats, and quiet healers." },
      { name: "Driftmoor", lore: "A windswept moor town where roads vanish beneath drifting fog." },
      { name: "Scarrow", lore: "A scarred old town built along a ravine no one willingly enters." },
      { name: "Cinderhollow", lore: "A hollow town with blackened stone walls and a thriving glass trade." },
      { name: "Bleakwater", lore: "A cold-water town where fishers speak little and notice everything." },
      { name: "Aldenmoor", lore: "An old moor town whose families remember every border dispute by name." },
      { name: "Swiftwater", lore: "A river town powered by fast mills, ferry ropes, and restless young traders." },
      { name: "Gloomwick", lore: "A dim little town known for tallow candles, narrow windows, and local secrets." },
      { name: "Hazelmere", lore: "A gentle lake town surrounded by hazel trees and old blessing charms." },
      { name: "Ashenveil", lore: "A pale town where ash-colored mist softens every roofline." },
      { name: "Stormwatch", lore: "A coastal watch town built to read clouds before sails appear." },
      { name: "Dunwick", lore: "A hill-fort town with old earthworks and practical people." },
      { name: "Emberhearth", lore: "A warm town famous for communal ovens, red lamps, and winter hospitality." },
      { name: "Coldspire", lore: "A high town below a frozen spire of rock and warning fires." },
      { name: "Wraithwood", lore: "A forest town whose trees are said to hold voices after midnight." },
      { name: "Galenvale", lore: "A valley town of healers, orchards, and old stone bridges." },
      { name: "Mirehollow", lore: "A hollow town set where the road sinks and lanterns matter." },
      { name: "Nightwatch", lore: "A watch town whose guards are chosen for patience rather than courage." },
      { name: "Silverhollow", lore: "A hollow town with pale stone houses and moon-bright wells." },
      { name: "Brackenmoor", lore: "A moor town surrounded by bracken fields and old hunting trails." },
      { name: "Dustwick", lore: "A dry road town where every traveler leaves with grit in their cloak." },
      { name: "Dawnmere", lore: "A lake town where sunrise turns the water gold before the bells ring." },
      { name: "Sablewatch", lore: "A dark watch town on a border no one trusts after sunset." },
      { name: "Wychhollow", lore: "A hollow town where hedge-witches keep gardens behind crooked walls." },
      { name: "Ironmere", lore: "A lakeside iron town where ore barges cross black water." },
      { name: "Starwick", lore: "A small town known for clear winter skies and star-readers." },
      { name: "Thornwater", lore: "A river town where thorn trees lean over narrow landing docks." },
      { name: "Grimholt", lore: "A grim hill town where old timber halls stand against rough weather." },
      { name: "Vexmoor", lore: "A troubled moor town where travelers often lose roads, patience, or both." },
      { name: "Caelspire", lore: "A bright spire town with blue roofs and old celestial carvings." },
      { name: "Aurenfall", lore: "A waterfall town where gold light strikes the cliffs at evening." }
    ],
    starts: ["Varn", "Cael", "Maren", "Bel", "Oryn", "Pel", "Ith", "Saer", "Ner", "Arel", "Ysol", "Cor", "Aven", "Bryn", "Eld", "Hal", "Lior", "Maer", "Rhyd", "Tav", "Vael", "Wyn"],
    middles: ["a", "en", "or", "il", "eth", "ar", "is", "av", "el", "on", "ir", "al", "em", "oth"],
    endings: ["vale", "dor", "fell", "fall"],
    lore: ["{name} is known for crowded gates, old bargains, and districts that remember everything.", "Travelers describe {name} as easier to enter than to understand.", "The streets of {name} carry rumors faster than carts.", "{name} began as a practical settlement and grew into a place with opinions of its own."]
  },
  demon: {
    starts: ["Mal", "Xor", "Vesk", "Azr", "Drax", "Vor", "Zhar", "Khar", "Nhar", "Thraz", "Morv", "Velk"],
    middles: ["a", "or", "ul", "ath", "ix", "ov", "ur", "az", "ek", "yr"],
    endings: ["yr", "ath", "ok", "ul", "ex", "oth", "az", "en", "ak", "or"],
    lore: ["{name} is a name used carefully, especially by people who value sleep.", "Old warnings say {name} answers bargains more often than prayers.", "The name carries the chill of a door that should have stayed closed.", "{name} is remembered in stories where the price is hidden until the end."]
  },
  angel: {
    starts: ["Lama", "Gadri", "Sera", "Auri", "Elyra", "Vaeli", "Caeli", "Lumi", "Mira", "Ori", "Thami", "Ruma", "Aza", "Nathri", "Ophani", "Samyra", "Eloa", "Ithra", "Maeli", "Soreli"],
    middles: ["", "a", "i", "o", "u", "ri", "tha", "ma", "sa", "ve", "lo", "na"],
    endings: ["el"],
    lore: ["{name} is spoken in stories about mercy arriving later than hoped, but not too late.", "The name suits a messenger whose kindness is steady rather than soft.", "{name} appears in tales where duty and compassion are forced to share a road.", "Those who invoke {name} usually ask for courage before comfort."]
  }
};

function cleanName(name) {
  return name.charAt(0).toUpperCase() + name.slice(1).toLowerCase();
}

function syllableCount(name) {
  const groups = name.toLowerCase().match(/[aeiouy]+/g);
  return Math.max(1, groups ? groups.length : 1);
}

function buildSimpleName(type) {
  const profile = simpleNameProfiles[type] || simpleNameProfiles.fantasyMale;
  const patterns = type === "dragon" ? [
    () => pick(profile.standalone),
    () => `${pick(profile.starts)}${pick(profile.endings)}`
  ] : type === "dwarf" ? [
    () => `${pick(profile.starts)}${pick(profile.endings)}`
  ] : [
    () => `${pick(profile.starts)}${pick(profile.endings)}`,
    () => `${pick(profile.starts)}${pick(profile.middles)}${pick(profile.endings)}`,
    () => `${pick(profile.starts)}${pick(profile.middles)}${pick(profile.endings)}`
  ];

  for (let attempt = 0; attempt < 40; attempt += 1) {
    const raw = pick(patterns)()
      .replace(/[^a-z]/gi, "")
      .replace(/([a-z])\1{2,}/gi, "$1$1")
      .replace(/([aeiouy])([aeiouy])([aeiouy])/gi, "$1$3");
    const name = cleanName(raw);

    if (
      name.length >= 5 &&
      name.length <= 12 &&
      (type !== "dwarf" || syllableCount(name) <= 2) &&
      !/[aeiouy]{4,}/i.test(name) &&
      !/(aa|ee|ii|oo|uu|yy)/i.test(name) &&
      !/(oror|enen|isis|wynwyn|ildild|arar|ulul|elel|aeliel)/i.test(name)
    ) {
      return name;
    }
  }

  return cleanName(`${pick(profile.starts)}${pick(profile.endings)}`);
}

function uniqueNameFor(type) {
  const history = recentNameHistory[type] || [];
  let name = "";

  for (let attempt = 0; attempt < 160; attempt += 1) {
    name = buildSimpleName(type);
    if (!history.includes(name) && !bannedNames.has(name.toLowerCase())) {
      break;
    }
  }

  const limit = generatorHistoryLimits[type] || recentNameLimit;
  recentNameHistory[type] = [name, ...history.filter((item) => item !== name)].slice(0, limit);
  return name;
}

function uniqueEntryFor(type) {
  const profile = simpleNameProfiles[type];
  const history = recentNameHistory[type] || [];
  const available = profile.entries.filter((item) => !history.includes(item.name) && !bannedNames.has(item.name.toLowerCase()));
  const entry = pick(available.length ? available : profile.entries);
  const result = profile.loreBuilder ? { ...entry, lore: profile.loreBuilder(entry.name) } : entry;

  const limit = generatorHistoryLimits[type] || recentNameLimit;
  recentNameHistory[type] = [entry.name, ...history.filter((item) => item !== entry.name)].slice(0, limit);
  return result;
}

function makeName(type) {
  const profile = simpleNameProfiles[type];

  if (!profile) {
    return {
      lore: "",
      name: ""
    };
  }

  if (profile.entries) {
    return uniqueEntryFor(type);
  }

  const name = uniqueNameFor(type);
  const lore = pick(profile.lore).replaceAll("{name}", name);

  return { lore, name };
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

window.googleTranslateElementInit = function googleTranslateElementInit() {
  if (!window.google?.translate || !document.querySelector("#google_translate_element")) {
    return;
  }

  new window.google.translate.TranslateElement(
    {
      autoDisplay: false,
      includedLanguages: "en,es,fr,nl,zh-CN,ru",
      layout: window.google.translate.TranslateElement.InlineLayout.SIMPLE,
      pageLanguage: "en"
    },
    "google_translate_element"
  );
};

function loadTranslator() {
  if (!document.querySelector("#google_translate_element") || document.querySelector("#google-translate-script")) {
    return;
  }

  const script = document.createElement("script");
  script.id = "google-translate-script";
  script.src = "https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit";
  script.defer = true;
  document.head.appendChild(script);
}

function readTranslationLanguage() {
  const match = document.cookie.match(/(?:^|;\s*)googtrans=([^;]+)/);

  if (!match) {
    return "";
  }

  const parts = decodeURIComponent(match[1]).split("/");
  return parts[2] || "";
}

function setTranslationCookie(language) {
  const value = language ? `/en/${language}` : "/en/en";
  const baseCookie = `googtrans=${encodeURIComponent(value)}; path=/; max-age=31536000`;
  document.cookie = baseCookie;

  if (!/^(localhost|127\.0\.0\.1)$/.test(window.location.hostname) && window.location.hostname.includes(".")) {
    document.cookie = `${baseCookie}; domain=.${window.location.hostname.replace(/^www\./, "")}`;
  }
}

function setupLanguageSelector() {
  const toggle = document.querySelector("#languageToggle");
  const options = document.querySelector("#languageOptions");
  const buttons = Array.from(document.querySelectorAll("#languageOptions [data-lang]"));

  if (!toggle || !options || !buttons.length) {
    return;
  }

  const currentLanguage = readTranslationLanguage();
  const currentButton = buttons.find((button) => button.dataset.lang === currentLanguage) || buttons[0];

  toggle.textContent = currentButton.textContent;
  currentButton.setAttribute("aria-selected", "true");

  function closeMenu() {
    options.classList.remove("is-open");
    toggle.setAttribute("aria-expanded", "false");
  }

  toggle.addEventListener("click", () => {
    const isOpen = options.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", String(isOpen));
  });

  buttons.forEach((button) => {
    button.addEventListener("click", () => {
      buttons.forEach((item) => item.removeAttribute("aria-selected"));
      button.setAttribute("aria-selected", "true");
      toggle.textContent = button.textContent;
      closeMenu();
      setTranslationCookie(button.dataset.lang || "");
      window.location.reload();
    });
  });

  document.addEventListener("click", (event) => {
    if (!event.target.closest(".language-control")) {
      closeMenu();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeMenu();
    }
  });
}

function setupHiddenGoogleSelect() {
  const selectedLanguage = readTranslationLanguage();
  const googleSelect = document.querySelector(".goog-te-combo");

  if (!selectedLanguage || !googleSelect) {
    return;
  }

  googleSelect.value = selectedLanguage;
  googleSelect.dispatchEvent(new Event("change"));
}

window.addEventListener("load", () => {
  window.setTimeout(setupHiddenGoogleSelect, 800);
});

function setupLegacyLanguageSelector() {
  const selector = document.querySelector("#languageSelect");

  if (!selector) {
    return;
  }

  selector.addEventListener("change", () => {
    setTranslationCookie(selector.value);
    window.location.reload();
  });
}

document.addEventListener("DOMContentLoaded", () => {
  createStarfield();
  loadTranslator();
  setupLanguageSelector();

  const type = document.body.dataset.generator;
  const result = document.querySelector("#nameResult");
  const lore = document.querySelector("#loreResult");
  const generateButton = document.querySelector("#generateBtn");
  const copyButton = document.querySelector("#copyBtn");

  if (!type || !result || !lore || !generateButton) {
    return;
  }

  function generate() {
    const generated = makeName(type);

    result.textContent = generated.name;
    lore.textContent = generated.lore;
  }

  generateButton.addEventListener("click", generate);
  generate();

  copyButton?.addEventListener("click", async () => {
    const text = `Name: ${result.textContent}\nLore: ${lore.textContent}`;

    try {
      await navigator.clipboard.writeText(text);
      setCopyLabel("Copied");
    } catch {
      setCopyLabel("Select to copy");
    }
  });
});


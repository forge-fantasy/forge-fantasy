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
  city: 50,
  kingdom: 50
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

const simpleNameProfiles = {
  darkElf: {
    starts: ["Va", "Ny", "Zy", "Mor", "Sha", "Vel", "Dra", "Lyr", "Sy", "Thal", "Ves", "Qir"],
    middles: ["el", "ir", "yth", "aen", "or", "is", "ul", "eth", "av", "yn"],
    endings: ["ra", "eth", "is", "un", "ael", "ith", "or", "ys", "en", "ath"],
    lore: ["{name} is whispered in hidden courts where favor changes hands quietly.", "Old houses remember {name} as a figure who survived by patience, not mercy.", "The name carries the hush of candlelit halls and promises made under pressure.", "{name} often belongs to someone elegant enough to be underestimated."]
  },
  highElf: {
    starts: ["Ae", "Eir", "Lio", "Ser", "Vael", "Caer", "Ari", "Elen", "Ora", "Sael", "Ily", "Thae"],
    middles: ["la", "ri", "wen", "ion", "ae", "mir", "th", "or", "iel", "an"],
    endings: ["el", "ion", "a", "eth", "or", "iel", "en", "ari", "wyn", "is"],
    lore: ["{name} sounds at home in bright courts, old archives, and formal oaths.", "Records connect {name} with quiet authority and long memory.", "The name suits someone raised where grace and duty are difficult to separate.", "{name} has the polish of a ceremonial blade: beautiful, useful, and not harmless."]
  },
  woodElf: {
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
    starts: ["Gor", "Thra", "Dru", "Brug", "Khar", "Urz", "Mog", "Varg", "Skor", "Grim", "Ead", "Wulf"],
    middles: ["a", "ug", "or", "rak", "un", "gar", "ath", "ok", "um", "ar"],
    endings: ["ak", "og", "un", "ar", "uk", "gar", "ath", "um", "ek", "or"],
    lore: ["{name} is known among frontier settlements as a name carried by survivors.", "War camps remember {name} for a voice that did not shake when the line broke.", "The name feels blunt, road-worn, and difficult to frighten.", "{name} suits someone whose loyalty is hard earned and harder broken."]
  },
  dwarf: {
    starts: ["Hald", "Eir", "Kjell", "Sigr", "Tor", "Run", "Dagn", "Skald", "Bryn", "Ketr", "Vold", "Ingr"],
    middles: ["a", "or", "en", "un", "ir", "al", "ar", "ild", "om", "av"],
    endings: ["en", "or", "a", "un", "ik", "ild", "ar", "om", "is", "und"],
    lore: ["{name} sounds like it belongs near forge smoke, stone ledgers, and old debts.", "Clan halls remember {name} as steady rather than loud.", "The name fits someone who measures promises with the care of a craftsperson.", "{name} carries the weight of work done well and grudges stored neatly."]
  },
  fantasyMale: {
    starts: ["Ar", "Kael", "Dar", "Ren", "Mael", "Ced", "Luc", "Var", "Row", "Garr", "Ery", "Tav"],
    middles: ["a", "en", "or", "ian", "eth", "el", "ar", "on", "is", "ul"],
    endings: ["ic", "en", "or", "an", "eth", "is", "on", "ar", "el", "yn"],
    lore: ["{name} is the kind of name heard on border roads and in stories told after dusk.", "The name suits someone carrying more responsibility than they admit.", "{name} feels practical, memorable, and ready for trouble.", "Old companions might describe {name} as dependable until fate asks for more."]
  },
  fantasyFemale: {
    starts: ["Ela", "Mire", "Yse", "Cali", "Vey", "Iso", "Mae", "Ny", "Tali", "Rowe", "Ari", "Ser"],
    middles: ["ra", "len", "is", "an", "eth", "ia", "or", "el", "wyn", "a"],
    endings: ["a", "elle", "ra", "eth", "ia", "en", "is", "wyn", "ora", "el"],
    lore: ["{name} feels suited to a life shaped by wit, nerve, and difficult choices.", "The name is often imagined beside letters, blades, maps, or quiet rebellions.", "{name} has a graceful sound without losing its edge.", "Stories would give {name} a secret, a task, and a reason not to turn back."]
  },
  villain: {
    starts: ["Mal", "Vor", "Sev", "Kaed", "Nyx", "Mord", "Veyr", "Xan", "Lysk", "Rav", "Drax", "Orr"],
    middles: ["a", "or", "eth", "ul", "ain", "ar", "ix", "ov", "en", "yr"],
    endings: ["ec", "ath", "in", "or", "yx", "ar", "ul", "en", "is", "ok"],
    lore: ["{name} is the sort of name people lower their voices to say.", "Rumors around {name} tend to arrive before proof and linger after denial.", "The name suits a rival who believes patience is sharper than rage.", "{name} feels dangerous because it does not need to sound loud."]
  },
  dragon: {
    starts: ["Aure", "Drak", "Pyra", "Vesper", "Nemor", "Kera", "Magn", "Ign", "Serp", "Volu", "Cael", "Orph"],
    middles: ["a", "on", "ix", "or", "yr", "ath", "el", "um", "is", "ar"],
    endings: ["on", "ax", "is", "or", "um", "yx", "ar", "ion", "ath", "ex"],
    lore: ["{name} sounds old enough to have watched borders move and kings become dust.", "The name belongs naturally to wings over mountains and bargains made in fear.", "Those who speak of {name} rarely agree whether the tale is warning or worship.", "{name} carries the weight of treasure, smoke, and memory."]
  },
  kingdom: {
    starts: ["Aver", "Cael", "Eryn", "Mor", "Val", "Bel", "Iver", "Sael", "Lorn", "Rhyd", "Tarn", "Vel", "Aurel", "Bryn", "Cor", "Eld", "Hal", "Maer", "Ner", "Or", "Vael", "Wyn"],
    middles: ["a", "en", "or", "il", "eth", "ar", "wyn", "is", "av", "el", "on", "ir", "al", "em", "oth"],
    endings: ["vale", "dor", "fell", "fall"],
    lore: ["{name} appears in border songs as a realm shaped by weather, law, and old pride.", "Maps mark {name} plainly, though its history is anything but simple.", "The court of {name} is remembered for ceremonies that made politics look like tradition.", "{name} feels like a place whose peace was negotiated more than inherited."]
  },
  city: {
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
  const patterns = type === "dwarf" ? [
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

function makeName(type) {
  const profile = simpleNameProfiles[type];

  if (!profile) {
    return {
      lore: "",
      name: ""
    };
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

document.addEventListener("DOMContentLoaded", () => {
  createStarfield();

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


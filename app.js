(() => {
  const PHOTOS = window.PV_PHOTOS || [];
  const EXIF = window.PV_EXIF || {};

  const CATEGORIES = [
    { id: "all", label: "All Wildlife", desc: "Complete collection of curated wildlife, birding, and field frames." },
    { id: "raptors", label: "Raptors & Birds of Prey", desc: "Western Ospreys, Common Kestrels, Marsh Harriers, and Eagles." },
    { id: "kingfishers-vibrant", label: "Kingfishers & Flycatchers", desc: "Grey-headed Kingfishers, African Paradise Flycatchers, Bee-eaters, and Hoopoes." },
    { id: "waterbirds", label: "Flamingos & Waterbirds", desc: "Greater Flamingos, Cormorants, Egrets, Herons, Pelicans, Ibis, and Ducks." },
    { id: "shorebirds", label: "Shorebirds & Terns", desc: "Black-winged Stilts, Caspian Terns, Sandpipers, Redshanks, Curlews, and Gulls." },
    { id: "songbirds", label: "Songbirds & Desert Birds", desc: "Wheatears, Shrikes, Larks, Silverbills, Wagtails, Weavers, and Swallows." },
    { id: "mammals-reptiles", label: "Foxes, Reptiles & Macro", desc: "Arabian Red Foxes, Chameleons, Spiny-tailed Lizards, Agamas, and Insects." },
    { id: "india-2026", label: "India 2026", desc: "Highlights and field frames from the 2026 India expedition." },
    { id: "field-archive", label: "Field Archive", desc: "Additional unscripted wildlife frames from the field." },
    { id: "portraits-field", label: "Portraits & Field Life", desc: "Behind-the-lens portraits, night skies, and expedition moments." }
  ];

  const FEATURED_SERIES = [
    { title: "The Arabian Red Fox Family", desc: "Tender moments with an Arabian Red Fox vixen and her pups in the desert.", filter: (p) => p.src.toLowerCase().includes("fox"), targetCat: "mammals-reptiles" },
    { title: "Western Osprey Studies", desc: "Piercing amber eyes, wing stretches, and coastal perch portraits.", filter: (p) => p.src.toLowerCase().includes("osprey"), targetCat: "raptors" },
    { title: "Kestrel Nest Chronicles", desc: "Common Kestrel chicks peering from the nest, feeding, and taking flight.", filter: (p) => p.src.toLowerCase().includes("kestrel"), targetCat: "raptors" },
    { title: "India 2026 Expedition", desc: "Named plates and wild encounters from across India in 2026.", filter: (p) => p.category === "india-2026", targetCat: "india-2026" }
  ];

  const SPECIES_CATALOG = [
    { id: "osprey", name: "Western Osprey", sci: "Pandion haliaetus", habitat: "Coastal lagoons & khawrs", diet: "Fish (100% piscivore)", status: "Least Concern", note: "A master fish-hawk of Salalah's coast, hovering before plunging feet-first into brackish water.", match: ["osprey"] },
    { id: "kestrel", name: "Common Kestrel", sci: "Falco tinnunculus", habitat: "Cliffs, wadis & open scrub", diet: "Lizards, large insects & rodents", status: "Least Concern", note: "Documented from fuzzy nestlings devouring lizards to their first confident flights.", match: ["kestrel"] },
    { id: "harrier", name: "Western Marsh Harrier", sci: "Circus aeruginosus", habitat: "Reedbeds & coastal wetlands", diet: "Waterbirds, amphibians & fish", status: "Least Concern", note: "Glides low over reeds in a characteristic V-wing dihedral while scanning for prey.", match: ["harrier"] },
    { id: "eagle", name: "Greater Spotted Eagle", sci: "Clanga clanga", habitat: "Wetlands & open woodland", diet: "Waterbirds, fish & small mammals", status: "Vulnerable", note: "Powerful winter visitor to Oman's wetlands—often mobbed mid-air by bold crows.", match: ["eagle"] },
    { id: "kingfisher", name: "Grey-headed Kingfisher", sci: "Halcyon leucocephala", habitat: "Dhofar monsoon wadis & trees", diet: "Large insects & small lizards", status: "Least Concern", note: "An iconic Dhofar monsoon breeder with electric cobalt wings and a bright coral-red bill.", match: ["kingfisher", "king fisher"] },
    { id: "flycatcher", name: "African Paradise Flycatcher", sci: "Terpsiphone viridis", habitat: "Lush wadi canopies", diet: "Aerial insects", status: "Least Concern", note: "Males sport streaming tail ribbons; captured feeding fledglings and hawking mid-air.", match: ["flycatcher", "fly catcher"] },
    { id: "bee-eater", name: "Green Bee-eater", sci: "Merops orientalis", habitat: "Open scrub, farms & wires", diet: "Bees, wasps & dragonflies", status: "Least Concern", note: "De-stings bees by tapping them against a perch before swallowing them whole.", match: ["bee eater"] },
    { id: "hoopoe", name: "Eurasian Hoopoe", sci: "Upupa epops", habitat: "Parks, groves & wadi edges", diet: "Grubs, beetles & crickets", status: "Least Concern", note: "Unmistakable cinnamon-crested bird that fans its crown when alarmed or preening.", match: ["hoop", "hoppe"] },
    { id: "sunbird", name: "Shining Sunbird", sci: "Cinnyris habessinicus", habitat: "Flowering acacia & wadis", diet: "Nectar & tiny insects", status: "Least Concern", note: "Iridescent jewel of southern Oman that hovers and probes desert blossoms.", match: ["sunbird"] },
    { id: "flamingo", name: "Greater Flamingo", sci: "Phoenicopterus roseus", habitat: "Salalah coastal khawrs", diet: "Brine shrimp & algae", status: "Least Concern", note: "Filter-feeds upside down and sleeps balanced symmetrically on a single stilt-like leg.", match: ["flamingo"] },
    { id: "cormorant", name: "Great Cormorant", sci: "Phalacrocorax carbo", habitat: "Lagoons & rocky coasts", diet: "Diving fish hunter", status: "Least Concern", note: "Spreads its wet wings wide in a dramatic 'drying pose' after deep underwater dives.", match: ["cormorant", "cormonant"] },
    { id: "egret", name: "Great & Little Egrets", sci: "Ardea alba / Egretta garzetta", habitat: "Shallow tidal flats & pools", diet: "Fish, frogs & crustaceans", status: "Least Concern", note: "Stalks motionless before striking with lightning-fast neck extension.", match: ["egret", "igret"] },
    { id: "heron", name: "Purple & Squacco Herons", sci: "Ardea purpurea / Ardeola ralloides", habitat: "Dense reedbeds & marshes", diet: "Fish, amphibians & insects", status: "Least Concern", note: "Masters of camouflage among tall wetland grasses until they take flight.", match: ["heron"] },
    { id: "ibis", name: "Glossy Ibis", sci: "Plegadis falcinellus", habitat: "Mudflats & flooded grass", diet: "Aquatic invertebrates", status: "Least Concern", note: "Uses its long decurved bill to probe soft mud; plumage shimmers emerald and bronze.", match: ["ibis"] },
    { id: "pelican", name: "Great White Pelican", sci: "Pelecanus onocrotalus", habitat: "Large coastal lagoons", diet: "Fish scooped in gular pouch", status: "Least Concern", note: "Expands its massive throat pouch in dramatic yawns and preening stretches.", match: ["pelican"] },
    { id: "ducks", name: "Ducks & Mallards", sci: "Anas platyrhynchos / Cairina", habitat: "Freshwater ponds & khawrs", diet: "Aquatic plants & insects", status: "Least Concern", note: "Includes Mallards, Muscovy, and Duclair ducks photographed mid-splash.", match: ["duck", "malard", "morph"] },
    { id: "stilt", name: "Black-winged Stilt", sci: "Himantopus himantopus", habitat: "Shallow saltpans & lagoons", diet: "Aquatic insects & larvae", status: "Least Concern", note: "Walks on impossibly long pink legs—proportionally among the longest of any bird.", match: ["stilt"] },
    { id: "tern", name: "Caspian Tern", sci: "Hydroprogne caspia", habitat: "Coastal shores & lagoons", diet: "Fish", status: "Least Concern", note: "The world's largest tern, with a heavy coral-red bill and minimalist sky silhouettes.", match: ["tern"] },
    { id: "sandpiper", name: "Sandpipers, Redshanks & Curlews", sci: "Calidris / Tringa / Numenius", habitat: "Tidal mudflats & rocky shores", diet: "Worms, mollusks & crabs", status: "Least Concern", note: "Long-distance migrants refueling along Salalah's shorelines.", match: ["sandpiper", "sand piper", "redshank", "curlew", "godwit", "sanderling"] },
    { id: "lapwing", name: "Red-wattled Lapwing", sci: "Vanellus indicus", habitat: "Open wetlands & fields", diet: "Insects & snails", status: "Least Concern", note: "Alert ground-nester known for its loud warning calls.", match: ["lapwing"] },
    { id: "gull", name: "Sooty Gull", sci: "Ichthyaetus hemprichii", habitat: "Arabian Sea coasts", diet: "Fish & marine scraps", status: "Least Concern", note: "Dark-hooded coastal gull captured mid-takeoff and soaring.", match: ["gull", "seagul"] },
    { id: "fox", name: "Arabian Red Fox", sci: "Vulpes vulpes arabica", habitat: "Desert dunes & coastal scrub", diet: "Omnivore (insects, lizards, fruit)", status: "Least Concern", note: "Large ears dissipate desert heat; a whole family with three playful pups was documented.", match: ["fox"] },
    { id: "chameleon", name: "Arabian Chameleon", sci: "Chamaeleo arabicus", habitat: "Dhofar shrubs & acacia", diet: "Insects caught with ballistic tongue", status: "Least Concern", note: "Endemic to southern Arabia—photographed mid-stride and mid-strike.", match: ["chameleon", "chamellion", "chamiliion"] },
    { id: "agama", name: "Dhofar Rock & Sinai Agamas", sci: "Pseudotrapelus dhofarensis", habitat: "Rocky Dhofar escarpments", diet: "Ants, beetles & plant matter", status: "Least Concern", note: "Males flash vivid cobalt-blue throats during the breeding season.", match: ["agama"] },
    { id: "spiny-lizard", name: "Bent's & Ornate Spiny-tailed Lizards", sci: "Uromastyx benti / ornata", habitat: "Arid rocky plateaus", diet: "Desert herbs & blossoms", status: "Least Concern", note: "Armored, spiky-tailed desert reptiles that bask on sunlit boulders.", match: ["spiny tailed"] },
    { id: "garden-lizard", name: "Oriental Garden Lizard", sci: "Calotes versicolor", habitat: "Trees, fences & gardens", diet: "Insects & ants", status: "Least Concern", note: "Turns fiery crimson-orange around the head when excited or territorial.", match: ["garden lizard"] },
    { id: "wheatear", name: "Desert, Pied & Isabelline Wheatears", sci: "Oenanthe deserti / pleschanka", habitat: "Open desert & rocky plains", diet: "Insects", status: "Least Concern", note: "Perches upright on rocks and posts scanning for ground beetles.", match: ["wheatear"] },
    { id: "shrike", name: "Isabelline & Steppe Grey Shrikes", sci: "Lanius isabellinus / pallidirostris", habitat: "Thorn scrub & desert edges", diet: "Large insects & small lizards", status: "Least Concern", note: "Fearless 'butcherbirds' with hooked bills for tearing prey.", match: ["shrike"] },
    { id: "lark", name: "Crested & Sparrow-Larks", sci: "Galerida cristata / Eremopterix", habitat: "Sandy plains & bricks", diet: "Seeds & insects", status: "Least Concern", note: "Camouflaged ground-dwellers with expressive raised crests.", match: ["lark"] },
    { id: "silverbill", name: "African Silverbill", sci: "Euodice cantans", habitat: "Dry savanna & thorn bushes", diet: "Grass seeds", status: "Least Concern", note: "Tiny social finches that huddle side-by-side on slender twigs.", match: ["silver", "silverbill"] },
    { id: "weaver", name: "Rüppell's Weaver", sci: "Ploceus galbula", habitat: "Acacia trees & wadis", diet: "Seeds & insects", status: "Least Concern", note: "Skilled architects that weave intricate hanging grass nests.", match: ["weaver"] },
    { id: "swallow", name: "Barn Swallow", sci: "Hirundo rustica", habitat: "Open skies & perched wires", diet: "Flying insects", status: "Least Concern", note: "Fork-tailed aerialists resting in rows between high-speed foraging runs.", match: ["swallow", "swallo"] },
    { id: "wagtail", name: "Citrine Wagtail", sci: "Motacilla citreola", habitat: "Wet meadows & marsh edges", diet: "Aquatic insects", status: "Least Concern", note: "Bright lemon-yellow songbird that bobs its long tail constantly.", match: ["wagtail"] },
    { id: "bunting", name: "Cinnamon-breasted Bunting", sci: "Emberiza tahapisi", habitat: "Rocky hills & waterholes", diet: "Seeds & insects", status: "Least Concern", note: "Captured drinking fresh droplets from desert rock pools.", match: ["bunting"] },
    { id: "starling", name: "Tristram's Starling", sci: "Onychognathus tristramii", habitat: "Cliffs & mountain wadis", diet: "Fruit & insects", status: "Least Concern", note: "Glossy black plumage with bright rufous wing patches visible in flight.", match: ["starling"] },
    { id: "drongo", name: "Black Drongo & Babbler", sci: "Dicrurus macrocercus / Turdoides", habitat: "India 2026 parks & canopy", diet: "Insects & nectar", status: "Least Concern", note: "Bold, acrobatic perching birds photographed during the India 2026 expedition.", match: ["brango", "drongo", "babbler"] },
    { id: "macro", name: "Dragonflies & Wasps", sci: "Anisoptera / Hymenoptera", habitat: "Wadi reeds & gardens", diet: "Predatory insects", status: "Invertebrates", note: "Close-up macro studies including a wasp devouring a cricket.", match: ["dragon fly", "wasp"] }
  ];

  const BATCH_SIZE = 24;
  const thumbUrl = (p) => encodeURI("thumbs/" + p.src);
  const previewUrl = (p) => encodeURI("preview/" + p.src);
  const fullUrl = (p) => encodeURI(p.src);
  let state = {
    view: "galleries",
    category: "all",
    search: "",
    orient: "all",
    savedOnly: false,
    sort: "curated",
    shuffleSeed: 0,
    visibleCount: BATCH_SIZE,
    savedIds: new Set(JSON.parse(localStorage.getItem("pv_saved_ids") || "[]")),
    lbIndex: -1,
    slideshowTimer: null
  };

  const $ = (id) => document.getElementById(id);
  const photoGrid = $("photoGrid");
  const categoryBar = $("categoryBar");
  const searchInput = $("searchInput");
  const clearSearchBtn = $("clearSearchBtn");
  const sortSelect = $("sortSelect");
  const savedFilterBtn = $("savedFilterBtn");
  const headerSavedBtn = $("headerSavedBtn");
  const savedCountEl = $("savedCount");
  const resultsCountEl = $("resultsCount");
  const resetFiltersBtn = $("resetFiltersBtn");
  const emptyState = $("emptyState");
  const loadMoreWrap = $("loadMoreWrap");
  const loadMoreBtn = $("loadMoreBtn");

  // Theme Switcher (Dark / Light) with crisp inline SVG icons
  const SUN_SVG = `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/></svg>`;
  const MOON_SVG = `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>`;
  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("pv_theme", theme);
    $("themeIcon").innerHTML = theme === "dark" ? SUN_SVG : MOON_SVG;
    $("themeToggleBtn").setAttribute("aria-pressed", String(theme === "light"));
  }
  applyTheme(localStorage.getItem("pv_theme") || "dark");
  $("themeToggleBtn").addEventListener("click", () => {
    const cur = document.documentElement.getAttribute("data-theme") || "dark";
    applyTheme(cur === "dark" ? "light" : "dark");
  });

  // Realistic Species Cursor Bird Companion (desktop fine pointer only)
  const CURSOR_BIRDS = [
    {
      id: "kingfisher",
      label: "Kingfisher",
      name: "Grey-headed Kingfisher",
      svg: `<svg viewBox="0 0 110 76" width="68" height="47">
        <defs>
          <linearGradient id="kfWingTop" x1="10%" y1="0%" x2="90%" y2="100%"><stop offset="0%" stop-color="#4fd2ff"/><stop offset="45%" stop-color="#197ae0"/><stop offset="82%" stop-color="#0f3e8c"/><stop offset="100%" stop-color="#11161d"/></linearGradient>
          <linearGradient id="kfWingFar" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="#228ce6"/><stop offset="100%" stop-color="#0b2754"/></linearGradient>
          <radialGradient id="kfBelly" cx="55%" cy="45%" r="60%"><stop offset="0%" stop-color="#f08c42"/><stop offset="65%" stop-color="#c9571e"/><stop offset="100%" stop-color="#8c320d"/></radialGradient>
          <linearGradient id="kfHead" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="#e3e7ea"/><stop offset="60%" stop-color="#b8c1c7"/><stop offset="100%" stop-color="#879299"/></linearGradient>
          <linearGradient id="kfBill" x1="0%" y1="0%" x2="100%" y2="50%"><stop offset="0%" stop-color="#ff5b3b"/><stop offset="65%" stop-color="#d93218"/><stop offset="100%" stop-color="#8f1c0b"/></linearGradient>
        </defs>
        <g class="bird-body">
          <path class="bird-wing-far" d="M46 34 Q55 12 71 17 Q65 28 56 35 Z" fill="url(#kfWingFar)" opacity="0.88"/>
          <path d="M12 43 L34 38 L36 43 L14 48 Z" fill="#1b82e0"/><path d="M15 47 L35 41 L35 45 L18 51 Z" fill="#10529e"/>
          <path d="M27 38 Q36 33 43 36 L39 41 Q31 41 27 38 Z" fill="#3bc9ff" opacity="0.85"/>
          <path d="M33 37 Q48 29 63 34 L59 42 Q45 41 33 39 Z" fill="#15191f"/>
          <path d="M34 39 Q49 54 68 43 Q71 37 64 34 Q50 38 34 39 Z" fill="url(#kfBelly)"/>
          <path d="M58 34 Q60 20 73 21 Q82 22 81 32 Q75 39 64 38 Z" fill="url(#kfHead)"/>
          <path d="M64 36 Q73 39 79 34 Q75 31 67 33 Z" fill="#f5f8fa"/>
          <path d="M74 28 L81 28.5 L75 30.5 Z" fill="#1c2228" opacity="0.75"/>
          <circle cx="74.5" cy="27.8" r="2.1" fill="#090b0d"/><circle cx="75.1" cy="27.1" r="0.65" fill="#ffffff"/>
          <polygon points="80,26.5 106,30 80,32.8" fill="url(#kfBill)"/>
          <line x1="80" y1="29.8" x2="105" y2="30" stroke="#6e1307" stroke-width="0.75"/>
          <g class="bird-wing">
            <path d="M36 37 Q39 8 63 11 Q60 23 53 36 Z" fill="url(#kfWingTop)"/>
            <path d="M40 34 Q44 16 58 18 Q55 27 50 35 Z" fill="#46c6ff" opacity="0.65"/>
            <path d="M38 35 L43 13 M42 35 L49 12 M46 35 L54 12 M50 35 L59 13" stroke="#0c2345" stroke-width="0.9" opacity="0.6"/>
          </g>
        </g>
      </svg>`
    },
    {
      id: "osprey",
      label: "Osprey",
      name: "Western Osprey",
      svg: `<svg viewBox="0 0 132 84" width="82" height="52">
        <defs>
          <linearGradient id="ospWing" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="#5c4637"/><stop offset="60%" stop-color="#33251c"/><stop offset="100%" stop-color="#17110d"/></linearGradient>
          <linearGradient id="ospBelly" x1="0%" y1="0%" x2="0%" y2="100%"><stop offset="0%" stop-color="#ffffff"/><stop offset="100%" stop-color="#ded8cd"/></linearGradient>
        </defs>
        <g class="bird-body">
          <!-- Far Swept Osprey Wing -->
          <path class="bird-wing-far" d="M56 38 Q70 10 96 14 L106 18 L92 22 Q78 26 65 39 Z" fill="#2e2119" opacity="0.88"/>
          <!-- Barred Raptor Tail -->
          <path d="M12 43 L38 39 L39 46 L14 50 Z" fill="#47362b"/>
          <path d="M18 42 L20 49 M24 41 L26 48 M30 40 L32 47" stroke="#d8cfc2" stroke-width="1.4" opacity="0.7"/>
          <!-- Tucked Osprey Talons -->
          <path d="M36 45 L44 47 L42 49" stroke="#9ea8ad" stroke-width="1.6" fill="none" stroke-linecap="round"/>
          <!-- White Underparts + Speckled Breast Necklace -->
          <path d="M36 40 Q56 54 78 42 Q81 36 73 34 Q54 37 36 40 Z" fill="url(#ospBelly)"/>
          <path d="M62 39 Q69 41 74 37" stroke="#6b5241" stroke-width="1.6" stroke-dasharray="2 2" fill="none"/>
          <!-- Dark Chocolate-Brown Back -->
          <path d="M37 39 Q55 30 74 35 L70 40 Q54 39 37 39 Z" fill="#3a2a20"/>
          <!-- Snow-White Head + Bold Dark Eye-Stripe Mask -->
          <path d="M70 35 Q72 21 84 21 Q93 22 93 31 Q86 38 75 37 Z" fill="#fcfaf5"/>
          <path d="M70 31 L92 28 L87 34 L71 34 Z" fill="#261b14"/>
          <!-- Bright Golden-Amber Eye -->
          <circle cx="86.5" cy="26.8" r="2.1" fill="#f7b928"/><circle cx="86.5" cy="26.8" r="1.1" fill="#0d0d0d"/><circle cx="87" cy="26.3" r="0.45" fill="#fff"/>
          <!-- Blue-Grey Cere + Steely Hooked Raptor Beak -->
          <path d="M92 25.5 Q96 25.5 96.5 28 L92 28 Z" fill="#6b8094"/>
          <path d="M95 25.5 Q103 25.5 104 32.5 Q100 29.5 92 29.5 Z" fill="#181b20"/>
          <!-- Signature M-Bent Osprey Wing with Fingered Primary Tips -->
          <g class="bird-wing">
            <path d="M38 39 Q46 11 72 8 L96 15 L91 18 L95 20 L88 22 L91 25 L82 26 Q72 32 58 40 Z" fill="url(#ospWing)"/>
            <!-- Pale Underwing Covert Sheen & Dark Carpal Patch -->
            <path d="M44 37 Q54 22 72 20 Q67 30 56 38 Z" fill="#755c4a" opacity="0.55"/>
            <ellipse cx="69" cy="21" rx="4" ry="2.2" fill="#1c140f" opacity="0.8"/>
            <path d="M44 36 L52 14 M51 36 L60 12 M58 36 L69 11" stroke="#1a120d" stroke-width="1" opacity="0.6"/>
          </g>
        </g>
      </svg>`
    },
    {
      id: "hoopoe",
      label: "Hoopoe",
      name: "Eurasian Hoopoe",
      svg: `<svg viewBox="0 0 112 76" width="68" height="47">
        <g class="bird-body">
          <path class="bird-wing-far" d="M48 36 Q59 13 73 19 Q66 29 57 36 Z" fill="#1e1e1e" opacity="0.82"/>
          <path d="M12 41 L35 38 L36 44 L13 48 Z" fill="#181818"/><path d="M19 40 L25 39 L26 45 L20 46 Z" fill="#f5f5f5"/>
          <path d="M33 38 Q48 51 67 42 Q70 35 63 33 Q47 36 33 38 Z" fill="#d98548"/>
          <path d="M58 34 Q61 21 72 22 Q79 23 79 31 Q74 37 64 36 Z" fill="#e08d50"/>
          <!-- Iconic Black-tipped Crest Fan -->
          <path d="M62 23 Q54 11 49 15 Q56 20 60 25 Z" fill="#e08d50"/><path d="M49 15 L53 13 L55 16 Z" fill="#141414"/>
          <path d="M65 22 Q60 9 56 12 Q61 18 63 23 Z" fill="#e08d50"/><path d="M56 12 L60 11 L61 14 Z" fill="#141414"/>
          <path d="M69 21 Q67 9 63 11 Q66 17 67 22 Z" fill="#e08d50"/><path d="M63 11 L67 11 L67 14 Z" fill="#141414"/>
          <circle cx="74" cy="26.5" r="1.6" fill="#0d0d0d"/><circle cx="74.4" cy="26" r="0.45" fill="#fff"/>
          <!-- Long Curved Bill -->
          <path d="M78 27 Q94 27.5 106 33 Q92 30 78 29.8 Z" fill="#2a2421"/>
          <g class="bird-wing">
            <path d="M35 38 Q40 9 64 14 Q60 26 52 38 Z" fill="#1a1a1a"/>
            <path d="M39 30 L58 21 L59 25 L38 34 Z" fill="#f5f3ee"/>
            <path d="M42 22 L59 15 L60 18 L41 26 Z" fill="#f5f3ee"/>
          </g>
        </g>
      </svg>`
    },
    {
      id: "bee-eater",
      label: "Bee-eater",
      name: "Green Bee-eater",
      svg: `<svg viewBox="0 0 116 76" width="70" height="46">
        <defs>
          <linearGradient id="beGreen" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="#6ee87a"/><stop offset="55%" stop-color="#2eab50"/><stop offset="100%" stop-color="#166b30"/></linearGradient>
        </defs>
        <g class="bird-body">
          <path class="bird-wing-far" d="M49 36 Q60 14 74 19 Q66 30 57 36 Z" fill="#248f42" opacity="0.85"/>
          <!-- Long Central Tail Streamers -->
          <path d="M3 45 L38 40 L38 43 L5 47 Z" fill="#1b7838"/>
          <path d="M16 40 L39 38 L39 44 L18 47 Z" fill="#2ab352"/>
          <path d="M36 39 Q50 50 69 41 Q71 35 65 33 Q50 36 36 39 Z" fill="url(#beGreen)"/>
          <path d="M62 35 Q69 37 74 33 Q70 30 64 32 Z" fill="#47d1ff" opacity="0.75"/>
          <path d="M61 34 Q63 22 73 22 Q80 23 80 31 Q75 36 66 35 Z" fill="#46c959"/>
          <!-- Golden Crown & Black Eye Mask -->
          <path d="M64 23 Q70 20 76 23" stroke="#e09a38" stroke-width="2" fill="none"/>
          <path d="M69 27 L80 27.5 L78 30 L68 29.5 Z" fill="#141714"/>
          <circle cx="75.5" cy="27.5" r="1.7" fill="#c92424"/><circle cx="75.5" cy="27.5" r="0.9" fill="#090909"/><circle cx="75.9" cy="27" r="0.4" fill="#fff"/>
          <path d="M79 27.5 Q92 28 102 32.5 Q90 30 79 29.8 Z" fill="#181a18"/>
          <g class="bird-wing">
            <path d="M38 38 Q42 10 65 14 Q61 27 54 38 Z" fill="url(#beGreen)"/>
            <path d="M42 34 Q46 18 60 19 Q57 27 52 34 Z" fill="#d97b34" opacity="0.7"/>
          </g>
        </g>
      </svg>`
    },
    {
      id: "flamingo",
      label: "Flamingo",
      name: "Greater Flamingo",
      svg: `<svg viewBox="0 0 124 78" width="76" height="48">
        <defs>
          <linearGradient id="flPink" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="#ffd9e3"/><stop offset="100%" stop-color="#f28ca8"/></linearGradient>
        </defs>
        <g class="bird-body">
          <!-- Long Trailing Pink Legs -->
          <line x1="6" y1="45" x2="36" y2="41" stroke="#e86d8f" stroke-width="1.6"/>
          <line x1="9" y1="48" x2="36" y2="43" stroke="#d4597b" stroke-width="1.4"/>
          <path class="bird-wing-far" d="M46 37 Q57 12 73 17 Q66 29 56 37 Z" fill="#e84f76" opacity="0.85"/>
          <!-- Body & Graceful Extended Neck -->
          <path d="M32 41 Q47 48 64 41 Q67 35 60 34 Q45 36 32 41 Z" fill="url(#flPink)"/>
          <path d="M62 37 Q76 34 88 28 Q94 25 97 27 Q92 31 86 33 Q74 38 62 40 Z" fill="url(#flPink)"/>
          <circle cx="96" cy="27.5" r="4.2" fill="#ffd9e3"/>
          <circle cx="97.2" cy="26.8" r="1.1" fill="#1a1a1a"/>
          <!-- Hooked Pink & Black Bill -->
          <path d="M99 26.5 Q107 26.5 109 32.5 Q104 31 99 29.5 Z" fill="#f598b0"/>
          <path d="M105 28.5 Q108.5 29.5 109 32.5 Q106 31.5 104 30 Z" fill="#171717"/>
          <g class="bird-wing">
            <path d="M35 39 Q41 8 64 13 Q59 27 52 39 Z" fill="#f5426c"/>
            <path d="M36 35 L42 15 L48 14 L41 36 Z" fill="#181818"/>
          </g>
        </g>
      </svg>`
    },
    {
      id: "flycatcher",
      label: "Flycatcher",
      name: "African Paradise Flycatcher",
      svg: `<svg viewBox="0 0 124 76" width="76" height="47">
        <g class="bird-body">
          <path class="bird-wing-far" d="M54 35 Q64 13 77 18 Q70 28 62 35 Z" fill="#9c3c16" opacity="0.85"/>
          <!-- Dramatic Streaming Ribbon Tail -->
          <path d="M4 46 Q22 39 42 40 Q24 44 6 50 Z" fill="#d95e26"/>
          <path d="M10 41 Q26 37 43 39 Q28 42 12 44 Z" fill="#c24d1b"/>
          <!-- Rufous Back & Ash-Grey Breast -->
          <path d="M41 38 Q56 49 74 40 Q76 34 69 33 Q55 36 41 38 Z" fill="#6b747d"/>
          <path d="M41 38 Q55 30 69 34 L65 40 Q52 39 41 38 Z" fill="#cf5723"/>
          <!-- Glossy Blue-Black Crested Head -->
          <path d="M65 34 Q67 21 78 21 Q85 22 85 31 Q79 37 70 36 Z" fill="#151c26"/>
          <path d="M67 24 Q62 17 59 19 Q64 23 66 26 Z" fill="#151c26"/>
          <!-- Blue Eye-ring & Bill -->
          <circle cx="79.5" cy="26.5" r="2.1" fill="#3298e6"/><circle cx="79.5" cy="26.5" r="1.2" fill="#090b0d"/><circle cx="79.9" cy="26.1" r="0.4" fill="#fff"/>
          <polygon points="84,26 95,28 84,29.5" fill="#2c7ec4"/>
          <g class="bird-wing">
            <path d="M43 37 Q48 10 70 14 Q66 26 59 37 Z" fill="#d95e26"/>
            <path d="M45 35 L50 14 M49 35 L56 14" stroke="#7d2c0c" stroke-width="0.9" opacity="0.6"/>
          </g>
        </g>
      </svg>`
    }
  ];

  const cursorBird = $("cursorBird");
  let birdChoice = localStorage.getItem("pv_bird_choice") || "kingfisher";

  function applyCursorBird() {
    const found = CURSOR_BIRDS.find((b) => b.id === birdChoice);
    if (found && cursorBird) {
      cursorBird.innerHTML = found.svg;
      $("birdToggleBtn").classList.add("is-active");
      $("birdToggleLabel").textContent = `Bird: ${found.label}`;
    } else {
      if (cursorBird) { cursorBird.innerHTML = ""; cursorBird.classList.remove("is-visible"); }
      $("birdToggleBtn").classList.remove("is-active");
      $("birdToggleLabel").textContent = "Bird: Off";
    }
  }
  applyCursorBird();

  $("birdToggleBtn").addEventListener("click", () => {
    const order = [...CURSOR_BIRDS.map((b) => b.id), "off"];
    const nextIdx = (order.indexOf(birdChoice) + 1) % order.length;
    birdChoice = order[nextIdx];
    localStorage.setItem("pv_bird_choice", birdChoice);
    applyCursorBird();
    const found = CURSOR_BIRDS.find((b) => b.id === birdChoice);
    showToast(found ? `Now flying: ${found.name}` : "Cursor bird hidden");
  });

  if (cursorBird && window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
    let tx = -100, ty = -100, bx = -100, by = -100, facing = 1, active = false;
    window.addEventListener("pointermove", (e) => {
      tx = e.clientX - 30;
      ty = e.clientY - 34;
      if (!active) { bx = tx; by = ty; active = true; }
    }, { passive: true });
    document.addEventListener("mouseleave", () => cursorBird.classList.remove("is-visible"));

    function animateBird() {
      const modalOpen = !$("lightbox").hidden || !$("wallModal").hidden || !$("badgesModal").hidden;
      const onPortrait = $("liquidPortrait") && $("liquidPortrait").matches(":hover");
      if (birdChoice !== "off" && active && !modalOpen && !onPortrait) {
        const dx = tx - bx;
        const dy = ty - by;
        bx += dx * 0.1;
        by += dy * 0.1;
        if (Math.abs(dx) > 1.5) facing = dx >= 0 ? 1 : -1;
        const tilt = Math.max(-22, Math.min(22, dy * 0.35));
        cursorBird.classList.add("is-visible");
        cursorBird.style.transform = `translate3d(${bx.toFixed(1)}px, ${by.toFixed(1)}px, 0) scaleX(${facing}) rotate(${tilt.toFixed(1)}deg)`;
      } else {
        cursorBird.classList.remove("is-visible");
      }
      requestAnimationFrame(animateBird);
    }
    requestAnimationFrame(animateBird);
  }

  // Scroll Progress Hairline + Progress Ring + Hero Parallax + Back to Top
  const scrollRingCircumference = 2 * Math.PI * 21; // ~131.95
  const scrollProgressEl = $("scrollProgress");
  const scrollRingFill = $("scrollRingFill");
  const backToTopBtn = $("backToTopBtn");
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function updateScrollUI() {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const ratio = max > 0 ? Math.max(0, Math.min(1, window.scrollY / max)) : 0;
    if (scrollProgressEl) scrollProgressEl.style.transform = `scaleX(${ratio.toFixed(4)})`;
    if (scrollRingFill) scrollRingFill.style.strokeDashoffset = (scrollRingCircumference * (1 - ratio)).toFixed(2);
    if (backToTopBtn) backToTopBtn.hidden = window.scrollY < 420;
    if (!prefersReducedMotion && window.scrollY < window.innerHeight * 1.1) {
      const py = Math.round(window.scrollY * 0.16);
      const heroImg = $("heroImg");
      const heroShader = $("heroShader");
      if (heroImg) heroImg.style.transform = `translate3d(0, ${py}px, 0) scale(1.05)`;
      if (heroShader) heroShader.style.transform = `translate3d(0, ${Math.round(py * 0.6)}px, 0)`;
    }
  }
  window.addEventListener("scroll", updateScrollUI, { passive: true });
  updateScrollUI();
  backToTopBtn.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

  // Native WebGL Hero Fragment Shader (Aurora + Soft Contour Lines + Interactive Cursor Glow)
  function initHeroShader() {
    const canvas = $("heroShader");
    const heroSection = $("heroSection");
    if (!canvas || !heroSection) return;

    const cores = navigator.hardwareConcurrency || 4;
    const mem = navigator.deviceMemory || 4;
    if (prefersReducedMotion || cores <= 2 || mem <= 2) {
      canvas.style.display = "none";
      return;
    }

    const gl = canvas.getContext("webgl", { alpha: true, antialias: false, powerPreference: "low-power" })
            || canvas.getContext("experimental-webgl", { alpha: true, antialias: false });
    if (!gl) { canvas.style.display = "none"; return; }

    const vertSrc = `
      attribute vec2 a_pos;
      void main() { gl_Position = vec4(a_pos, 0.0, 1.0); }
    `;
    const fragSrc = `
      precision mediump float;
      uniform vec2 u_res;
      uniform float u_time;
      uniform vec2 u_mouse;

      float wave(vec2 p, float t) {
        return sin(p.x * 2.2 + t * 0.45) * 0.35
             + sin(p.y * 3.1 - t * 0.32 + p.x * 1.4) * 0.28
             + cos((p.x + p.y) * 1.9 + t * 0.25) * 0.22;
      }

      void main() {
        vec2 uv = gl_FragCoord.xy / u_res;
        vec2 p = (uv - 0.5) * vec2(u_res.x / max(u_res.y, 1.0), 1.0);
        float t = u_time;

        float n = wave(p * 1.6, t);
        float n2 = wave(p * 2.8 + vec2(n * 0.65, -n * 0.5), t * 0.7);

        // Soft topographic contour lines
        float contour = abs(fract((n2 + n * 0.5) * 3.4) - 0.5);
        float lines = smoothstep(0.06, 0.0, contour) * 0.22;

        // Flowing atmospheric sunset-orange aurora
        float aurora = smoothstep(-0.35, 0.9, n + (1.0 - uv.y) * 0.55) * 0.36;

        // Gentle interactive cursor glow
        vec2 m = (u_mouse - 0.5) * vec2(u_res.x / max(u_res.y, 1.0), 1.0);
        float d = length(p - m);
        float cursorGlow = exp(-d * d * 5.2) * 0.38;

        vec3 accent = vec3(1.0, 0.455, 0.149); // #ff7426
        vec3 warm = vec3(1.0, 0.66, 0.36);
        vec3 col = accent * (aurora * 0.65 + lines * 0.9) + warm * (cursorGlow * 0.85);
        float alpha = clamp(aurora * 0.5 + lines * 0.55 + cursorGlow * 0.6, 0.0, 0.68);
        gl_FragColor = vec4(col, alpha);
      }
    `;

    function compile(type, src) {
      const sh = gl.createShader(type);
      gl.shaderSource(sh, src);
      gl.compileShader(sh);
      if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) { gl.deleteShader(sh); return null; }
      return sh;
    }

    const vs = compile(gl.VERTEX_SHADER, vertSrc);
    const fs = compile(gl.FRAGMENT_SHADER, fragSrc);
    if (!vs || !fs) { canvas.style.display = "none"; return; }

    const prog = gl.createProgram();
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) { canvas.style.display = "none"; return; }
    gl.useProgram(prog);

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1,-1, 1,-1, -1,1, 1,1]), gl.STATIC_DRAW);
    const aPos = gl.getAttribLocation(prog, "a_pos");
    gl.enableVertexAttribArray(aPos);
    gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

    const uRes = gl.getUniformLocation(prog, "u_res");
    const uTime = gl.getUniformLocation(prog, "u_time");
    const uMouse = gl.getUniformLocation(prog, "u_mouse");

    let targetMx = 0.32, targetMy = 0.62, mx = 0.32, my = 0.62;
    let rafId = null;
    let inView = true;
    const startTime = performance.now();

    function resize() {
      const isMobile = window.innerWidth <= 768;
      const dpr = Math.min(window.devicePixelRatio || 1, isMobile ? 1.0 : 1.25);
      const w = Math.max(1, Math.floor(heroSection.clientWidth * dpr));
      const h = Math.max(1, Math.floor(heroSection.clientHeight * dpr));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
        gl.viewport(0, 0, w, h);
      }
    }
    resize();
    window.addEventListener("resize", resize, { passive: true });

    heroSection.addEventListener("pointermove", (e) => {
      const r = heroSection.getBoundingClientRect();
      targetMx = (e.clientX - r.left) / Math.max(r.width, 1);
      targetMy = 1.0 - (e.clientY - r.top) / Math.max(r.height, 1);
    }, { passive: true });

    function draw(now) {
      if (!inView || document.hidden || state.view !== "galleries") { rafId = null; return; }
      mx += (targetMx - mx) * 0.06;
      my += (targetMy - my) * 0.06;
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.uniform2f(uRes, canvas.width, canvas.height);
      gl.uniform1f(uTime, (now - startTime) * 0.001);
      gl.uniform2f(uMouse, mx, my);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      rafId = requestAnimationFrame(draw);
    }

    function startLoop() {
      if (!rafId && inView && !document.hidden && state.view === "galleries") {
        rafId = requestAnimationFrame(draw);
      }
    }

    const io = new IntersectionObserver((entries) => {
      inView = entries[0].isIntersecting;
      if (inView) startLoop();
    }, { threshold: 0.01 });
    io.observe(heroSection);
    document.addEventListener("visibilitychange", startLoop);
    window.__startHeroShader = startLoop;
    startLoop();
  }

  // Lando Norris–style Gooey Liquid Metaball Cursor-Reveal Portrait
  function initLiquidPortrait() {
    const container = $("liquidPortrait");
    if (!container || prefersReducedMotion) return;
    const blobs = Array.from(container.querySelectorAll(".lp-blob"));
    const reticle = $("lpReticle");
    if (!blobs.length) return;

    const baseRadii = [56, 46, 40, 34, 29, 24, 19];
    const pts = blobs.map(() => ({ x: 200, y: 175, vx: 0, vy: 0 }));
    let targetX = 200, targetY = 175;
    let pointerInside = false;
    let holding = false;
    let scalePool = 1.0;
    let inView = false;
    let rafId = null;

    function toSvgCoords(e) {
      const r = container.getBoundingClientRect();
      const sx = ((e.clientX - r.left) / Math.max(r.width, 1)) * 400;
      const sy = ((e.clientY - r.top) / Math.max(r.height, 1)) * 500;
      return { x: sx, y: sy };
    }

    container.addEventListener("pointerenter", (e) => {
      pointerInside = true;
      container.classList.add("is-active");
      const c = toSvgCoords(e);
      targetX = c.x; targetY = c.y;
      startLoop();
    });
    container.addEventListener("pointermove", (e) => {
      pointerInside = true;
      container.classList.add("is-active");
      const c = toSvgCoords(e);
      targetX = c.x; targetY = c.y;
      startLoop();
    }, { passive: true });
    container.addEventListener("pointerdown", (e) => {
      holding = true;
      pointerInside = true;
      container.classList.add("is-active", "is-holding");
      const c = toSvgCoords(e);
      targetX = c.x; targetY = c.y;
      startLoop();
    });
    const release = () => {
      holding = false;
      container.classList.remove("is-holding");
    };
    window.addEventListener("pointerup", release);
    window.addEventListener("pointercancel", release);
    container.addEventListener("pointerleave", () => {
      pointerInside = false;
      holding = false;
      container.classList.remove("is-active", "is-holding");
    });

    function tick(now) {
      if (!inView || document.hidden || state.view !== "about") { rafId = null; return; }
      const t = now * 0.001;

      // Subtle breathing wobble when idle around face center
      if (!pointerInside) {
        targetX = 200 + Math.sin(t * 0.9) * 34 + Math.cos(t * 1.45) * 14;
        targetY = 180 + Math.cos(t * 0.72) * 26 + Math.sin(t * 1.3) * 10;
      }

      const desiredScale = holding ? 1.55 : (pointerInside ? 1.08 : 0.96 + Math.sin(t * 1.8) * 0.06);
      scalePool += (desiredScale - scalePool) * 0.14;

      // Chained spring physics across all 7 metaball circles
      for (let i = 0; i < pts.length; i++) {
        const goalX = i === 0 ? targetX : pts[i - 1].x;
        const goalY = i === 0 ? targetY : pts[i - 1].y;
        const stiffness = i === 0 ? 0.22 : Math.max(0.14, 0.28 - i * 0.018);
        const damping = 0.68;
        pts[i].vx = (pts[i].vx + (goalX - pts[i].x) * stiffness) * damping;
        pts[i].vy = (pts[i].vy + (goalY - pts[i].y) * stiffness) * damping;
        pts[i].x += pts[i].vx;
        pts[i].y += pts[i].vy;

        blobs[i].setAttribute("cx", pts[i].x.toFixed(1));
        blobs[i].setAttribute("cy", pts[i].y.toFixed(1));
        blobs[i].setAttribute("r", (baseRadii[i] * scalePool).toFixed(1));
      }

      // Sync minimal tracking reticle to head blob
      if (reticle) {
        const rx = (pts[0].x / 400) * 100;
        const ry = (pts[0].y / 500) * 100;
        reticle.style.left = `${rx.toFixed(2)}%`;
        reticle.style.top = `${ry.toFixed(2)}%`;
      }

      rafId = requestAnimationFrame(tick);
    }

    function startLoop() {
      if (!rafId && inView && !document.hidden && state.view === "about") {
        rafId = requestAnimationFrame(tick);
      }
    }

    const io = new IntersectionObserver((entries) => {
      inView = entries[0].isIntersecting;
      if (inView) startLoop();
    }, { threshold: 0.02 });
    io.observe(container);
    document.addEventListener("visibilitychange", startLoop);
    window.__startLiquidPortrait = startLoop;
  }

  // Cursor-tracking spotlight glow on cards (desktop fine pointer)
  if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
    document.addEventListener("pointermove", (e) => {
      const card = e.target.closest(".photo-card, .project-card, .series-block, .pillar");
      if (!card) return;
      const r = card.getBoundingClientRect();
      card.style.setProperty("--sx", `${e.clientX - r.left}px`);
      card.style.setProperty("--sy", `${e.clientY - r.top}px`);
    }, { passive: true });
  }

  // Liquid Glass interactive pointer refraction
  const glassPanel = document.querySelector(".hero-glass-panel");
  if (glassPanel) {
    glassPanel.addEventListener("pointermove", (e) => {
      const r = glassPanel.getBoundingClientRect();
      glassPanel.style.setProperty("--mx", `${((e.clientX - r.left) / r.width) * 100}%`);
      glassPanel.style.setProperty("--my", `${((e.clientY - r.top) / r.height) * 100}%`);
    });
  }

  // Explorer Badges (crisp monochrome SVG emblems)
  const BADGES = [
    { id: "first_frame", icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/></svg>`, title: "First Frame", desc: "Open any wildlife photo in the Lightbox." },
    { id: "curator", icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>`, title: "Curator", desc: "Save 3 or more favorite frames." },
    { id: "scholar", icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>`, title: "Species Scholar", desc: "Open a dedicated Species Profile page." },
    { id: "collector", icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="M21 15l-5-5L5 21"/></svg>`, title: "Wall Collector", desc: "Preview a photo in Wall-Frame Print mode." },
    { id: "sharpeye", icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4"/><line x1="12" y1="3" x2="12" y2="6"/><line x1="12" y1="18" x2="12" y2="21"/><line x1="3" y1="12" x2="6" y2="12"/><line x1="18" y1="12" x2="21" y2="12"/></svg>`, title: "Eagle Eye", desc: "Score 300+ in the Species Spotter Quiz." },
    { id: "gamer", icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`, title: "Wild Gamer", desc: "Complete a round of Memory Match or Puzzle." }
  ];
  const unlockedBadges = new Set(JSON.parse(localStorage.getItem("pv_badges") || "[]"));

  function unlockBadge(id) {
    if (unlockedBadges.has(id)) return;
    unlockedBadges.add(id);
    localStorage.setItem("pv_badges", JSON.stringify([...unlockedBadges]));
    updateBadgesUI();
    const b = BADGES.find((x) => x.id === id);
    if (b) showToast(`Badge Unlocked: ${b.title}!`);
  }

  function updateBadgesUI() {
    $("badgesCount").textContent = `${unlockedBadges.size}/${BADGES.length}`;
    $("badgesGrid").innerHTML = BADGES.map((b) => `
      <div class="badge-item ${unlockedBadges.has(b.id) ? "is-unlocked" : ""}">
        <span class="badge-icon">${b.icon}</span>
        <strong>${escapeHtml(b.title)}</strong>
        <span>${escapeHtml(b.desc)}</span>
      </div>`).join("");
  }

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, idx) => {
      if (entry.isIntersecting) {
        entry.target.style.transitionDelay = `${Math.min(idx * 45, 220)}ms`;
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08 });

  function observeReveals() {
    document.querySelectorAll(".reveal:not(.is-visible)").forEach((el) => revealObserver.observe(el));
  }

  let toastTimer = null;
  function showToast(msg) {
    const t = $("toast");
    t.textContent = msg;
    t.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { t.hidden = true; }, 2400);
  }

  // Ambient Field Audio
  let audioCtx = null;
  let audioNodes = null;
  function toggleAmbientAudio() {
    const btn = $("ambientBtn");
    if (audioNodes) {
      audioNodes.gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + 0.4);
      setTimeout(() => { audioNodes.src.stop(); audioNodes = null; }, 450);
      btn.classList.remove("is-active");
      $("ambientLabel").textContent = "Ambience";
      showToast("Field ambience muted");
      return;
    }
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) { showToast("Audio not supported in this browser"); return; }
    if (!audioCtx) audioCtx = new AC();
    if (audioCtx.state === "suspended") audioCtx.resume();
    const bufSize = audioCtx.sampleRate * 3;
    const buf = audioCtx.createBuffer(1, bufSize, audioCtx.sampleRate);
    const data = buf.getChannelData(0);
    let b0 = 0, b1 = 0, b2 = 0;
    for (let i = 0; i < bufSize; i++) {
      const white = Math.random() * 2 - 1;
      b0 = 0.997 * b0 + white * 0.029;
      b1 = 0.985 * b1 + white * 0.032;
      b2 = 0.950 * b2 + white * 0.048;
      data[i] = (b0 + b1 + b2) * 0.18;
    }
    const src = audioCtx.createBufferSource();
    src.buffer = buf; src.loop = true;
    const filter = audioCtx.createBiquadFilter();
    filter.type = "lowpass"; filter.frequency.value = 520;
    const gain = audioCtx.createGain();
    gain.gain.value = 0.001;
    gain.gain.exponentialRampToValueAtTime(0.18, audioCtx.currentTime + 1.0);
    src.connect(filter); filter.connect(gain); gain.connect(audioCtx.destination);
    src.start();
    audioNodes = { src, gain };
    btn.classList.add("is-active");
    $("ambientLabel").textContent = "Wind On";
    showToast("Ambient forest breeze on");
  }

  // Hero rotation
  const heroCandidates = [
    PHOTOS.find((p) => p.src.toLowerCase().includes("arabian red fox mom and three pups")),
    PHOTOS.find((p) => p.src.toLowerCase().includes("western osprey looking straight eyes open_")),
    PHOTOS.find((p) => p.src.toLowerCase().includes("flamingo in pink lake")),
    PHOTOS.find((p) => p.src.toLowerCase().includes("grey headed king fisher on branch_")),
    PHOTOS.find((p) => p.src.toLowerCase().includes("african paradise flycatcher in air flying"))
  ].filter(Boolean);
  let heroIdx = 0;

  function renderHero() {
    if (!heroCandidates.length) return;
    const item = heroCandidates[heroIdx % heroCandidates.length];
    const heroImg = $("heroImg");
    heroImg.src = previewUrl(item);
    heroImg.alt = item.title;
    const ex = EXIF[String(item.id)];
    $("heroCaption").textContent = ex && ex.cam ? `${item.title} \u00b7 ${ex.cam}${ex.fl ? " \u00b7 " + ex.fl : ""}` : item.title;
    $("heroDots").innerHTML = heroCandidates
      .map((_, i) => `<button class="hero-dot ${i === heroIdx ? "is-active" : ""}" data-hero="${i}" aria-label="Show featured frame ${i + 1}"></button>`)
      .join("");
  }

  function getCategoryCount(catId) {
    return catId === "all" ? PHOTOS.length : PHOTOS.filter((p) => p.category === catId).length;
  }
  function getCatLabel(catId) {
    return (CATEGORIES.find((c) => c.id === catId) || {}).label || catId;
  }

  function renderCategoryBar() {
    categoryBar.innerHTML = CATEGORIES.map((c) => `
      <button class="cat-pill ${state.category === c.id ? "is-active" : ""}" data-cat="${c.id}" role="tab" aria-selected="${state.category === c.id}">
        <span>${c.label}</span>
        <span class="count">${getCategoryCount(c.id)}</span>
      </button>`).join("");
  }

  function getFilteredPhotos() {
    let list = PHOTOS.filter((p) => {
      if (state.category !== "all" && p.category !== state.category) return false;
      if (state.orient !== "all" && p.orientation !== state.orient) return false;
      if (state.savedOnly && !state.savedIds.has(p.id)) return false;
      if (state.search) {
        const q = state.search.toLowerCase();
        if (!`${p.title} ${p.src} ${p.folder} ${p.category}`.toLowerCase().includes(q)) return false;
      }
      return true;
    });
    if (state.sort === "az") list = [...list].sort((a, b) => a.title.localeCompare(b.title));
    else if (state.sort === "za") list = [...list].sort((a, b) => b.title.localeCompare(a.title));
    else if (state.shuffleSeed > 0) {
      list = [...list];
      let s = state.shuffleSeed;
      for (let i = list.length - 1; i > 0; i--) {
        s = (s * 1664525 + 1013904223) % 4294967296;
        const j = s % (i + 1);
        [list[i], list[j]] = [list[j], list[i]];
      }
    }
    return list;
  }

  function renderGrid() {
    const filtered = getFilteredPhotos();
    const catObj = CATEGORIES.find((c) => c.id === state.category) || CATEGORIES[0];
    $("activeGalleryTitle").textContent = state.savedOnly ? "Saved Frames" : catObj.label;
    $("activeGalleryDesc").textContent = catObj.desc;
    resetFiltersBtn.hidden = !(state.category !== "all" || state.search !== "" || state.orient !== "all" || state.savedOnly);

    const slice = filtered.slice(0, state.visibleCount);
    resultsCountEl.textContent = `Showing ${slice.length} of ${filtered.length} frames`;

    if (filtered.length === 0) {
      photoGrid.innerHTML = "";
      emptyState.hidden = false;
      loadMoreWrap.hidden = true;
      return;
    }
    emptyState.hidden = true;

    photoGrid.innerHTML = slice.map((p, idx) => {
      const saved = state.savedIds.has(p.id);
      return `<article class="photo-card reveal" data-id="${p.id}" data-idx="${idx}" tabindex="0">
        <img src="${thumbUrl(p)}" alt="${escapeHtml(p.title)}" width="${p.w}" height="${p.h}" loading="lazy" decoding="async" onload="this.classList.add('is-loaded')" />
        <div class="card-overlay">
          <div class="card-top-actions">
            <button class="card-heart ${saved ? "is-saved" : ""}" data-heart="${p.id}" aria-label="Save frame">
              <svg viewBox="0 0 24 24" fill="${saved ? "currentColor" : "none"}" stroke="currentColor" stroke-width="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
            </button>
          </div>
          <div class="card-info">
            <span class="card-cat">${escapeHtml(getCatLabel(p.category))}</span>
            <h3 class="card-title">${escapeHtml(p.title)}</h3>
          </div>
        </div>
      </article>`;
    }).join("");

    observeReveals();
    loadMoreWrap.hidden = slice.length >= filtered.length;
    if (!loadMoreWrap.hidden) loadMoreBtn.textContent = `Load More (${filtered.length - slice.length} remaining)`;
  }

  function renderSeries() {
    $("seriesContainer").innerHTML = FEATURED_SERIES.map((s) => {
      const items = PHOTOS.filter(s.filter).slice(0, 8);
      return `<div class="series-block reveal">
        <div class="series-head">
          <div><h2>${escapeHtml(s.title)}</h2><p>${escapeHtml(s.desc)}</p></div>
          <button class="btn-ghost series-jump" data-jump="${s.targetCat}">View in Gallery &rarr;</button>
        </div>
        <div class="series-strip">
          ${items.map((p) => `<div class="series-thumb" data-open-id="${p.id}"><img src="${thumbUrl(p)}" alt="${escapeHtml(p.title)}" loading="lazy" /></div>`).join("")}
        </div>
      </div>`;
    }).join("");
    observeReveals();
  }

  function renderAbout() {
    const miniPicks = [
      PHOTOS.find((p) => p.src.toLowerCase().includes("fox")),
      PHOTOS.find((p) => p.src.toLowerCase().includes("kingfisher")),
      PHOTOS.find((p) => p.src.toLowerCase().includes("flamingo")),
      PHOTOS.find((p) => p.src.toLowerCase().includes("architect of the wild"))
    ].filter(Boolean);
    $("aboutMiniStrip").innerHTML = miniPicks.map((p) => `<img src="${thumbUrl(p)}" alt="${escapeHtml(p.title)}" data-open-id="${p.id}" loading="lazy" />`).join("");

    const cats = CATEGORIES.filter((c) => c.id !== "all").map((c) => ({ label: c.label, count: getCategoryCount(c.id) }));
    const maxC = Math.max(...cats.map((c) => c.count), 1);
    $("archiveBreakdown").innerHTML = cats.map((c) => `
      <div class="bar-row">
        <span class="bar-label">${escapeHtml(c.label)}</span>
        <div class="bar-track"><div class="bar-fill" style="width:${Math.round((c.count / maxC) * 100)}%"></div></div>
        <span class="bar-val">${c.count}</span>
      </div>`).join("");

    $("aboutGalleryCards").innerHTML = CATEGORIES.filter((c) => c.id !== "all").map((c) => {
      const first = PHOTOS.find((p) => p.category === c.id);
      return `<button class="gallery-jump-card reveal" data-jump="${c.id}">
        <img src="${first ? thumbUrl(first) : ""}" alt="${escapeHtml(c.label)}" loading="lazy" />
        <div class="gallery-jump-scrim"><strong>${escapeHtml(c.label)}</strong><span>${getCategoryCount(c.id)} frames &rarr;</span></div>
      </button>`;
    }).join("");
    observeReveals();
  }

  // ==================== SPECIES FIELD GUIDE & PROFILE PAGES ====================
  function getSpeciesPhotos(sp) {
    return PHOTOS.filter((p) => {
      const hay = `${p.src} ${p.title}`.toLowerCase();
      return sp.match.some((kw) => hay.includes(kw));
    });
  }

  function showSpeciesHover(spId) {
    const sp = SPECIES_CATALOG.find((s) => s.id === spId);
    if (!sp) return;
    const pics = getSpeciesPhotos(sp);
    document.querySelectorAll(".species-item").forEach((el) => el.classList.toggle("is-hovered", el.dataset.speciesId === spId));
    if (pics.length) {
      $("shcImg").src = thumbUrl(pics[0]);
      $("shcImg").alt = sp.name;
    }
    $("shcCount").textContent = `${pics.length} frame${pics.length === 1 ? "" : "s"}`;
    $("shcSci").textContent = sp.sci;
    $("shcName").textContent = sp.name;
    $("shcDesc").textContent = sp.note;
    $("shcMeta").innerHTML = `
      <span class="shc-tag">${escapeHtml(sp.habitat)}</span>
      <span class="shc-tag">${escapeHtml(sp.diet)}</span>
      <span class="shc-tag">${escapeHtml(sp.status)}</span>`;
  }

  function openSpeciesPage(spId) {
    const sp = SPECIES_CATALOG.find((s) => s.id === spId);
    if (!sp) return;
    unlockBadge("scholar");
    const pics = getSpeciesPhotos(sp);
    $("speciesListHeader").hidden = true;
    $("speciesListStage").hidden = true;
    $("speciesDetailStage").hidden = false;

    if (pics.length) $("spDetailImg").src = previewUrl(pics[0]);
    $("spDetailImg").alt = sp.name;
    $("spDetailSci").textContent = sp.sci;
    $("spDetailName").textContent = sp.name;
    $("spDetailSummary").textContent = sp.note;
    $("spDetailFacts").innerHTML = `
      <div class="fact-box"><span>Habitat</span><strong>${escapeHtml(sp.habitat)}</strong></div>
      <div class="fact-box"><span>Diet &amp; Behaviour</span><strong>${escapeHtml(sp.diet)}</strong></div>
      <div class="fact-box"><span>Status</span><strong>${escapeHtml(sp.status)}</strong></div>
      <div class="fact-box"><span>Archive Count</span><strong>${pics.length} Photographs</strong></div>`;

    $("spDetailGalleryTitle").textContent = `${sp.name} — Captured Frames (${pics.length})`;
    $("spDetailPhotos").innerHTML = pics.map((p) => `
      <article class="photo-card" data-species-photo="${p.id}" tabindex="0">
        <img src="${thumbUrl(p)}" alt="${escapeHtml(p.title)}" width="${p.w}" height="${p.h}" loading="lazy" onload="this.classList.add('is-loaded')" />
        <div class="card-overlay">
          <div class="card-top-actions"></div>
          <div class="card-info">
            <span class="card-cat">${escapeHtml(sp.name)}</span>
            <h3 class="card-title">${escapeHtml(p.title)}</h3>
          </div>
        </div>
      </article>`).join("");

    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function renderSpeciesList(filterText = "") {
    const q = filterText.trim().toLowerCase();
    const list = SPECIES_CATALOG.filter((sp) => {
      if (!q) return true;
      return `${sp.name} ${sp.sci} ${sp.habitat} ${sp.note}`.toLowerCase().includes(q);
    });
    if (list.length === 0) {
      $("speciesList").innerHTML = `<p class="section-desc">No species match &ldquo;${escapeHtml(filterText)}&rdquo;.</p>`;
      $("shcCount").textContent = "0 frames";
      $("shcSci").textContent = "No match";
      $("shcName").textContent = "Try another search";
      $("shcDesc").textContent = "Search by common name, scientific name, or habitat.";
      $("shcMeta").innerHTML = "";
      return;
    }
    $("speciesList").innerHTML = list.map((sp) => {
      const count = getSpeciesPhotos(sp).length;
      return `<button class="species-item" data-species-id="${sp.id}">
        <div class="species-item-info">
          <strong>${escapeHtml(sp.name)}</strong>
          <span>${escapeHtml(sp.sci)}</span>
        </div>
        <span class="species-item-count">${count}</span>
      </button>`;
    }).join("");
    if (list.length) showSpeciesHover(list[0].id);
  }

  // ==================== WILD GAMES ====================
  const NAMED_WILDLIFE = PHOTOS.filter((p) =>
    !p.title.startsWith("Wild Frame") &&
    !p.title.startsWith("India 2026 Field Frame") &&
    p.category !== "portraits-field"
  );

  function pickRandom(arr, n, excludeId = -1) {
    const pool = arr.filter((x) => x.id !== excludeId);
    for (let i = pool.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [pool[i], pool[j]] = [pool[j], pool[i]];
    }
    return pool.slice(0, n);
  }

  // Game 1: Species Spotter Quiz
  let quiz = { score: 0, streak: 0, round: 1, total: 10, best: Number(localStorage.getItem("pv_quiz_best") || 0), current: null, answered: false };

  function startQuiz() {
    quiz.score = 0; quiz.streak = 0; quiz.round = 1;
    $("quizPlayArea").hidden = false;
    $("quizDoneArea").hidden = true;
    loadQuizRound();
  }

  function loadQuizRound() {
    quiz.answered = false;
    $("quizScore").textContent = quiz.score;
    $("quizStreak").textContent = quiz.streak;
    $("quizRound").textContent = `${quiz.round} / ${quiz.total}`;
    $("quizBest").textContent = quiz.best;
    $("quizFeedback").hidden = true;
    $("quizNextBtn").hidden = true;

    const target = NAMED_WILDLIFE[Math.floor(Math.random() * NAMED_WILDLIFE.length)];
    quiz.current = target;
    $("quizImg").src = previewUrl(target);
    const options = [target, ...pickRandom(NAMED_WILDLIFE, 3, target.id)].sort(() => Math.random() - 0.5);
    $("quizOptions").innerHTML = options.map((opt) => `<button class="quiz-opt-btn" data-quiz-opt="${opt.id}">${escapeHtml(opt.title)}</button>`).join("");
  }

  function handleQuizAnswer(chosenId) {
    if (quiz.answered) return;
    quiz.answered = true;
    const isCorrect = chosenId === quiz.current.id;
    document.querySelectorAll("[data-quiz-opt]").forEach((btn) => {
      const id = Number(btn.dataset.quizOpt);
      btn.disabled = true;
      if (id === quiz.current.id) btn.classList.add("is-correct");
      else if (id === chosenId) btn.classList.add("is-wrong");
    });
    if (isCorrect) {
      quiz.streak++;
      const pts = 100 + (quiz.streak - 1) * 20;
      quiz.score += pts;
      if (quiz.score > quiz.best) { quiz.best = quiz.score; localStorage.setItem("pv_quiz_best", quiz.best); }
      if (quiz.score >= 300) unlockBadge("sharpeye");
      $("quizFeedback").innerHTML = `<strong>Spot on! +${pts} pts</strong> &middot; Gallery: ${escapeHtml(getCatLabel(quiz.current.category))}`;
    } else {
      quiz.streak = 0;
      $("quizFeedback").innerHTML = `<strong>Not quite!</strong> This is <em>${escapeHtml(quiz.current.title)}</em> (${escapeHtml(getCatLabel(quiz.current.category))}).`;
    }
    $("quizScore").textContent = quiz.score;
    $("quizStreak").textContent = quiz.streak;
    $("quizBest").textContent = quiz.best;
    $("quizFeedback").hidden = false;
    $("quizNextBtn").hidden = false;
    $("quizNextBtn").textContent = quiz.round >= quiz.total ? "See Final Score" : "Next Frame \u2192";
  }

  // Game 2: Memory Match
  let mem = { pairsCount: 6, cards: [], flipped: [], matched: 0, moves: 0, seconds: 0, timer: null, lock: false };
  function startMemory() {
    clearInterval(mem.timer);
    mem.flipped = []; mem.matched = 0; mem.moves = 0; mem.seconds = 0; mem.lock = false;
    $("memDoneArea").hidden = true; $("memoryGrid").hidden = false;
    $("memMoves").textContent = 0; $("memPairs").textContent = `0 / ${mem.pairsCount}`; $("memTime").textContent = "0s";
    $("memBest").textContent = localStorage.getItem(`pv_mem_best_${mem.pairsCount}`) || "--";

    const chosen = pickRandom(NAMED_WILDLIFE, mem.pairsCount);
    mem.cards = [...chosen, ...chosen].map((p, idx) => ({ uid: idx, id: p.id, src: p.src, title: p.title })).sort(() => Math.random() - 0.5);
    $("memoryGrid").innerHTML = mem.cards.map((c, idx) => `
      <button class="mem-card" data-mem-idx="${idx}" aria-label="Memory card">
        <div class="mem-inner">
          <div class="mem-face mem-front">PV</div>
          <div class="mem-face mem-back"><img src="${thumbUrl(c)}" alt="${escapeHtml(c.title)}" /></div>
        </div>
      </button>`).join("");
    mem.timer = setInterval(() => { mem.seconds++; $("memTime").textContent = `${mem.seconds}s`; }, 1000);
  }

  function handleMemoryClick(idx, el) {
    if (mem.lock || el.classList.contains("is-flipped") || el.classList.contains("is-matched")) return;
    el.classList.add("is-flipped");
    mem.flipped.push({ idx, el, card: mem.cards[idx] });
    if (mem.flipped.length === 2) {
      mem.moves++; $("memMoves").textContent = mem.moves;
      const [a, b] = mem.flipped;
      if (a.card.id === b.card.id) {
        a.el.classList.add("is-matched"); b.el.classList.add("is-matched");
        mem.flipped = []; mem.matched++;
        $("memPairs").textContent = `${mem.matched} / ${mem.pairsCount}`;
        if (mem.matched === mem.pairsCount) {
          clearInterval(mem.timer);
          const bestKey = `pv_mem_best_${mem.pairsCount}`;
          if (mem.moves < Number(localStorage.getItem(bestKey) || 9999)) localStorage.setItem(bestKey, mem.moves);
          $("memBest").textContent = localStorage.getItem(bestKey);
          unlockBadge("gamer");
          setTimeout(() => {
            $("memoryGrid").hidden = true;
            $("memSummaryText").textContent = `You matched all ${mem.pairsCount} wildlife pairs in ${mem.moves} moves and ${mem.seconds} seconds!`;
            $("memDoneArea").hidden = false;
          }, 500);
        }
      } else {
        mem.lock = true;
        setTimeout(() => { a.el.classList.remove("is-flipped"); b.el.classList.remove("is-flipped"); mem.flipped = []; mem.lock = false; }, 750);
      }
    }
  }

  // Game 3: Zoomed Detective
  let zoom = { score: 0, best: Number(localStorage.getItem("pv_zoom_best") || 0), scale: 3.4, current: null, answered: false };
  function loadZoomRound() {
    zoom.answered = false; zoom.scale = 3.4;
    $("zoomScore").textContent = zoom.score; $("zoomBest").textContent = zoom.best;
    $("zoomLevel").textContent = `${zoom.scale.toFixed(1)}x`;
    $("zoomFeedback").hidden = true; $("zoomNextBtn").hidden = true; $("zoomHintBtn").disabled = false;

    const pool = NAMED_WILDLIFE.filter((p) => p.category !== "field-archive");
    const target = pool[Math.floor(Math.random() * pool.length)];
    zoom.current = target;
    const img = $("zoomImg");
    img.src = previewUrl(target);
    img.style.transformOrigin = `${25 + Math.floor(Math.random() * 50)}% ${25 + Math.floor(Math.random() * 50)}%`;
    img.style.transform = `scale(${zoom.scale})`;

    const galleryCats = CATEGORIES.filter((c) => c.id !== "all" && c.id !== "field-archive" && c.id !== "portraits-field");
    const correctCat = galleryCats.find((c) => c.id === target.category) || galleryCats[0];
    const opts = [correctCat, ...pickRandom(galleryCats, 3, correctCat.id)].sort(() => Math.random() - 0.5);
    $("zoomOptions").innerHTML = opts.map((c) => `<button class="quiz-opt-btn" data-zoom-opt="${c.id}">${escapeHtml(c.label)}</button>`).join("");
  }

  function handleZoomAnswer(catId) {
    if (zoom.answered) return;
    zoom.answered = true;
    $("zoomImg").style.transform = "scale(1)"; $("zoomLevel").textContent = "1.0x"; $("zoomHintBtn").disabled = true;
    const isCorrect = catId === zoom.current.category;
    document.querySelectorAll("[data-zoom-opt]").forEach((btn) => {
      btn.disabled = true;
      if (btn.dataset.zoomOpt === zoom.current.category) btn.classList.add("is-correct");
      else if (btn.dataset.zoomOpt === catId) btn.classList.add("is-wrong");
    });
    if (isCorrect) {
      const pts = Math.max(40, Math.round(zoom.scale * 45));
      zoom.score += pts;
      if (zoom.score > zoom.best) { zoom.best = zoom.score; localStorage.setItem("pv_zoom_best", zoom.best); }
      $("zoomFeedback").innerHTML = `<strong>Eagle eyes! +${pts} pts</strong> &mdash; ${escapeHtml(zoom.current.title)}`;
    } else {
      $("zoomFeedback").innerHTML = `<strong>Missed!</strong> That was <em>${escapeHtml(zoom.current.title)}</em> in ${escapeHtml(getCatLabel(zoom.current.category))}.`;
    }
    $("zoomScore").textContent = zoom.score; $("zoomBest").textContent = zoom.best;
    $("zoomFeedback").hidden = false; $("zoomNextBtn").hidden = false;
  }

  // Game 4: 60-Second Wild Blitz
  let blitz = { score: 0, combo: 1, time: 60, best: Number(localStorage.getItem("pv_blitz_best") || 0), timer: null, current: null, running: false };
  $("blitzBest").textContent = blitz.best;

  function startBlitz() {
    clearInterval(blitz.timer);
    blitz.score = 0; blitz.combo = 1; blitz.time = 60; blitz.running = true;
    $("blitzScore").textContent = 0; $("blitzCombo").textContent = "x1";
    $("blitzTime").textContent = "60s"; $("blitzBar").style.width = "100%";
    $("blitzIdleArea").hidden = true; $("blitzPlayArea").hidden = false;
    nextBlitzQuestion();
    blitz.timer = setInterval(() => {
      blitz.time--;
      $("blitzTime").textContent = `${blitz.time}s`;
      $("blitzBar").style.width = `${(blitz.time / 60) * 100}%`;
      if (blitz.time <= 0) {
        clearInterval(blitz.timer);
        blitz.running = false;
        $("blitzPlayArea").hidden = true;
        $("blitzIdleArea").hidden = false;
        $("blitzIdleArea").querySelector("h2").textContent = `Time's Up! Score: ${blitz.score}`;
        $("blitzIdleArea").querySelector("p").textContent = `Best 60s Blitz Score: ${blitz.best}. Ready to beat it?`;
      }
    }, 1000);
  }

  function nextBlitzQuestion() {
    const target = NAMED_WILDLIFE[Math.floor(Math.random() * NAMED_WILDLIFE.length)];
    blitz.current = target;
    $("blitzImg").src = previewUrl(target);
    const opts = [target, ...pickRandom(NAMED_WILDLIFE, 3, target.id)].sort(() => Math.random() - 0.5);
    $("blitzOptions").innerHTML = opts.map((o) => `<button class="quiz-opt-btn" data-blitz-opt="${o.id}">${escapeHtml(o.title)}</button>`).join("");
  }

  function handleBlitzAnswer(chosenId) {
    if (!blitz.running) return;
    if (chosenId === blitz.current.id) {
      blitz.score += 50 * blitz.combo;
      blitz.combo = Math.min(5, blitz.combo + 1);
      if (blitz.score > blitz.best) { blitz.best = blitz.score; localStorage.setItem("pv_blitz_best", blitz.best); }
    } else {
      blitz.combo = 1;
    }
    $("blitzScore").textContent = blitz.score;
    $("blitzCombo").textContent = `x${blitz.combo}`;
    $("blitzBest").textContent = blitz.best;
    nextBlitzQuestion();
  }

  // Game 5: 3x3 Sliding Puzzle
  let puz = { tiles: [0, 1, 2, 3, 4, 5, 6, 7, 8], empty: 8, moves: 0, photo: null };
  function startPuzzle() {
    puz.moves = 0;
    puz.photo = NAMED_WILDLIFE[Math.floor(Math.random() * NAMED_WILDLIFE.length)];
    $("puzMoves").textContent = 0;
    $("puzTitle").textContent = puz.photo.title;
    $("puzPeekImg").src = previewUrl(puz.photo);
    $("puzDoneArea").hidden = true;
    $("puzzleBoard").hidden = false;

    puz.tiles = [0, 1, 2, 3, 4, 5, 6, 7, 8];
    puz.empty = 8;
    // Perform 60 valid random slides so it's always solvable
    for (let i = 0; i < 60; i++) {
      const neighbors = getPuzNeighbors(puz.empty);
      const pick = neighbors[Math.floor(Math.random() * neighbors.length)];
      [puz.tiles[puz.empty], puz.tiles[pick]] = [puz.tiles[pick], puz.tiles[puz.empty]];
      puz.empty = pick;
    }
    renderPuzzle();
  }

  function getPuzNeighbors(idx) {
    const r = Math.floor(idx / 3), c = idx % 3, res = [];
    if (r > 0) res.push(idx - 3);
    if (r < 2) res.push(idx + 3);
    if (c > 0) res.push(idx - 1);
    if (c < 2) res.push(idx + 1);
    return res;
  }

  function renderPuzzle() {
    const url = previewUrl(puz.photo);
    $("puzzleBoard").innerHTML = puz.tiles.map((tileVal, pos) => {
      if (tileVal === 8) return `<div class="puz-empty"></div>`;
      const row = Math.floor(tileVal / 3), col = tileVal % 3;
      const bgPos = `${col * 50}% ${row * 50}%`;
      return `<button class="puz-tile" data-puz-pos="${pos}" style="background-image:url('${url}');background-position:${bgPos}" aria-label="Puzzle tile"></button>`;
    }).join("");
  }

  function handlePuzzleClick(pos) {
    if (!getPuzNeighbors(puz.empty).includes(pos)) return;
    [puz.tiles[puz.empty], puz.tiles[pos]] = [puz.tiles[pos], puz.tiles[puz.empty]];
    puz.empty = pos;
    puz.moves++;
    $("puzMoves").textContent = puz.moves;
    renderPuzzle();

    if (puz.tiles.every((v, i) => v === i)) {
      $("puzzleBoard").hidden = true;
      $("puzSummaryText").textContent = `You reassembled "${puz.photo.title}" in ${puz.moves} moves!`;
      $("puzDoneArea").hidden = false;
    }
  }

  // View switching & Lightbox
  function switchView(viewName, skipScroll = false) {
    state.view = viewName;
    document.querySelectorAll(".view").forEach((v) => {
      const active = v.id === `view-${viewName}`;
      v.classList.toggle("is-active", active);
    });
    document.querySelectorAll(".nav-link").forEach((b) => {
      const active = b.dataset.view === viewName;
      b.classList.toggle("is-active", active);
      if (active) b.setAttribute("aria-current", "page");
      else b.removeAttribute("aria-current");
    });
    if (viewName === "species") {
      $("speciesDetailStage").hidden = true;
      $("speciesListHeader").hidden = false;
      $("speciesListStage").hidden = false;
    }
    if (viewName !== "games") {
      clearInterval(mem.timer);
      if (blitz.running) { clearInterval(blitz.timer); blitz.running = false; }
    }
    if (!skipScroll) window.scrollTo({ top: 0, behavior: "smooth" });
    observeReveals();
    updateScrollUI();
    if (viewName === "galleries" && window.__startHeroShader) window.__startHeroShader();
    if (viewName === "about" && window.__startLiquidPortrait) window.__startLiquidPortrait();
  }

  function toggleSave(id) {
    if (state.savedIds.has(id)) state.savedIds.delete(id);
    else state.savedIds.add(id);
    localStorage.setItem("pv_saved_ids", JSON.stringify([...state.savedIds]));
    if (state.savedIds.size >= 3) unlockBadge("curator");
    updateSavedUI();
  }

  function updateSavedUI() {
    savedCountEl.textContent = state.savedIds.size;
    savedFilterBtn.classList.toggle("is-active", state.savedOnly);
    headerSavedBtn.classList.toggle("is-active", state.savedOnly);
  }

  let lbList = [];
  function openLightboxById(id, customList, autoPlay = false) {
    lbList = customList || getFilteredPhotos();
    const idx = lbList.findIndex((p) => p.id === id);
    if (idx === -1) return;
    state.lbIndex = idx;
    renderLightbox();
    $("lightbox").hidden = false;
    document.body.style.overflow = "hidden";
    unlockBadge("first_frame");
    if (autoPlay && !state.slideshowTimer) toggleSlideshow();
  }

  function renderLightbox() {
    const p = lbList[state.lbIndex];
    if (!p) return;
    const lbImg = $("lbImg");
    lbImg.src = previewUrl(p);
    lbImg.alt = p.title;
    $("lbTitle").textContent = p.title;
    $("lbCategory").textContent = getCatLabel(p.category);
    $("lbMeta").textContent = `${p.w} \u00d7 ${p.h} px \u00b7 Folder: ${p.folder}`;
    const ex = EXIF[String(p.id)];
    $("lbExifRow").innerHTML = ex
      ? [ex.cam, ex.fl, ex.f, ex.s, ex.iso, ex.date].filter(Boolean).map((v) => `<span class="exif-chip">${escapeHtml(v)}</span>`).join("")
      : "";
    $("lbCounter").textContent = `${state.lbIndex + 1} / ${lbList.length}`;
    $("lbSaveBtn").classList.toggle("is-saved", state.savedIds.has(p.id));
    const start = Math.max(0, state.lbIndex - 5);
    const end = Math.min(lbList.length, state.lbIndex + 6);
    $("lbFilmstrip").innerHTML = lbList.slice(start, end).map((item, offset) => {
      const realIdx = start + offset;
      return `<img class="lb-strip-thumb ${realIdx === state.lbIndex ? "is-active" : ""}" src="${thumbUrl(item)}" data-lb-idx="${realIdx}" alt="" />`;
    }).join("");
    const nextItem = lbList[(state.lbIndex + 1) % lbList.length];
    if (nextItem) { const pre = new Image(); pre.src = previewUrl(nextItem); }
    const prevItem = lbList[(state.lbIndex - 1 + lbList.length) % lbList.length];
    if (prevItem) { const pre2 = new Image(); pre2.src = previewUrl(prevItem); }
  }

  function closeLightbox() {
    stopSlideshow();
    $("lightbox").hidden = true;
    document.body.style.overflow = "";
    state.lbIndex = -1;
  }
  function stepLightbox(delta) {
    if (!lbList.length) return;
    state.lbIndex = (state.lbIndex + delta + lbList.length) % lbList.length;
    renderLightbox();
  }
  function toggleSlideshow() {
    if (state.slideshowTimer) stopSlideshow();
    else {
      $("lbSlideshowBtn").classList.add("is-active");
      $("lbSlideshowLabel").textContent = "Pause";
      state.slideshowTimer = setInterval(() => stepLightbox(1), 3200);
    }
  }
  function stopSlideshow() {
    if (state.slideshowTimer) { clearInterval(state.slideshowTimer); state.slideshowTimer = null; }
    $("lbSlideshowBtn").classList.remove("is-active");
    $("lbSlideshowLabel").textContent = "Slideshow";
  }

  function resetAllFilters() {
    state.category = "all"; state.search = ""; state.orient = "all";
    state.savedOnly = false; state.sort = "curated"; state.shuffleSeed = 0; state.visibleCount = BATCH_SIZE;
    searchInput.value = ""; clearSearchBtn.hidden = true; sortSelect.value = "curated";
    document.querySelectorAll("[data-orient]").forEach((b) => b.classList.toggle("is-active", b.dataset.orient === "all"));
    updateSavedUI(); renderCategoryBar(); renderGrid();
  }

  function escapeHtml(str) {
    return String(str).replace(/[&<>"']/g, (m) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m]));
  }

  document.addEventListener("click", (e) => {
    const viewBtn = e.target.closest("[data-view]");
    if (viewBtn) { switchView(viewBtn.dataset.view); return; }
    const catBtn = e.target.closest("[data-cat]");
    if (catBtn) { state.category = catBtn.dataset.cat; state.visibleCount = BATCH_SIZE; renderCategoryBar(); renderGrid(); return; }
    const heartBtn = e.target.closest("[data-heart]");
    if (heartBtn) {
      e.stopPropagation();
      const id = Number(heartBtn.dataset.heart);
      toggleSave(id);
      if (state.savedOnly) {
        renderGrid();
      } else {
        const saved = state.savedIds.has(id);
        heartBtn.classList.toggle("is-saved", saved);
        const svg = heartBtn.querySelector("svg");
        if (svg) svg.setAttribute("fill", saved ? "currentColor" : "none");
      }
      return;
    }
    const spPhoto = e.target.closest("[data-species-photo]");
    if (spPhoto) { openLightboxById(Number(spPhoto.dataset.speciesPhoto), PHOTOS); return; }
    const card = e.target.closest(".photo-card");
    if (card && card.dataset.id) { openLightboxById(Number(card.dataset.id)); return; }
    const openIdEl = e.target.closest("[data-open-id]");
    if (openIdEl) { openLightboxById(Number(openIdEl.dataset.openId), PHOTOS); return; }
    const jumpBtn = e.target.closest("[data-jump]");
    if (jumpBtn) {
      state.category = jumpBtn.dataset.jump; state.visibleCount = BATCH_SIZE;
      switchView("galleries", true); renderCategoryBar(); renderGrid();
      $("galleryAnchor").scrollIntoView({ behavior: "smooth" });
      return;
    }
    const heroDot = e.target.closest("[data-hero]");
    if (heroDot) { heroIdx = Number(heroDot.dataset.hero); renderHero(); return; }
    const lbThumb = e.target.closest("[data-lb-idx]");
    if (lbThumb) { state.lbIndex = Number(lbThumb.dataset.lbIdx); renderLightbox(); return; }
    const gameTab = e.target.closest("[data-game]");
    if (gameTab) {
      clearInterval(mem.timer);
      if (blitz.running) { clearInterval(blitz.timer); blitz.running = false; }
      document.querySelectorAll(".game-tab").forEach((b) => b.classList.toggle("is-active", b === gameTab));
      document.querySelectorAll(".game-panel").forEach((p) => p.classList.toggle("is-active", p.id === `game-${gameTab.dataset.game}`));
      return;
    }
    const quizOpt = e.target.closest("[data-quiz-opt]");
    if (quizOpt) { handleQuizAnswer(Number(quizOpt.dataset.quizOpt)); return; }
    const memCard = e.target.closest("[data-mem-idx]");
    if (memCard) { handleMemoryClick(Number(memCard.dataset.memIdx), memCard); return; }
    const diffBtn = e.target.closest("[data-pairs]");
    if (diffBtn) {
      document.querySelectorAll("[data-pairs]").forEach((b) => b.classList.toggle("is-active", b === diffBtn));
      mem.pairsCount = Number(diffBtn.dataset.pairs);
      startMemory();
      return;
    }
    const zoomOpt = e.target.closest("[data-zoom-opt]");
    if (zoomOpt) { handleZoomAnswer(zoomOpt.dataset.zoomOpt); return; }
    const blitzOpt = e.target.closest("[data-blitz-opt]");
    if (blitzOpt) { handleBlitzAnswer(Number(blitzOpt.dataset.blitzOpt)); return; }
    const puzTile = e.target.closest("[data-puz-pos]");
    if (puzTile) { handlePuzzleClick(Number(puzTile.dataset.puzPos)); return; }
    const spItem = e.target.closest("[data-species-id]");
    if (spItem) { openSpeciesPage(spItem.dataset.speciesId); return; }
    const frameBtn = e.target.closest("[data-frame]");
    if (frameBtn) {
      document.querySelectorAll("[data-frame]").forEach((b) => b.classList.toggle("is-active", b === frameBtn));
      $("printFrame").className = `print-frame frame-${frameBtn.dataset.frame}`;
      return;
    }
    const wallBtn = e.target.closest("[data-wall]");
    if (wallBtn) {
      document.querySelectorAll("[data-wall]").forEach((b) => b.classList.toggle("is-active", b === wallBtn));
      $("wallRoom").className = `wall-room wall-${wallBtn.dataset.wall}`;
    }
  });

  $("speciesList").addEventListener("mouseover", (e) => {
    const spItem = e.target.closest("[data-species-id]");
    if (spItem) showSpeciesHover(spItem.dataset.speciesId);
  });
  $("speciesList").addEventListener("focusin", (e) => {
    const spItem = e.target.closest("[data-species-id]");
    if (spItem) showSpeciesHover(spItem.dataset.speciesId);
  });
  $("speciesSearchInput").addEventListener("input", (e) => renderSpeciesList(e.target.value));
  $("speciesBackBtn").addEventListener("click", () => {
    $("speciesDetailStage").hidden = true;
    $("speciesListHeader").hidden = false;
    $("speciesListStage").hidden = false;
  });

  $("exploreBtn").addEventListener("click", () => $("galleryAnchor").scrollIntoView({ behavior: "smooth" }));
  $("heroAboutBtn").addEventListener("click", () => switchView("about"));
  document.querySelectorAll("[data-layout]").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("[data-layout]").forEach((b) => b.classList.toggle("is-active", b === btn));
      photoGrid.classList.toggle("is-uniform", btn.dataset.layout === "grid");
    });
  });
  $("heroPrev").addEventListener("click", () => { heroIdx = (heroIdx - 1 + heroCandidates.length) % heroCandidates.length; renderHero(); });
  $("heroNext").addEventListener("click", () => { heroIdx = (heroIdx + 1) % heroCandidates.length; renderHero(); });
  $("ambientBtn").addEventListener("click", toggleAmbientAudio);
  $("surpriseBtn").addEventListener("click", () => {
    const rand = PHOTOS[Math.floor(Math.random() * PHOTOS.length)];
    if (rand) openLightboxById(rand.id, PHOTOS);
  });
  $("theatreBtn").addEventListener("click", () => {
    const list = getFilteredPhotos();
    if (list.length) openLightboxById(list[0].id, list, true);
  });

  searchInput.addEventListener("input", () => {
    state.search = searchInput.value.trim(); clearSearchBtn.hidden = !state.search; state.visibleCount = BATCH_SIZE; renderGrid();
  });
  clearSearchBtn.addEventListener("click", () => {
    searchInput.value = ""; state.search = ""; clearSearchBtn.hidden = true; renderGrid();
  });

  document.querySelectorAll("[data-orient]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.orient = btn.dataset.orient;
      document.querySelectorAll("[data-orient]").forEach((b) => b.classList.toggle("is-active", b === btn));
      state.visibleCount = BATCH_SIZE; renderGrid();
    });
  });

  savedFilterBtn.addEventListener("click", () => { state.savedOnly = !state.savedOnly; updateSavedUI(); renderGrid(); });
  headerSavedBtn.addEventListener("click", () => {
    switchView("galleries", true); state.savedOnly = !state.savedOnly; updateSavedUI(); renderGrid();
    $("galleryAnchor").scrollIntoView({ behavior: "smooth" });
  });

  $("shuffleBtn").addEventListener("click", () => {
    state.sort = "curated"; sortSelect.value = "curated"; state.shuffleSeed = Date.now() % 100000; state.visibleCount = BATCH_SIZE; renderGrid();
  });
  sortSelect.addEventListener("change", () => { state.sort = sortSelect.value; renderGrid(); });
  loadMoreBtn.addEventListener("click", () => { state.visibleCount += BATCH_SIZE; renderGrid(); });
  resetFiltersBtn.addEventListener("click", resetAllFilters);
  $("emptyResetBtn").addEventListener("click", resetAllFilters);

  $("quizRestartBtn").addEventListener("click", startQuiz);
  $("quizPlayAgainBtn").addEventListener("click", startQuiz);
  $("quizNextBtn").addEventListener("click", () => {
    if (quiz.round >= quiz.total) {
      $("quizPlayArea").hidden = true;
      $("quizSummaryText").textContent = `You scored ${quiz.score} points across ${quiz.total} wildlife frames (Best: ${quiz.best}).`;
      $("quizDoneArea").hidden = false;
    } else { quiz.round++; loadQuizRound(); }
  });
  $("memRestartBtn").addEventListener("click", startMemory);
  $("memPlayAgainBtn").addEventListener("click", startMemory);
  $("zoomHintBtn").addEventListener("click", () => {
    if (zoom.answered || zoom.scale <= 1.4) return;
    zoom.scale = Math.max(1.4, zoom.scale - 0.9);
    $("zoomImg").style.transform = `scale(${zoom.scale})`;
    $("zoomLevel").textContent = `${zoom.scale.toFixed(1)}x`;
    zoom.score = Math.max(0, zoom.score - 30);
    $("zoomScore").textContent = zoom.score;
  });
  $("zoomSkipBtn").addEventListener("click", loadZoomRound);
  $("zoomNextBtn").addEventListener("click", loadZoomRound);
  $("blitzStartBtn").addEventListener("click", startBlitz);
  $("blitzBigStartBtn").addEventListener("click", startBlitz);
  $("puzNewBtn").addEventListener("click", startPuzzle);
  $("puzPlayAgainBtn").addEventListener("click", startPuzzle);
  $("puzPeekBtn").addEventListener("mousedown", () => { $("puzzlePeek").hidden = false; });
  $("puzPeekBtn").addEventListener("mouseup", () => { $("puzzlePeek").hidden = true; });
  $("puzPeekBtn").addEventListener("mouseleave", () => { $("puzzlePeek").hidden = true; });
  $("puzPeekBtn").addEventListener("touchstart", (e) => { e.preventDefault(); $("puzzlePeek").hidden = false; }, { passive: false });
  $("puzPeekBtn").addEventListener("touchend", () => { $("puzzlePeek").hidden = true; });
  $("puzPeekBtn").addEventListener("touchcancel", () => { $("puzzlePeek").hidden = true; });

  $("lbCloseBtn").addEventListener("click", closeLightbox);
  $("lbBackdrop").addEventListener("click", closeLightbox);
  $("lbPrevBtn").addEventListener("click", () => stepLightbox(-1));
  $("lbNextBtn").addEventListener("click", () => stepLightbox(1));
  $("lbSlideshowBtn").addEventListener("click", toggleSlideshow);
  $("lbSaveBtn").addEventListener("click", () => {
    const p = lbList[state.lbIndex];
    if (!p) return;
    toggleSave(p.id); renderLightbox(); renderGrid();
  });
  $("lbWallBtn").addEventListener("click", () => {
    const p = lbList[state.lbIndex];
    if (!p) return;
    $("wallImg").src = previewUrl(p);
    $("wallTitle").textContent = p.title;
    $("wallModal").hidden = false;
    unlockBadge("collector");
  });
  $("badgesBtn").addEventListener("click", () => { updateBadgesUI(); $("badgesModal").hidden = false; document.body.style.overflow = "hidden"; });
  $("badgesCloseBtn").addEventListener("click", () => { $("badgesModal").hidden = true; document.body.style.overflow = ""; });
  $("badgesBackdrop").addEventListener("click", () => { $("badgesModal").hidden = true; document.body.style.overflow = ""; });
  $("wallCloseBtn").addEventListener("click", () => { $("wallModal").hidden = true; });
  $("wallRoom").addEventListener("click", (e) => { if (e.target === $("wallRoom")) $("wallModal").hidden = true; });
  $("lbCopyCaptionBtn").addEventListener("click", () => {
    const p = lbList[state.lbIndex];
    if (!p) return;
    const caption = `${p.title} \u2022 Captured in the wild by @pvinthewild\n#wildlife #wildlifephotography #pvinthewild #naturephotography`;
    if (navigator.clipboard) {
      navigator.clipboard.writeText(caption)
        .then(() => showToast("Instagram caption copied!"))
        .catch(() => showToast("Caption ready: @pvinthewild"));
    } else showToast("Caption ready: @pvinthewild");
  });

  // Touch swipe navigation inside Lightbox
  let lbTouchX = 0;
  $("lightbox").addEventListener("touchstart", (e) => {
    if (e.touches.length === 1) lbTouchX = e.touches[0].clientX;
  }, { passive: true });
  $("lightbox").addEventListener("touchend", (e) => {
    if (!lbTouchX || e.changedTouches.length !== 1) return;
    const dx = e.changedTouches[0].clientX - lbTouchX;
    lbTouchX = 0;
    if (Math.abs(dx) > 48) stepLightbox(dx < 0 ? 1 : -1);
  }, { passive: true });

  document.addEventListener("keydown", (e) => {
    const tag = (document.activeElement && document.activeElement.tagName) || "";
    if (e.key === "/" && !["INPUT", "SELECT", "TEXTAREA"].includes(tag) && $("lightbox").hidden) {
      e.preventDefault();
      switchView("galleries", true);
      searchInput.focus();
      return;
    }
    if ((e.key === "Enter" || e.key === " ") && document.activeElement && document.activeElement.classList.contains("photo-card")) {
      e.preventDefault();
      document.activeElement.click();
      return;
    }
    if (e.key === "Escape") {
      if (!$("wallModal").hidden) { $("wallModal").hidden = true; return; }
      if (!$("badgesModal").hidden) { $("badgesModal").hidden = true; document.body.style.overflow = ""; return; }
      if (!$("lightbox").hidden) { closeLightbox(); return; }
    }
    if ($("lightbox").hidden) return;
    if (e.key === "ArrowRight") stepLightbox(1);
    else if (e.key === "ArrowLeft") stepLightbox(-1);
    else if (e.key === " ") { e.preventDefault(); toggleSlideshow(); }
    else if (e.key.toLowerCase() === "s") {
      const p = lbList[state.lbIndex];
      if (p) { toggleSave(p.id); renderLightbox(); renderGrid(); }
    }
  });

  $("statTotal").textContent = PHOTOS.length;
  updateBadgesUI();
  renderHero();
  renderCategoryBar();
  updateSavedUI();
  renderGrid();
  renderSpeciesList();
  renderSeries();
  renderAbout();
  startQuiz();
  startMemory();
  loadZoomRound();
  startPuzzle();
  initHeroShader();
  initLiquidPortrait();

  if (!prefersReducedMotion) {
    setInterval(() => {
      if (state.view === "galleries" && $("lightbox").hidden && heroCandidates.length > 1) {
        heroIdx = (heroIdx + 1) % heroCandidates.length;
        renderHero();
      }
    }, 6500);
  }
})();

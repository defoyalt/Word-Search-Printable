const themes = [
  {
    slug: "animals-word-search-printable",
    name: "Animals",
    difficulty: "easy",
    tags: ["animals", "kids", "easy"],
    words: ["tiger", "zebra", "lion", "panda", "otter", "koala", "shark", "eagle", "rhino", "lemur", "camel", "mouse"],
    summary: "Friendly grid with classic creatures kids love.",
    category: "Kids Themes",
    popularity: 95
  },
  {
    slug: "space-word-search-printable",
    name: "Space Explorer",
    difficulty: "medium",
    tags: ["space", "science", "kids"],
    words: ["planet", "orbit", "comet", "rocket", "galaxy", "meteor", "venus", "mars", "moon", "star", "sun", "alien"],
    summary: "Shoot for the stars with rockets, planets, and galaxies.",
    category: "Kids Themes",
    popularity: 88
  },
  {
    slug: "halloween-word-search-printable",
    name: "Halloween Night",
    difficulty: "easy",
    tags: ["holiday", "halloween", "seasonal", "kids"],
    words: ["ghost", "witch", "candy", "pumpkin", "spider", "mask", "bat", "owl", "boo", "moon", "fog", "web"],
    summary: "Spooky-fun printables perfect for October classrooms.",
    category: "Holiday Themes",
    popularity: 90
  },
  {
    slug: "christmas-word-search-printable",
    name: "Christmas Cheer",
    difficulty: "easy",
    tags: ["holiday", "christmas", "seasonal", "easy"],
    words: ["santa", "snow", "tree", "gift", "north", "joy", "bells", "cocoa", "elves", "light", "sled", "wrap"],
    summary: "Cozy grids for winter break brain warm-ups.",
    category: "Holiday Themes",
    popularity: 93
  },
  {
    slug: "difficult-word-search-printable",
    name: "Expert Challenge",
    difficulty: "difficult",
    tags: ["difficult", "adults", "large-grid"],
    words: ["labyrinth", "paradox", "quizzical", "cipher", "enigma", "riddle", "mystery", "puzzler", "maze", "clue", "decode", "pattern"],
    summary: "Large-grid, twisty placements built for puzzle pros.",
    category: "Difficulty Levels",
    popularity: 86
  },
  {
    slug: "food-word-search-printable",
    name: "Global Foods",
    difficulty: "medium",
    tags: ["food", "adults"],
    words: ["pasta", "spice", "sushi", "curry", "taco", "basil", "olive", "bread", "cheese", "herb", "mango", "ginger"],
    summary: "Tasty vocabulary that fits classroom or kitchen.",
    category: "Featured Themes",
    popularity: 80
  },
  {
    slug: "weather-word-search-printable",
    name: "Weather Watch",
    difficulty: "medium",
    tags: ["weather", "science", "kids"],
    words: ["storm", "breeze", "rain", "cloud", "lightning", "sunny", "fog", "hail", "drizzle", "wind", "frost", "climate"],
    summary: "Sky-focused list that pairs with science lessons.",
    category: "Kids Themes",
    popularity: 78
  },
  {
    slug: "school-word-search-printable",
    name: "School Life",
    difficulty: "easy",
    tags: ["school", "kids", "easy"],
    words: ["pencil", "paper", "teacher", "desk", "quiz", "class", "notebook", "chalk", "clock", "study", "library", "project"],
    summary: "Everyday classroom terms for fast warmups.",
    category: "Featured Themes",
    popularity: 82
  }
];

const longtails = [
  {
    slug: "easy-word-search-printable-for-kids",
    keyword: "Easy Word Search Printable for Kids",
    type: "tag",
    tags: ["easy", "kids"],
    intent: "Parents and teachers seeking quick printable grids for younger solvers."
  },
  {
    slug: "large-word-search-printable",
    keyword: "Large Word Search Printable",
    type: "tag",
    tags: ["large-grid", "difficult"],
    intent: "Puzzle fans who want oversized grids with tougher word hiding."
  },
  {
    slug: "difficult-word-searches",
    keyword: "Difficult Word Searches",
    type: "tag",
    tags: ["difficult", "adults"],
    intent: "Advanced solvers craving challenge-focused printables."
  },
  {
    slug: "free-printable-word-puzzles",
    keyword: "Free Printable Word Puzzles",
    type: "entry",
    tags: [],
    intent: "Searchers who want free, no-signup printable puzzle collections."
  },
  {
    slug: "printable-word-search-sheets",
    keyword: "Printable Word Search Sheets",
    type: "entry",
    tags: [],
    intent: "People looking for quick-download sheets for class or events."
  },
  {
    slug: "word-search-printable-pdf-free",
    keyword: "Word Search Printable PDF Free",
    type: "entry",
    tags: [],
    intent: "Visitors seeking PDF-first downloads without limits."
  },
  {
    slug: "daily-word-search",
    keyword: "Daily Word Search",
    type: "entry",
    tags: [],
    intent: "People who want a fresh word search to play or print each day."
  }
];

const topicCategories = [
  {
    title: "Holiday & Celebrations",
    topics: [
      { name: "Christmas", slug: "christmas-word-search-printable", desc: "Festive vocabulary for winter celebrations.", tags: ["holiday", "christmas"] },
      { name: "Halloween", slug: "halloween-word-search-printable", desc: "Spooky words for October classrooms.", tags: ["holiday", "halloween"] },
      { name: "Thanksgiving", slug: "thanksgiving-word-search-printable", desc: "Harvest and gratitude themed terms.", tags: ["holiday", "family"] },
      { name: "Easter", slug: "easter-word-search-printable", desc: "Springtime eggs, rabbits, and pastel fun.", tags: ["holiday", "spring"] },
      { name: "Valentine's Day", slug: "valentines-day-word-search-printable", desc: "Love notes, hearts, and friendship words.", tags: ["holiday", "valentines"] },
      { name: "New Year", slug: "new-year-word-search-printable", desc: "Countdown, resolutions, and party phrases.", tags: ["holiday", "new-year"] },
      { name: "Birthday Party", slug: "birthday-party-word-search-printable", desc: "Cakes, balloons, and celebration language.", tags: ["holiday", "party"] },
      { name: "St Patrick's Day", slug: "st-patricks-day-word-search-printable", desc: "Shamrocks, green, and Irish sayings.", tags: ["holiday", "st-patrick"] },
      { name: "4th of July", slug: "4th-of-july-word-search-printable", desc: "Independence, fireworks, and summer fun.", tags: ["holiday", "usa"] },
      { name: "Mother's Day", slug: "mothers-day-word-search-printable", desc: "Words of appreciation for moms.", tags: ["holiday", "family"] },
      { name: "Father's Day", slug: "fathers-day-word-search-printable", desc: "Dad-inspired appreciation vocabulary.", tags: ["holiday", "family"] },
      { name: "Graduation", slug: "graduation-word-search-printable", desc: "Caps, gowns, and milestone moments.", tags: ["holiday", "school"] },
      { name: "Wedding", slug: "wedding-word-search-printable", desc: "Ceremony, vows, and celebration phrases.", tags: ["holiday", "wedding"] },
      { name: "Back to School", slug: "back-to-school-word-search-printable", desc: "Supplies, classes, and school spirit.", tags: ["school", "seasonal"] },
      { name: "Hanukkah", slug: "hanukkah-word-search-printable", desc: "Traditions, lights, and holiday joy.", tags: ["holiday", "hanukkah"] }
    ]
  },
  {
    title: "Animals & Wildlife",
    topics: [
      { name: "Safari Animals", slug: "safari-animals-word-search-printable", desc: "Savanna giants and fast runners.", tags: ["animals", "safari"] },
      { name: "Ocean Animals", slug: "ocean-animals-word-search-printable", desc: "Marine life from reefs to deep sea.", tags: ["animals", "ocean"] },
      { name: "Farm Animals", slug: "farm-animals-word-search-printable", desc: "Barnyard classics kids recognize.", tags: ["animals", "farm"] },
      { name: "Pet Animals", slug: "pet-animals-word-search-printable", desc: "Friendly companions at home.", tags: ["animals", "pets"] },
      { name: "Jungle Animals", slug: "jungle-animals-word-search-printable", desc: "Rainforest creatures and predators.", tags: ["animals", "jungle"] },
      { name: "Arctic Animals", slug: "arctic-animals-word-search-printable", desc: "Cold-weather wildlife and survival.", tags: ["animals", "arctic"] },
      { name: "Birds", slug: "birds-word-search-printable", desc: "Feathers, flight, and songbirds.", tags: ["animals", "birds"] },
      { name: "Insects", slug: "insects-word-search-printable", desc: "Creepy-crawlies and pollinators.", tags: ["animals", "insects"] },
      { name: "Dinosaurs", slug: "dinosaurs-word-search-printable", desc: "Prehistoric giants kids love.", tags: ["animals", "dinosaurs"] },
      { name: "Reptiles", slug: "reptiles-word-search-printable", desc: "Scales, shells, and desert dwellers.", tags: ["animals", "reptiles"] },
      { name: "Woodland Animals", slug: "woodland-animals-word-search-printable", desc: "Forest dwellers and critters.", tags: ["animals", "forest"] },
      { name: "Endangered Animals", slug: "endangered-animals-word-search-printable", desc: "Species to protect and learn about.", tags: ["animals", "conservation"] },
      { name: "Horse Breeds", slug: "horse-breeds-word-search-printable", desc: "Equestrian breeds and tack terms.", tags: ["animals", "horses"] },
      { name: "Dog Breeds", slug: "dog-breeds-word-search-printable", desc: "Popular pups and kennel favorites.", tags: ["animals", "dogs"] },
      { name: "Cat Breeds", slug: "cat-breeds-word-search-printable", desc: "Feline friends from tabby to tuxedo.", tags: ["animals", "cats"] }
    ]
  },
  {
    title: "Food & Cooking",
    topics: [
      { name: "Fruits", slug: "fruits-word-search-printable", desc: "Fresh produce vocabulary for kids.", tags: ["food", "kids"] },
      { name: "Vegetables", slug: "vegetables-word-search-printable", desc: "Garden greens and kitchen staples.", tags: ["food", "veg"] },
      { name: "Desserts", slug: "desserts-word-search-printable", desc: "Sweet treats and bakery favorites.", tags: ["food", "dessert"] },
      { name: "Breakfast Foods", slug: "breakfast-foods-word-search-printable", desc: "Morning classics from cereal to eggs.", tags: ["food", "breakfast"] },
      { name: "Pizza Toppings", slug: "pizza-toppings-word-search-printable", desc: "Cheesy favorites and savory add-ons.", tags: ["food", "pizza"] },
      { name: "Ice Cream Flavors", slug: "ice-cream-flavors-word-search-printable", desc: "Scoops, cones, and cold sweets.", tags: ["food", "ice-cream"] },
      { name: "Baking Terms", slug: "baking-terms-word-search-printable", desc: "Measure, mix, and oven-ready words.", tags: ["food", "baking"] },
      { name: "International Cuisine", slug: "international-cuisine-word-search-printable", desc: "Global dishes for culinary explorers.", tags: ["food", "world"] },
      { name: "Beverages", slug: "beverages-word-search-printable", desc: "Drinks from cocoa to lemonade.", tags: ["food", "drinks"] },
      { name: "Herbs and Spices", slug: "herbs-and-spices-word-search-printable", desc: "Flavorful seasonings to learn.", tags: ["food", "spices"] }
    ]
  },
  {
    title: "Education & Learning",
    topics: [
      { name: "Colors for Kids", slug: "colors-for-kids-word-search-printable", desc: "Bright basics for early learners.", tags: ["kids", "colors"] },
      { name: "Numbers", slug: "numbers-word-search-printable", desc: "Counting terms and number words.", tags: ["kids", "math"] },
      { name: "Shapes for Kids", slug: "shapes-for-kids-word-search-printable", desc: "Circles, triangles, and more.", tags: ["kids", "shapes"] },
      { name: "Alphabet", slug: "alphabet-word-search-printable", desc: "A to Z practice for reading.", tags: ["kids", "alphabet"] },
      { name: "Math Terms", slug: "math-terms-word-search-printable", desc: "Operations, geometry, and fractions.", tags: ["math", "school"] },
      { name: "Science Words", slug: "science-words-word-search-printable", desc: "Lab, life, and earth science basics.", tags: ["science", "school"] },
      { name: "Space and Astronomy", slug: "space-and-astronomy-word-search-printable", desc: "Planets, stars, and exploration.", tags: ["space", "science"] },
      { name: "Geography", slug: "geography-word-search-printable", desc: "Maps, continents, and landmarks.", tags: ["geography", "school"] },
      { name: "History Terms", slug: "history-terms-word-search-printable", desc: "Events, eras, and famous figures.", tags: ["history", "school"] },
      { name: "Reading and Writing", slug: "reading-and-writing-word-search-printable", desc: "Literacy skills and grammar.", tags: ["language", "school"] },
      { name: "Music Terms", slug: "music-terms-word-search-printable", desc: "Notes, rhythm, and instruments.", tags: ["music", "arts"] },
      { name: "Art Terms", slug: "art-terms-word-search-printable", desc: "Drawing tools and art styles.", tags: ["art", "creativity"] },
      { name: "World Languages", slug: "world-languages-word-search-printable", desc: "Greetings and language names.", tags: ["language", "world"] },
      { name: "Computer Terms", slug: "computer-terms-word-search-printable", desc: "Digital basics and coding words.", tags: ["technology", "coding"] },
      { name: "Body Parts for Kids", slug: "body-parts-for-kids-word-search-printable", desc: "Kid-friendly anatomy words.", tags: ["kids", "health"] }
    ]
  },
  {
    title: "Sports & Activities",
    topics: [
      { name: "Soccer", slug: "soccer-word-search-printable", desc: "Pitch positions and match terms.", tags: ["sports", "soccer"] },
      { name: "Basketball", slug: "basketball-word-search-printable", desc: "Courts, shots, and team roles.", tags: ["sports", "basketball"] },
      { name: "Baseball", slug: "baseball-word-search-printable", desc: "Diamonds, innings, and gear.", tags: ["sports", "baseball"] },
      { name: "Olympic Sports", slug: "olympic-sports-word-search-printable", desc: "Global games and medal events.", tags: ["sports", "olympics"] },
      { name: "Winter Sports", slug: "winter-sports-word-search-printable", desc: "Snow and ice competitions.", tags: ["sports", "winter"] },
      { name: "Water Sports", slug: "water-sports-word-search-printable", desc: "Splash-filled action and gear.", tags: ["sports", "water"] },
      { name: "Fitness and Exercise", slug: "fitness-and-exercise-word-search-printable", desc: "Workouts, reps, and wellness.", tags: ["fitness", "health"] },
      { name: "Dance Styles", slug: "dance-styles-word-search-printable", desc: "From ballet to hip-hop moves.", tags: ["dance", "arts"] },
      { name: "Camping", slug: "camping-word-search-printable", desc: "Outdoors gear and adventure words.", tags: ["outdoors", "camping"] },
      { name: "Beach Activities", slug: "beach-activities-word-search-printable", desc: "Sand, surf, and summer play.", tags: ["beach", "summer"] }
    ]
  },
  {
    title: "Nature & Weather",
    topics: [
      { name: "Weather", slug: "weather-word-search-printable", desc: "Clouds, storms, and daily forecast words.", tags: ["weather", "science"] },
      { name: "Four Seasons", slug: "four-seasons-word-search-printable", desc: "Spring to winter vocabulary.", tags: ["seasons", "weather"] },
      { name: "Flowers", slug: "flowers-word-search-printable", desc: "Blooms, petals, and garden favorites.", tags: ["nature", "plants"] },
      { name: "Trees", slug: "trees-word-search-printable", desc: "Forests, leaves, and bark types.", tags: ["nature", "trees"] },
      { name: "Gardening", slug: "gardening-word-search-printable", desc: "Soil, seeds, and planting verbs.", tags: ["nature", "gardening"] },
      { name: "Rainforest", slug: "rainforest-word-search-printable", desc: "Canopy life and tropical terms.", tags: ["nature", "rainforest"] },
      { name: "Mountains", slug: "mountains-word-search-printable", desc: "Peaks, trails, and alpine air.", tags: ["nature", "mountains"] },
      { name: "Rivers and Lakes", slug: "rivers-and-lakes-word-search-printable", desc: "Freshwater forms and wildlife.", tags: ["nature", "water"] },
      { name: "Rocks and Minerals", slug: "rocks-and-minerals-word-search-printable", desc: "Geology basics and crystal names.", tags: ["science", "geology"] },
      { name: "Environment", slug: "environment-word-search-printable", desc: "Eco-friendly habits and habitats.", tags: ["environment", "science"] }
    ]
  },
  {
    title: "Entertainment & Media",
    topics: [
      { name: "Movie Terms", slug: "movie-terms-word-search-printable", desc: "Scenes, scripts, and cinema roles.", tags: ["movies", "media"] },
      { name: "Superheroes", slug: "superheroes-word-search-printable", desc: "Powers, allies, and villains.", tags: ["comics", "heroes"] },
      { name: "Fairy Tales", slug: "fairy-tales-word-search-printable", desc: "Classic stories and magical beings.", tags: ["stories", "kids"] },
      { name: "Pirates", slug: "pirates-word-search-printable", desc: "Ships, treasure, and seafaring slang.", tags: ["pirates", "adventure"] },
      { name: "Circus", slug: "circus-word-search-printable", desc: "Big top acts and performers.", tags: ["circus", "show"] },
      { name: "Magic", slug: "magic-word-search-printable", desc: "Illusions, wands, and wonder.", tags: ["magic", "fantasy"] },
      { name: "Video Games", slug: "video-games-word-search-printable", desc: "Controllers, quests, and esports.", tags: ["gaming", "tech"] },
      { name: "Books and Reading", slug: "books-and-reading-word-search-printable", desc: "Genres, libraries, and authors.", tags: ["books", "reading"] },
      { name: "Theater", slug: "theater-word-search-printable", desc: "Stages, roles, and curtain calls.", tags: ["theater", "arts"] },
      { name: "Toys for Kids", slug: "toys-for-kids-word-search-printable", desc: "Playtime favorites and classics.", tags: ["toys", "kids"] }
    ]
  },
  {
    title: "Jobs & Careers",
    topics: [
      { name: "Community Helpers", slug: "community-helpers-word-search-printable", desc: "Helpers who keep towns running.", tags: ["jobs", "community"] },
      { name: "Medical Professions", slug: "medical-professions-word-search-printable", desc: "Doctors, nurses, and health staff.", tags: ["jobs", "medical"] },
      { name: "Construction Jobs", slug: "construction-jobs-word-search-printable", desc: "Builders, tools, and worksites.", tags: ["jobs", "construction"] },
      { name: "Science Careers", slug: "science-careers-word-search-printable", desc: "Researchers, labs, and discovery.", tags: ["jobs", "science"] },
      { name: "Creative Careers", slug: "creative-careers-word-search-printable", desc: "Design, media, and artistic roles.", tags: ["jobs", "creative"] },
      { name: "Technology Jobs", slug: "technology-jobs-word-search-printable", desc: "Coding, IT, and product roles.", tags: ["jobs", "technology"] },
      { name: "Education Careers", slug: "education-careers-word-search-printable", desc: "Teachers, tutors, and mentors.", tags: ["jobs", "education"] },
      { name: "Business Careers", slug: "business-careers-word-search-printable", desc: "Offices, finance, and strategy.", tags: ["jobs", "business"] },
      { name: "Transportation Jobs", slug: "transportation-jobs-word-search-printable", desc: "Pilots, drivers, and logistics.", tags: ["jobs", "transport"] },
      { name: "Service Industry", slug: "service-industry-word-search-printable", desc: "Hospitality and customer care.", tags: ["jobs", "service"] }
    ]
  }
];

const faqPairs = [
  ["Can I print these word searches for my class?", "Yes. Every grid is classroom-friendly and optimized for standard letter-sized printing."],
  ["Do I need an account to download?", "No accounts, logins, or emails required. Click print or export to PDF straight from the page."],
  ["How do difficulty levels work?", "Difficulty combines grid size, word direction variety, and theme complexity. Each theme lists its difficulty badge."],
  ["Can I play online?", "Use the instant play grid on each page—regenerate for a fresh layout without reloading."]
];

function renderHomeSEOContent() {
  const keyword = "Word Search Printable online PDF";
  const bullets = [
    {
      title: "Classroom & homeschool ready",
      items: [
        "Print-friendly grids sized for letter paper with clear margins.",
        "Difficulty labels (easy, medium, difficult, large-grid) help match students.",
        "Instant regenerate lets you create multiple versions for homework or centers."
      ]
    },
    {
      title: "User intent coverage",
      items: [
        "Parents and teachers: fast print without accounts.",
        "Puzzle fans: challenging layouts with diagonal and reverse words.",
        "Mobile visitors: responsive grid preview before printing to PDF."
      ]
    }
  ];
  return `
    <div class="seo-section">
      <h2>Word Search Printable: online play and PDF download</h2>
      <p class="longform">This homepage serves visitors looking to play a word search instantly, print a clean PDF, or jump into specific topics like “free printable word puzzles” and “printable word search sheets.” Headings, navigation, and descriptive copy are kept clear for humans while remaining search-friendly.</p>
      <div class="seo-cols">
        ${bullets
          .map(
            (b) => `
              <div class="seo-card">
                <h3>${b.title}</h3>
                <ul>${b.items.map((i) => `<li>${i}</li>`).join("")}</ul>
              </div>
            `
          )
          .join("")}
      </div>
      <p class="longform">Use the featured themes, category navigation, and keyword recommendations to explore deeper topics. Each link keeps anchor text descriptive—“animals word search printable,” “easy word search printable for kids,” or “difficult word searches”—to stay clear for readers and helpful for indexing.</p>
      <div class="seo-section">
        <h3>What you can do here</h3>
        <p class="longform">This page is built for anyone searching for a Word Search Printable you can play instantly and print to PDF. You can launch an online grid, regenerate layouts, switch difficulty, and print clean worksheets without logging in. The experience is tuned for classrooms, parents, and puzzle fans who want fast, tidy printables.</p>
        <h3>How to play online</h3>
        <p class="longform">Click any theme or create your own list to start a Word Search Printable in the browser. Drag across the first and last letters to mark words, try a new grid with the “New Grid” button, and adjust difficulty to change the grid size. The interface keeps letters readable and highlights found words so younger solvers and pros can both enjoy it.</p>
        <h3>How to print or save as PDF</h3>
        <p class="longform">Every game has a Print/PDF action. It outputs only the grid, word list, and source link—no clutter. Letter spacing stays tight for easy searching, and margins fit standard letter paper. Teachers can regenerate multiple versions of the same Word Search Printable for differentiated practice.</p>
        <h3>Choose the right difficulty</h3>
        <p class="longform">Use the difficulty selector on any game: easy (10x10), medium (12x12), difficult (14x14), or large-grid (16x16). Smaller grids help beginners spot words quickly, while larger grids add diagonals and longer paths for challenge-seekers.</p>
        <h3>Create a custom Word Search Printable</h3>
        <p class="longform">Paste your own words separated by spaces, commas, or line breaks, pick a difficulty, and generate a custom puzzle instantly. This is handy for spelling lists, subject-specific vocabulary, or party themes. You can preview online and print as many versions as you need.</p>
        <h3>Find themes and related ideas</h3>
        <p class="longform">Browse the theme list or choose recommended keyword pages to jump into specific topics. Tags connect related themes so you can move from “animals” to “school” to “holidays” without losing context. Internal links help you explore while keeping the site easy to navigate.</p>
        <h3>Why it works on any device</h3>
        <p class="longform">The layout is responsive, so you can preview a Word Search Printable on mobile, tweak difficulty, then print from desktop. Lightweight code, semantic headings, and descriptive anchors keep the experience fast and search-friendly without sacrificing readability.</p>
        <h3>Who this serves</h3>
        <p class="longform">Teachers use it for warmups, centers, sub plans, and quick rewards. Parents lean on it for weekend brain breaks or travel printables. Puzzle enthusiasts come for difficult or large-grid challenges. Everyone gets the same simple workflow: play, regenerate, and print.</p>
        <h3>Clarity and trust</h3>
        <p class="longform">No account walls or paywalls. Each Word Search Printable is clear about its theme, tags, difficulty, and source link. FAQs answer common questions about printing, online play, and classroom use, so visitors know exactly what they get.</p>
        <h3>Take the next step</h3>
        <p class="longform">Start with a theme, set your difficulty, and print a clean PDF. Or create a custom Word Search Printable with your own vocabulary. Either way, you get fast online play, printable worksheets, and simple navigation to other topics when you are ready.</p>
      </div>
    </div>
  `;
}

const app = document.querySelector("#app");

const routes = {
  home: "",
  theme: "game",
  longtail: "k",
  themesList: "themes"
};

const randomItem = (arr) => arr[Math.floor(Math.random() * arr.length)];
const gameStates = new Map();
const brushPalette = ["#f7ad19", "#6ad1f2", "#7b6cff", "#6ee7b7", "#f472b6", "#fbbf24", "#9f7aea", "#38bdf8"];

function setPageMeta(title, description) {
  if (title) document.title = title;
  if (description) {
    let meta = document.querySelector('meta[name="description"]');
    if (!meta) {
      meta = document.createElement("meta");
      meta.name = "description";
      document.head.appendChild(meta);
    }
    meta.setAttribute("content", description);
  }
}

function intersects(a, b) {
  if (!a || !b) return false;
  return a.some((x) => b.includes(x));
}

function slugToTitle(slug) {
  return slug
    .split("-")
    .map((s) => s.charAt(0).toUpperCase() + s.slice(1))
    .join(" ");
}

function allTopics() {
  return topicCategories.flatMap((cat) =>
    (cat.topics || []).map((t) => ({
      ...t,
      category: cat.title
    }))
  );
}

function findTopicBySlug(slug) {
  return allTopics().find((t) => t.slug === slug);
}

function buildTopicTheme(slug) {
  const topic = findTopicBySlug(slug);
  if (!topic) return null;
  const seedWords = [
    ...topic.name.split(/[\s&'-]+/),
    ...topic.tags,
    "puzzle",
    "grid",
    "search",
    "letter",
    "find",
    "hidden",
    "print",
    "game",
    "word",
    "hunt",
    "play",
    "list"
  ];
  const words = Array.from(new Set(seedWords.map((w) => w.toLowerCase()).filter(Boolean))).slice(0, 18);
  return {
    slug: topic.slug,
    name: topic.name,
    difficulty: "medium",
    tags: topic.tags,
    words,
    summary: topic.desc,
    category: topic.category || "Theme",
    popularity: 70
  };
}

function getTheme(slug) {
  return themes.find((t) => t.slug === slug);
}

function getLongtail(slug) {
  return longtails.find((l) => l.slug === slug);
}

function wordSearchGrid(words, baseSize = 12, maxSize = baseSize + 2) {
  const directions = [
    [1, 0],
    [0, 1],
    [-1, 0],
    [0, -1],
    [1, 1],
    [-1, -1],
    [1, -1],
    [-1, 1]
  ];
  const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  const sortedWords = [...words].sort((a, b) => b.length - a.length);

  const attemptBuild = (size) => {
    const grid = Array.from({ length: size }, () => Array.from({ length: size }, () => ""));
    const placements = [];

    const placeWord = (word) => {
      const upper = word.toUpperCase();
      for (let attempt = 0; attempt < 300; attempt++) {
        const dir = randomItem(directions);
        const row = Math.floor(Math.random() * size);
        const col = Math.floor(Math.random() * size);
        const endRow = row + dir[0] * (upper.length - 1);
        const endCol = col + dir[1] * (upper.length - 1);
        if (endRow < 0 || endRow >= size || endCol < 0 || endCol >= size) continue;
        let fits = true;
        const positions = [];
        for (let i = 0; i < upper.length; i++) {
          const r = row + dir[0] * i;
          const c = col + dir[1] * i;
          if (grid[r][c] && grid[r][c] !== upper[i]) {
            fits = false;
            break;
          }
          positions.push([r, c]);
        }
        if (!fits) continue;
        for (let i = 0; i < upper.length; i++) {
          const r = row + dir[0] * i;
          const c = col + dir[1] * i;
          grid[r][c] = upper[i];
        }
        placements.push({ word: upper, positions });
        return true;
      }
      return false;
    };

    for (const w of sortedWords) {
      if (!placeWord(w)) return null;
    }

    for (let r = 0; r < size; r++) {
      for (let c = 0; c < size; c++) {
        if (!grid[r][c]) {
          grid[r][c] = alphabet[Math.floor(Math.random() * alphabet.length)];
        }
      }
    }
    return { grid, placements, size };
  };

  for (let size = baseSize; size <= maxSize; size++) {
    for (let tries = 0; tries < 30; tries++) {
      const result = attemptBuild(size);
      if (result) return result;
    }
  }

  const last = attemptBuild(maxSize) || { grid: [], placements: [], size: maxSize };
  return last;
}

function renderGrid(data, gameId) {
  const { grid } = data;
  return `
    <div class="game-grid-wrap">
      <div class="overlay-layer" id="overlay-${gameId}"></div>
      <div class="game-grid" data-game-id="${gameId}" style="grid-template-columns: repeat(${grid.length}, 1fr);">
        ${grid
          .flat()
          .map(
            (cell, idx) =>
              `<div class="game-cell" data-game-id="${gameId}" data-r="${Math.floor(idx / grid.length)}" data-c="${
                idx % grid.length
              }">${cell}</div>`
          )
          .join("")}
      </div>
    </div>`;
}

function generateLongform(keyword, type) {
  const intentLine =
    type === "tag"
      ? `${keyword} focuses on a specific topic so the word list stays on-theme and easy to scan.`
      : `${keyword} serves as a broad doorway into printable and online word searches for many audiences.`;

  const sections = [
    {
      title: `What is ${keyword}?`,
      body: `${intentLine} Each grid keeps clean letter spacing, a clear word list, and a quick way to print or save to PDF without signups.`
    },
    {
      title: "How to play online",
      body:
        "Choose the theme, drag from the first to last letter to mark a word, and tap New Grid when you want a fresh layout. Difficulty picks the grid size so younger solvers start small while challenge-seekers go big."
    },
    {
      title: "How to print or save as PDF",
      body:
        "Use the Print / PDF action to output only the grid, word list, and source link. Margins fit standard letter paper, and you can regenerate multiple versions for homework, stations, or game night."
    },
    {
      title: "Difficulty and grid sizes",
      body:
        "Easy uses a 10x10 grid, medium 12x12, difficult 14x14, and large-grid 16x16. Larger grids add diagonals and longer paths. Switch difficulty before printing to match the solver’s skill."
    },
    {
      title: `Word ideas for ${keyword}`,
      body:
        `Start with core terms tied to ${keyword}, add a few related verbs and nouns, and cap the list at 12–18 items for readability. Regenerate to shuffle placements while keeping the same list.`
    },
    {
      title: "Classroom and home uses",
      body:
        "Teachers use these grids for warmups, early finishers, sub plans, and literacy centers. Families print them for road trips, rainy days, or themed parties. Each page stays clutter-free so focus stays on the hunt."
    },
    {
      title: "Tips for faster solves",
      body:
        "Scan for uncommon letters, check diagonals on harder modes, and cross off words as you find them. If you get stuck, regenerate once to reveal new letter placements without changing the word list."
    },
    {
      title: "Quick next steps",
      body:
        `Pick a difficulty, play ${keyword} online, then print a clean PDF. If you need a twist, paste your own list, keep the same difficulty, and share the printable with your group.`
    }
  ];

  return sections
    .map(
      (s) => `
        <h3>${s.title}</h3>
        <p class="longform">${s.body}</p>
      `
    )
    .join("");
}

function renderFAQ() {
  return faqPairs
    .map(
      ([q, a]) => `
      <div class="faq">
        <h4>${q}</h4>
        <p>${a}</p>
      </div>
    `
    )
    .join("");
}

function themeCard(t) {
  return `
    <a class="card" href="#/${routes.theme}/${t.slug}">
      <h3>${t.name}</h3>
      <p>${t.summary}</p>
      <div class="meta">
        <span>${t.difficulty}</span>
        <span>Tags: ${t.tags.slice(0, 3).join(", ")}</span>
      </div>
    </a>
  `;
}

function longtailCard(l) {
  return `
    <a class="card" href="#/${routes.longtail}/${l.slug}">
      <h3>${l.keyword}</h3>
      <p>${l.intent}</p>
      <div class="meta">
        <span>${l.type === "tag" ? "Tag keyword" : "Entry keyword"}</span>
        <span>${l.tags.length ? `Tags: ${l.tags.join(", ")}` : "Broad intent"}</span>
      </div>
    </a>
  `;
}

function renderTopicCategories() {
  return topicCategories
    .map(
      (cat) => `
        <section class="category-block">
          <h2 class="section-title">${cat.title}</h2>
          <div class="grid">
            ${cat.topics
              .map(
                (t) => `
                  <a class="card" href="#/${routes.theme}/${t.slug}">
                    <h3>${t.name}</h3>
                    <p>${t.desc}</p>
                    <div class="meta">
                      <span>Difficulty: medium</span>
                      <span>Tags: ${t.tags.join(", ")}</span>
                    </div>
                  </a>
                `
              )
              .join("")}
          </div>
        </section>
      `
    )
    .join("");
}

function gameComponent(themeList, heading = "Instant Play", allowDifficulty = false, presetDifficulty) {
  const theme = randomItem(themeList);
  const gameId = `game-${theme.slug}-${Math.random().toString(36).slice(2, 6)}`;
  const difficulty = presetDifficulty || theme.difficulty || "easy";
  const size = sizeFromDifficulty(difficulty);
  const gridData = wordSearchGrid(theme.words, size, size + 2);
  gameStates.set(gameId, {
    themeSlug: theme.slug,
    gridData,
    found: new Set(),
    start: null,
    preview: [],
    palette: [...brushPalette],
    nextColor: 0,
    wordColors: {},
    previewColor: null,
    difficulty,
    words: theme.words
  });

  return `
    <div class="game-shell" data-theme="${theme.slug}" id="${gameId}">
      <div class="meta" style="justify-content: space-between; align-items: center;">
        <div>
          <strong>${heading} · ${theme.name}</strong>
        </div>
        <div class="stat-row">
          <span>Words: ${theme.words.length}</span>
          <span>Tags: ${theme.tags.slice(0, 2).join(", ")}</span>
          ${
            allowDifficulty
              ? `<label style="display:flex;align-items:center;gap:6px;">Difficulty
                  <select class="select difficulty-select" data-game-id="${gameId}">
                    ${["easy", "medium", "difficult", "large-grid"]
                      .map((d) => `<option value="${d}" ${d === difficulty ? "selected" : ""}>${d}</option>`)
                      .join("")}
                  </select>
                </label>`
              : `<span class="pill">${difficulty}</span>`
          }
        </div>
      </div>
      ${renderGrid(gridData, gameId)}
      <div class="word-list" data-word-list="${gameId}">${theme.words
        .map(
          (w) =>
            `<span class="word-pill" data-game-id="${gameId}" data-word="${w.toUpperCase()}">${w.toUpperCase()}</span>`
        )
        .join("")}</div>
      <div class="cta-row" style="margin-top:12px;">
        <button class="btn secondary" data-action="regenerate" data-theme="${theme.slug}" data-target="${gameId}">New Grid</button>
        <button class="btn secondary" onclick="window.print()">Print / PDF</button>
        <button class="btn secondary" data-action="hint" data-target="${gameId}">Hint</button>
      </div>
      <div class="print-link">Source: <span data-print-link></span></div>
    </div>
  `;
}

function categoryAccordion() {
  const grouped = themes.reduce((acc, t) => {
    acc[t.category] = acc[t.category] || [];
    acc[t.category].push(t);
    return acc;
  }, {});
  const categories = ["Kids Themes", "Holiday Themes", "Difficulty Levels", "Featured Themes"];
  return `
    <div class="accordion">
      ${categories
        .map(
          (cat, idx) => `
            <div class="accordion-item">
              <div class="accordion-header" data-acc="${cat}">
                <h3 style="margin:0;font-size:18px;">${cat}</h3>
                <span>+</span>
              </div>
              <div class="accordion-content ${idx === 0 ? "open" : ""}" data-acc-content="${cat}">
                <div class="chip-row">
                  ${(grouped[cat] || []).map((t) => `<a class="chip" href="#/${routes.theme}/${t.slug}">${t.name}</a>`).join("")}
                </div>
              </div>
            </div>
          `
        )
        .join("")}
    </div>
  `;
}

function renderHome() {
  const popularThemes = [...themes].sort((a, b) => b.popularity - a.popularity).slice(0, 4);
  const newThemes = [...themes].slice(-3);
  const featuredLongtail = longtails.filter((l) => l.type === "tag").slice(0, 3);
  const randomThemeSlug = randomItem(themes).slug;

  return `
    <div class="hero shell">
      <div>
        <div class="badge">Word Search Printable Hub · Online + PDF</div>
        <h1>Interactive Word Search Printables</h1>
        <p>Play instantly, print beautifully, and explore endless long-tail word search topics. Built for classrooms, parents, and puzzle lovers.</p>
        <div class="cta-row">
          <a class="btn" href="#/${routes.theme}/${randomThemeSlug}">Play a theme</a>
          <a class="btn secondary" href="#/${routes.themesList}">Choose a theme</a>
        </div>
        <div class="custom-box">
          <div class="custom-label">Create your own word search</div>
          <form class="custom-form" id="custom-words-form">
            <textarea class="custom-input" id="custom-words-input" name="words" placeholder="Enter custom words (space / comma / line break separated)"></textarea>
            <div style="display:flex;flex-direction:column;gap:8px;min-width:140px;">
              <select class="select" id="custom-difficulty">
                <option value="easy">easy</option>
                <option value="medium" selected>medium</option>
                <option value="difficult">difficult</option>
                <option value="large-grid">large-grid</option>
              </select>
              <button class="btn secondary" type="submit">Custom game</button>
            </div>
          </form>
          <div class="custom-help">Min 3 words. Use spaces, commas, or line breaks. Choose difficulty to control grid size.</div>
        </div>
      </div>
      <div>
        ${gameComponent(themes, "Random Game", true)}
      </div>
    </div>

    <div class="shell">
      <h2 class="section-title">Browse themes by category</h2>
      ${categoryAccordion()}
    </div>

    <div class="shell">
      <div class="section-title">Popular themes</div>
      <div class="grid">
        ${popularThemes.map(themeCard).join("")}
      </div>
      <div class="section-title">New themes</div>
      <div class="grid">
        ${newThemes.map(themeCard).join("")}
      </div>
      <div class="section-title">Recommended keyword pages</div>
      <div class="grid">
        ${featuredLongtail.map(longtailCard).join("")}
      </div>
    </div>

    <div class="shell">
      ${renderHomeSEOContent()}
      <div class="section-title">FAQ</div>
      ${renderFAQ()}
    </div>
  `;
}

function renderThemesList() {
  return `
    <div class="shell">
      <div class="breadcrumbs"><a href="index.html">Home</a> · Themes</div>
      <h1>All Word Search Themes</h1>
      <p class="longform">Pick any theme to play instantly or print a PDF. Use the difficulty selector on each game to adjust grid size.</p>

      <h2 class="section-title">Browse by category</h2>
      ${renderTopicCategories()}

      <h2 class="section-title">All themes</h2>
      <div class="grid">
        ${themes
          .map(
            (t) => `
              <a class="card" href="#/${routes.theme}/${t.slug}">
                <h3>${t.name}</h3>
                <p>${t.summary}</p>
                <div class="meta">
                  <span>${t.difficulty}</span>
                  <span>Tags: ${t.tags.slice(0, 3).join(", ")}</span>
                </div>
              </a>
            `
          )
          .join("")}
      </div>
    </div>
  `;
}

function relatedThemesByTags(tags) {
  return themes.filter((t) => intersects(t.tags, tags)).slice(0, 6);
}

function relatedLongtails(tags, currentSlug) {
  return longtails.filter((l) => l.slug !== currentSlug && (tags.length === 0 || intersects(l.tags, tags))).slice(0, 6);
}

function renderThemePage(slug) {
  const theme = getTheme(slug) || buildTopicTheme(slug);
  if (!theme) return `<div class="shell"><h2>Theme not found</h2></div>`;
  const related = themes.filter((t) => t.slug !== slug && intersects(t.tags, theme.tags)).slice(0, 4);
  const relatedLong = relatedLongtails(theme.tags, "");

  return `
    <div class="shell">
      <div class="breadcrumbs"><a href="index.html">Home</a> · Theme</div>
      <h1>${theme.name} Word Search Printable</h1>
      <p class="longform">${theme.summary} — Perfect for ${slugToTitle(theme.category || "word search")} and ready to print or play online.</p>
      ${gameComponent([theme], "Play now", true)}
      <div class="cta-row">
        <button class="btn secondary" onclick="window.print()">Print / PDF</button>
      </div>
      <div class="section-title">Related themes</div>
      <div class="grid">
        ${related.map(themeCard).join("")}
      </div>
      <div class="section-title">Related keyword pages</div>
      <div class="grid">
        ${relatedLong.map(longtailCard).join("")}
      </div>
      <div class="section-title">FAQ</div>
      ${renderFAQ()}
    </div>
  `;
}

function renderLongtailPage(slug) {
  const entry = getLongtail(slug);
  if (!entry) return `<div class="shell"><h2>Keyword not found</h2></div>`;

  const isTag = entry.type === "tag";
  const relatedThemes = isTag ? relatedThemesByTags(entry.tags) : themes.slice(0, 6);
  const relatedKeywordPages = relatedLongtails(entry.tags, entry.slug);
  const randomGamePool = isTag ? relatedThemes : themes;
  const seoWords = isTag ? 900 : 1050;
  const pageDescription = `${entry.keyword} Word Search Printables you can play online or print to PDF. ${entry.intent}`;
  setPageMeta(`${entry.keyword} | Word Search Printables`, pageDescription);

  return `
    <div class="shell">
      <div class="breadcrumbs"><a href="index.html">Home</a> · Keyword</div>
      <h1>${entry.keyword}</h1>
      <p class="longform">${pageDescription}</p>
      <div class="meta">
        <span class="pill">${isTag ? "Tag keyword" : "Entry keyword"}</span>
        ${entry.tags.map((t) => `<span class="tag">${t}</span>`).join("")}
      </div>

      <div class="section-title">Instant play · aligned to this keyword</div>
      ${gameComponent(randomGamePool, "Random Game", true)}

      <div class="section-title">Theme navigation</div>
      ${categoryAccordion()}

      <div class="section-title">Hot themes</div>
      <div class="grid">
        ${relatedThemes.slice(0, 4).map(themeCard).join("")}
      </div>

      <div class="section-title">New themes</div>
      <div class="grid">
        ${themes.slice(-3).map(themeCard).join("")}
      </div>

      <div class="section-title">How to use ${entry.keyword} online & printable</div>
      ${generateLongform(entry.keyword, entry.type)}

      <div class="section-title">Related keyword pages</div>
      <div class="grid">
        ${relatedKeywordPages.map(longtailCard).join("")}
      </div>

      <div class="section-title">FAQ</div>
      ${renderFAQ()}
    </div>
  `;
}

function attachAccordionHandlers() {
  document.querySelectorAll(".accordion-header").forEach((header) => {
    header.addEventListener("click", () => {
      const key = header.dataset.acc;
      const content = document.querySelector(`[data-acc-content="${key}"]`);
      content.classList.toggle("open");
    });
  });
}

function attachGameHandlers() {
  document.querySelectorAll("[data-action='regenerate']").forEach((btn) => {
    btn.addEventListener("click", () => {
      const slug = btn.dataset.theme;
      const targetId = btn.dataset.target;
      const target = document.getElementById(targetId);
      const theme = getTheme(slug);
      if (!theme || !target) return;
      const select = target.querySelector(".difficulty-select");
      const difficulty = select ? select.value : theme.difficulty;
      const size = sizeFromDifficulty(difficulty);
      const gridData = wordSearchGrid(theme.words, size, size + 2);
      gameStates.set(targetId, {
        themeSlug: theme.slug,
        gridData,
        found: new Set(),
        start: null,
        preview: [],
        palette: [...brushPalette],
        nextColor: 0,
        wordColors: {},
        previewColor: null,
        difficulty,
        words: theme.words
      });
      const wrap = target.querySelector(".game-grid-wrap");
      if (wrap) {
        wrap.outerHTML = renderGrid(gridData, targetId);
      }
      const wordList = target.querySelector(`[data-word-list="${targetId}"]`);
      if (wordList) {
        wordList.innerHTML = theme.words
          .map(
            (w) =>
              `<span class="word-pill" data-game-id="${targetId}" data-word="${w.toUpperCase()}">${w.toUpperCase()}</span>`
          )
          .join("");
      }
      attachCellHandlers();
      updatePrintLinks();
    });
  });
  document.querySelectorAll("[data-action='hint']").forEach((btn) => {
    btn.addEventListener("click", () => {
      const targetId = btn.dataset.target;
      const state = gameStates.get(targetId);
      if (!state) return;
      const remaining = state.gridData.placements.filter((p) => !state.found.has(p.word));
      if (!remaining.length) return;
      const hintPlacement = randomItem(remaining);
      const color = colorFromWord(state, hintPlacement.word);
      drawStroke(targetId, hintPlacement.positions, color, "overlay-hint overlay-stroke");
      setTimeout(() => clearStrokes(targetId, ".overlay-hint"), 1200);
    });
  });
}

function attachCustomFormHandler() {
  document.querySelectorAll("[data-custom-form]").forEach((form) => {
    const input = form.querySelector("[data-custom-input]");
    const diffSelect = form.querySelector("[data-custom-difficulty]");
    const targetSel = form.dataset.customTarget;
    const target = targetSel ? document.querySelector(targetSel) : document.querySelector(".hero #home-game");
    if (!input || !target) return;
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const words = parseCustomWords(input.value);
      if (words.length < 3) {
        input.focus();
        return;
      }
      const theme = buildCustomTheme(words);
      const difficulty = diffSelect ? diffSelect.value : theme.difficulty;
      theme.difficulty = difficulty;
      target.innerHTML = gameComponent([theme], "Custom Game", true, difficulty);
      attachCellHandlers();
      attachGameHandlers();
      attachDifficultyHandlers();
      updatePrintLinks();
    });
  });
}

function nextBrushColor(state) {
  const color = state.palette[state.nextColor % state.palette.length];
  state.nextColor += 1;
  return color;
}

function colorFromWord(state, word) {
  if (state.wordColors[word]) return state.wordColors[word];
  const color = nextBrushColor(state);
  state.wordColors[word] = color;
  return color;
}

function parseCustomWords(input) {
  if (!input) return [];
  return input
    .split(/[\s,;]+/)
    .map((w) => w.trim())
    .filter(Boolean)
    .map((w) => w.toLowerCase());
}

function buildCustomTheme(words) {
  const unique = Array.from(new Set(words)).slice(0, 18);
  return {
    slug: `custom-${Date.now()}`,
    name: "Custom List",
    difficulty: unique.length > 12 ? "medium" : "easy",
    tags: ["custom"],
    words: unique,
    summary: "Your own word list in one printable grid.",
    category: "Featured Themes",
    popularity: 100
  };
}

function sizeFromDifficulty(diff) {
  if (diff === "large-grid") return 16;
  if (diff === "difficult") return 14;
  if (diff === "medium") return 12;
  return 10;
}

function updatePrintLinks() {
  const url = location.href;
  document.querySelectorAll("[data-print-link]").forEach((el) => {
    el.textContent = url;
  });
}

function cellCenter(gameId, r, c) {
  const grid = document.querySelector(`.game-grid[data-game-id="${gameId}"]`);
  const cell = grid?.querySelector(`.game-cell[data-r="${r}"][data-c="${c}"]`);
  const layer = document.getElementById(`overlay-${gameId}`);
  if (!grid || !cell || !layer) return null;
  const base = layer.getBoundingClientRect();
  const rect = cell.getBoundingClientRect();
  return {
    x: rect.left - base.left + rect.width / 2,
    y: rect.top - base.top + rect.height / 2,
    size: rect.width
  };
}

function strokeStyle(from, to) {
  const dx = to.x - from.x;
  const dy = to.y - from.y;
  const distance = Math.sqrt(dx * dx + dy * dy);
  const thickness = Math.max(from.size * 0.78, 18);
  const width = distance + from.size * 0.6;
  const angle = Math.atan2(dy, dx) * (180 / Math.PI);
  const midX = (from.x + to.x) / 2;
  const midY = (from.y + to.y) / 2;
  return {
    width,
    height: thickness,
    left: midX - width / 2,
    top: midY - thickness / 2,
    angle
  };
}

function drawStroke(gameId, positions, color, className) {
  if (!positions.length) return;
  const start = positions[0];
  const end = positions[positions.length - 1];
  const from = cellCenter(gameId, start[0], start[1]);
  const to = cellCenter(gameId, end[0], end[1]);
  const layer = document.getElementById(`overlay-${gameId}`);
  if (!from || !to || !layer) return;
  const style = strokeStyle(from, to);
  const div = document.createElement("div");
  div.className = `overlay-stroke ${className}`;
  div.style.width = `${style.width}px`;
  div.style.height = `${style.height}px`;
  div.style.left = `${style.left}px`;
  div.style.top = `${style.top}px`;
  div.style.transform = `rotate(${style.angle}deg)`;
  div.style.setProperty("--brush-color", color);
  if (className.includes("preview")) {
    layer.querySelectorAll(".overlay-preview").forEach((el) => el.remove());
  }
  layer.appendChild(div);
}

function clearStrokes(gameId, selector = ".overlay-stroke") {
  document.querySelectorAll(`#overlay-${gameId} ${selector}`).forEach((el) => el.remove());
}

function coordsKey(positions) {
  return positions.map(([r, c]) => `${r},${c}`).join("|");
}

function computeLine(start, end) {
  const dr = Math.sign(end.r - start.r);
  const dc = Math.sign(end.c - start.c);
  if (dr !== 0 && dc !== 0 && Math.abs(end.r - start.r) !== Math.abs(end.c - start.c)) return null;
  if (dr === 0 && dc === 0) return null;
  const positions = [];
  let r = start.r;
  let c = start.c;
  positions.push([r, c]);
  while (r !== end.r || c !== end.c) {
    r += dr;
    c += dc;
    positions.push([r, c]);
  }
  return positions;
}

function markFound(gameId, positions, word) {
  const container = document.getElementById(gameId);
  if (!container) return;
  positions.forEach(([r, c]) => {
    const cell = container.querySelector(`.game-cell[data-r="${r}"][data-c="${c}"]`);
    if (cell) {
      cell.classList.add("found");
      cell.classList.remove("selected");
    }
  });
  const pill = container.querySelector(`.word-pill[data-word="${word}"]`);
  if (pill) pill.classList.add("found");
}

function clearSelections(gameId) {
  const container = document.getElementById(gameId);
  if (!container) return;
  container.querySelectorAll(".game-cell.selected").forEach((cell) => cell.classList.remove("selected"));
  container.querySelectorAll(".game-cell.preview").forEach((cell) => cell.classList.remove("preview"));
  clearStrokes(gameId, ".overlay-preview");
}

function setPreview(gameId, positions, color) {
  clearStrokes(gameId, ".overlay-preview");
  drawStroke(gameId, positions, color, "overlay-preview overlay-stroke");
}

function markFound(gameId, positions, word, color) {
  drawStroke(gameId, positions, color, "overlay-found overlay-stroke");
  const container = document.getElementById(gameId);
  if (!container) return;
  const pill = container.querySelector(`.word-pill[data-word="${word}"]`);
  if (pill) {
    if (color) pill.style.setProperty("--brush-color", color);
    pill.classList.add("found");
  }
}

function finishSelection(gameId, end) {
  const state = gameStates.get(gameId);
  if (!state || !state.start) return;
  const positions = computeLine(state.start, end);
  const startCell = document
    .getElementById(gameId)
    ?.querySelector(`.game-cell[data-r="${state.start.r}"][data-c="${state.start.c}"]`);
  state.start = null;
  setPreview(gameId, []);
  if (!positions) {
    clearSelections(gameId);
    return;
  }
  const forward = coordsKey(positions);
  const backward = coordsKey([...positions].reverse());
  const match = state.gridData.placements.find(
    (p) => coordsKey(p.positions) === forward || coordsKey(p.positions) === backward
  );
  if (match && !state.found.has(match.word)) {
    const color = state.previewColor || nextBrushColor(state);
    state.found.add(match.word);
    state.wordColors[match.word] = color;
    markFound(gameId, match.positions, match.word, color);
    state.previewColor = null;
  } else {
    positions.forEach(([row, col]) => {
      const missCell = document.getElementById(gameId)?.querySelector(`.game-cell[data-r="${row}"][data-c="${col}"]`);
      if (missCell) missCell.classList.add("selected");
    });
    setTimeout(() => clearSelections(gameId), 300);
    if (startCell) startCell.classList.remove("selected");
    state.previewColor = null;
  }
}

function attachCellHandlers() {
  document.querySelectorAll(".game-cell").forEach((cell) => {
    cell.onpointerdown = (e) => {
      e.preventDefault();
      const gameId = cell.dataset.gameId;
      const state = gameStates.get(gameId);
      if (!state) return;
      const r = parseInt(cell.dataset.r, 10);
      const c = parseInt(cell.dataset.c, 10);
      state.start = { r, c };
      clearSelections(gameId);
      state.previewColor = nextBrushColor(state);
      clearStrokes(gameId, ".overlay-preview");
      cell.classList.add("selected");
    };
    cell.onpointerleave = () => {
      // avoid preview jitter when leaving grid rapidly
    };
    cell.onpointerenter = () => {
      const gameId = cell.dataset.gameId;
      const state = gameStates.get(gameId);
      if (!state || !state.start) return;
      const r = parseInt(cell.dataset.r, 10);
      const c = parseInt(cell.dataset.c, 10);
      const positions = computeLine(state.start, { r, c });
      if (positions) setPreview(gameId, positions, state.previewColor);
    };
    cell.onpointerup = () => {
      const gameId = cell.dataset.gameId;
      const state = gameStates.get(gameId);
      if (!state || !state.start) return;
      const r = parseInt(cell.dataset.r, 10);
      const c = parseInt(cell.dataset.c, 10);
      finishSelection(gameId, { r, c });
    };
  });
  document.onpointerup = () => {
    gameStates.forEach((state, gameId) => {
      if (state.start) {
        clearSelections(gameId);
        state.start = null;
        setPreview(gameId, [], null);
        state.previewColor = null;
      }
    });
  };
}

function attachDifficultyHandlers() {
  document.querySelectorAll(".difficulty-select").forEach((select) => {
    select.onchange = () => {
      const gameId = select.dataset.gameId;
      const state = gameStates.get(gameId);
      if (!state) return;
      state.difficulty = select.value;
      const theme = getTheme(state.themeSlug) || { words: state.words, slug: state.themeSlug, tags: ["custom"] };
      const size = sizeFromDifficulty(state.difficulty);
      const gridData = wordSearchGrid(theme.words, size, size + 2);
      state.gridData = gridData;
      state.found = new Set();
      state.start = null;
      state.preview = [];
      state.wordColors = {};
      state.previewColor = null;
      const wrap = document.getElementById(gameId)?.querySelector(".game-grid-wrap");
      if (wrap) {
        wrap.outerHTML = renderGrid(gridData, gameId);
      }
      const wordList = document.getElementById(gameId)?.querySelector(`[data-word-list="${gameId}"]`);
      if (wordList) {
        wordList.innerHTML = theme.words
          .map((w) => `<span class="word-pill" data-game-id="${gameId}" data-word="${w.toUpperCase()}">${w.toUpperCase()}</span>`)
          .join("");
      }
      attachCellHandlers();
      clearStrokes(gameId, ".overlay-found");
      clearStrokes(gameId, ".overlay-preview");
    };
  });
}

function populateHomeGame() {
  const slot = document.getElementById("home-game");
  if (!slot) return;
  if (!slot.dataset.filled) {
    slot.innerHTML = gameComponent(themes, "Random Game", true);
    slot.dataset.filled = "true";
  }
}

function setRandomPlayLink() {
  const links = document.querySelectorAll("[data-random-theme]");
  if (!links.length) return;
  links.forEach((link) => {
    const randomThemeSlug = randomItem(themes).slug;
    link.setAttribute("href", `#/${routes.theme}/${randomThemeSlug}`);
  });
}

function showHome() {
  const route = document.getElementById("route-container");
  const home = document.getElementById("home-page");
  document.querySelectorAll(".longtail-page").forEach((p) => (p.style.display = "none"));
  if (route) {
    route.style.display = "none";
    route.innerHTML = "";
  }
  if (home) home.style.display = "block";
}

function render() {
  const hash = location.hash.replace("#", "");
  const parts = hash.split("/").filter(Boolean);

  if (parts.length === 0) {
    setPageMeta(
      "Word Search Printables | Online Play & PDF",
      "Play Word Search Printables online, choose difficulty, and print clean PDFs for classrooms, parents, and puzzle fans. Create custom word lists instantly."
    );
    showHome();
    populateHomeGame();
    setRandomPlayLink();
    attachAccordionHandlers();
    attachGameHandlers();
    attachCellHandlers();
    attachDifficultyHandlers();
    attachCustomFormHandler();
    updatePrintLinks();
    return;
  } else if (parts[0] === routes.theme && parts[1]) {
    const route = document.getElementById("route-container");
    const home = document.getElementById("home-page");
    document.querySelectorAll(".longtail-page").forEach((p) => (p.style.display = "none"));
    if (home) home.style.display = "none";
    if (route) {
      route.style.display = "block";
      route.innerHTML = renderThemePage(parts[1]);
    } else {
      app.innerHTML = renderThemePage(parts[1]);
    }
  } else if (parts[0] === routes.longtail && parts[1]) {
    const route = document.getElementById("route-container");
    const home = document.getElementById("home-page");
    if (home) home.style.display = "none";
    if (route) {
      route.style.display = "block";
      route.innerHTML = renderLongtailPage(parts[1]);
    } else {
      app.innerHTML = renderLongtailPage(parts[1]);
    }
  } else if (parts[0] === routes.themesList) {
    const route = document.getElementById("route-container");
    const home = document.getElementById("home-page");
    document.querySelectorAll(".longtail-page").forEach((p) => (p.style.display = "none"));
    if (home) home.style.display = "none";
    if (route) {
      route.style.display = "block";
      route.innerHTML = renderThemesList();
    } else {
      app.innerHTML = renderThemesList();
    }
  } else {
    app.innerHTML = `<div class="shell"><h2>Page not found</h2></div>`;
  }
  attachAccordionHandlers();
  attachGameHandlers();
  attachCellHandlers();
  attachDifficultyHandlers();
  attachCustomFormHandler();
  updatePrintLinks();
  document.querySelectorAll(".shell").forEach((shell) => {
    if (shell.querySelector(".game-shell")) shell.classList.add("printable");
    else shell.classList.remove("printable");
  });
}

window.addEventListener("hashchange", render);
window.addEventListener("load", () => {
  if (initStandaloneLongtail()) return;
  render();
  // Fallback to ensure home game mounts
  setTimeout(() => {
    if (!location.hash || location.hash === "#/") {
      populateHomeGame();
      attachGameHandlers();
      attachCellHandlers();
      attachDifficultyHandlers();
    }
  }, 50);
});

function initStandaloneLongtail() {
  const container = document.querySelector("[data-standalone-longtail]");
  if (!container) return false;
  const slug = container.dataset.standaloneLongtail;
  const entry = getLongtail(slug);
  if (!entry) return false;
  const isTag = entry.type === "tag";
  const pool = isTag ? relatedThemesByTags(entry.tags) : themes;
  const slot = document.querySelector(`[data-longtail-game="${slug}"]`);
  if (slot) {
    slot.innerHTML = gameComponent(pool, "Random Game", true);
  }
  setRandomPlayLink();
  attachGameHandlers();
  attachCellHandlers();
  attachDifficultyHandlers();
  attachCustomFormHandler();
  updatePrintLinks();
  document.querySelectorAll(".shell").forEach((shell) => {
    if (shell.querySelector(".game-shell")) shell.classList.add("printable");
    else shell.classList.remove("printable");
  });
  return true;
}

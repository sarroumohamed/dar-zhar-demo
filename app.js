const copy = {
  fr: {
    demo: "MENU DE DÉMONSTRATION · CAFÉ FICTIF · PRIX INDICATIFS",
    languageSwitch: "Choisir la langue", categoryLabel: "Catégories du menu", heroImageAlt: "Table de café moderne avec cappuccino, thé, croissant et pancakes", navMenu: "Le menu", heroEyebrow: "Dar Zhar · Café & Kitchen", heroTitle: "Une pause qui a\nle goût du Maroc.",
    heroDescription: "Café de caractère, recettes marocaines et classiques du resto. Choisissez votre envie et découvrez chaque plat en détail.",
    heroCta: "Explorer le menu", heroMetaTitle: "Frais, simple, généreux", heroMetaCopy: "Préparé avec soin, servi avec le sourire.",
    artCaption: "un petit goût de chez nous", artNote: "fait avec amour",
    menuEyebrow: "Le bon choix, à tout moment", menuTitle: "Notre menu", menuIntro: "Les favoris du café et du restaurant, réunis dans une carte simple à parcourir.",
    all: "Tout", categories: { breakfast: "Petit-déjeuner", coffee: "Café & thé", drinks: "Boissons", starters: "Entrées", pizza: "Pizzas", burgers: "Burgers", mains: "Plats", desserts: "Desserts" },
    search: "Rechercher un plat…", results: n => `${n} choix à découvrir`, noResults: "Aucun plat trouvé. Essayez un autre mot.",
    viewDetails: "Détails du plat", ingredients: "Ingrédients", allergens: "Allergènes",
    footer: "Projet de démonstration · Dar Zhar Café & Kitchen", backTop: "Retour en haut", close: "Fermer", currency: "MAD"
  },
  ar: {
    demo: "موني تجريبي · كافي خيالي · الأثمنة للتوضيح",
    languageSwitch: "اختار اللغة", categoryLabel: "أقسام الموني", heroImageAlt: "مائدة في كافي عصري عليها كابتشينو وأتاي وكرواصة وبانكيك", navMenu: "الموني", heroEyebrow: "دار زهر · كافي ومطبخ", heroTitle: "استراحة بنكهة\nمغربية.",
    heroDescription: "قهوة بنينة، وصفات مغربية وأطباق المطعم اللي كنبغيو. اختار شنو جاك فخاطرك وشوف تفاصيل كل طبق.",
    heroCta: "اكتشف الموني", heroMetaTitle: "طري، بسيط، عامر بالنكهة", heroMetaCopy: "محضر بعناية، ومقدم بابتسامة.",
    artCaption: "شوية من نكهة الدار", artNote: "محضر بالمحبة",
    menuEyebrow: "اختيار زوين، فوقت ما بغيتي", menuTitle: "الموني ديالنا", menuIntro: "أشهر اختيارات الكافي والمطعم، مجموعين فموني ساهل تتصفح.",
    all: "كاملين", categories: { breakfast: "الفطور", coffee: "القهوة وأتاي", drinks: "مشروبات", starters: "مقبلات", pizza: "بيتزا", burgers: "بورغر", mains: "أطباق", desserts: "حلويات" },
    search: "قلب على شي طبق…", results: n => `${n} اختيار`, noResults: "ما لقينا حتى طبق. جرب كلمة أخرى.",
    viewDetails: "تفاصيل الطبق", ingredients: "المكونات", allergens: "مسببات الحساسية",
    footer: "مشروع تجريبي · Dar Zhar Café & Kitchen", backTop: "طلع للفوق", close: "سد", currency: "درهم"
  },
  en: {
    demo: "DEMO MENU · FICTIONAL CAFÉ · SAMPLE PRICES",
    languageSwitch: "Choose language", categoryLabel: "Menu categories", heroImageAlt: "Modern café table with cappuccino, tea, croissant and pancakes", navMenu: "The menu", heroEyebrow: "Dar Zhar · Café & Kitchen", heroTitle: "A little pause with\na Moroccan soul.",
    heroDescription: "Characterful coffee, Moroccan recipes and restaurant favorites. Pick what you're craving and open every dish for the details.",
    heroCta: "Explore the menu", heroMetaTitle: "Fresh, simple, generous", heroMetaCopy: "Made with care, served with a smile.",
    artCaption: "a little taste of home", artNote: "made with love",
    menuEyebrow: "A good choice, any time", menuTitle: "Our menu", menuIntro: "Cafe and restaurant favorites, gathered in a menu that's easy to browse.",
    all: "Everything", categories: { breakfast: "Breakfast", coffee: "Coffee & tea", drinks: "Drinks", starters: "Starters", pizza: "Pizza", burgers: "Burgers", mains: "Mains", desserts: "Desserts" },
    search: "Search the menu…", results: n => `${n} items to explore`, noResults: "No dishes found. Try another search.",
    viewDetails: "Dish details", ingredients: "Ingredients", allergens: "Allergens",
    footer: "Demo project · Dar Zhar Café & Kitchen", backTop: "Back to top", close: "Close", currency: "MAD"
  }
};

const photos = {
  msemen: "msemen", ftour: "beldi-breakfast", omelette: "khlii-omelette", espresso: "espresso", noir: "black-coffee", cappuccino: "cappuccino", latte: "latte", atay: "mint-tea", orange: "orange-juice",
  avocado: "avocado-smoothie", citronnade: "lemonade", harira: "harira", salade: "caesar-salad", margarita: "margherita-pizza", "poulet-pizza": "chicken-mushroom-pizza", "quatre-fromages": "four-cheese-pizza", vegetarienne: "veggie-pizza", millefeuille: "mille-feuille",
  "burger-classic": "classic-burger", "burger-cheese": "smash-cheeseburger", "burger-chicken": "crispy-chicken-burger", "tacos-poulet": "chicken-tacos", "tacos-mixte": "mixed-tacos", pasta: "creamy-chicken-pasta", bolognese: "bolognese", cheesecake: "cheesecake", brownie: "brownie",
  croissant: "croissant", pancakes: "pancakes", "french-toast": "french-toast", "hot-chocolate": "hot-chocolate", "iced-latte": "iced-latte", "strawberry-smoothie": "strawberry-smoothie", fries: "fries", "club-sandwich": "club-sandwich", tiramisu: "tiramisu"
};

let language = "fr";
let activeCategory = "all";
let searchTerm = "";
const menu = window.DAR_ZHAR_MENU || [];
const $ = id => document.getElementById(id);

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, char => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]);
}

function priceLabel(amount) {
  const locale = language === "ar" ? "ar-MA" : language === "fr" ? "fr-MA" : "en-MA";
  return `${new Intl.NumberFormat(locale, { maximumFractionDigits: 0 }).format(amount)} ${copy[language].currency}`;
}

function photoStyle(id) {
  const photo = photos[id] || "msemen";
  return `assets/dishes/${photo}.jpg`;
}

function normalizeSearch(value) {
  return String(value).normalize("NFD").replace(/[\u0300-\u036f\u064B-\u065F\u0670\u06D6-\u06ED]/g, "")
    .replace(/[أإآ]/g, "ا").replace(/ى/g, "ي").replace(/ة/g, "ه").toLocaleLowerCase();
}

function setText(id, value) { $(id).textContent = value; }

function renderCopy() {
  const t = copy[language];
  document.documentElement.lang = language === "ar" ? "ar-MA" : language;
  document.documentElement.dir = language === "ar" ? "rtl" : "ltr";
  document.title = language === "ar" ? "دار زهر — كافي ومطبخ" : "Dar Zhar — Café & Kitchen";
  document.querySelector('meta[name="description"]').content = t.menuIntro;
  document.querySelector('meta[property="og:title"]').content = document.title;
  document.querySelector('meta[property="og:description"]').content = t.menuIntro;
  setText("demo-note", t.demo); setText("nav-menu", t.navMenu);
  setText("hero-eyebrow", t.heroEyebrow); setText("hero-title", t.heroTitle); setText("hero-description", t.heroDescription);
  setText("hero-cta", t.heroCta); setText("hero-meta-title", t.heroMetaTitle); setText("hero-meta-copy", t.heroMetaCopy);
  setText("hero-art-caption", t.artCaption); setText("art-note", t.artNote);
  $("hero-photo").alt = t.heroImageAlt;
  setText("menu-eyebrow", t.menuEyebrow); setText("menu-title", t.menuTitle); setText("menu-intro", t.menuIntro);
  setText("footer-note", t.footer); setText("back-top", t.backTop);
  document.querySelector(".language-switch").setAttribute("aria-label", t.languageSwitch);
  $("categories").setAttribute("aria-label", t.categoryLabel);
  $("menu-search").placeholder = t.search;
  $("menu-search").setAttribute("aria-label", t.search);
  $("dialog-close").setAttribute("aria-label", t.close);
  document.querySelectorAll("[data-language]").forEach(button => button.setAttribute("aria-pressed", String(button.dataset.language === language)));
  renderCategories();
  renderMenu();
}

function renderCategories() {
  const t = copy[language];
  const categories = ["all", ...Object.keys(t.categories)];
  $("categories").innerHTML = categories.map(category => {
    const label = category === "all" ? t.all : t.categories[category];
    return `<button class="category-button${activeCategory === category ? " is-active" : ""}" type="button" data-category="${category}" aria-pressed="${activeCategory === category}">${escapeHTML(label)}</button>`;
  }).join("");
  $("categories").querySelectorAll("button").forEach(button => button.addEventListener("click", () => {
    activeCategory = button.dataset.category;
    renderCategories(); renderMenu();
  }));
}

function visibleItems() {
  const query = normalizeSearch(searchTerm.trim());
  return menu.filter(item => {
    const matchCategory = activeCategory === "all" || item.category === activeCategory;
    const localized = item[language];
    const matchQuery = !query || [localized.name, localized.description, localized.ingredients, localized.allergens]
      .some(value => normalizeSearch(value).includes(query));
    return matchCategory && matchQuery;
  });
}

function renderMenu() {
  const t = copy[language];
  const items = visibleItems();
  setText("result-count", t.results(items.length));
  $("empty-state").hidden = items.length !== 0;
  setText("empty-state", t.noResults);
  $("menu-grid").innerHTML = items.map((item, index) => {
    const dish = item[language];
    return `<button class="dish-card" type="button" data-dish="${item.id}" style="--card-index:${index}">
      <span class="dish-art"><img src="${photoStyle(item.id)}" alt="" loading="lazy" decoding="async" /><span class="dish-art-tag">${escapeHTML(t.categories[item.category])}</span></span>
      <span class="dish-card-body"><span class="dish-topline"><span class="dish-name">${escapeHTML(dish.name)}</span><span class="dish-price">${escapeHTML(priceLabel(item.price))}</span></span>
      <span class="dish-description">${escapeHTML(dish.description)}</span><span class="dish-link">${escapeHTML(t.viewDetails)} <span aria-hidden="true">↗</span></span></span>
    </button>`;
  }).join("");
  $("menu-grid").querySelectorAll("[data-dish]").forEach(button => button.addEventListener("click", () => openDish(button.dataset.dish)));
}

function openDish(id) {
  const item = menu.find(dish => dish.id === id);
  if (!item) return;
  const t = copy[language];
  const dish = item[language];
  const chips = value => value.split(/[،,]/).map(part => part.trim()).filter(Boolean).map(part => `<span class="detail-chip">${escapeHTML(part)}</span>`).join("");
  $("dialog-content").innerHTML = `<div class="dialog-art"><img src="${photoStyle(item.id)}" alt="${escapeHTML(dish.name)}" decoding="async" /><span class="dish-art-tag">${escapeHTML(t.categories[item.category])}</span></div>
    <div class="dialog-copy"><div class="dialog-heading"><div><span class="dialog-category">${escapeHTML(t.categories[item.category])}</span><h2 id="dialog-title">${escapeHTML(dish.name)}</h2></div><strong class="dialog-price">${escapeHTML(priceLabel(item.price))}</strong></div>
      <p class="dialog-description">${escapeHTML(dish.description)}</p>
      <div class="detail-grid"><section class="detail-panel"><div class="detail-panel-head"><span aria-hidden="true">✦</span><h3>${escapeHTML(t.ingredients)}</h3></div><div class="detail-chips">${chips(dish.ingredients)}</div></section>
      <section class="detail-panel"><div class="detail-panel-head"><span aria-hidden="true">ⓘ</span><h3>${escapeHTML(t.allergens)}</h3></div><div class="detail-chips allergen-chips">${chips(dish.allergens)}</div></section></div></div>`;
  $("dish-dialog").showModal();
}

document.querySelectorAll("[data-language]").forEach(button => button.addEventListener("click", () => {
  language = button.dataset.language;
  renderCopy();
}));
$("menu-search").addEventListener("input", event => { searchTerm = event.target.value; renderMenu(); });
$("dialog-close").addEventListener("click", () => $("dish-dialog").close());
$("dish-dialog").addEventListener("click", event => {
  const bounds = $("dish-dialog").getBoundingClientRect();
  if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) $("dish-dialog").close();
});
renderCopy();

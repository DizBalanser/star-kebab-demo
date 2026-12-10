"use strict";

const restaurant = {
  phone: "+36 70 390 7626",
  directions: "https://www.google.com/maps/dir/?api=1&destination=47.509586%2C19.0568411",
  whatsapp: null,
  foodora: "https://www.foodora.hu/restaurant/cdei/star-kebab-terez-62",
  place: "https://www.google.com/maps?cid=11453499582658928041",
  reviews: "https://www.google.com/maps/place/Star+Kebab+T%C3%B6r%C3%B6k+%C3%89tterem/@47.509586,19.0568411,17z/data=!4m8!3m7!1s0x4741dc0d3fbd580b:0x9ef3012feb785da9!8m2!3d47.509586!4d19.0568411!9m1!1b1!16s%2Fg%2F1tjdvpg4",
  reviewSnapshot: { date: "2026-11-23", score: 4.0, totalCount: 5184 },
};

const copy = {
  hu: {
    demoBadge: "DEMO PREVIEW · Star Kebab Nyugati",
    skip: "Ugrás a tartalomhoz",
    menu: "Étlap",
    delivery: "Rendelés",
    reserve: "Asztalfoglalás",
    reviews: "Vélemények",
    location: "Elérhetőség",
    orderNow: "Rendelés most",
    eyebrowHero: "BUDAPEST · NYUGATI · 09:00–05:00",
    tagline: "Friss török grillek, dürümök és tálak a Nyugatinál — majdnem hajnalig.",
    badgeHalal: "100% Halal Grill",
    badgeLate: "Nyitva 05:00-ig",
    badgeWalk: "2 perc a Nyugatitól",
    quickOrderLabel: "Azonnali házhozszállítás:",
    reviewsSummaryShort: "5 184 Google-vélemény",
    openNow: "Nyitva · 05:00-ig",
    closedNow: "Nyitás: 09:00",
    directions: "Útvonal",
    imageAlt: "Török grillezett ételek és lepények egy asztalon",
    facade: "Bejárat a Teréz körúton",
    facadeAlt: "A Star Kebab Grill bejárata a Teréz körúton",
    interior: "Vendégtér",
    interiorAlt: "A nyugati Star Kebab étterem vendégtere",
    menuEyebrow: "FRISSEN A GRILLRŐL",
    menuIntro: "Válogatás a Nyugati étlapról — válassz ételt és rendelj egy kattintással.",
    fullMenu: "Teljes étlap és élő árak a Wolton →",
    searchMenu: "Keresés az étlapon",
    searchPlaceholder: "Pl. adana, gyros, baklava...",
    noDishes: "Nincs találat. Próbálj másik keresést vagy kategóriát.",
    resultCount: (count) => count + " találat",
    cardOrderBtn: "Rendelés (Wolt / foodora) →",
    selectedDishPrefix: "Kiválasztott étel: ",
    deliveryEyebrow: "GYORS RENDELÉS · 09:00–05:00",
    deliveryTitle: "Rendelj házhoz vagy elvitelre",
    deliveryIntro: "Egy koppintás — azonnal megnyílik a Star Kebab Nyugati a Wolton vagy a foodorán, élő árakkal és gyors kiszállítással.",
    woltOrder: "Rendelés Wolton",
    foodoraOrder: "Rendelés foodorán",
    pickupCall: "Hívás elvitelhez",
    reserveEyebrow: "ASZTALFOGLALÁS",
    reserveIntro: "Készíts gyors foglalási üzenetet, vagy érdeklődj telefonon nagyobb társaság esetén.",
    call: "Étterem hívása",
    date: "Dátum",
    time: "Időpont",
    guests: "Vendégek",
    availability: "Az asztal elérhetőségét az étterem tudja megerősíteni.",
    prepare: "Kérés előkészítése",
    prepared: "Demó · A kérés szövege elkészült.",
    requestLabel: "Foglalási kérés",
    copyRequest: "Kérés másolása",
    whatsapp: "Megnyitás WhatsAppban",
    reviewsEyebrow: "VENDÉGEINK MONDTÁK",
    readReviews: "Összes vélemény a Google Térképen",
    reviewCount: (count) => count + " Google-vélemény",
    reviewDate: (date) => "Adatok ellenőrizve: " + date,
    reviewQuote: "„Mindig friss, fűszeres és bőséges adag — késő este a Nyugatinál verhetetlen.”",
    secondReviewQuote: "„Gyors kiszolgálás, igazi török ízek és még hajnali 3-kor is forró, friss dürümöt kapsz.”",
    thirdReviewQuote: "„Kedves csapat és nagy adagok — az İskender és az Adana dürüm különösen top.”",
    reviewExcerpt: "Google-vélemény · 5/5",
    visit: "Hol találsz minket?",
    hours: "Nyitvatartás",
    schedule: "Mindennap 09:00–05:00 (másnap)",
    checkHours: "Aktuális nyitvatartás a Google Térképen",
    copyAddress: "Cím másolása",
    demo: "Bemutató weboldal · Star Kebab Nyugati",
    copied: "Másolva.",
    selectText: "A kijelölt szöveg kézzel is másolható.",
    dateMissing: "Válassz dátumot.",
    timeMissing: "Adj meg egy időpontot.",
    past: "Válassz egy jövőbeli időpontot.",
    filters: ["Összes", "Dürüm és szendvics", "Tálak", "Leves és desszert"],
    tags: { popular: "Népszerű", grill: "Grill", veg: "Vega" },
    dockMenu: "Étlap",
    dockOrder: "Rendelés",
    dockMap: "Útvonal",
    dockCall: "Hívás",
    modalEyebrow: "GYORS RENDELÉS",
    modalTitle: "Válassz rendelési módot",
    modalSubtitle: "Válaszd ki a kedvenc platformod — közvetlenül a Star Kebab Nyugati oldalára viszünk.",
    message: (date, time, guests) => `Üdvözlöm! Szeretnék érdeklődni asztalfoglalásról a nyugati Star Kebabban. Dátum: ${date}, időpont: ${time}, létszám: ${guests} fő. Köszönöm!`,
  },
  en: {
    demoBadge: "DEMO PREVIEW · Star Kebab Nyugati",
    skip: "Skip to content",
    menu: "Menu",
    delivery: "Order",
    reserve: "Reserve",
    reviews: "Reviews",
    location: "Find us",
    orderNow: "Order now",
    eyebrowHero: "BUDAPEST · NYUGATI · 09:00–05:00",
    tagline: "Fresh Turkish charcoal grills, dürüms & plates by Nyugati — open until 05:00.",
    badgeHalal: "100% Halal Grill",
    badgeLate: "Open until 05:00",
    badgeWalk: "2 min from Nyugati",
    quickOrderLabel: "Instant delivery:",
    reviewsSummaryShort: "5,184 Google reviews",
    openNow: "Open now · until 05:00",
    closedNow: "Opens at 09:00",
    directions: "Directions",
    imageAlt: "A table of Turkish grilled dishes and flatbreads",
    facade: "Entrance on Teréz körút",
    facadeAlt: "Star Kebab Grill entrance on Teréz körút",
    interior: "Dining room",
    interiorAlt: "The dining room at Star Kebab Nyugati",
    menuEyebrow: "FRESH OFF THE GRILL",
    menuIntro: "Handpicked favorites from Nyugati — pick any dish and order in one tap.",
    fullMenu: "Full menu & live prices on Wolt →",
    searchMenu: "Search the menu",
    searchPlaceholder: "e.g. adana, gyros, baklava...",
    noDishes: "No dishes found. Try another search or category.",
    resultCount: (count) => count + (count === 1 ? " dish found" : " dishes found"),
    cardOrderBtn: "Order (Wolt / foodora) →",
    selectedDishPrefix: "Selected dish: ",
    deliveryEyebrow: "FAST ORDERING · 09:00–05:00",
    deliveryTitle: "Order delivery or fast pickup",
    deliveryIntro: "One tap takes you straight to Star Kebab Nyugati on Wolt or foodora with live prices and fast courier delivery.",
    woltOrder: "Order on Wolt",
    foodoraOrder: "Order on foodora",
    pickupCall: "Call for pickup",
    reserveEyebrow: "TABLE REQUEST",
    reserveIntro: "Prepare a quick table request or call the restaurant directly for groups.",
    call: "Call restaurant",
    date: "Date",
    time: "Time",
    guests: "Guests",
    availability: "The restaurant can confirm table availability.",
    prepare: "Prepare request",
    prepared: "Demo · Your request text is ready.",
    requestLabel: "Table request",
    copyRequest: "Copy request",
    whatsapp: "Open in WhatsApp",
    reviewsEyebrow: "GUEST HIGHLIGHTS",
    readReviews: "See all reviews on Google Maps",
    reviewCount: (count) => count + " Google reviews",
    reviewDate: (date) => "Checked on " + date,
    reviewQuote: "“Always fresh, flavorful and generous portions — unbeatable near Nyugati late at night.”",
    secondReviewQuote: "“Fast service, authentic Turkish taste, and you get hot fresh dürüm even at 3 AM.”",
    thirdReviewQuote: "“Clean spot and friendly staff — the İskender kebab and Adana dürüm are top notch.”",
    reviewExcerpt: "Google review · 5/5",
    visit: "Find us",
    hours: "Hours",
    schedule: "Daily 09:00–05:00 (next morning)",
    checkHours: "Check current hours on Google Maps",
    copyAddress: "Copy address",
    demo: "Demo website · Star Kebab Nyugati",
    copied: "Copied.",
    selectText: "You can copy the selected text manually.",
    dateMissing: "Choose a date.",
    timeMissing: "Enter a time.",
    past: "Choose a future time.",
    filters: ["All", "Wraps & Sandwiches", "Plates", "Soup & Dessert"],
    tags: { popular: "Popular", grill: "Grill", veg: "Veg" },
    dockMenu: "Menu",
    dockOrder: "Order",
    dockMap: "Map",
    dockCall: "Call",
    modalEyebrow: "FAST ORDERING",
    modalTitle: "Choose how to order",
    modalSubtitle: "Pick your preferred platform — we'll take you straight to Star Kebab Nyugati.",
    message: (date, time, guests) => `Hello! I'd like to ask about booking a table at Star Kebab Nyugati on ${date} at ${time} for ${guests}. Thank you!`,
  },
  tr: {
    demoBadge: "DEMO ÖNİZLEME · Star Kebab Nyugati",
    skip: "İçeriğe geç",
    menu: "Menü",
    delivery: "Sipariş",
    reserve: "Rezervasyon",
    reviews: "Yorumlar",
    location: "Konum",
    orderNow: "Hemen Sipariş Ver",
    eyebrowHero: "BUDAPEŞTE · NYUGATI · 09:00–05:00",
    tagline: "Nyugati'de taze Türk ızgara çeşitleri, dürüm ve porsiyonlar — sabaha kadar açık.",
    badgeHalal: "%100 Helal Izgara",
    badgeLate: "05:00'e kadar açık",
    badgeWalk: "Nyugati'ye 2 dk",
    quickOrderLabel: "Anında paket sipariş:",
    reviewsSummaryShort: "5.184 Google yorumu",
    openNow: "Şu an açık · 05:00'e kadar",
    closedNow: "Açılış: 09:00",
    directions: "Yol Tarifi",
    imageAlt: "Türk ızgara yemekleri ve pidelerle dolu masa",
    facade: "Teréz körút girişi",
    facadeAlt: "Star Kebab Grill Teréz körút girişi",
    interior: "Restoran içi",
    interiorAlt: "Star Kebab Nyugati yemek salonu",
    menuEyebrow: "IZGARADAN TAZE",
    menuIntro: "Nyugati menümüzden seçmeler — dilediğin lezzeti tek tıkla sipariş et.",
    fullMenu: "Tüm menü ve güncel fiyatlar Wolt'ta →",
    searchMenu: "Menüde ara",
    searchPlaceholder: "Örn. adana, dürüm, baklava...",
    noDishes: "Sonuç bulunamadı. Başka bir arama veya kategori deneyin.",
    resultCount: (count) => count + " lezzet bulundu",
    cardOrderBtn: "Sipariş Ver (Wolt / foodora) →",
    selectedDishPrefix: "Seçilen lezzet: ",
    deliveryEyebrow: "HIZLI SİPARİŞ · 09:00–05:00",
    deliveryTitle: "Adrese veya gel-al sipariş ver",
    deliveryIntro: "Tek dokunuşla Wolt veya foodora üzerinden Star Kebab Nyugati sayfasına geçin, güncel fiyatlarla hızlıca sipariş verin.",
    woltOrder: "Wolt'tan Sipariş Ver",
    foodoraOrder: "foodora'dan Sipariş Ver",
    pickupCall: "Gel-Al İçin Ara",
    reserveEyebrow: "MASA TALEBİ",
    reserveIntro: "Grup rezervasyonu için hızlıca mesaj hazırlayın veya doğrudan restoranı arayın.",
    call: "Restoranı Ara",
    date: "Tarih",
    time: "Saat",
    guests: "Kişi",
    availability: "Masa müsaitliğini restoran onaylayabilir.",
    prepare: "Mesajı hazırla",
    prepared: "Demo · Rezervasyon mesajınız hazır.",
    requestLabel: "Rezervasyon mesajı",
    copyRequest: "Mesajı kopyala",
    whatsapp: "WhatsApp'ta Aç",
    reviewsEyebrow: "MİSAFİR YORUMLARI",
    readReviews: "Google Haritalar'daki Tüm Yorumlar",
    reviewCount: (count) => count + " Google yorumu",
    reviewDate: (date) => "Güncelleme: " + date,
    reviewQuote: "“Her zaman taze, lezzetli ve bol porsiyon — gece geç saatte Nyugati'de rakipsiz.”",
    secondReviewQuote: "“Hızlı servis, gerçek Türk lezzeti; gece 3'te bile sıcak ve taze dürüm bulabiliyorsunuz.”",
    thirdReviewQuote: "“Temiz mekan ve güler yüzlü ekip — İskender ve Adana dürüm kesinlikle favorimiz.”",
    reviewExcerpt: "Google yorumu · 5/5",
    visit: "Bizi Nerede Bulabilirsiniz?",
    hours: "Çalışma Saatleri",
    schedule: "Her gün 09:00–05:00",
    checkHours: "Google Haritalar'da güncel saatler",
    copyAddress: "Adresi kopyala",
    demo: "Demo web sitesi · Star Kebab Nyugati",
    copied: "Kopyalandı.",
    selectText: "Seçili metni manuel kopyalayabilirsiniz.",
    dateMissing: "Tarih seçin.",
    timeMissing: "Saat girin.",
    past: "İleri bir tarih/saat seçin.",
    filters: ["Tümü", "Dürüm ve Sandviç", "Tabaklar", "Çorba ve Tatlı"],
    tags: { popular: "Popüler", grill: "Izgara", veg: "Vejetaryen" },
    dockMenu: "Menü",
    dockOrder: "Sipariş",
    dockMap: "Harita",
    dockCall: "Ara",
    modalEyebrow: "HIZLI SİPARİŞ",
    modalTitle: "Sipariş yöntemini seç",
    modalSubtitle: "Tercih ettiğin platformu seç — seni doğrudan Star Kebab Nyugati sayfasına yönlendirelim.",
    message: (date, time, guests) => `Merhaba! ${date} tarihinde saat ${time} için ${guests} kişilik masa müsaitliği sormak istiyorum. Teşekkürler!`,
  },
};

const menu = [
  {
    category: 1, photo: "adana-durum", tag: "popular",
    hu: ["Adana dürüm", "Fűszeres, faszénen grillezett Adana kebab friss lepényben."],
    en: ["Adana dürüm", "Spiced charcoal-grilled Adana kebab wrapped in warm flatbread."],
    tr: ["Adana dürüm", "Özel baharatlı, közde pişmiş Adana kebap taze lavaşta."],
  },
  {
    category: 1, photo: "gyros-sandwich", tag: "popular",
    hu: ["Gyros szendvics", "Frissen szeletelt hús ropogós zöldségekkel és szósszal."],
    en: ["Gyros sandwich", "Freshly carved meat with crisp salad and signature sauce."],
    tr: ["Döner sandviç", "Taze kesilmiş döner, çıtır yeşillikler ve özel sos ile."],
  },
  {
    category: 1, photo: "sis-kebab-durum", tag: "grill",
    hu: ["Şiş kebab dürüm", "Nyárson sült, omlós kebab török lepénybe tekerve."],
    en: ["Şiş kebab dürüm", "Tender skewered grill kebab wrapped in Turkish flatbread."],
    tr: ["Şiş kebap dürüm", "Şişte közlenmiş yumuşacık kebap, taze Türk lavaşında."],
  },
  {
    category: 1, photo: "falafel-sandwich", tag: "veg",
    hu: ["Falafel szendvics", "Ropogós csicseriborsó-falafel friss zöldségekkel."],
    en: ["Falafel sandwich", "Crispy chickpea falafel served with fresh veggies."],
    tr: ["Falafel sandviç", "Çıtır nohut köftesi, taze salata ve sos eşliğinde."],
  },
  {
    category: 2, photo: "iskender-kebab", tag: "popular",
    hu: ["İskender kebab", "Szeletelt kebab paradicsomszósszal, rizzsel, joghurttal és pitával."],
    en: ["İskender kebab", "Sliced kebab over pita with rich tomato sauce, rice and yogurt."],
    tr: ["İskender kebap", "Pide üzerinde döner, özel domates sosu, pilav ve yoğurt ile."],
  },
  {
    category: 2, photo: "mixed-grill", tag: "grill",
    hu: ["Vegyes grilltál", "Bőséges válogatás faszénen grillezett török húsokból."],
    en: ["Mixed grill platter", "A generous platter of charcoal-grilled Turkish meats."],
    tr: ["Karışık ızgara", "Közde pişmiş seçkin Türk ızgara çeşitlerinden bol porsiyon."],
  },
  {
    category: 2, photo: "gyros-plate", tag: null,
    hu: ["Gyros tál", "Bőséges gyros tál körettel és friss salátával."],
    en: ["Gyros plate", "Full plated gyros served with sides and fresh salad."],
    tr: ["Döner porsiyon", "Pilav, patates ve taze salata eşliğinde doyurucu tabak."],
  },
  {
    category: 2, photo: "falafel-plate", tag: "veg",
    hu: ["Falafel tál", "Csicseriborsó-falafel tál friss salátával és szósszal."],
    en: ["Falafel plate", "Crispy chickpea falafel platter with fresh salad and sauce."],
    tr: ["Falafel tabak", "Taze salata ve sos ile servis edilen çıtır falafel porsiyon."],
  },
  {
    category: 3, photo: "lentil-soup", tag: "veg",
    hu: ["Lencseleves pitával", "Meleg, fűszeres török vöröslencse-leves friss pitával."],
    en: ["Lentil soup with pita", "Warm Turkish red lentil soup served with fresh pita bread."],
    tr: ["Mercimek çorbası", "Sıcacık geleneksel Türk mercimek çorbası, taze pide ile."],
  },
  {
    category: 3, photo: "goulash-soup", tag: null,
    hu: ["Gulyásleves pitával", "Klasszikus magyar gulyásleves meleg török pitával."],
    en: ["Goulash soup with pita", "Classic Hungarian goulash soup served with Turkish pita."],
    tr: ["Gulaş çorbası", "Geleneksel Macar gulaş çorbası, sıcak Türk pidesi ile."],
  },
  {
    category: 3, photo: "baklava", tag: "popular",
    hu: ["Baklava", "Ropogós, mézes-pisztáciás rétes török édesség."],
    en: ["Baklava", "Crisp layered Turkish pastry with syrup and pistachio."],
    tr: ["Baklava", "İnce yufkalı, çıtır geleneksel Türk tatlısı."],
  },
  {
    category: 3, photo: "rice-pudding", tag: null,
    hu: ["Kemencében sült tejberizs", "Krémes, sütőben pirított török tejberizs (Sütlaç)."],
    en: ["Oven-baked rice pudding", "Creamy traditional oven-baked Turkish Sütlaç."],
    tr: ["Fırın sütlaç", "Üzeri kızarmış, kremamsı geleneksel Türk fırın sütlaç."],
  },
];

const byId = (id) => document.getElementById(id);
const date = byId("date");
const time = byId("time");
const guests = byId("guests");
const form = byId("booking");
const request = byId("request");
const search = byId("menu-search");
const orderModal = byId("order-modal");
const dishNote = byId("order-dish-note");

const budapestClock = new Intl.DateTimeFormat("sv-SE", {
  timeZone: "Europe/Budapest", dateStyle: "short", timeStyle: "short",
});

let language = "hu";
let activeCategory = 0;
let validated = false;
let prepared = false;
let selectedDishName = "";
const text = () => copy[language];

for (let count = 1; count <= 12; count += 1) guests.add(new Option(count, count, count === 2, count === 2));
document.querySelectorAll("[data-map]").forEach((link) => { link.href = restaurant.directions; });
document.querySelectorAll("[data-foodora]").forEach((link) => { link.href = restaurant.foodora; });
document.querySelectorAll("[data-tel]").forEach((link) => { link.href = "tel:" + restaurant.phone.replaceAll(" ", ""); });
document.querySelector("[data-review-link]").href = restaurant.reviews;
document.querySelector("[data-place]").href = restaurant.place;
document.querySelector("[data-phone]").textContent = restaurant.phone;
date.min = budapestClock.format(new Date()).slice(0, 10);
form.noValidate = true;
search.addEventListener("input", renderMenu);

const filterButtons = copy.hu.filters.map((label, index) => {
  const button = document.createElement("button");
  button.type = "button";
  button.textContent = label;
  button.addEventListener("click", () => {
    activeCategory = index;
    renderMenu();
  });
  byId("filters").append(button);
  return button;
});

function updateOpenStatus() {
  const nowStr = budapestClock.format(new Date()); // "YYYY-MM-DD HH:MM"
  const hour = Number(nowStr.slice(11, 13));
  const isOpen = hour >= 9 || hour < 5;
  const pill = byId("open-status");
  pill.classList.toggle("is-open", isOpen);
  byId("open-status-text").textContent = isOpen ? text().openNow : text().closedNow;
}

function openOrderModal(dishTitle = "") {
  selectedDishName = dishTitle;
  if (dishTitle) {
    dishNote.textContent = text().selectedDishPrefix + dishTitle;
    dishNote.hidden = false;
  } else {
    dishNote.hidden = true;
  }
  orderModal.hidden = false;
  document.body.classList.add("modal-open");
}

function closeOrderModal() {
  orderModal.hidden = true;
  document.body.classList.remove("modal-open");
}

document.querySelectorAll("[data-open-order]").forEach((btn) => {
  btn.addEventListener("click", () => openOrderModal(""));
});
document.querySelectorAll("[data-close-order]").forEach((btn) => {
  btn.addEventListener("click", closeOrderModal);
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !orderModal.hidden) closeOrderModal();
});

function renderMenu() {
  filterButtons.forEach((button, index) => {
    button.textContent = text().filters[index];
    button.setAttribute("aria-pressed", index === activeCategory);
  });
  const normalize = (value) => value.normalize("NFD").replace(/\p{Mark}/gu, "").toLowerCase();
  const query = normalize(search.value.trim());
  const items = menu.filter((item) => {
    const matchesCategory = activeCategory === 0 || item.category === activeCategory;
    return matchesCategory && normalize(item[language].join(" ")).includes(query);
  });
  const status = byId("menu-status");
  status.hidden = !query;
  status.textContent = items.length ? text().resultCount(items.length) : text().noDishes;

  byId("dishes").replaceChildren(...items.map((item) => {
    const row = document.createElement("li");
    row.className = "menu-card";

    const media = document.createElement("div");
    media.className = "menu-card-media";
    const photo = document.createElement("img");
    photo.alt = item[language][0];
    photo.width = 720;
    photo.height = 480;
    photo.loading = "lazy";
    photo.decoding = "async";
    photo.src = "assets/menu/" + item.photo + ".webp";
    media.append(photo);

    if (item.tag && text().tags[item.tag]) {
      const badge = document.createElement("span");
      badge.className = "menu-tag " + item.tag;
      badge.textContent = text().tags[item.tag];
      media.append(badge);
    }

    const body = document.createElement("div");
    body.className = "menu-card-body";
    const title = document.createElement("h3");
    const description = document.createElement("p");
    [title.textContent, description.textContent] = item[language];

    const orderBtn = document.createElement("button");
    orderBtn.type = "button";
    orderBtn.className = "card-order-btn";
    orderBtn.textContent = text().cardOrderBtn;
    orderBtn.addEventListener("click", () => openOrderModal(item[language][0]));

    body.append(title, description, orderBtn);
    row.append(media, body);
    return row;
  }));
}

function getLocale() {
  if (language === "hu") return "hu-HU";
  if (language === "tr") return "tr-TR";
  return "en-GB";
}

function renderReviews() {
  const { score, totalCount, date: checked } = restaurant.reviewSnapshot;
  const locale = getLocale();
  const number = new Intl.NumberFormat(locale);
  const rating = new Intl.NumberFormat(locale, { minimumFractionDigits: 1 }).format(score);
  document.querySelectorAll("[data-rating]").forEach((node) => { node.textContent = rating + "/5"; });
  byId("review-count").textContent = text().reviewCount(number.format(totalCount));
  const dateLabel = new Intl.DateTimeFormat(locale, { dateStyle: "long", timeZone: "UTC" });
  byId("review-date").textContent = text().reviewDate(dateLabel.format(new Date(checked)));
}

function validate() {
  const now = budapestClock.format(new Date());
  date.min = now.slice(0, 10);
  const dateError = !date.value ? "dateMissing" : date.value < date.min ? "past" : "";
  const timeError = !time.value ? "timeMissing" : !dateError && date.value + " " + time.value <= now ? "past" : "";
  for (const [field, error] of [[date, dateError], [time, timeError]]) {
    const errorId = field.id + "-error";
    byId(errorId).textContent = error ? text()[error] : "";
    field.setAttribute("aria-invalid", Boolean(error));
    field.setAttribute("aria-describedby", errorId);
  }
  return dateError ? date : timeError ? time : null;
}

function showRequest() {
  const displayDate = new Intl.DateTimeFormat(getLocale(), {
    dateStyle: "long", timeZone: "UTC",
  }).format(new Date(date.value + "T12:00:00Z"));
  request.value = text().message(displayDate, time.value, guests.value);
  const whatsapp = byId("whatsapp");
  if (restaurant.whatsapp) {
    whatsapp.href = "https://wa.me/" + restaurant.whatsapp + "?text=" + encodeURIComponent(request.value);
    whatsapp.hidden = false;
  }
  byId("result").hidden = false;
}

function renderLanguage() {
  document.documentElement.lang = language;
  const woltLang = language === "hu" ? "hu" : "en";
  document.querySelectorAll("[data-wolt]").forEach((link) => {
    link.href = "https://wolt.com/" + woltLang + "/hun/budapest/restaurant/star-kebab-nyugati";
  });
  document.querySelectorAll("[data-copy]").forEach((node) => {
    if (text()[node.dataset.copy]) node.textContent = text()[node.dataset.copy];
  });
  document.querySelectorAll("[data-lang]").forEach((button) => {
    button.setAttribute("aria-pressed", button.dataset.lang === language);
  });
  search.placeholder = text().searchPlaceholder;
  document.querySelector(".hero-photo img").alt = text().imageAlt;
  document.querySelectorAll("[data-alt]").forEach((image) => { image.alt = text()[image.dataset.alt]; });
  request.setAttribute("aria-label", text().requestLabel);
  if (selectedDishName && !orderModal.hidden) {
    dishNote.textContent = text().selectedDishPrefix + selectedDishName;
  }
  byId("request-status").textContent = "";
  byId("address-status").textContent = "";
  updateOpenStatus();
  renderMenu();
  renderReviews();
  if (validated) validate();
  if (prepared) showRequest();
}

document.querySelectorAll("[data-lang]").forEach((button) => button.addEventListener("click", () => {
  language = button.dataset.lang;
  renderLanguage();
}));

form.addEventListener("submit", (event) => {
  event.preventDefault();
  validated = true;
  const invalid = validate();
  if (invalid) {
    invalid.focus();
    return;
  }
  prepared = true;
  showRequest();
  request.focus();
});

form.addEventListener("input", () => {
  const invalid = validated ? validate() : null;
  if (prepared) {
    prepared = !invalid;
    byId("result").hidden = !prepared;
    if (prepared) showRequest();
  }
  byId("request-status").textContent = "";
});

document.querySelectorAll("[data-copy-action]").forEach((button) => button.addEventListener("click", async () => {
  const target = button.dataset.copyAction;
  const node = byId(target);
  const value = target === "request" ? node.value : node.textContent;
  const status = byId(target + "-status");
  try {
    await navigator.clipboard.writeText(value);
    status.textContent = text().copied;
  } catch {
    if (target === "request") {
      node.focus();
      node.select();
    } else {
      const selection = window.getSelection();
      const range = document.createRange();
      range.selectNodeContents(node);
      selection.removeAllRanges();
      selection.addRange(range);
    }
    status.textContent = text().selectText;
  }
}));

renderLanguage();
setInterval(updateOpenStatus, 60000);

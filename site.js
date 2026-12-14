"use strict";

const restaurant = {
  phone: "+36 70 607 0761",
  directions: "https://www.google.com/maps/dir/?api=1&destination=47.509586%2C19.0568411",
  whatsapp: "36706070761",
  foodora: "https://www.foodora.hu/restaurant/cdei/star-kebab-terez-62",
  place: "https://www.google.com/maps?cid=11453499582658928041",
  reviews: "https://www.google.com/maps/place/Star+Kebab+T%C3%B6r%C3%B6k+%C3%89tterem/@47.509586,19.0568411,17z/data=!4m8!3m7!1s0x4741dc0d3fbd580b:0x9ef3012feb785da9!8m2!3d47.509586!4d19.0568411!9m1!1b1!16s%2Fg%2F1tjdvpg4",
  reviewSnapshot: { date: "2026-11-23", score: 4.0, totalCount: 5184 },
};

const copy = {
  hu: {
    demoTag: "DEMO",
    skip: "Ugrás a tartalomhoz",
    menu: "Étlap",
    delivery: "Rendelés",
    reserve: "Foglalás",
    location: "Elérhetőség",
    orderOnline: "Online rendelés",
    eyebrowHero: "AUTENTIKUS TÖRÖK GRILL · NYUGATI, BUDAPEST",
    heroTitle: "Star Kebab",
    tagline: "Faszénen sült Adana, İskender és friss török klasszikusok a Teréz körúton — mindennap hajnal 5-ig.",
    orderDelivery: "Házhozszállítás",
    exploreMenu: "Étlap felfedezése",
    badgeHalal: "100% Halal Faszén Grill",
    badgeLate: "Mindennap 09:00–05:00",
    reviewsSummaryShort: "5 184 Google-vélemény",
    openNow: "Nyitva · 05:00-ig",
    closedNow: "Nyitás: 09:00",
    facade: "Bejárat · Teréz körút 62",
    facadeAlt: "A Star Kebab Grill bejárata a Teréz körúton",
    interior: "Fő vendégtér",
    interiorAlt: "A nyugati Star Kebab tágas fő vendégtere",
    cabin: "Privát terem társaságoknak",
    cabinAlt: "A Star Kebab privát különterme baráti társaságoknak és rendezvényekre",
    storyEyebrow: "ISZTAMBUL ÍZEI A NYUGATINÁL",
    storyTitle: "Hagyományos török vendégszeretet, frissen a grillről.",
    storyText: "Két percre a Nyugati pályaudvartól tágas fő vendégtérrel, nagy társaságoknak szóló privát teremmel és nyitott grillkonyhával várunk reggeltől egészen hajnal öt óráig.",
    statHours: "Mindennap nyitva",
    statReviews: "Google-értékelés",
    statQuality: "Friss alapanyagok",
    menuEyebrow: "KONYHÁNK KÍNÁLATA",
    menuHeading: "Válogatott Étlap",
    menuIntro: "Frissen készült dürümök, tálak, levesek és török édességek — koppints bármelyik fogásra a gyors rendeléshez.",
    searchMenu: "Keresés az étlapon",
    popularEyebrow: "KEDVENCEINK · TOP 4",
    popularHeading: "Legnépszerűbb fogásaink",
    popularBadge: "★ Vendégkedvenc",
    searchPlaceholder: "Keresés (pl. adana, iskender, baklava)...",
    noDishes: "Nincs találat. Próbálj másik keresést vagy kategóriát.",
    resultCount: (count) => count + " találat",
    cardOrderBtn: "Rendelés →",
    selectedDishPrefix: "Kiválasztott fogás: ",
    fullMenu: "Teljes étlap és élő árak a Wolton →",
    deliveryEyebrow: "KÉNYELMES RENDELÉS",
    deliveryTitle: "Rendelj házhoz vagy elvitelre",
    deliveryIntro: "Válaszd a kedvenc futárplatformod az azonnali rendeléshez, vagy hívj minket közvetlenül friss elvitelhez.",
    woltOrder: "Rendelés Wolton",
    woltDesc: "Élő étlap, fotók és gyors budapesti kiszállítás egy koppintással.",
    foodoraOrder: "Rendelés foodorán",
    foodoraDesc: "Kényelmes rendelés és nyomon követhető szállítás a Teréz körútról.",
    pickupCall: "Hívás elvitelhez",
    pickupDesc: "Előrendelés telefonon — vedd át sorban állás nélkül a Nyugatinál.",
    openPlatform: "Megnyitás →",
    callNow: "Hívás most →",
    reviewsEyebrow: "VENDÉGEINK MONDTÁK",
    reviews: "Vélemények",
    readReviews: "Google Maps vélemények",
    reviewCount: (count) => count + " Google-vélemény",
    reviewDate: (date) => "Adatok ellenőrizve: " + date,
    reviewQuote: "„Mindig friss, fűszeres és bőséges adag — késő este a Nyugatinál verhetetlen.”",
    secondReviewQuote: "„Gyors kiszolgálás, igazi török ízek és még hajnali 3-kor is forró, friss dürümöt kapsz.”",
    thirdReviewQuote: "„Kedves csapat és nagy adagok — az İskender és az Adana dürüm különösen top.”",
    reviewExcerpt: "Google-vélemény · 5/5",
    reserveEyebrow: "ASZTALFOGLALÁS",
    reserveHeading: "Készíts gyors foglalási kérést",
    reserveIntro: "Add meg az időpontot és a létszámot, vagy hívj minket közvetlenül nagyobb társaság esetén.",
    call: "Étterem hívása",
    date: "Dátum",
    time: "Időpont",
    guests: "Vendégek",
    areaLabel: "Terem",
    areaOptions: { main: "Fő vendégtér", cabin: "Privát terem (társaságoknak)" },
    availability: "A gombra kattintva közvetlenül megnyílik az előre kitöltött török nyelvű WhatsApp-üzenet.",
    prepare: "Foglalás WhatsAppon",
    prepared: "A török nyelvű WhatsApp foglalási üzenet elkészült.",
    requestLabel: "Foglalási kérés",
    copyRequest: "Kérés másolása",
    whatsapp: "Megnyitás WhatsAppban",
    visitEyebrow: "NYUGATI PÁLYAUDVAR",
    visit: "Hol találsz minket?",
    hours: "Nyitvatartás",
    schedule: "Mindennap 09:00–05:00",
    directions: "Útvonal tervezése",
    copyAddress: "Cím másolása",
    checkHours: "Aktuális nyitvatartás a Google Térképen →",
    demo: "Bemutató weboldal · Star Kebab Nyugati · 1066 Budapest, Teréz körút 62",
    copied: "Másolva.",
    selectText: "A kijelölt szöveg kézzel is másolható.",
    dateMissing: "Válassz dátumot.",
    timeMissing: "Adj meg egy időpontot.",
    past: "Válassz egy jövőbeli időpontot.",
    filters: ["Összes", "Nyársak és kebabok", "Döner és szendvics", "Leves és desszert"],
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
    demoTag: "DEMO",
    skip: "Skip to content",
    menu: "Menu",
    delivery: "Order",
    reserve: "Reserve",
    location: "Visit",
    orderOnline: "Order Online",
    eyebrowHero: "AUTHENTIC TURKISH GRILL · NYUGATI, BUDAPEST",
    heroTitle: "Star Kebab",
    tagline: "Charcoal-grilled Adana, İskender & fresh Turkish classics on Teréz körút — open daily until 5 AM.",
    orderDelivery: "Order Delivery",
    exploreMenu: "Explore Menu",
    badgeHalal: "100% Halal Charcoal Grill",
    badgeLate: "Open Daily 09:00–05:00",
    reviewsSummaryShort: "5,184 Google Reviews",
    openNow: "Open now · until 05:00",
    closedNow: "Opens at 09:00",
    facade: "Entrance · Teréz körút 62",
    facadeAlt: "Star Kebab Grill entrance on Teréz körút",
    interior: "Main Dining Hall",
    interiorAlt: "The spacious main dining room at Star Kebab Nyugati",
    cabin: "Private Group Room",
    cabinAlt: "Star Kebab private room for groups and celebrations",
    storyEyebrow: "TASTE OF ISTANBUL AT NYUGATI",
    storyTitle: "Traditional Turkish hospitality, fresh off the charcoal grill.",
    storyText: "Two minutes from Nyugati Railway Station, we welcome you with our spacious main dining room and a dedicated private hall for larger groups until 5 AM.",
    statHours: "Open every day",
    statReviews: "Google reviews",
    statQuality: "Fresh daily prep",
    menuEyebrow: "FROM OUR KITCHEN",
    menuHeading: "Curated Menu",
    menuIntro: "Freshly prepared dürüms, grill platters, soups and traditional Turkish sweets — tap any dish to order.",
    searchMenu: "Search menu",
    popularEyebrow: "MOST POPULAR · TOP 4",
    popularHeading: "Guest Favorites",
    popularBadge: "★ Best Sellers",
    searchPlaceholder: "Search (e.g. adana, iskender, baklava)...",
    noDishes: "No dishes found. Try another search or category.",
    resultCount: (count) => count + (count === 1 ? " dish found" : " dishes found"),
    cardOrderBtn: "Order →",
    selectedDishPrefix: "Selected dish: ",
    fullMenu: "Full menu & live prices on Wolt →",
    deliveryEyebrow: "SEAMLESS DELIVERY",
    deliveryTitle: "Order delivery or fast pickup",
    deliveryIntro: "Jump straight to Star Kebab Nyugati on your favorite delivery platform, or call ahead for fresh pickup.",
    woltOrder: "Order on Wolt",
    woltDesc: "Live menu, photos and fast Budapest courier delivery in one tap.",
    foodoraOrder: "Order on foodora",
    foodoraDesc: "Easy ordering and live courier tracking directly from Teréz körút.",
    pickupCall: "Call for Pickup",
    pickupDesc: "Order ahead by phone and pick up hot without waiting in line.",
    openPlatform: "Open →",
    callNow: "Call now →",
    reviewsEyebrow: "GUEST PRAISE",
    reviews: "Reviews",
    readReviews: "Reviews on Google Maps",
    reviewCount: (count) => count + " Google reviews",
    reviewDate: (date) => "Checked on " + date,
    reviewQuote: "“Always fresh, flavorful and generous portions — unbeatable near Nyugati late at night.”",
    secondReviewQuote: "“Fast service, authentic Turkish taste, and you get hot fresh dürüm even at 3 AM.”",
    thirdReviewQuote: "“Friendly staff and generous plates — the İskender kebab and Adana dürüm are top notch.”",
    reviewExcerpt: "Google review · 5/5",
    reserveEyebrow: "TABLE REQUEST",
    reserveHeading: "Prepare a quick table request",
    reserveIntro: "Choose your date, time and party size, or call the restaurant directly for large groups.",
    call: "Call restaurant",
    date: "Date",
    time: "Time",
    guests: "Guests",
    areaLabel: "Seating Area",
    areaOptions: { main: "Main Dining Hall", cabin: "Private Group Room" },
    availability: "Clicking Book opens WhatsApp directly with a ready-to-send Turkish reservation message.",
    prepare: "Book via WhatsApp",
    prepared: "Your Turkish WhatsApp reservation message is ready.",
    requestLabel: "Table request",
    copyRequest: "Copy request",
    whatsapp: "Open in WhatsApp",
    visitEyebrow: "NYUGATI STATION",
    visit: "Visit Us",
    hours: "Hours",
    schedule: "Daily 09:00–05:00",
    directions: "Get Directions",
    copyAddress: "Copy Address",
    checkHours: "Check current hours on Google Maps →",
    demo: "Demo website · Star Kebab Nyugati · 1066 Budapest, Teréz körút 62",
    copied: "Copied.",
    selectText: "You can copy the selected text manually.",
    dateMissing: "Choose a date.",
    timeMissing: "Enter a time.",
    past: "Choose a future time.",
    filters: ["All", "Skewers & Kebabs", "Döner & Wraps", "Soups & Sweets"],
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
    demoTag: "DEMO",
    skip: "İçeriğe geç",
    menu: "Menü",
    delivery: "Sipariş",
    reserve: "Rezervasyon",
    location: "Konum",
    orderOnline: "Online Sipariş",
    eyebrowHero: "OTANTİK TÜRK IZGARASI · NYUGATI, BUDAPEŞTE",
    heroTitle: "Star Kebab",
    tagline: "Közde pişmiş Adana, Bursa İskender ve taze Türk lezzetleri Teréz körút'ta — her gün sabah 5'e kadar açık.",
    orderDelivery: "Paket Sipariş Ver",
    exploreMenu: "Menüyü İncele",
    badgeHalal: "%100 Helal Köz Izgara",
    badgeLate: "Her Gün 09:00–05:00",
    reviewsSummaryShort: "5.184 Google Yorumu",
    openNow: "Şu an açık · 05:00'e kadar",
    closedNow: "Açılış: 09:00",
    facade: "Giriş · Teréz körút 62",
    facadeAlt: "Star Kebab Grill Teréz körút girişi",
    interior: "Ana Salon",
    interiorAlt: "Star Kebab Nyugati geniş ana yemek salonu",
    cabin: "Özel Grup Salonu",
    cabinAlt: "Kalabalık gruplar ve etkinlikler için özel Star Kebab salonu",
    storyEyebrow: "NYUGATI'DE İSTANBUL LEZZETİ",
    storyTitle: "Geleneksel Türk misafirperverliği, ocakbaşından taze lezzetler.",
    storyText: "Nyugati İstasyonu'na iki dakika mesafede, ferah ana salonumuz, kalabalık gruplara özel salonumuz ve açık ızgara mutfağımızla sabah beşe kadar hizmetinizdeyiz.",
    statHours: "Her gün açık",
    statReviews: "Google yorumu",
    statQuality: "Günlük taze hazırlık",
    menuEyebrow: "MUTFAĞIMIZDAN",
    menuHeading: "Seçkin Menü",
    menuIntro: "Özenle hazırlanan dürümler, ızgara tabakları, çorbalar ve geleneksel tatlılar — sipariş için dilediğiniz lezzete dokunun.",
    searchMenu: "Menüde ara",
    popularEyebrow: "EN POPÜLER · TOP 4",
    popularHeading: "En Çok Tercih Edilenler",
    popularBadge: "★ Favoriler",
    searchPlaceholder: "Ara (örn. adana, iskender, baklava)...",
    noDishes: "Sonuç bulunamadı. Başka bir arama veya kategori deneyin.",
    resultCount: (count) => count + " lezzet bulundu",
    cardOrderBtn: "Sipariş Ver →",
    selectedDishPrefix: "Seçilen lezzet: ",
    fullMenu: "Tüm menü ve güncel fiyatlar Wolt'ta →",
    deliveryEyebrow: "KOLAY SİPARİŞ",
    deliveryTitle: "Adrese veya gel-al sipariş ver",
    deliveryIntro: "Tercih ettiğiniz sipariş platformuna tek dokunuşla geçin veya sıcak gel-al için bizi doğrudan arayın.",
    woltOrder: "Wolt'tan Sipariş Ver",
    woltDesc: "Güncel menü, fotoğraflar ve Budapeşte'de hızlı kurye teslimatı.",
    foodoraOrder: "foodora'dan Sipariş Ver",
    foodoraDesc: "Teréz körút şubemizden kolay ve hızlı çevrimiçi sipariş.",
    pickupCall: "Gel-Al İçin Ara",
    pickupDesc: "Telefonla önceden sipariş verin, beklemeden sıcak teslim alın.",
    openPlatform: "Aç →",
    callNow: "Hemen Ara →",
    reviewsEyebrow: "MİSAFİR YORUMLARI",
    reviews: "Yorumlar",
    readReviews: "Google Haritalar Yorumları",
    reviewCount: (count) => count + " Google yorumu",
    reviewDate: (date) => "Güncelleme: " + date,
    reviewQuote: "“Her zaman taze, lezzetli ve bol porsiyon — gece geç saatte Nyugati'de rakipsiz.”",
    secondReviewQuote: "“Hızlı servis, gerçek Türk lezzeti; gece 3'te bile sıcak ve taze dürüm bulabiliyorsunuz.”",
    thirdReviewQuote: "“Temiz mekan ve güler yüzlü ekip — İskender ve Adana dürüm kesinlikle favorimiz.”",
    reviewExcerpt: "Google yorumu · 5/5",
    reserveEyebrow: "MASA TALEBİ",
    reserveHeading: "Hızlı masa talebi oluştur",
    reserveIntro: "Tarih, saat ve kişi sayısını seçin veya kalabalık gruplar için doğrudan restoranı arayın.",
    call: "Restoranı Ara",
    date: "Tarih",
    time: "Saat",
    guests: "Kişi",
    areaLabel: "Bölüm",
    areaOptions: { main: "Ana Salon", cabin: "Özel Grup Salonu" },
    availability: "Butona tıkladığınızda Türkçe rezervasyon mesajıyla doğrudan WhatsApp açılır.",
    prepare: "WhatsApp ile Rezervasyon",
    prepared: "Türkçe WhatsApp rezervasyon mesajınız hazır.",
    requestLabel: "Rezervasyon mesajı",
    copyRequest: "Mesajı kopyala",
    whatsapp: "WhatsApp'ta Aç",
    visitEyebrow: "NYUGATI İSTASYONU",
    visit: "Bizi Ziyaret Edin",
    hours: "Çalışma Saatleri",
    schedule: "Her gün 09:00–05:00",
    directions: "Yol Tarifi Al",
    copyAddress: "Adresi Kopyala",
    checkHours: "Google Haritalar'da güncel saatler →",
    demo: "Demo web sitesi · Star Kebab Nyugati · 1066 Budapeşte, Teréz körút 62",
    copied: "Kopyalandı.",
    selectText: "Seçili metni manuel kopyalayabilirsiniz.",
    dateMissing: "Tarih seçin.",
    timeMissing: "Saat girin.",
    past: "İleri bir tarih/saat seçin.",
    filters: ["Tümü", "Şiş ve Kebaplar", "Döner ve Sandviç", "Çorba ve Tatlı"],
    tags: { popular: "Popüler", grill: "Izgara", veg: "Vejetaryen" },
    dockMenu: "Menü",
    dockOrder: "Sipariş",
    dockMap: "Harita",
    dockCall: "Ara",
    modalEyebrow: "HIZLI SİPARİŞ",
    modalTitle: "Sipariş yöntemini seç",
    modalSubtitle: "Tercih ettiğin platformu seç — seni doğrudan Star Kebab Nyugati sayfasına yönlendirelim.",
    message: (date, time, guests, areaName = "Ana Salon") => `Merhaba! Star Kebab Nyugati için ${date} tarihinde saat ${time}'de ${guests} kişilik (${areaName}) masa rezervasyonu yapmak istiyorum. Teşekkürler!`,
  },
};

const menu = [
  {
    category: 2, photo: "doner-tortilla", tag: "popular", popular: true, price: "2 150 Ft",
    hu: ["Döner Tortilla", "Ropogósra pirított tortilla friss dönerhússal, salátával és fokhagymás szósszal."],
    en: ["Döner Tortilla", "Warm toasted tortilla filled with freshly carved döner, crisp lettuce and garlic sauce."],
    tr: ["Döner Tortilla", "Taze kesilmiş döner, çıtır yeşillik ve özel sos ile kızarmış tortilla dürüm."],
  },
  {
    category: 2, photo: "doner-bagett", tag: "popular", popular: true, price: "2 500 Ft",
    hu: ["Döner Bagett", "Szezámmagos friss bagett szaftos dönerrel, paradicsommal, hagymával és szósszal."],
    en: ["Döner Baguette", "Crusty sesame baguette packed with succulent döner, fresh tomato, onion and sauce."],
    tr: ["Döner Baget", "Susamlı çıtır baget ekmeğinde bol döner, domates, soğan ve özel sos."],
  },
  {
    category: 2, photo: "doner-box", tag: "popular", popular: true, price: "2 750 Ft",
    hu: ["Döner Box", "Star Kebab doboz hasábburgonyával, dönerhússal, lilakáposztával és kétféle szósszal."],
    en: ["Döner Box", "Signature Star Kebab box loaded with carved döner, crispy fries, red cabbage and sauces."],
    tr: ["Döner Box", "Star Kebab kutusunda patates kızartması, bol döner, mor lahana ve çift sos."],
  },
  {
    category: 1, photo: "borju-tal", tag: "popular", popular: true, price: "3 900 Ft",
    hu: ["Borjú tál", "Szeletelt borjú döner tál friss salátával, paradicsommal és meleg pitával."],
    en: ["Veal Döner Platter", "Generous platter of sliced veal döner with crisp salad, tomato and warm pita."],
    tr: ["Dana Döner Tabak", "Yaprak dana döner, taze salata, domates ve sıcak pide eşliğinde servis."],
  },
  {
    category: 1, photo: "adana-durum", tag: "grill", price: "5 650 Ft",
    priceNote: { hu: "+ 50 Ft visszaváltási díj", en: "+ 50 Ft bottle deposit", tr: "+ 50 Ft depozito" },
    hu: ["Adana kebab Menü", "Kézzel darált, faszénen sült Adana kebab körettel + bármely 0,5 L-es Coca-Cola termék."],
    en: ["Adana Kebab Menu", "Charcoal-grilled Adana kebab platter with sides + any 0.5L Coca-Cola drink."],
    tr: ["Adana Kebap Menü", "Közde pişmiş zırh Adana kebap + yanında 0,5L Coca-Cola içecek."],
  },
  {
    category: 1, photo: "mixed-grill", tag: "grill", price: "6 700 Ft",
    priceNote: { hu: "+ 50 Ft visszaváltási díj", en: "+ 50 Ft bottle deposit", tr: "+ 50 Ft depozito" },
    hu: ["Vegyes grill tál Menü", "Bőséges faszénen sült húsnyársak és kebab válogatás + bármely 0,5 L-es Coca-Cola termék."],
    en: ["Mixed Grill Menu", "Platter of charcoal-grilled meat skewers and Adana kebab + any 0.5L Coca-Cola drink."],
    tr: ["Karışık Izgara Menü", "Közde şiş ve kebap seçkisi, garnitür + 0,5L Coca-Cola içecek."],
  },
  {
    category: 1, photo: "sis-kebab-durum", tag: "grill",
    hu: ["Şiş kebab nyárs (csirke / borjú)", "Pácolt, faszénen grillezett húsnyársak sült paprikával, rizzsel és meleg pitával."],
    en: ["Şiş Kebab Skewers", "Charcoal-grilled marinated meat skewers served off the spit with rice and warm pita."],
    tr: ["Şiş Kebap (Tavuk / Dana)", "Özel marine edilmiş közde ızgara şiş kebap, pilav ve sıcak pide ile."],
  },
  {
    category: 1, photo: "iskender-kebab", tag: "popular",
    hu: ["İskender kebab", "Szeletelt kebab paradicsomszósszal, rizzsel, joghurttal és pitával."],
    en: ["İskender kebab", "Sliced kebab over pita with rich tomato sauce, rice and yogurt."],
    tr: ["İskender kebap", "Pide üzerinde döner, özel domates sosu, pilav ve yoğurt ile."],
  },
  {
    category: 1, photo: "gyros-plate", tag: null,
    hu: ["Gyros tál", "Bőséges gyros tál körettel és friss salátával."],
    en: ["Gyros plate", "Full plated gyros served with sides and fresh salad."],
    tr: ["Döner porsiyon", "Pilav, patates ve taze salata eşliğinde doyurucu tabak."],
  },
  {
    category: 1, photo: "falafel-plate", tag: "veg",
    hu: ["Falafel tál", "Csicseriborsó-falafel tál friss salátával és szósszal."],
    en: ["Falafel plate", "Crispy chickpea falafel platter with fresh salad and sauce."],
    tr: ["Falafel tabak", "Taze salata ve sos ile servis edilen çıtır falafel porsiyon."],
  },
  {
    category: 2, photo: "adana-durum", tag: "grill",
    hu: ["Adana dürüm", "Fűszeres, faszénen grillezett Adana kebab friss lepényben."],
    en: ["Adana dürüm", "Spiced charcoal-grilled Adana kebab wrapped in warm flatbread."],
    tr: ["Adana dürüm", "Özel baharatlı, közde pişmiş Adana kebap taze lavaşta."],
  },
  {
    category: 2, photo: "sis-kebab-durum", tag: "grill",
    hu: ["Şiş kebab dürüm", "Nyárson sült, omlós kebab török lepénybe tekerve."],
    en: ["Şiş kebab dürüm", "Tender skewered grill kebab wrapped in Turkish flatbread."],
    tr: ["Şiş kebap dürüm", "Şişte közlenmiş yumuşacık kebap, taze Türk lavaşında."],
  },
  {
    category: 2, photo: "gyros-sandwich", tag: null,
    hu: ["Gyros szendvics", "Frissen szeletelt hús ropogós zöldségekkel és szósszal."],
    en: ["Gyros sandwich", "Freshly carved meat with crisp salad and signature sauce."],
    tr: ["Döner sandviç", "Taze kesilmiş döner, çıtır yeşillikler ve özel sos ile."],
  },
  {
    category: 2, photo: "falafel-sandwich", tag: "veg",
    hu: ["Falafel szendvics", "Ropogós csicseriborsó-falafel friss zöldségekkel."],
    en: ["Falafel sandwich", "Crispy chickpea falafel served with fresh veggies."],
    tr: ["Falafel sandviç", "Çıtır nohut köftesi, taze salata ve sos eşliğinde."],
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
const headerWrap = byId("site-header");
const date = byId("date");
const time = byId("time");
const guests = byId("guests");
const area = byId("area");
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

for (const count of [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 15, 20, 25, 30]) {
  guests.add(new Option(count, count, count === 2, count === 2));
}
document.querySelectorAll("[data-map]").forEach((link) => { link.href = restaurant.directions; });
document.querySelectorAll("[data-foodora]").forEach((link) => { link.href = restaurant.foodora; });
document.querySelectorAll("[data-tel]").forEach((link) => { link.href = "tel:" + restaurant.phone.replaceAll(" ", ""); });
document.querySelector("[data-review-link]").href = restaurant.reviews;
document.querySelector("[data-place]").href = restaurant.place;
document.querySelectorAll("[data-phone]").forEach((node) => { node.textContent = restaurant.phone; });
date.min = budapestClock.format(new Date()).slice(0, 10);
form.noValidate = true;
search.addEventListener("input", renderMenu);

function syncHeaderScroll() {
  headerWrap.classList.toggle("is-scrolled", window.scrollY > 36);
}
window.addEventListener("scroll", syncHeaderScroll, { passive: true });
syncHeaderScroll();

const filterButtons = copy.hu.filters.map((label, index) => {
  const button = document.createElement("button");
  button.type = "button";
  button.setAttribute("role", "tab");
  button.textContent = label;
  button.addEventListener("click", () => {
    activeCategory = index;
    renderMenu();
  });
  byId("filters").append(button);
  return button;
});

function updateOpenStatus() {
  const nowStr = budapestClock.format(new Date());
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

function buildMenuCard(item) {
  const row = document.createElement("li");
  row.className = "menu-card";

  const media = document.createElement("div");
  media.className = "menu-card-media";
  const photo = document.createElement("img");
  photo.alt = item[language][0];
  photo.width = 800;
  photo.height = 533;
  photo.loading = "lazy";
  photo.decoding = "async";
  photo.src = "assets/menu/" + item.photo + ".webp?v=6";
  media.append(photo);

  if (item.tag && text().tags[item.tag]) {
    const badge = document.createElement("span");
    badge.className = "menu-tag " + item.tag;
    badge.textContent = text().tags[item.tag];
    media.append(badge);
  }

  const body = document.createElement("div");
  body.className = "menu-card-body";
  const head = document.createElement("div");
  head.className = "menu-card-head";
  const title = document.createElement("h3");
  const description = document.createElement("p");
  [title.textContent, description.textContent] = item[language];
  head.append(title);

  if (item.price) {
    const priceWrap = document.createElement("div");
    priceWrap.className = "menu-price-wrap";
    const priceEl = document.createElement("span");
    priceEl.className = "menu-price";
    priceEl.textContent = item.price;
    priceWrap.append(priceEl);
    if (item.priceNote && item.priceNote[language]) {
      const noteEl = document.createElement("small");
      noteEl.className = "menu-price-note";
      noteEl.textContent = item.priceNote[language];
      priceWrap.append(noteEl);
    }
    head.append(priceWrap);
  }

  const orderBtn = document.createElement("button");
  orderBtn.type = "button";
  orderBtn.className = "card-order-btn";
  orderBtn.textContent = text().cardOrderBtn;
  orderBtn.addEventListener("click", () => openOrderModal(item[language][0]));

  body.append(head, description, orderBtn);
  row.append(media, body);
  return row;
}

function renderMenu() {
  filterButtons.forEach((button, index) => {
    button.textContent = text().filters[index];
    button.setAttribute("aria-pressed", index === activeCategory);
    button.setAttribute("aria-selected", index === activeCategory);
  });

  const popularList = byId("popular-dishes");
  if (popularList) {
    popularList.replaceChildren(...menu.filter((item) => item.popular).map(buildMenuCard));
  }

  const normalize = (value) => value.normalize("NFD").replace(/\p{Mark}/gu, "").toLowerCase();
  const query = normalize(search.value.trim());
  const items = menu.filter((item) => {
    const matchesCategory = activeCategory === 0 || item.category === activeCategory;
    return matchesCategory && normalize(item[language].join(" ")).includes(query);
  });
  const status = byId("menu-status");
  status.hidden = !query;
  status.textContent = items.length ? text().resultCount(items.length) : text().noDishes;

  byId("dishes").replaceChildren(...items.map(buildMenuCard));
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
  const displayDate = new Intl.DateTimeFormat("tr-TR", {
    dateStyle: "long", timeZone: "UTC",
  }).format(new Date(date.value + "T12:00:00Z"));
  const areaTr = area && area.value === "cabin" ? copy.tr.areaOptions.cabin : copy.tr.areaOptions.main;
  request.value = copy.tr.message(displayDate, time.value, guests.value, areaTr);
  const whatsappUrl = "https://wa.me/" + restaurant.whatsapp + "?text=" + encodeURIComponent(request.value);
  const whatsapp = byId("whatsapp");
  if (restaurant.whatsapp) {
    whatsapp.href = whatsappUrl;
    whatsapp.hidden = false;
  }
  byId("result").hidden = false;
  return whatsappUrl;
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
  document.querySelectorAll("[data-alt]").forEach((image) => { image.alt = text()[image.dataset.alt]; });
  request.setAttribute("aria-label", text().requestLabel);
  if (selectedDishName && !orderModal.hidden) {
    dishNote.textContent = text().selectedDishPrefix + selectedDishName;
  }
  byId("request-status").textContent = "";
  byId("address-status").textContent = "";
  if (area) {
    const selectedArea = area.value || "main";
    area.replaceChildren(
      new Option(text().areaOptions.main, "main", selectedArea === "main", selectedArea === "main"),
      new Option(text().areaOptions.cabin, "cabin", selectedArea === "cabin", selectedArea === "cabin"),
    );
  }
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
  const whatsappUrl = showRequest();
  request.focus();
  if (whatsappUrl) {
    window.open(whatsappUrl, "_blank", "noopener");
  }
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

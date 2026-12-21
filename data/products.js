// =====================================================
// TUTIBREATH БАЗА ТОВАРОВ
// Все данные о товарах меняйте в основном в этом файле.
//
// СКИДКА НА ТОВАР:   sale:true, salePercent:15      (цена пересчитается сама,
//                    старая цена будет зачёркнута)
// ЗНАЧКИ (Хит/Новинка/Аромат дня) и «характер аромата» — в файле data/meta.js
// ОБЩИЕ НАСТРОЙКИ (телефон, промокод, акции) — в файле data/config.js
// =====================================================
const PRODUCTS = [

  {
    id:"p95",
    type:"perfume",
    category:"original",
    marka: "ByBozo",
    name:"Topless",
    tags:["original","унисекс"],
    description:"Оригинальная парфюмерия.",
    image:"images/perfumes/bybozo-topless.webp",
    sizes:[{label:"10 мл",price:2477}, ],
    sale:false,
    featured:true
  },

   {
    id:"p94",
    type:"perfume",
    category:"original",
    marka: "Essential Parfums",
    name:"Bois Imperial",
    tags:["original","унисекс"],
    description:"Оригинальная парфюмерия.",
    image:"images/perfumes/bois-imperial-essential-parfums.webp",
    sizes:[{label:"10 мл",price:1666}, ],
    sale:false,
    featured:true
  },

  {
  id: "p93",
  type: "perfume",
  category: "на_разлив",
  marka: "Armand Basi",
  name: "In Red",
  tags: ["armand basi", "in red", "мужской", "men"],
  description: "парфюмерия на разлив .",
  image: "images/perfumes/armand-basi-in-red.webp",
  sizes: [
    { label: "10 мл", price: 312 },
    { label: "12 мл", price: 374 },
    { label: "15 мл", price: 468 },
    { label: "20 мл", price: 624 },
    { label: "25 мл", price: 780 },
    { label: "30 мл", price: 936 },
    { label: "50 мл", price: 1560 },
    { label: "100 мл", price: 3120 }
  ],
  sale: false,
  featured: false
},
{
  id: "p92",
  type: "perfume",
  category: "на_разлив",
  marka: "Orto Parisi",
  name: "Megamare",
  tags: ["orto parisi", "megamare", "унисекс", "unisex"],
  description: "парфюмерия на разлив .",
  image: "images/perfumes/orto-parisi-megamare.webp",
  sizes: [
    { label: "10 мл", price: 1922 },
    { label: "12 мл", price: 2306 },
    { label: "15 мл", price: 2883 },
    { label: "20 мл", price: 3844 },
    { label: "25 мл", price: 4805 },
    { label: "30 мл", price: 5766 },
    { label: "50 мл", price: 9610 },
    { label: "100 мл", price: 19219 }
  ],
  sale: false,
  featured: false
},
{
  id: "p91",
  type: "perfume",
  category: "на_разлив",
  marka: "Escentric Molecules",
  name: "05",
  tags: ["escentric molecules", "05", "molecule 05", "унисекс", "unisex"],
  description: "парфюмерия на разлив .",
  image: "images/perfumes/escentric-molecules-05.webp",
  sizes: [
    { label: "10 мл", price: 736 },
    { label: "12 мл", price: 884 },
    { label: "15 мл", price: 1104 },
    { label: "20 мл", price: 1473 },
    { label: "25 мл", price: 1841 },
    { label: "30 мл", price: 2209 },
    { label: "50 мл", price: 3682 },
    { label: "100 мл", price: 7363 }
  ],
  sale: false,
  featured: false
},
{
  id: "p90",
  type: "perfume",
  category: "на_разлив",
  marka: "Chanel",
  name: "No 5",
  tags: ["chanel", "no 5", "chanel no 5", "женский", "women"],
  description: "парфюмерия на разлив .",
  image: "images/perfumes/chanel-no-5.webp",
  sizes: [
    { label: "10 мл", price: 275 },
    { label: "12 мл", price: 329 },
    { label: "15 мл", price: 412 },
    { label: "20 мл", price: 549 },
    { label: "25 мл", price: 686 },
    { label: "30 мл", price: 824 },
    { label: "50 мл", price: 1373 },
    { label: "100 мл", price: 2746 }
  ],
  sale: false,
  featured: false
},
{
  id: "p89",
  type: "perfume",
  category: "на_разлив",
  marka: "Chanel",
  name: "Chance Tendre",
  tags: ["chanel", "chance", "chance tendre", "женский", "women"],
  description: "парфюмерия на разлив .",
  image: "images/perfumes/chanel-chance-tendre.webp",
  sizes: [
    { label: "10 мл", price: 362 },
    { label: "12 мл", price: 434 },
    { label: "15 мл", price: 543 },
    { label: "20 мл", price: 724 },
    { label: "25 мл", price: 905 },
    { label: "30 мл", price: 1086 },
    { label: "50 мл", price: 1810 },
    { label: "100 мл", price: 3619 }
  ],
  sale: false,
  featured: false
},
{
  id: "p88",
  type: "perfume",
  category: "на_разлив",
  marka: "Trussardi",
  name: "Donna",
  tags: ["trussardi", "donna", "женский", "women"],
  description: "парфюмерия на разлив .",
  image: "images/perfumes/trussardi-donna.webp",
  sizes: [
    { label: "10 мл", price: 312 },
    { label: "12 мл", price: 374 },
    { label: "15 мл", price: 468 },
    { label: "20 мл", price: 624 },
    { label: "25 мл", price: 780 },
    { label: "30 мл", price: 936 },
    { label: "50 мл", price: 1560 },
    { label: "100 мл", price: 3120 }
  ],
  sale: false,
  featured: false
},
{
  id: "p87",
  type: "perfume",
  category: "на_разлив",
  marka: "Marc Antoine Barrois",
  name: "Aldebaran",
  tags: ["marc antoine barrois", "aldebaran", "унисекс", "unisex"],
  description: "парфюмерия на разлив .",
  image: "images/perfumes/marc-antoine-barrois-aldebaran.webp",
  sizes: [
    { label: "10 мл", price: 997 },
    { label: "12 мл", price: 1197 },
    { label: "15 мл", price: 1496 },
    { label: "20 мл", price: 1995 },
    { label: "25 мл", price: 2494 },
    { label: "30 мл", price: 2992 },
    { label: "50 мл", price: 4987 },
    { label: "100 мл", price: 9974 }
  ],
  sale: false,
  featured: false
},
{
  id: "p86",
  type: "perfume",
  category: "на_разлив",
  marka: "Le Labo",
  name: "Santal 33",
  tags: ["le labo", "santal 33", "унисекс", "unisex"],
  description: "парфюмерия на разлив .",
  image: "images/perfumes/le-labo-santal-33.webp",
  sizes: [
    { label: "10 мл", price: 424 },
    { label: "12 мл", price: 509 },
    { label: "15 мл", price: 636 },
    { label: "20 мл", price: 849 },
    { label: "25 мл", price: 1061 },
    { label: "30 мл", price: 1273 },
    { label: "50 мл", price: 2122 },
    { label: "100 мл", price: 4243 }
  ],
  sale: false,
  featured: false
},
{
  id: "p85",
  type: "perfume",
  category: "на_разлив",
  marka: "Louis Vuitton",
  name: "Symphony",
  tags: ["louis vuitton", "symphony", "унисекс", "unisex"],
  description: "парфюмерия на разлив .",
  image: "images/perfumes/louis-vuitton-symphony.webp",
  sizes: [
    { label: "10 мл", price: 911 },
    { label: "12 мл", price: 1093 },
    { label: "15 мл", price: 1367 },
    { label: "20 мл", price: 1822 },
    { label: "25 мл", price: 2278 },
    { label: "30 мл", price: 2733 },
    { label: "50 мл", price: 4555 },
    { label: "100 мл", price: 9110 }
  ],
  sale: false,
  featured: false
},
{
  id: "p84",
  type: "perfume",
  category: "на_разлив",
  marka: "Creed",
  name: "Eladaria",
  tags: ["eladaria", "женский", "women"],
  description: "парфюмерия на разлив .",
  image: "images/perfumes/eladaria.webp",
  sizes: [
    { label: "10 мл", price: 290 },
    { label: "12 мл", price: 348 },
    { label: "15 мл", price: 435 },
    { label: "20 мл", price: 580 },
    { label: "25 мл", price: 725 },
    { label: "30 мл", price: 869 },
    { label: "50 мл", price: 1449 },
    { label: "100 мл", price: 2898 }
  ],
  sale: false,
  featured: false
},

  {
  id: "p83",
  type: "perfume",
  category: "на_разлив",
  marka: "Ex Nihilo",
  name: "Blue Talisman",
  tags: ["ex nihilo", "blue talisman", "унисекс", "unisex"],
  description: "парфюмерия на разлив .",
  image: "images/perfumes/ex-nihilo-blue-talisman.webp",
  sizes: [
    { label: "10 мл", price: 697 },
    { label: "12 мл", price: 837 },
    { label: "15 мл", price: 1046 },
    { label: "20 мл", price: 1395 },
    { label: "25 мл", price: 1744 },
    { label: "30 мл", price: 2092 },
    { label: "50 мл", price: 3487 },
    { label: "100 мл", price: 6974 }
  ],
  sale: false,
  featured: false
},

{
  id: "p82",
  type: "perfume",
  category: "на_разлив",
  marka: "Ex Nihilo",
  name: "Fleur Narcotique",
  tags: ["ex nihilo", "fleur narcotique", "унисекс", "unisex"],
  description: "парфюмерия на разлив .",
  image: "images/perfumes/ex-nihilo-fleur-narcotique.webp",
  sizes: [
    { label: "10 мл", price: 649 },
    { label: "12 мл", price: 779 },
    { label: "15 мл", price: 973 },
    { label: "20 мл", price: 1298 },
    { label: "25 мл", price: 1622 },
    { label: "30 мл", price: 1947 },
    { label: "50 мл", price: 3245 },
    { label: "100 мл", price: 6490 }
  ],
  sale: false,
  featured: false
},

  {
    id:"p81",
    type:"perfume",
    category:"original",
    marka: "ByBozo",
    name:"ByBozo Habibi",
    tags:["original","унисекс"],
    description:"Оригинальная парфюмерия.",
    image:"images/perfumes/bybozo-habibi.webp",
    sizes:[{label:"10 мл",price:2381}, {label:"20 мл",price:4760}, ],
    sale:false,
    featured:true
  },

    {
    id:"p80",
    type:"perfume",
    category:"original",
    marka: "ByBozo",
    name:"ByBozo Sea Breeze",
    tags:["original","унисекс"],
    description:"Оригинальная парфюмерия.",
    image:"images/perfumes/bybozo-sea-breeze.webp",
    sizes:[{label:"10 мл",price:2048}, {label:"20 мл",price:4094}, {label:"30 мл",price:6141}, ],
    sale:false,
    featured:true
  },

  {
  id: "p79",
  type: "perfume",
  category: "на_разлив",
  marka: "Lattafa",
  name: "Yara",
  tags: ["lattafa", "yara", "женский", "women"],
  description: "парфюмерия на разлив .",
  image: "images/perfumes/lattafa-yara.webp",
  sizes: [
    { label: "10 мл", price: 288 },
    { label: "12 мл", price: 360 },
    { label: "15 мл", price: 435 },
    { label: "20 мл", price: 579 },
    { label: "25 мл", price: 723 },
    { label: "30 мл", price: 867 },
    { label: "50 мл", price: 1446 },
    { label: "100 мл", price: 2895 }
  ],
  sale: false,
  featured: false
},

{
  id: "p78",
  type: "perfume",
  category: "на_разлив",
  marka: "Marc Antoine Barrois",
  name: "Tilia",
  tags: ["marc antoine barrois", "tilia", "унисекс", "unisex"],
  description: "парфюмерия на разлив .",
  image: "images/perfumes/marc-antoine-barrois-tilia.webp",
  sizes: [
    { label: "10 мл", price: 468 },
    { label: "12 мл", price: 585 },
    { label: "15 мл", price: 705 },
    { label: "20 мл", price: 939 },
    { label: "25 мл", price: 1173 },
    { label: "30 мл", price: 1407 },
    { label: "50 мл", price: 2346 },
    { label: "100 мл", price: 4695 }
  ],
  sale: false,
  featured: false
},

{
  id: "p77",
  type: "perfume",
  category: "на_разлив",
  marka: "Byredo",
  name: "Mojave Ghost",
  tags: ["byredo", "mojave ghost", "унисекс", "unisex"],
  description: "парфюмерия на разлив .",
  image: "images/perfumes/byredo-mojave-ghost.webp",
  sizes: [
    { label: "10 мл", price: 384 },
    { label: "12 мл", price: 480 },
    { label: "15 мл", price: 579 },
    { label: "20 мл", price: 771 },
    { label: "25 мл", price: 963 },
    { label: "30 мл", price: 1155 },
    { label: "50 мл", price: 1926 },
    { label: "100 мл", price: 3855 }
  ],
  sale: false,
  featured: false
},

  {
  id: "p76",
  type: "perfume",
  category: "на_разлив",
  marka: "Lanvin",
  name: "Eclat",
  tags: ["lanvin", "eclat", "женский", "women"],
  description: "парфюмерия на разлив .",
  image: "images/perfumes/lanvin-eclat.webp",
  sizes: [
    { label: "10 мл", price: 288 },
    { label: "12 мл", price: 360 },
    { label: "15 мл", price: 435 },
    { label: "20 мл", price: 579 },
    { label: "25 мл", price: 723 },
    { label: "30 мл", price: 867 },
    { label: "50 мл", price: 1446 },
    { label: "100 мл", price: 2895 }
  ],
  sale: false,
  featured: false
},

  {
  id: "p75",
  type: "perfume",
  category: "на_разлив",
  marka: "Attar Collection",
  name: "Crystal Love For Her",
  tags: ["attar collection", "crystal love", "crystal love for her", "женский", "women"],
  description: "парфюмерия на разлив .",
  image: "images/perfumes/attar-collection-crystal-love-for-her.webp",
  sizes: [
    { label: "10 мл", price: 324 },
    { label: "12 мл", price: 405 },
    { label: "15 мл", price: 489 },
    { label: "20 мл", price: 651 },
    { label: "25 мл", price: 813 },
    { label: "30 мл", price: 975 },
    { label: "50 мл", price: 1626 },
    { label: "100 мл", price: 3255 }
  ],
  sale: false,
  featured: false
},

{
  id: "p74",
  type: "perfume",
  category: "на_разлив",
  marka: "Avon",
  name: "Today",
  tags: ["avon", "today", "женский", "women"],
  description: "парфюмерия на разлив .",
  image: "images/perfumes/avon-today.webp",
  sizes: [
    { label: "10 мл", price: 324 },
    { label: "12 мл", price: 405 },
    { label: "15 мл", price: 489 },
    { label: "20 мл", price: 651 },
    { label: "25 мл", price: 813 },
    { label: "30 мл", price: 975 },
    { label: "50 мл", price: 1626 },
    { label: "100 мл", price: 3255 }
  ],
  sale: false,
  featured: false
},

  {
  id: "p73",
  type: "perfume",
  category: "на_разлив",
  marka: "Amouage",
  name: "Interlude",
  tags: ["amouage", "interlude", "мужской", "men"],
  description: "парфюмерия на разлив .",
  image: "images/perfumes/amouage-interlude.webp",
  sizes: [
    { label: "10 мл", price: 396 },
    { label: "12 мл", price: 495 },
    { label: "15 мл", price: 597 },
    { label: "20 мл", price: 795 },
    { label: "25 мл", price: 1008 },
    { label: "30 мл", price: 1209 },
    { label: "50 мл", price: 2016 },
    { label: "100 мл", price: 4032 }
  ],
  sale: false,
  featured: false
},

{
  id: "p72",
  type: "perfume",
  category: "на_разлив",
  marka: "Givenchy",
  name: "L'Interdit Rouge",
  tags: ["givenchy", "l'interdit", "l'interdit rouge", "женский", "women"],
  description: "парфюмерия на разлив .",
  image: "images/perfumes/givenchy-l-interdit-rouge.webp",
  sizes: [
    { label: "10 мл", price: 552 },
    { label: "12 мл", price: 690 },
    { label: "15 мл", price: 831 },
    { label: "20 мл", price: 1107 },
    { label: "25 мл", price: 1383 },
    { label: "30 мл", price: 1659 },
    { label: "50 мл", price: 2766 },
    { label: "100 мл", price: 5535 }
  ],
  sale: false,
  featured: false
},

{
  id: "p71",
  type: "perfume",
  category: "на_разлив",
  marka: "Giorgio Armani",
  name: "My Way Intense",
  tags: ["giorgio armani", "my way", "my way intense", "женский", "women"],
  description: "парфюмерия на разлив .",
  image: "images/perfumes/giorgio-armani-my-way-intense.webp",
  sizes: [
    { label: "10 мл", price: 375 },
    { label: "12 мл", price: 465 },
    { label: "15 мл", price: 561 },
    { label: "20 мл", price: 750 },
    { label: "25 мл", price: 936 },
    { label: "30 мл", price: 1122 },
    { label: "50 мл", price: 1872 },
    { label: "100 мл", price: 3744 }
  ],
  sale: false,
  featured: false
},

  {
  id: "p70",
  type: "perfume",
  category: "на_разлив",
  marka: "Memo Paris",
  name: "Marfa",
  tags: ["memo paris", "marfa", "унисекс", "unisex"],
  description: "парфюмерия на разлив .",
  image: "images/perfumes/memo-paris-marfa.webp",
  sizes: [
    { label: "10 мл", price: 360 },
    { label: "12 мл", price: 432 },
    { label: "15 мл", price: 543 },
    { label: "20 мл", price: 723 },
    { label: "25 мл", price: 903 },
    { label: "30 мл", price: 1083 },
    { label: "50 мл", price: 1806 },
    { label: "100 мл", price: 3615 }
  ],
  sale: false,
  featured: false
},

{
  id: "p69",
  type: "perfume",
  category: "на_разлив",
  marka: "Prada",
  name: "Paradoxe",
  tags: ["prada", "paradoxe", "женский", "women"],
  description: "парфюмерия на разлив .",
  image: "images/perfumes/prada-paradoxe.webp",
  sizes: [
    { label: "10 мл", price: 636 },
    { label: "12 мл", price: 795 },
    { label: "15 мл", price: 957 },
    { label: "20 мл", price: 1275 },
    { label: "25 мл", price: 1593 },
    { label: "30 мл", price: 1911 },
    { label: "50 мл", price: 3186 },
    { label: "100 мл", price: 6375 }
  ],
  sale: false,
  featured: false
}, 

  {
  id: "p68",
  type: "perfume",
  category: "на_разлив",
  marka: "Parfums de Marly",
  name: "Oriana",
  tags: ["parfums de marly", "oriana", "женский", "women"],
  description: "парфюмерия на разлив .",
  image: "images/perfumes/parfums-de-marly-oriana.webp",
  sizes: [
    { label: "10 мл", price: 396 },
    { label: "12 мл", price: 495 },
    { label: "15 мл", price: 597 },
    { label: "20 мл", price: 795 },
    { label: "25 мл", price: 993 },
    { label: "30 мл", price: 1191 },
    { label: "50 мл", price: 1986 },
    { label: "100 мл", price: 3975 }
  ],
  sale: false,
  featured: false
},

  {
  id: "p67",
  type: "perfume",
  category: "на_разлив",
  marka: "Montale",
  name: "Soleil de Capri",
  tags: ["montale", "soleil de capri", "унисекс", "unisex"],
  description: "парфюмерия на разлив .",
  image: "images/perfumes/montale-soleil-de-capri.webp",
  sizes: [
    { label: "10 мл", price: 252 },
    { label: "12 мл", price: 315 },
    { label: "15 мл", price: 381 },
    { label: "20 мл", price: 507 },
    { label: "25 мл", price: 633 },
    { label: "30 мл", price: 759 },
    { label: "50 мл", price: 1266 },
    { label: "100 мл", price: 2535 }
  ],
  sale: false,
  featured: false
},

  {
  id: "p66",
  type: "perfume",
  category: "на_разлив",
  marka: "Lacoste",
  name: "Pour Femme",
  tags: ["lacoste", "pour femme", "женский", "women"],
  description: "парфюмерия на разлив .",
  image: "images/perfumes/lacoste-pour-femme.webp",
  sizes: [
    { label: "10 мл", price: 288 },
    { label: "12 мл", price: 360 },
    { label: "15 мл", price: 435 },
    { label: "20 мл", price: 579 },
    { label: "25 мл", price: 723 },
    { label: "30 мл", price: 867 },
    { label: "50 мл", price: 1446 },
    { label: "100 мл", price: 2895 }
  ],
  sale: false,
  featured: false
},

  {
  id: "p65",
  type: "perfume",
  category: "на_разлив",
  marka: "Nejma",
  name: "Nejma 7",
  tags: ["nejma", "nejma 7", "унисекс", "unisex"],
  description: "парфюмерия на разлив .",
  image: "images/perfumes/nejma-7.webp",
  sizes: [
    { label: "10 мл", price: 444 },
    { label: "12 мл", price: 555 },
    { label: "15 мл", price: 669 },
    { label: "20 мл", price: 891 },
    { label: "25 мл", price: 1113 },
    { label: "30 мл", price: 1335 },
    { label: "50 мл", price: 2226 },
    { label: "100 мл", price: 4455 }
  ],
  sale: false,
  featured: false
},

  {
  id: "p64",
  type: "perfume",
  category: "на_разлив",
  marka: "Tom Ford",
  name: "Bitter Peach",
  tags: ["tom ford", "bitter peach", "унисекс", "unisex"],
  description: "парфюмерия на разлив .",
  image: "images/perfumes/tom-ford-bitter-peach.webp",
  sizes: [
    { label: "10 мл", price: 444 },
    { label: "12 мл", price: 555 },
    { label: "15 мл", price: 669 },
    { label: "20 мл", price: 891 },
    { label: "25 мл", price: 1113 },
    { label: "30 мл", price: 1335 },
    { label: "50 мл", price: 2226 },
    { label: "100 мл", price: 4455 }
  ],
  sale: false,
  featured: false
},

  {
  id: "p63",
  type: "perfume",
  category: "на_разлив",
  marka: "Tom Ford",
  name: "Vanilla Sex",
  tags: ["tom ford", "vanilla", "vanilla sex", "унисекс", "unisex"],
  description: "парфюмерия на разлив .",
  image: "images/perfumes/tom-ford-vanilla-sex.webp",
  sizes: [
    { label: "10 мл", price: 444 },
    { label: "12 мл", price: 555 },
    { label: "15 мл", price: 669 },
    { label: "20 мл", price: 891 },
    { label: "25 мл", price: 1113 },
    { label: "30 мл", price: 1335 },
    { label: "50 мл", price: 2226 },
    { label: "100 мл", price: 4455 }
  ],
  sale: false,
  featured: false
},

  {
  id: "p62",
  type: "perfume",
  category: "на_разлив",
  marka: "Narciso Rodriguez",
  name: "Pure Musc For Her",
  tags: ["narciso rodriguez", "pure musc", "pure musc for her", "женский", "women"],
  description: "парфюмерия на разлив .",
  image: "images/perfumes/narciso-rodriguez-pure-musc-for-her.webp",
  sizes: [
    { label: "10 мл", price: 612 },
    { label: "12 мл", price: 765 },
    { label: "15 мл", price: 921 },
    { label: "20 мл", price: 1227 },
    { label: "25 мл", price: 1533 },
    { label: "30 мл", price: 1839 },
    { label: "50 мл", price: 3066 },
    { label: "100 мл", price: 6135 }
  ],
  sale: false,
  featured: false
},

  {
  id: "p61",
  type: "perfume",
  category: "на_разлив",
  marka: "Giorgio Armani",
  name: "Acqua di Giò Parfum",
  tags: ["giorgio armani", "acqua di gio", "acqua di gio parfum", "мужской", "men"],
  description: "парфюмерия на разлив .",
  image: "images/perfumes/giorgio-armani-acqua-di-gio-parfum.webp",
  sizes: [
    { label: "10 мл", price: 276 },
    { label: "12 мл", price: 345 },
    { label: "15 мл", price: 417 },
    { label: "20 мл", price: 555 },
    { label: "25 мл", price: 693 },
    { label: "30 мл", price: 831 },
    { label: "50 мл", price: 1386 },
    { label: "100 мл", price: 2775 }
  ],
  sale: false,
  featured: false
},

  {
  id: "p60",
  type: "perfume",
  category: "на_разлив",
  marka: "Lanvin",
  name: "Modern Princess",
  tags: ["lanvin", "modern princess", "женский", "women"],
  description: "парфюмерия на разлив .",
  image: "images/perfumes/lanvin-modern-princess.webp",
  sizes: [
    { label: "10 мл", price: 444 },
    { label: "12 мл", price: 555 },
    { label: "15 мл", price: 669 },
    { label: "20 мл", price: 891 },
    { label: "25 мл", price: 1113 },
    { label: "30 мл", price: 1335 },
    { label: "50 мл", price: 2226 },
    { label: "100 мл", price: 4455 }
  ],
  sale: false,
  featured: false
},

{
  id: "p59",
  type: "perfume",
  category: "на_разлив",
  marka: "Byredo",
  name: "Blanche",
  tags: ["byredo", "blanche", "женский", "women"],
  description: "парфюмерия на разлив .",
  image: "images/perfumes/byredo-blanche.webp",
  sizes: [
    { label: "10 мл", price: 372 },
    { label: "12 мл", price: 465 },
    { label: "15 мл", price: 561 },
    { label: "20 мл", price: 747 },
    { label: "25 мл", price: 933 },
    { label: "30 мл", price: 1119 },
    { label: "50 мл", price: 1866 },
    { label: "100 мл", price: 3735 }
  ],
  sale: false,
  featured: false
},

{
  id: "p58",
  type: "perfume",
  category: "на_разлив",
  marka: "Attar Collection",
  name: "Hayati",
  tags: ["attar collection", "hayati", "унисекс", "unisex"],
  description: "парфюмерия на разлив .",
  image: "images/perfumes/attar-collection-hayati.webp",
  sizes: [
    { label: "10 мл", price: 327 },
    { label: "12 мл", price: 405 },
    { label: "15 мл", price: 486 },
    { label: "20 мл", price: 651 },
    { label: "25 мл", price: 813 },
    { label: "30 мл", price: 975 },
    { label: "50 мл", price: 1626 },
    { label: "100 мл", price: 3255 }
  ],
  sale: false,
  featured: false
},

{
  id: "p57",
  type: "perfume",
  category: "на_разлив",
  marka: "Parfums de Marly",
  name: "Delina",
  tags: ["parfums de marly", "delina", "женский", "women"],
  description: "парфюмерия на разлив .",
  image: "images/perfumes/parfums-de-marly-delina.webp",
  sizes: [
    { label: "10 мл", price: 384 },
    { label: "12 мл", price: 480 },
    { label: "15 мл", price: 579 },
    { label: "20 мл", price: 771 },
    { label: "25 мл", price: 963 },
    { label: "30 мл", price: 1155 },
    { label: "50 мл", price: 1926 },
    { label: "100 мл", price: 3855 }
  ],
  sale: false,
  featured: false
},

{
  id: "p56",
  type: "perfume",
  category: "на_разлив",
  marka: "Trussardi",
  name: "My Land",
  tags: ["trussardi", "my land", "мужской", "men"],
  description: "парфюмерия на разлив .",
  image: "images/perfumes/trussardi-my-land.webp",
  sizes: [
    { label: "10 мл", price: 432 },
    { label: "12 мл", price: 540 },
    { label: "15 мл", price: 651 },
    { label: "20 мл", price: 867 },
    { label: "25 мл", price: 1083 },
    { label: "30 мл", price: 1299 },
    { label: "50 мл", price: 2166 },
    { label: "100 мл", price: 4335 }
  ],
  sale: false,
  featured: false
},


{
  id: "p55",
  type: "perfume",
  category: "на_разлив",
  marka: "Tiziana Terenzi",
  name: "Cassiopea",
  tags: ["tiziana terenzi", "cassiopea", "унисекс", "unisex"],
  description: "парфюмерия на разлив .",
  image: "images/perfumes/tiziana-terenzi-cassiopea.webp",
  sizes: [
    { label: "10 мл", price: 360 },
    { label: "12 мл", price: 432 },
    { label: "15 мл", price: 543 },
    { label: "20 мл", price: 723 },
    { label: "25 мл", price: 903 },
    { label: "30 мл", price: 1083 },
    { label: "50 мл", price: 1806 },
    { label: "100 мл", price: 3615 }
  ],
  sale: false,
  featured: false
},

{
  id: "p54",
  type: "perfume",
  category: "на_разлив",
  marka: "Lacoste",
  name: "Pour Femme Timeless",
  tags: ["lacoste", "pour femme timeless", "женский", "women"],
  description: "парфюмерия на разлив .",
  image: "images/perfumes/lacoste-pour-femme-timeless.webp",
  sizes: [
    { label: "10 мл", price: 360 },
    { label: "12 мл", price: 432 },
    { label: "15 мл", price: 543 },
    { label: "20 мл", price: 723 },
    { label: "25 мл", price: 903 },
    { label: "30 мл", price: 1083 },
    { label: "50 мл", price: 1806 },
    { label: "100 мл", price: 3615 }
  ],
  sale: false,
  featured: false
},

{
  id: "p53",
  type: "perfume",
  category: "на_разлив",
  marka: "Narciso Rodriguez",
  name: "For Her",
  tags: ["narciso rodriguez", "for her", "женский", "women"],
  description: "парфюмерия на разлив .",
  image: "images/perfumes/narciso-rodriguez-for-her.webp",
  sizes: [
    { label: "10 мл", price: 360 },
    { label: "12 мл", price: 432 },
    { label: "15 мл", price: 543 },
    { label: "20 мл", price: 723 },
    { label: "25 мл", price: 903 },
    { label: "30 мл", price: 1083 },
    { label: "50 мл", price: 1806 },
    { label: "100 мл", price: 3615 }
  ],
  sale: false,
  featured: false
},

{
  id: "p52",
  type: "perfume",
  category: "на_разлив",
  marka: "Lancome",
  name: "Idole",
  tags: ["lancome", "idole", "женский", "women"],
  description: "парфюмерия на разлив .",
  image: "images/perfumes/lancome-idole.webp",
  sizes: [
    { label: "10 мл", price: 384 },
    { label: "12 мл", price: 480 },
    { label: "15 мл", price: 579 },
    { label: "20 мл", price: 771 },
    { label: "25 мл", price: 963 },
    { label: "30 мл", price: 1155 },
    { label: "50 мл", price: 1926 },
    { label: "100 мл", price: 3855 }
  ],
  sale: false,
  featured: false
},

{
  id: "p51",
  type: "perfume",
  category: "на_разлив",
  marka: "Marc Antoine Barrois",
  name: "Ganymede",
  tags: ["marc antoine barrois", "ganymede", "унисекс", "unisex"],
  description: "парфюмерия на разлив .",
  image: "images/perfumes/marc-antoine-barrois-ganymede.webp",
  sizes: [
    { label: "10 мл", price: 1380 },
    { label: "12 мл", price: 1725 },
    { label: "15 мл", price: 2073 },
    { label: "20 мл", price: 2763 },
    { label: "25 мл", price: 3453 },
    { label: "30 мл", price: 4143 },
    { label: "50 мл", price: 6906 },
    { label: "100 мл", price: 13815 }
  ],
  sale: false,
  featured: false
},

{
  id: "p50",
  type: "perfume",
  category: "на_разлив",
  marka: "Kilian",
  name: "Good Girl Gone Bad",
  tags: ["kilian", "good girl gone bad", "женский", "women"],
  description: "парфюмерия на разлив .",
  image: "images/perfumes/kilian-good-girl-gone-bad.webp",
  sizes: [
    { label: "10 мл", price: 576 },
    { label: "12 мл", price: 720 },
    { label: "15 мл", price: 867 },
    { label: "20 мл", price: 1155 },
    { label: "25 мл", price: 1443 },
    { label: "30 мл", price: 1731 },
    { label: "50 мл", price: 3606 },
    { label: "100 мл", price: 5775 }
  ],
  sale: false,
  featured: false
},

{
  id: "p49",
  type: "perfume",
  category: "на_разлив",
  marka: "Thomas Kosmala",
  name: "No 4 Apres",
  tags: ["thomas kosmala", "no 4 apres", "унисекс", "unisex"],
  description: "парфюмерия на разлив .",
  image: "images/perfumes/thomas-kosmala-no-4-apres.webp",
  sizes: [
    { label: "10 мл", price: 540 },
    { label: "12 мл", price: 675 },
    { label: "15 мл", price: 813 },
    { label: "20 мл", price: 1083 },
    { label: "25 мл", price: 1353 },
    { label: "30 мл", price: 1623 },
    { label: "50 мл", price: 2706 },
    { label: "100 мл", price: 5415 }
  ],
  sale: false,
  featured: false
},

{
  id: "p48",
  type: "perfume",
  category: "на_разлив",
  marka: "Antonio Banderas",
  name: "Blue Seduction",
  tags: ["antonio banderas", "blue", "blue seduction", "мужской", "men"],
  description: "парфюмерия на разлив .",
  image: "images/perfumes/antonio-banderas-blue.webp",
  sizes: [
    { label: "10 мл", price: 300 },
    { label: "12 мл", price: 375 },
    { label: "15 мл", price: 453 },
    { label: "20 мл", price: 603 },
    { label: "25 мл", price: 753 },
    { label: "30 мл", price: 903 },
    { label: "50 мл", price: 1506 },
    { label: "100 мл", price: 3015 }
  ],
  sale: false,
  featured: false
},

{
  id: "p47",
  type: "perfume",
  category: "на_разлив",
  marka: "Amouage",
  name: "Guidance",
  tags: ["amouage", "guidance", "унисекс", "unisex"],
  description: "парфюмерия на разлив .",
  image: "images/perfumes/amouage-guidance.webp",
  sizes: [
    { label: "10 мл", price: 876 },
    { label: "12 мл", price: 1095 },
    { label: "15 мл", price: 1317 },
    { label: "20 мл", price: 1755 },
    { label: "25 мл", price: 2193 },
    { label: "30 мл", price: 2631 },
    { label: "50 мл", price: 4386 },
    { label: "100 мл", price: 8775 }
  ],
  sale: false,
  featured: false
},

{
  id: "p46",
  type: "perfume",
  category: "на_разлив",
  marka: "Maison Francis Kurkdjian",
  name: "Baccarat Rouge 540",
  tags: ["maison francis kurkdjian", "baccarat rouge 540", "baccarat", "унисекс", "unisex"],
  description: "парфюмерия на разлив .",
  image: "images/perfumes/baccarat-rouge-540.webp",
  sizes: [
    { label: "10 мл", price: 648 },
    { label: "12 мл", price: 810 },
    { label: "15 мл", price: 975 },
    { label: "20 мл", price: 1299 },
    { label: "25 мл", price: 1623 },
    { label: "30 мл", price: 1947 },
    { label: "50 мл", price: 3246 },
    { label: "100 мл", price: 6495 }
  ],
  sale: false,
  featured: false
},

{
  id: "p45",
  type: "perfume",
  category: "на_разлив",
  marka: "Lacoste",
  name: "Lacoste White",
  tags: ["lacoste", "lacoste white", "мужской", "men"],
  description: "парфюмерия на разлив .",
  image: "images/perfumes/lacoste-white.webp",
  sizes: [
    { label: "10 мл", price: 288 },
    { label: "12 мл", price: 360 },
    { label: "15 мл", price: 435 },
    { label: "20 мл", price: 579 },
    { label: "25 мл", price: 723 },
    { label: "30 мл", price: 867 },
    { label: "50 мл", price: 1446 },
    { label: "100 мл", price: 2895 }
  ],
  sale: false,
  featured: false
},

{
  id: "p44",
  type: "perfume",
  category: "на_разлив",
  marka: "Kajal",
  name: "Almaz",
  tags: ["kajal", "almaz", "унисекс", "unisex"],
  description: "парфюмерия на разлив .",
  image: "images/perfumes/kajal-almaz.webp",
  sizes: [
    { label: "10 мл", price: 504 },
    { label: "12 мл", price: 630 },
    { label: "15 мл", price: 759 },
    { label: "20 мл", price: 1011 },
    { label: "25 мл", price: 1263 },
    { label: "30 мл", price: 1515 },
    { label: "50 мл", price: 2526 },
    { label: "100 мл", price: 5055 }
  ],
  sale: false,
  featured: false
},

{
  id: "p43",
  type: "perfume",
  category: "на_разлив",
  marka: "Giorgio Armani",
  name: "Acqua di Gio",
  tags: ["giorgio armani", "acqua di gio", "мужской", "men"],
  description: "парфюмерия на разлив .",
  image: "images/perfumes/acqua-di-gio-giorgio-armani.webp",
  sizes: [
    { label: "10 мл", price: 327 },
    { label: "12 мл", price: 405 },
    { label: "15 мл", price: 486 },
    { label: "20 мл", price: 651 },
    { label: "25 мл", price: 813 },
    { label: "30 мл", price: 975 },
    { label: "50 мл", price: 1626 },
    { label: "100 мл", price: 3255 }
  ],
  sale: false,
  featured: false
},

{
  id: "p42",
  type: "perfume",
  category: "на_разлив",
  marka: "Chanel",
  name: "Chance Eau Fraîche",
  tags: ["chanel", "chance", "chance fresh", "chance eau fraiche", "женский", "women"],
  description: "парфюмерия на разлив .",
  image: "images/perfumes/chanel-chance-eau-fraiche.webp",
  sizes: [
    { label: "10 мл", price: 372 },
    { label: "12 мл", price: 465 },
    { label: "15 мл", price: 561 },
    { label: "20 мл", price: 747 },
    { label: "25 мл", price: 933 },
    { label: "30 мл", price: 1119 },
    { label: "50 мл", price: 1866 },
    { label: "100 мл", price: 3735 }
  ],
  sale: false,
  featured: false
},

{
  id: "p41",
  type: "perfume",
  category: "на_разлив",
  marka: "Versace",
  name: "Eros",
  tags: ["versace", "eros", "мужской", "men"],
  description: "парфюмерия на разлив .",
  image: "images/perfumes/versace-eros.webp",
  sizes: [
    { label: "10 мл", price: 288 },
    { label: "12 мл", price: 360 },
    { label: "15 мл", price: 435 },
    { label: "20 мл", price: 579 },
    { label: "25 мл", price: 723 },
    { label: "30 мл", price: 867 },
    { label: "50 мл", price: 1446 },
    { label: "100 мл", price: 2895 }
  ],
  sale: false,
  featured: false
},

{
  id: "p40",
  type: "perfume",
  category: "на_разлив",
  marka: "Yves Saint Laurent",
  name: "Libre",
  tags: ["yves saint laurent", "ysl", "libre", "женский", "women"],
  description: "парфюмерия на разлив .",
  image: "images/perfumes/ysl-libre.webp",
  sizes: [
    { label: "10 мл", price: 384 },
    { label: "12 мл", price: 480 },
    { label: "15 мл", price: 579 },
    { label: "20 мл", price: 771 },
    { label: "25 мл", price: 963 },
    { label: "30 мл", price: 1155 },
    { label: "50 мл", price: 1926 },
    { label: "100 мл", price: 3855 }
  ],
  sale: false,
  featured: false
},

{
  id: "p39",
  type: "perfume",
  category: "на_разлив",
  marka: "Nasomatto",
  name: "Black Afgano",
  tags: ["nasomatto", "black afgano", "afgano", "unisex", "унисекс"],
  description: "парфюмерия на разлив .",
  image: "images/perfumes/nasomatto-black-afgano.webp",
  sizes: [
    { label: "10 мл", price: 1164 },
    { label: "12 мл", price: 1455 },
    { label: "15 мл", price: 1749 },
    { label: "20 мл", price: 2331 },
    { label: "25 мл", price: 2913 },
    { label: "30 мл", price: 3495 },
    { label: "50 мл", price: 5826 },
    { label: "100 мл", price: 11655 }
  ],
  sale: false,
  featured: false
},

{
  id: "p38",
  type: "perfume",
  category: "на_разлив",
  marka: "Chanel",
  name: "Platinum Égoïste",
  tags: ["chanel", "platinum egoiste", "egoiste", "мужской", "men"],
  description: "парфюмерия на разлив .",
  image: "images/perfumes/chanel-platinum-egoiste.webp",
  sizes: [
    { label: "10 мл", price: 264 },
    { label: "12 мл", price: 330 },
    { label: "15 мл", price: 396 },
    { label: "20 мл", price: 531 },
    { label: "25 мл", price: 663 },
    { label: "30 мл", price: 795 },
    { label: "50 мл", price: 1326 },
    { label: "100 мл", price: 2655 }
  ],
  sale: false,
  featured: false
},

{
  id: "p37",
  type: "perfume",
  category: "на_разлив",
  marka: "Chanel",
  name: "Bleu de Chanel",
  tags: ["chanel", "bleu de chanel", "blue de chanel", "мужской", "men"],
  description: "парфюмерия на разлив .",
  image: "images/perfumes/bleu-de-chanel.webp",
  sizes: [
    { label: "10 мл", price: 327 },
    { label: "12 мл", price: 405 },
    { label: "15 мл", price: 486 },
    { label: "20 мл", price: 651 },
    { label: "25 мл", price: 813 },
    { label: "30 мл", price: 975 },
    { label: "50 мл", price: 1626 },
    { label: "100 мл", price: 3255 }
  ],
  sale: false,
  featured: false
},

{
  id: "p36",
  type: "perfume",
  category: "на_разлив",
  marka: "Yves Rocher",
  name: "Comme une Evidence",
  tags: ["yves rocher", "comme une evidence", "evidence", "женский", "women"],
  description: "парфюмерия на разлив .",
  image: "images/perfumes/yves-rocher-comme-une-evidence.webp",
  sizes: [
    { label: "10 мл", price: 327 },
    { label: "12 мл", price: 405 },
    { label: "15 мл", price: 486 },
    { label: "20 мл", price: 651 },
    { label: "25 мл", price: 813 },
    { label: "30 мл", price: 975 },
    { label: "50 мл", price: 1626 },
    { label: "100 мл", price: 3255 }
  ],
  sale: false,
  featured: false
},

{
  id: "p35",
  type: "perfume",
  category: "на_разлив",
  marka: "Chanel",
  name: "Coco Mademoiselle",
  tags: ["chanel", "coco mademoiselle", "mademoiselle", "женский", "women"],
  description: "парфюмерия на разлив .",
  image: "images/perfumes/chanel-coco-mademoiselle.webp",
  sizes: [
    { label: "10 мл", price: 312 },
    { label: "12 мл", price: 390 },
    { label: "15 мл", price: 471 },
    { label: "20 мл", price: 627 },
    { label: "25 мл", price: 783 },
    { label: "30 мл", price: 939 },
    { label: "50 мл", price: 1566 },
    { label: "100 мл", price: 3135 }
  ],
  sale: false,
  featured: false
},

  {
  id: "p34",
  type: "perfume",
  category: "на_разлив",
  marka: "Dolce&Gabbana",
  name: "Anthology L'Imperatrice 3",
  tags: ["dolce&gabbana", "d&g", "l'imperatrice", "l'imperatrice 3", "anthology", "женский", "women"],
  description: "парфюмерия на разлив .",
  image: "images/perfumes/dg-limperatrice-3.webp",
  sizes: [
    { label: "10 мл", price: 327 },
    { label: "12 мл", price: 405 },
    { label: "15 мл", price: 486 },
    { label: "20 мл", price: 651 },
    { label: "25 мл", price: 813 },
    { label: "30 мл", price: 975 },
    { label: "50 мл", price: 1626 },
    { label: "100 мл", price: 3255 }
  ],
  sale: false,
  featured: false
},

  {
    id:"p33",
    type:"perfume",
    category:"original",
    marka: "Chanel",
    name:"Allure Homme Sport Chanel",
    tags:["original","мужской"],
    description:"Оригинальная парфюмерия.",
    image:"images/perfumes/allure-homme-sport-chanel.webp",
    sizes:[{label:"10 мл",price:2710}],
    sale:false,
    featured:true
  },

  {
    id:"p32",
    type:"perfume",
    category:"original",
    marka: "Dolce Gabbana",
    name:"Dolce Gabbana Lily",
    tags:["original","женский"],
    description:"Оригинальная парфюмерия.",
    image:"images/perfumes/dolce-gabbana-lily.webp",
    sizes:[{label:"10 мл",price:1538}, {label:"20 мл",price:2976}, {label:"30 мл",price:4314}],
    sale:false,
    featured:true
  },

  {
    id:"p31",
    type:"perfume",
    category:"original",
    marka: "Giorgio Armani",
    name:"Acqua di Gio Giorgio Armani",
    tags:["original","мужской"],
    description:"Оригинальная парфюмерия.",
    image:"images/perfumes/acqua-di-gio-giorgio-armani.webp",
    sizes:[{label:"10 мл",price:1231}, {label:"20 мл",price:2362}, {label:"30 мл",price:4093}],
    sale:false,
    featured:true
  },

   {
    id:"p30",
    type:"perfume",
    category:"original",
    marka: "ZarkoPerfume",
    name:"Sending love Zarkoperfume",
    tags:["original","унисекс"],
    description:"Оригинальная парфюмерия.",
    image:"images/perfumes/zarkoperfume-sending-love.webp",
    sizes:[{label:"10 мл",price:1594}],
    sale:false,
    featured:true
  },

  {
    id: "p29",
    type: "perfume",
    category: "на_разлив",
    marka: "Zarkoperfume",
    name: "Pink Molecule 090.09",
    tags: ["zarkoperfume", "pink molecule", "090.09", "unisex", "унисекс"],
    description: "парфюмерия на разлив .",
    image: "images/perfumes/pink-molecule-090-09.webp",
    sizes: [
      { label: "10 мл", price: 663 },
      { label: "12 мл", price: 825 },
      { label: "15 мл", price: 993 },
      { label: "20 мл", price: 1323 },
      { label: "25 мл", price: 1653 },
      { label: "30 мл", price: 1983 },
      { label: "50 мл", price: 3306 },
      { label: "100 мл", price: 6615 }
    ],
    sale: false,
    featured: true
  },


  {
    id: "p28",
    type: "perfume",
    category: "на_разлив",
    marka: "Byredo",
    name: "Bal d'Afrique Byredo",
    tags: ["byredo", "bal d'afrique", "unisex", "унисекс"],
    description: "парфюмерия на разлив .",
    image: "images/perfumes/bal-d-afrique-byredo.webp",
    sizes: [
      { label: "10 мл", price: 480 },
      { label: "12 мл", price: 600 },
      { label: "15 мл", price: 723 },
      { label: "20 мл", price: 963 },
      { label: "25 мл", price: 1203 },
      { label: "30 мл", price: 1443 },
      { label: "50 мл", price: 2406 },
      { label: "100 мл", price: 4815 }
    ],
    sale: false,
    featured: true
  },

  {
    id: "p27",
    type: "perfume",
    category: "на_разлив",
    marka: "Guerlain",
    name: "Aqua Allegoria Mandarine Basilic",
    tags: ["guerlain", "aqua allegoria", "mandarine basilic", "woman", "женский"],
    description: "парфюмерия на разлив .",
    image: "images/perfumes/aqua-allegoria-mandarine-basilic.webp",
    sizes: [
      { label: "10 мл", price: 480 },
      { label: "12 мл", price: 720 },
      { label: "15 мл", price: 867 },
      { label: "20 мл", price: 1155 },
      { label: "25 мл", price: 1443 },
      { label: "30 мл", price: 1731 },
      { label: "50 мл", price: 2406 },
      { label: "100 мл", price: 5775 }
    ],
    sale: false,
    featured: true
  },

  {
    id: "p26",
    type: "perfume",
    category: "на_разлив",
    marka: "Kilian",
    name: "Angels' Share By Kilian",
    tags: ["kilian", "angels share", "unisex", "унисекс"],
    description: "парфюмерия на разлив .",
    image: "images/perfumes/angels-share-kilian.webp",
    sizes: [
      { label: "10 мл", price: 480 },
      { label: "12 мл", price: 720 },
      { label: "15 мл", price: 867 },
      { label: "20 мл", price: 1155 },
      { label: "25 мл", price: 1443 },
      { label: "30 мл", price: 1731 },
      { label: "50 мл", price: 2406 },
      { label: "100 мл", price: 5775 }
    ],
    sale: false,
    featured: true
  },

  {
    id: "p25",
    type: "perfume",
    category: "на_разлив",
    marka: "Creed",
    name: "Creed Aventus",
    tags: ["creed", "aventus", "man", "мужской"],
    description: "парфюмерия на разлив .",
    image: "images/perfumes/creed-aventus.webp",
    sizes: [
      { label: "10 мл", price: 948 },
      { label: "12 мл", price: 1185 },
      { label: "15 мл", price: 1475 },
      { label: "20 мл", price: 1899 },
      { label: "25 мл", price: 2373 },
      { label: "30 мл", price: 2847 },
      { label: "50 мл", price: 4746 },
      { label: "100 мл", price: 9495 }
    ],
    sale: false,
    featured: true
  },

  {
    id: "p24",
    type: "perfume",
    category: "на_разлив",
    marka: "Yves Saint Laurent",
    name: "Black Opium",
    tags: ["ysl", "black opium", "opium black", "woman", "женский"],
    description: "парфюмерия на разлив .",
    image: "images/perfumes/black-opium.webp",
    sizes: [
      { label: "10 мл", price: 327 },
      { label: "12 мл", price: 405 },
      { label: "15 мл", price: 486 },
      { label: "20 мл", price: 651 },
      { label: "25 мл", price: 813 },
      { label: "30 мл", price: 975 },
      { label: "50 мл", price: 1626 },
      { label: "100 мл", price: 3255 }
    ],
    sale: false,
    featured: true
  },

  {
    id: "p23",
    type: "perfume",
    category: "на_разлив",
    marka: "Victoria's Secret",
    name: "Victoria's Secret Bombshell",
    tags: ["victorias secret", "bombshell", "woman", "женский"],
    description: "парфюмерия на разлив .",
    image: "images/perfumes/victorias-secret-bombshell.webp",
    sizes: [
      { label: "10 мл", price: 264 },
      { label: "12 мл", price: 330 },
      { label: "15 мл", price: 399 },
      { label: "20 мл", price: 531 },
      { label: "25 мл", price: 663 },
      { label: "30 мл", price: 795 },
      { label: "50 мл", price: 1326 },
      { label: "100 мл", price: 2655 }
    ],
    sale: false,
    featured: true
  },

  {
    id: "p22",
    type: "perfume",
    category: "на_разлив",
    marka: "Tiziana Terenzi",
    name: "Tiziana Terenzi Kirke",
    tags: ["tiziana terenzi", "kirke", "unisex", "унисекс"],
    description: "парфюмерия на разлив .",
    image: "images/perfumes/tiziana-terenzi-kirke.webp",
    sizes: [
      { label: "10 мл", price: 912 },
      { label: "12 мл", price: 1140 },
      { label: "15 мл", price: 1371 },
      { label: "20 мл", price: 1827 },
      { label: "25 мл", price: 2283 },
      { label: "30 мл", price: 2739 },
      { label: "50 мл", price: 4566 },
      { label: "100 мл", price: 9135 }
    ],
    sale: false,
    featured: true
  },

    {
    id: "p21",
    type: "perfume",
    category: "на_разлив",
    marka: "Bvlgari",
    name: "Bvlgari Tygar",
    tags: ["bvlgari", "tygar", "le gemme", "man", "мужской"],
    description: "парфюмерия на разлив .",
    image: "images/perfumes/bvlgari-tygar.webp",
    sizes: [
      { label: "10 мл", price: 1332 },
      { label: "12 мл", price: 1665 },
      { label: "15 мл", price: 2001 },
      { label: "20 мл", price: 2667 },
      { label: "25 мл", price: 3333 },
      { label: "30 мл", price: 3999 },
      { label: "50 мл", price: 6666 },
      { label: "100 мл", price: 13335 }
    ],
    sale: false,
    featured: true
  },

  {
    id:"p20",
    type:"perfume",
    category:"original",
    marka: "Dolce Gabbana",
    name:"Dolce Gabbana Light Blue",
    tags:["original","женский"],
    description:"Оригинальная парфюмерия.",
    image:"images/perfumes/dolce-gabbana-light-blue.webp",
    sizes:[{label:"10 мл",price:2876}],
    sale:false,
    featured:true
  },

  {
    id: "p19",
    type: "perfume",
    category: "на_разлив",
    marka: "Women's Secret",
    name: "Women's Secret Candy",
    tags: ["womens secret", "candy", "woman", "женский"],
    description: "парфюмерия на разлив .",
    image: "images/perfumes/womens-secret-candy.webp",
    sizes: [
      { label: "10 мл", price: 264 },
      { label: "12 мл", price: 330 },
      { label: "15 мл", price: 399 },
      { label: "20 мл", price: 531 },
      { label: "25 мл", price: 663 },
      { label: "30 мл", price: 795 },
      { label: "50 мл", price: 1326 },
      { label: "100 мл", price: 2655 }
    ],
    sale: false,
    featured: true
  },

  {
    id: "p18",
    type: "perfume",
    category: "на_разлив",
    marka: "Dior",
    name: "Sauvage Deluxe",
    tags: ["dior", "sauvage", "man", "мужской"],
    description: "парфюмерия на разлив .",
    image: "images/perfumes/sauvage-deluxe.webp",
    sizes: [
      { label: "10 мл", price: 612 },
      { label: "12 мл", price: 765 },
      { label: "15 мл", price: 921 },
      { label: "20 мл", price: 1227 },
      { label: "25 мл", price: 1533 },
      { label: "30 мл", price: 1839 },
      { label: "50 мл", price: 3066 },
      { label: "100 мл", price: 6135 }
    ],
    sale: false,
    featured: true
  },

  {
    id: "p17",
    type: "perfume",
    category: "на_разлив",
    marka: "Versace",
    name: "Versace Bright Crystal",
    tags: ["versace", "bright crystal", "woman", "женский"],
    description: "парфюмерия на разлив .",
    image: "images/perfumes/versace-bright-crystal.webp",
    sizes: [
      { label: "10 мл", price: 327 },
      { label: "12 мл", price: 405 },
      { label: "15 мл", price: 486 },
      { label: "20 мл", price: 651 },
      { label: "25 мл", price: 813 },
      { label: "30 мл", price: 975 },
      { label: "50 мл", price: 1626 },
      { label: "100 мл", price: 3255 }
    ],
    sale: false,
    featured: true
  },

  {
    id: "p16",
    type: "perfume",
    category: "на_разлив",
    marka: "Hugo Boss",
    name: "Boss Ma Vie",
    tags: ["hugo boss", "boss ma vie", "woman", "женский"],
    description: "парфюмерия на разлив .",
    image: "images/perfumes/boss-ma-vie.webp",
    sizes: [
      { label: "10 мл", price: 312 },
      { label: "12 мл", price: 390 },
      { label: "15 мл", price: 471 },
      { label: "20 мл", price: 627 },
      { label: "25 мл", price: 783 },
      { label: "30 мл", price: 939 },
      { label: "50 мл", price: 1566 },
      { label: "100 мл", price: 3135 }
    ],
    sale: false,
    featured: true
  },

  {
    id: "p15",
    type: "perfume",
    category: "на_разлив",
    marka: "Kenzo",
    name: "L'Eau Par Kenzo",
    tags: ["kenzo", "par kenzo", "l'eau par kenzo", "woman", "женский"],
    description: "парфюмерия на разлив .",
    image: "images/perfumes/leau-par-kenzo.webp",
    sizes: [
      { label: "10 мл", price: 276 },
      { label: "12 мл", price: 345 },
      { label: "15 мл", price: 417 },
      { label: "20 мл", price: 555 },
      { label: "25 мл", price: 693 },
      { label: "30 мл", price: 831 },
      { label: "50 мл", price: 1386 },
      { label: "100 мл", price: 2775 }
    ],
    sale: false,
    featured: true
  },

    {
    id: "p14",
    type: "perfume",
    category: "на_разлив",
    marka: "Escentric Molecules",
    name: "Molecule 02 Deluxe",
    tags: ["molecule 02", "escentric molecules", "unisex", "унисекс"],
    description: "парфюмерия на разлив .",
    image: "images/perfumes/molecule-02-deluxe.webp",
    sizes: [
      { label: "10 мл", price: 1332 },
      { label: "12 мл", price: 1665 },
      { label: "15 мл", price: 2001 },
      { label: "20 мл", price: 2667 },
      { label: "25 мл", price: 3333 },
      { label: "30 мл", price: 3999 },
      { label: "50 мл", price: 6666 },
      { label: "100 мл", price: 13335 }
    ],
    sale: false,
    featured: true
  },

  {
    id: "p13",
    type: "perfume",
    category: "на_разлив",
    marka: "Tom Ford",
    name: "Tobacco Vanille Tom Ford",
    tags: [
      "tom ford",
      "tobacco vanille",
      "tobacco",
      "vanille",
      "tom ford tobacco vanille",
      "unisex",
      "унисекс"
    ],
    description: "парфюмерия на разлив.",
    image: "images/perfumes/tobacco-vanille-tom-ford.webp",
    sizes: [
      {label: "10 мл", price: 327},
      {label: "12 мл", price: 405},
      {label: "15 мл", price: 486},
      {label: "20 мл", price: 651},
      {label: "25 мл", price: 813},
      {label: "30 мл", price: 975},
      {label: "50 мл", price: 1626},
      {label: "100 мл", price: 3255}
    ],
    sale: false,
    featured: true
  },

  {
    id: "p12",
    type: "perfume",
    category: "на_разлив",
    marka: "Xerjoff",
    name: "Xerjoff Naxos 1861",
    tags: [
      "xerjoff",
      "naxos",
      "xerjoff naxos",
      "naxos 1861",
      "unisex",
      "унисекс"
    ],
    description: "парфюмерия на разлив.",
    image: "images/perfumes/xerjoff-naxos-1861.webp",
    sizes: [
      {label: "10 мл", price: 528},
      {label: "12 мл", price: 660},
      {label: "15 мл", price: 795},
      {label: "20 мл", price: 1059},
      {label: "25 мл", price: 1323},
      {label: "30 мл", price: 1587},
      {label: "50 мл", price: 2646},
      {label: "100 мл", price: 5295}
    ],
    sale: false,
    featured: true
  },


     {
    id: "p11",
    type: "perfume",
    category: "на_разлив",
    marka: "Jo Malone",
    name: "Jo Malone Wood Sage & Sea Salt",
    tags: [
      "jo malone",
      "wood sage",
      "sea salt",
      "jo malone wood sage sea salt",
      "unisex",
      "унисекс"
    ],
    description: "парфюмерия на разлив.",
    image: "images/perfumes/jo-malone-wood-sage-sea-salt.webp",
    sizes: [
      {label: "10 мл", price: 411},
      {label: "12 мл", price: 510},
      {label: "15 мл", price: 615},
      {label: "20 мл", price: 819},
      {label: "25 мл", price: 1023},
      {label: "30 мл", price: 1227},
      {label: "50 мл", price: 2046},
      {label: "100 мл", price: 4095}
    ],
    sale: false,
    featured: true
  },

    // =====================================================
  // CHANEL CHANCE
  // =====================================================
  {
    id: "p10",
    type: "perfume",
    category: "на_разлив",
    marka: "Chanel",
    name: "Chanel Chance",
    tags: ["chanel", "chance", "chanel chance", "woman", "женский"],
    description: "парфюмерия на разлив.",
    image: "images/perfumes/chanel-chance.webp",
    sizes: [
      {label: "10 мл", price: 288},
      {label: "12 мл", price: 360},
      {label: "15 мл", price: 453},
      {label: "20 мл", price: 603},
      {label: "25 мл", price: 753},
      {label: "30 мл", price: 903},
      {label: "50 мл", price: 1506},
      {label: "100 мл", price: 3015}
    ],
    sale: false,
    featured: true
  },

  // =====================================================
  // VERSACE VERSENSE
  // =====================================================
  {
    id: "p9",
    type: "perfume",
    category: "на_разлив",
    marka: "Versace",
    name: "Versace Versense",
    tags: ["versace", "versense", "versace versense", "woman", "женский"],
    description: "парфюмерия на разлив.",
    image: "images/perfumes/versace-versense.webp",
    sizes: [
      {label: "10 мл", price: 327},
      {label: "12 мл", price: 405},
      {label: "15 мл", price: 486},
      {label: "20 мл", price: 651},
      {label: "25 мл", price: 813},
      {label: "30 мл", price: 975},
      {label: "50 мл", price: 1626},
      {label: "100 мл", price: 3255}
    ],
    sale: false,
    featured: true
  },

  // =====================================================
  // ZEN SHISEIDO
  // =====================================================
  {
    id: "p8",
    type: "perfume",
    category: "на_разлив",
    marka: "Shiseido",
    name: "Zen Shiseido",
    tags: ["shiseido", "zen shiseido", "zen", "woman", "женский"],
    description: "парфюмерия на разлив.",
    image: "images/perfumes/zen-shiseido.webp",
    sizes: [
      {label: "10 мл", price: 312},
      {label: "12 мл", price: 390},
      {label: "15 мл", price: 471},
      {label: "20 мл", price: 627},
      {label: "25 мл", price: 783},
      {label: "30 мл", price: 939},
      {label: "50 мл", price: 1566},
      {label: "100 мл", price: 3135}
    ],
    sale: false,
    featured: true
  },

  {
    id: "p7",
    type: "perfume",
    category: "на_разлив",
    marka: "Chanel",
    name: "Allure Homme Sport Chanel",
    tags: ["chanel", "allure homme sport", "man", "мужской"],
    description: "парфюмерия на разлив .",
    image: "images/perfumes/allure-homme-sport-chanel.webp",
    sizes: [
      { label: "10 мл", price: 264 },
      { label: "12 мл", price: 330 },
      { label: "15 мл", price: 396 },
      { label: "20 мл", price: 531 },
      { label: "25 мл", price: 663 },
      { label: "30 мл", price: 795 },
      { label: "50 мл", price: 1326 },
      { label: "100 мл", price: 2655 }
    ],
    sale: false,
    featured: true
  },

  {
    id: "p6",
    type: "perfume",
    category: "на_разлив",
    marka: "Essential Parfums",
    name: "Bois Impérial Essential Parfums",
    tags: ["essential parfums", "bois imperial", "unisex", "унисекс"],
    description: "парфюмерия на разлив .",
    image: "images/perfumes/bois-imperial-essential-parfums.webp",
    sizes: [
      { label: "10 мл", price: 663 },
      { label: "12 мл", price: 825 },
      { label: "15 мл", price: 993 },
      { label: "20 мл", price: 1323 },
      { label: "25 мл", price: 1653 },
      { label: "30 мл", price: 1983 },
      { label: "50 мл", price: 3306 },
      { label: "100 мл", price: 6615 }
    ],
    sale: false,
    featured: true
  },


  {
    id: "p5",
    type: "perfume",
    category: "на_разлив",
    marka: "Versace",
    name: "Versace Eau Fraiche",
    tags: ["versace", "eau fraiche", "fresh", "man", "мужской"],
    description: "парфюмерия на разлив .",
    image: "images/perfumes/versace-eau-fraiche.webp",
    sizes: [
      { label: "10 мл", price: 360 },
      { label: "12 мл", price: 432 },
      { label: "15 мл", price: 543 },
      { label: "20 мл", price: 723 },
      { label: "25 мл", price: 903 },
      { label: "30 мл", price: 1083 },
      { label: "50 мл", price: 1806 },
      { label: "100 мл", price: 3615 }
    ],
    sale: false,
    featured: true
  },

    {
    id: "p4",
    type: "perfume",
    category: "на_разлив",
    marka: "Paco Rabanne",
    name: "Invictus Paco Rabanne",
    tags: ["paco rabanne", "invictus", "man", "мужской"],
    description: "парфюмерия на разлив .",
    image: "images/perfumes/invictus-paco-rabanne.webp",
    sizes: [
      { label: "10 мл", price: 389 },
      { label: "12 мл", price: 486 },
      { label: "15 мл", price: 587 },
      { label: "20 мл", price: 781 },
      { label: "25 мл", price: 976 },
      { label: "30 мл", price: 1170 },
      { label: "50 мл", price: 1951 },
      { label: "100 мл", price: 3906 }
    ],
    sale: false,
    featured: true
  },

    {
    id: "p3",
    type: "perfume",
    category: "на_разлив",
    marka: "Dolce & Gabbana",
    name: "Dolce & Gabbana Light Blue",
    tags: ["dolce gabbana", "d&g", "light blue", "woman", "женский"],
    description: "парфюмерия на разлив .",
    image: "images/perfumes/dolce-gabbana-light-blue.webp",
    sizes: [
      { label: "10 мл", price: 288 },
      { label: "12 мл", price: 360 },
      { label: "15 мл", price: 435 },
      { label: "20 мл", price: 579 },
      { label: "25 мл", price: 723 },
      { label: "30 мл", price: 867 },
      { label: "50 мл", price: 1446 },
      { label: "100 мл", price: 2895 }
    ],
    sale: false,
    featured: true
  },

    {
    id: "p2",
    type: "perfume",
    category: "на_разлив",
    marka: "Dior",
    name: "J'adore Dior",
    tags: ["dior", "jadore", "j'adore", "woman", "женский"],
    description: "парфюмерия на разлив .",
    image: "images/perfumes/jadore-dior.webp",
    sizes: [
      { label: "10 мл", price: 276 },
      { label: "12 мл", price: 345 },
      { label: "15 мл", price: 417 },
      { label: "20 мл", price: 555 },
      { label: "25 мл", price: 693 },
      { label: "30 мл", price: 831 },
      { label: "50 мл", price: 1386 },
      { label: "100 мл", price: 2775 }
    ],
    sale: false,
    featured: true
  },

  
  {
    id:"p1",
    type:"perfume",
    category:"на_разлив",
    marka: "Lanvin",
    name:"Lanvin Marry me",
    tags:["lanvin","marry me","woman","женский"],
    description:"парфюмерия на разлив .",
    image:"images/perfumes/lanvin-marry-me.webp",
    sizes:[{label:"10 мл",price:312}, {label:"12 мл",price:374}, {label:"15 мл",price:468}, {label:"20 мл",price:624}, {label:"25 мл",price:780}, {label:"30 мл",price:936}, {label:"50 мл",price:1560}, {label:"100 мл",price:3120}],
    sale:false,
    featured:true
  },

/* jewelry */
  {
    id:"j2",
    type:"jewelry",
    category:"бусины",
    name:"СБ0001",
    tags:["muncuq","бижутерия","бусины"],
    description:"Бижутерия из бусин.",
    image:"images/jewelry/sb0001.webp",
    sizes:[{label:"1 шт",price:947}],
    sale:false,
    featured:true
  },


  {
    id:"j1",
    type:"jewelry",
    category:"глина",
    name:"СГ0001",
    tags:["gil","бижутерия","глина"],
    description:"Бижутерия ручной работы из глины.",
    image:"images/jewelry/sg0001.webp",
    sizes:[{label:"1 шт",price:557}],
    sale:false,
    featured:true
  },


  {
    id:"j3",
    type:"jewelry",
    category:"глина",
    name:"СГ0002",
    tags:["gil","бижутерия","глина"],
    description:"Бижутерия ручной работы из глины.",
    image:"images/jewelry/sg0002.webp",
    sizes:[{label:"1 шт",price:0}],   // ← впишите цену
    sale:false,
    featured:false
  },

  {
    id:"j4",
    type:"jewelry",
    category:"глина",
    name:"СГ0003",
    tags:["gil","бижутерия","глина"],
    description:"Бижутерия ручной работы из глины.",
    image:"images/jewelry/sg0003.webp",
    sizes:[{label:"1 шт",price:0}],   // ← впишите цену
    sale:false,
    featured:false
  },

  {
    id:"j5",
    type:"jewelry",
    category:"глина",
    name:"СГ0004",
    tags:["gil","бижутерия","глина"],
    description:"Бижутерия ручной работы из глины.",
    image:"images/jewelry/sg0004.webp",
    sizes:[{label:"1 шт",price:0}],   // ← впишите цену
    sale:false,
    featured:false
  },

  {
    id:"j6",
    type:"jewelry",
    category:"глина",
    name:"СГ0005",
    tags:["gil","бижутерия","глина"],
    description:"Бижутерия ручной работы из глины.",
    image:"images/jewelry/sg0005.webp",
    sizes:[{label:"1 шт",price:0}],   // ← впишите цену
    sale:false,
    featured:false
  },

  {
    id:"j7",
    type:"jewelry",
    category:"глина",
    name:"СГ0006",
    tags:["gil","бижутерия","глина"],
    description:"Бижутерия ручной работы из глины.",
    image:"images/jewelry/sg0006.webp",
    sizes:[{label:"1 шт",price:0}],   // ← впишите цену
    sale:false,
    featured:false
  },

  {
    id:"j8",
    type:"jewelry",
    category:"глина",
    name:"СГ0007",
    tags:["gil","бижутерия","глина"],
    description:"Бижутерия ручной работы из глины.",
    image:"images/jewelry/sg0007.webp",
    sizes:[{label:"1 шт",price:0}],   // ← впишите цену
    sale:false,
    featured:false
  },

  {
    id:"j9",
    type:"jewelry",
    category:"глина",
    name:"СГ0008",
    tags:["gil","бижутерия","глина"],
    description:"Бижутерия ручной работы из глины.",
    image:"images/jewelry/sg0008.webp",
    sizes:[{label:"1 шт",price:0}],   // ← впишите цену
    sale:false,
    featured:false
  },

  {
    id:"j10",
    type:"jewelry",
    category:"глина",
    name:"СГ0009",
    tags:["gil","бижутерия","глина"],
    description:"Бижутерия ручной работы из глины.",
    image:"images/jewelry/sg0009.webp",
    sizes:[{label:"1 шт",price:0}],   // ← впишите цену
    sale:false,
    featured:false
  },

  /* CAR */

   {
    id:"c14",
    type:"perfume",
    category:"car",
    name:"Машины флаконы 14",
    tags:["car","флаконы","машина","unisex"],
    description:"Для машины флаконы.",
    image:"images/car/car-unisex4.webp",
    sizes:[{label:"1 шт",price:0}],
    sale:false,
    featured:true
  },

   {
    id:"c13",
    type:"perfume",
    category:"car",
    name:"Машины флаконы 13",
    tags:["car","флаконы","машина","unisex"],
    description:"Для машины флаконы.",
    image:"images/car/car-unisex3.webp",
    sizes:[{label:"1 шт",price:0}],
    sale:false,
    featured:true
  },

   {
    id:"c12",
    type:"perfume",
    category:"car",
    name:"Машины флаконы 12",
    tags:["car","флаконы","машина","unisex"],
    description:"Для машины флаконы.",
    image:"images/car/car-unisex2.webp",
    sizes:[{label:"1 шт",price:0}],
    sale:false,
    featured:true
  },

   {
    id:"c11",
    type:"perfume",
    category:"car",
    name:"Машины флаконы 11",
    tags:["car","флаконы","машина","unisex"],
    description:"Для машины флаконы.",
    image:"images/car/car-unisex1.webp",
    sizes:[{label:"1 шт",price:0}],
    sale:false,
    featured:true
  },

  {
    id:"c10",
    type:"perfume",
    category:"car",
    name:"Машины флаконы 10",
    tags:["car","флаконы","машина","woman"],
    description:"Для машины флаконы.",
    image:"images/car/car-woman1.webp",
    sizes:[{label:"1 шт",price:0}],
    sale:false,
    featured:true
  },

  {
    id:"c9",
    type:"perfume",
    category:"car",
    name:"Машины флаконы 9",
    tags:["car","флаконы","машина","man"],
    description:"Для машины флаконы.",
    image:"images/car/car-man5.webp",
    sizes:[{label:"1 шт",price:0}],
    sale:false,
    featured:true
  },

  {
    id:"c8",
    type:"perfume",
    category:"car",
    name:"Машины флаконы 8",
    tags:["car","флаконы","машина","man"],
    description:"Для машины флаконы.",
    image:"images/car/car-man4.webp",
    sizes:[{label:"1 шт",price:0}],
    sale:false,
    featured:true
  },

  {
    id:"c7",
    type:"perfume",
    category:"car",
    name:"Машины флаконы 7",
    tags:["car","флаконы","машина","man"],
    description:"Для машины флаконы.",
    image:"images/car/car-man3.webp",
    sizes:[{label:"1 шт",price:0}],
    sale:false,
    featured:true
  },

  {
    id:"c6",
    type:"perfume",
    category:"car",
    name:"Машины флаконы 6",
    tags:["car","флаконы","машина","man"],
    description:"Для машины флаконы.",
    image:"images/car/car-man2.webp",
    sizes:[{label:"1 шт",price:0}],
    sale:false,
    featured:true
  },


  {
    id:"c5",
    type:"perfume",
    category:"car",
    name:"Машины флаконы 5",
    tags:["car","флаконы","машина","man"],
    description:"Для машины флаконы.",
    image:"images/car/car-man1.webp",
    sizes:[{label:"1 шт",price:0}],
    sale:false,
    featured:true
  },

  {
    id:"c4",
    type:"perfume",
    category:"car",
    name:"Машины флаконы 4",
    tags:["car","флаконы","машина"],
    description:"Для машины флаконы.",
    image:"images/car/car4.webp",
    sizes:[{label:"1 шт",price:0}],
    sale:false,
    featured:true
  },

  {
    id:"c3",
    type:"perfume",
    category:"car",
    name:"Машины флаконы 3",
    tags:["car","флаконы","машина"],
    description:"Для машины флаконы.",
    image:"images/car/car3.webp",
    sizes:[{label:"1 шт",price:0}],
    sale:false,
    featured:true
  },

  {
    id:"c2",
    type:"perfume",
    category:"car",
    name:"Машины флаконы 2",
    tags:["car","флаконы","машина"],
    description:"Для машины флаконы.",
    image:"images/car/car1.webp",
    sizes:[{label:"1 шт",price:0}],
    sale:false,
    featured:true
  },

  {
    id:"c1",
    type:"perfume",
    category:"car",
    name:"Машины флаконы 1",
    tags:["car","флаконы","машина"],
    description:"Для машины флаконы.",
    image:"images/car/car2.webp",
    sizes:[{label:"1 шт",price:0}],
    sale:false,
    featured:true
  },

   /* JUNIOR */

    {
    id:"ju8",
    type:"perfume",
    category:"junior",
    name:"Детские флаконы унисекс 8",
    tags:["junior","флаконы","детский","unisex","унисекс"],
    description:"Детские флаконы унисекс.",
    image:"images/junior/junior-unisex1.webp",
    sizes:[{label:"1 шт",price:0}],
    sale:false,
    featured:true
  },

    {
    id:"ju7",
    type:"perfume",
    category:"junior",
    name:"Детские флаконы для девочек 7",
    tags:["junior","флаконы","детский","girl","для девочек"],
    description:"Детские флаконы для девочек.",
    image:"images/junior/junior-girl1.webp",
    sizes:[{label:"1 шт",price:0}],
    sale:false,
    featured:true
  },

    {
    id:"ju6",
    type:"perfume",
    category:"junior",
    name:"Детские флаконы для малчика 6",
    tags:["junior","флаконы","детский","boy","малчик"],
    description:"Детские флаконы для малчика.",
    image:"images/junior/junior-boy2.webp",
    sizes:[{label:"1 шт",price:0}],
    sale:false,
    featured:true
  },

   {
    id:"ju5",
    type:"perfume",
    category:"junior",
    name:"Детские флаконы для малчика 5",
    tags:["junior","флаконы","детский","boy","малчик"],
    description:"Детские флаконы для малчика.",
    image:"images/junior/junior-boy1.webp",
    sizes:[{label:"1 шт",price:0}],
    sale:false,
    featured:true
  },

   {
    id:"ju4",
    type:"perfume",
    category:"junior",
    name:"Детские флаконы 4",
    tags:["junior","флаконы","детский"],
    description:"Детские флаконы.",
    image:"images/junior/junior4.webp",
    sizes:[{label:"1 шт",price:0}],
    sale:false,
    featured:true
  },

   {
    id:"ju3",
    type:"perfume",
    category:"junior",
    name:"Детские флаконы 3",
    tags:["junior","флаконы","детский"],
    description:"Детские флаконы.",
    image:"images/junior/junior3.webp",
    sizes:[{label:"1 шт",price:0}],
    sale:false,
    featured:true
  },

   {
    id:"ju2",
    type:"perfume",
    category:"junior",
    name:"Детские флаконы 2",
    tags:["junior","флаконы","детский"],
    description:"Детские флаконы.",
    image:"images/junior/junior2.webp",
    sizes:[{label:"1 шт",price:0}],
    sale:false,
    featured:true
  },

    {
    id:"ju1",
    type:"perfume",
    category:"junior",
    name:"Детские флаконы 1",
    tags:["junior","флаконы","детский"],
    description:"Детские флаконы.",
    image:"images/junior/junior1.webp",
    sizes:[{label:"1 шт",price:0}],
    sale:false,
    featured:true
  },

   /* BOX */

   {
    id:"b6",
    type:"perfume",
    category:"box",
    name:"Набор 6",
    tags:["box","флаконы","набор"],
    description:"5мл набор.",
    image:"images/box/box6.webp",
    sizes:[{label:"1 шт",price:0}],
    sale:false,
    featured:true
  },

   {
    id:"b5",
    type:"perfume",
    category:"box",
    name:"Набор 5",
    tags:["box","флаконы","набор"],
    description:"5мл набор.",
    image:"images/box/box5.webp",
    sizes:[{label:"1 шт",price:0}],
    sale:false,
    featured:true
  },

   {
    id:"b4",
    type:"perfume",
    category:"box",
    name:"Набор 4",
    tags:["box","флаконы","набор"],
    description:"5мл набор.",
    image:"images/box/box4.webp",
    sizes:[{label:"1 шт",price:0}],
    sale:false,
    featured:true
  },

   {
    id:"b3",
    type:"perfume",
    category:"box",
    name:"Набор 3",
    tags:["box","флаконы","набор"],
    description:"5мл набор.",
    image:"images/box/box3.webp",
    sizes:[{label:"1 шт",price:0}],
    sale:false,
    featured:true
  },

   {
    id:"b2",
    type:"perfume",
    category:"box",
    name:"Набор 2",
    tags:["box","флаконы","набор"],
    description:"5мл набор.",
    image:"images/box/box2.webp",
    sizes:[{label:"1 шт",price:0}],
    sale:false,
    featured:true
  },

    {
    id:"b1",
    type:"perfume",
    category:"box",
    name:"Набор 1",
    tags:["box","флаконы","набор"],
    description:"5мл набор.",
    image:"images/box/box1.webp",
    sizes:[{label:"1 шт",price:0}],
    sale:false,
    featured:true
  },

];

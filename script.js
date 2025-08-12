const products = [
  { name: "Smartphone", price: 800, category: "electronics" },
  { name: "Headphones", price: 150, category: "electronics" },
  { name: "Coffee Maker", price: 100, category: "home appliances" },
  { name: "Blender", price: 250, category: "home appliances" },
  { name: "Laptop", price: 1200, category: "electronics" },
  { name: "T-shirt", price: 50, category: "clothing" },
  { name: "Sneakers", price: 300, category: "clothing" },
];

// Case 1.
// *******************************************************************************************
/* 
Finn de mest prisgunstige varene for Alva
Bruk .filter() for å hente ut alle produkter som koster mindre enn 200 gullmynter. Disse varene selger hun ofte ut raskt, og hun vil gjerne ha dem samlet i en liste.
*/
// *******************************************************************************************
const affordableItems = products.filter((product) => product.price < 200);
console.log(affordableItems);

// *******************************************************************************************
/*
Lag en liste med produktnavnene for rask oversikt
Bruk .map() for å lage en liste som kun inneholder navnene på produktene. Alva vil bruke denne listen til å skrive ut skilt i butikken.
*/
// *******************************************************************************************
const productNames = products.map((product) => product.name);
console.log(productNames);

// *******************************************************************************************
/*
Finn de populære elektronikk-varene
Alva elsker elektronikk, men hun har mistet oversikten over hva som finnes i denne kategorien. Bruk en kjedet kombinasjon av .filter() og .map() for å lage en liste som kun inneholder navnene til produktene i kategorien "electronics".
*/
// *******************************************************************************************
const electronicProducts = products
  .filter((product) => product.category === "electronics")
  .map((product) => product.name);
console.log(electronicProducts);

// *******************************************************************************************
/*
Finn luksusproduktene i Alvas sortiment
Bruk .some() for å sjekke om det finnes produkter som koster mer enn 1000 gullmynter. Hvis ja, vil Alva legge dem i et spesielt luksushjørne i butikken.
*/
// *******************************************************************************************
const hasLux = products.some((product) => product.price > 1000);
if (hasLux) {
  const luxuryProducts = products.filter((product) => product.price > 1000);
  console.log(
    `The luxury ${luxuryProducts.length > 1 ? "products are" : "product is"}:`,
    luxuryProducts
  );
} else {
  console.log("No luxury products in the inventory");
}

// *******************************************************************************************
/*
Regn ut verdien av hele Alvas lager
Bruk .reduce() for å finne den totale kostnaden av alle produktene. Alva må vite dette for å sette riktig pris på forsikringen av varene sine.
*/
// *******************************************************************************************
const totalPrice = products.reduce(
  (totalPrice, product) => totalPrice + product.price,
  0
);
console.log(`The total price for all products is $${totalPrice}`);

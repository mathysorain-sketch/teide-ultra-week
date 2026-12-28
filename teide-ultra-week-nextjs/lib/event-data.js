// Données centrales de l'événement, au même endroit pour tout le projet.
// Les routes API s'en servent pour vérifier les montants reçus.
// Le jour où tu refactoreras les sections en JSX, elles liront aussi ces données.

export const RACES = [
  { id: "mini", label: "Mini carrera infantil (4–12 años)", priceEur: 5 },
  { id: "10", label: "10 km", priceEur: 18 },
  { id: "21", label: "21 km", priceEur: 32 },
  { id: "50", label: "50 km", priceEur: 55 },
  { id: "100", label: "100 km", priceEur: 120 },
  { id: "170", label: "Ultra 170 km", priceEur: 180 },
];

export const RACE_PRICES_EUR = RACES.map((race) => race.priceEur);

export const SHOP_PRODUCTS = [
  { id: "hoodie", label: "Sudadera supporter", priceEur: 39 },
  { id: "tee", label: "Camiseta supporter arena", priceEur: 25 },
  { id: "cap", label: "Gorra", priceEur: 20 },
  { id: "buff", label: "Buff", priceEur: 12 },
  { id: "bag", label: "Bolsa", priceEur: 15 },
  { id: "bottle", label: "Botella blanda 500 ml", priceEur: 14 },
  { id: "socks", label: "Calcetines trail", priceEur: 12 },
  { id: "mug", label: "Taza esmaltada", priceEur: 12 },
  { id: "poster", label: "Póster oficial", priceEur: 10 },
  { id: "belt", label: "Cinturón portadorsal", priceEur: 10 },
  { id: "towel", label: "Toalla microfibra", priceEur: 15 },
  { id: "magnet", label: "Imán souvenir", priceEur: 5 },
];

export const SHOP_PACKS = [
  { id: "pack-trail", label: "Pack Trail", priceEur: 35, compareAtEur: 41 },
  { id: "pack-supporter", label: "Pack Supporter", priceEur: 49, compareAtEur: 59 },
  { id: "pack-village", label: "Pack Village", priceEur: 49, compareAtEur: 59 },
  { id: "pack-village-premium", label: "Pack Village Premium", priceEur: 65, compareAtEur: 78 },
];

export const PAYMENT_METHODS = ["Tarjeta", "PayPal", "Bizum"];

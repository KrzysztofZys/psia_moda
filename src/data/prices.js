export const priceGroups = [
  {
    id: "small",
    title: "Małe psy",
    examples: "np. York, Maltańczyk",
    items: [
      { name: "Pakiet Pupila", price: 130 },
      { name: "Pakiet Czyścioszka", price: 100 },
      { name: "Obcinanie pazurków", price: 20 },
      { name: "Kosmetyka uszu", price: 30 },
    ],
  },
  {
    id: "medium",
    title: "Średnie psy",
    examples: "np. Cocker Spaniel, Terrier",
    items: [
      { name: "Pakiet Pupila", price: 150 },
      { name: "Pakiet Czyścioszka", price: 130 },
      { name: "Obcinanie pazurków", price: 20 },
      { name: "Kosmetyka uszu", price: 30 },
    ],
  },
  {
    id: "large",
    title: "Duże psy",
    examples: "np. Labrador, Nowofundland",
    items: [
      { name: "Pakiet Pupila", price: 280 },
      { name: "Pakiet Czyścioszka", price: 250 },
      { name: "Obcinanie pazurków", price: 30 },
      { name: "Kosmetyka uszu", price: 40 },
    ],
  },
];

export function formatPrice(price) {
  return `${price} zł`;
}

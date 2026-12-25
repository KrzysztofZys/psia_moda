export const priceGroups = [
  {
    id: "small",
    title: "Małe psy",
    examples: "np. York, Maltańczyk",
    items: [
      { name: "Pakiet Pupila", price: 120 },
      { name: "Pakiet Czyścioszka", price: 80 },
      { name: "Obcinanie pazurków", price: 15 },
      { name: "Kosmetyka uszu", price: 30 },
    ],
  },
  {
    id: "medium",
    title: "Średnie psy",
    examples: "np. Cocker Spaniel, Terrier",
    items: [
      { name: "Pakiet Pupila", price: 140 },
      { name: "Pakiet Czyścioszka", price: 100 },
      { name: "Obcinanie pazurków", price: 15 },
      { name: "Kosmetyka uszu", price: 30 },
    ],
  },
  {
    id: "large",
    title: "Duże psy",
    examples: "np. Labrador, Nowofundland",
    items: [
      { name: "Pakiet Pupila", price: 300 },
      { name: "Pakiet Czyścioszka", price: 250 },
      { name: "Obcinanie pazurków", price: 50 },
      { name: "Kosmetyka uszu", price: 50 },
    ],
  },
];

export function formatPrice(price) {
  return `${price} zł`;
}

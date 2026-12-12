const nums = [12, 10, 8, 3];
console.log(nums.sort(compareFn));

function compareFn(a, b) {
  if (a < b) return -1;
  if (a > b) return 1;
  return 0;
}

const simpleList = [
  "oranges", "grapes", "lemons", "apples", "Bananas", "watermelons",
  "coconuts", "broccoli", "mango"
];
const simpleSort = simpleList.sort();
console.log(simpleSort);

const lowerList = simpleList.map(function (fruit) {
  return fruit.toLowerCase();
});
const lowerSort = lowerList.sort();
console.log(lowerSort);

const searchTerm = "co";
const filterFruit = lowerSort.filter(searchFruit);
function searchFruit(item) {
  return item.includes(searchTerm);
}
console.log(filterFruit);

const products = [
  { productName: "Wireless Mouse", price: 29.99 },
  { productName: "Bluetooth Keyboard", price: 49.99 },
  { productName: "Laptop Stand", price: 39.99 }
];

// The video demonstrates price sorting before changing to product names.
const productSort = products.sort(compareNames);
function compareNames(a, b) {
  return compareFn(a.productName, b.productName);
}
console.log(productSort);

const animals = [
  { name: "Lion", traits: ["brave", "strong", "fierce", "wild"] },
  { name: "Elephant", traits: ["large", "gentle", "smart", "wild"] },
  { name: "Fox", traits: ["sly", "quick", "clever", "wild"] },
  { name: "Dog", traits: ["loyal", "friendly", "playful", "cuddly"] },
  { name: "Cat", traits: ["quiet", "independent", "curious", "cuddly"] }
];

const query = "ox";
const filteredList = animals.filter(searchList);
function searchList(item) {
  return item.name.toLowerCase().includes(query.toLowerCase());
}
console.log(filteredList);

const queryTrait = "cuddly";
const filteredTraits = animals.filter(searchTraits);
function searchTraits(item) {
  return item.traits.find((trait) =>
    trait.toLowerCase().includes(queryTrait.toLowerCase())
  );
}
console.log(filteredTraits);

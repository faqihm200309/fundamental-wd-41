const fruits = ["Anggur", "Jeruk", "Nanas"];

for (let i = 0; i < fruits.length; i++) {
  console.log(i);
  console.log(fruits[i]);
}

// for of
const drinks = ["Es Teh", "Air Mineral", "Es teller"];

for (let item of drinks) {
  console.log(item);
}

const number = [100, 50, 10];
//foreach
number.forEach((item, idx) => {
  console.log(item);
  console.log(idx);
});

//map

const newNumbers = number.map((item, index) => {
  return item * 2;
});
console.log(newNumbers);

//filter
const alphabet = ["a", "b", "c", "d", "e"];
const filteredAlphabets = alphabet.filter((item, index) => {
  if (item === "a") return item;
});
console.log(filteredAlphabets);

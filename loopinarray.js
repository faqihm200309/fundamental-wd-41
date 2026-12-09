const products = [
  { name: "indomie", price: 3100 },
  { name: "pepsodent", price: 1900 },
];

products[0]; //{name: 'indomie', price :3100}
products[0].name; //indomie
products[0]["price"]; //price

for (let i = 0; i < products.length; i++) {
  console.log(products[i].name);
  console.log(products[i].price);
}

for (let product of products) {
  console.log(product.name);
  console.log(product.price);
}

products.forEach((product) => {
  console.log(product.name);
  console.log(product.price);
});

// object

const user = {
  username: "hilal",
  email: "hilal200309@gmail.com",
  password: "abc",
};

const profile = new Object();
((profile.fullname = "hilal faqih"),
  (profile.age = 22),
  (profile.hobby = "mancing"));

console.log(user);
console.log(profile);

const stundent = {
  greetings() {
    console.log("halo student");
  },
};

stundent.greetings();

// optional chaining

const userData = {};

console.log(userData.address ? userData.address : "gaada");

// immutable vs mutable

// immutable
let fullname = "hilal";
fullname[0] = "S"; //tidak merubah fullname
fullname = "S hilal"; // harus recreate
console.log(fullname);

// mutable
let fruits = ["Anggur"];
fruits.push("nanas");
console.log(fruits);

const vegetable = ["Brokoli", "Sawi"];
const newVegetable = vegetable;
newVegetable.push("kangkung");
console.log(newVegetable);
console.log(vegetable);

//spreadd operator menghindari refrence data/type

{
  const vegetables = ["brokoli", "sawi"];
  const newVegetables = [...vegetable];
  newVegetables.push("nangka");
  console.log(vegetables);
  console.log(newVegetables);
}

// destructuring

const foods = ["Ayam goreng", "Nasi Uduk", "Nasi Padang"];
const [foods1, foods2, foods3] = foods;
console.log(foods1);
console.log(foods2);
console.log(foods3);

{
  const studentPwd = {
    fullname: "imanuel",
    age: 22,
    address: "bintaro",
  };
  const { age, fullname, address } = studentPwd;

  console.log(age);
  console.log(fullname);
  console.log(address);
}

const angka = 20;

if (angka % 2 === 0) {
  console.log(`angka  ${angka} adalah genap`);
} else {
  console.log(`angka ${angka} adalah ganjil`);
}

// prima atau tdk

const num = 23;
let isPrime = true;

if (num <= 1) {
  isPrime = false;
} else {
  for (let i = 2; i < num; i++) {
    if (num % i === 0) {
      isPrime = false;
      break;
    }
  }
}

if (isPrime) {
  console.log(`${num} adalah bilangan prima`);
} else {
  console.log(`${num} bukan bilangan prima`);
}

// N

const n = 5;
let total = 0;


for(let i = 1; i <= n; i++){
    total+=i
}
console.log(total)

//factorial

let number = 5;
let factorial = 1;

if (number < 0) {
  console.log("Factorial is not defined for negative numbers.");
} else {
  for (let i = 1; i <= number; i++) {
    factorial *= i;
  }
  console.log(`The factorial of ${number} is ${factorial}.`);
}
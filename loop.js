// for (let i = 0; i < 5; i++) {
//   console.log("halo", i);
// }

// i=1 1=<10 ? true
// i=2 2=<10 ? true
// i=3 3=<10 ? true
// i=4 4=<10 ? true
// i=10 1=<10 ? true
// i=11 11=<10 ? false

// let i = 1;
// while (i < 5) {
//   console.log("hello, jcwd");
//   i++;
// }

// let o = 0;
// do {
//   console.log(o);
//   o++;
// } while (o < 5);

// {
//   let i = 0;
//   while (i <= 0) {
//     console.log(i);
//     i++;
//   }
// }

// BREAK

for (let i = 5; i <= 10; i++) {
  console.log(i);
  if (i === 7) break;
  console.log(i);
}

// continue

for (let i = 5; i <= 10; i++) {
  if (i === 7) continue;
  console.log(i);
}

let randomStr = "Belajar webdev";

for (let i = 0; i < randomStr.length; i++) {
  console.log(randomStr[i]);
}

let looping = 0;
do {
  console.log(randomStr[looping]);
  looping++;
} while (looping < randomStr.length);

const randomString = "belajar";
const findChar = "a";

console.log(randomString.indexOf(findChar));

for (let i = 0; i < randomString.length; i++) {
  if (randomString[i] === findChar) {
    console.log(i);
    break
  }
}

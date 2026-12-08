//1
const urutan = () => {
  const arr = [10, 5, 25, 19, 4, 50, 32];
  const filtering = [Math.min(...arr), Math.max(...arr)];
  const average = arr.reduce((total, value) => total + value, 0) / arr.length;
  console.log(filtering);
  console.log(average);
};
urutan();

//3
const terkecilToTerbesar = () => {
  const arr = [10, 11, 12, 13, 1, 2];
  const urutkan = arr.sort((a, b) => a - b);

  const final = urutkan[1];
  console.log(final);
};
terkecilToTerbesar();

//2

function arrayAndWord(index) {
  const joined = index.pop();
  console.log(`${index} and ${joined}`);
}
arrayAndWord(["apple ", " banana ", " jantung ", " pisang "]);

// without methode
// function withoutMethod(arrStr) {
//   let concateStr = "";

//   arrStr.foreach((val, idx) => {
//     if (idx === arrStr.length - 1) {
//       concateStr += `and ${val}`;
//     } else {
//       concateStr += `${val}`;
//     }
//   });
//   console.log(concateStr)
// }
// withoutMethod('Anggur','melon','pisang','mangga','strawberry')

//4
function calculateEachother(arr1, arr2) {
  const penjumlahan = arr1.map((angka, index) => angka + arr2[index]);
  console.log(penjumlahan);
}
calculateEachother([1, 2, 3], [3, 2, 1]);

//5
function notAlreadyInarray(arr, itemAdd) {
  if (!arr.includes(itemAdd)) {
    console.log([...arr, itemAdd]);
  } else {
    console.log(arr);
  }
}
notAlreadyInarray([1, 2, 3, 4, 5], 6);
notAlreadyInarray([1, 2, 3, 4, 5], 4);

//6
function sumNumber(arr) {
  return arr.reduce((total, item) => {
    return typeof item === "number" && !Number.isNaN(item)
      ? item + total
      : total;
  }, 0);
}

const mixedArray = ["10", 5, "string", null, false, undefined, 5];
console.log(sumNumber(mixedArray));

//7

function arrayMax(maxSize, ...num) {
  const arr = [];

  for (let i = 0; i < maxSize; i++) {
    if (arr.length < maxSize) {
      arr.push(num[i]);
    } else {
      break;
    }
  }
  return arr;
}
console.log(arrayMax(5, 5, 10, 15, 20, 25, 30, 35));

// 8

const arr1 = [1, 2, 3];
const arr2 = [4, 5, 6];

console.log(arr1.concat(arr2));

//9
const arr = [1, 2, 2, 2, 3, 3, 4, 5, 5];
const seen = new Set();

const duplicate = [
  ...new Set(
    arr.filter((item) => {
      if (seen.has(item)) return true;
      seen.add(item);
      return false;
    }),
  ),
];
console.log(duplicate);

//10

const array1 = [1, 2, 3, 4, 5];
const array2 = [3, 4, 5, 6, 7];

const different = new Set(array2);

const beda = array1.filter(item => !different.has(item));

console.log(beda)

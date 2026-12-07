// declaration
const alphabet = ["a", "b", "c", "d", "e"];

// read data
const fruit = ["apel", "anggur", "jeruk ", "nanas"];

console.log(fruit[0]);
console.log(fruit[1]);
console.log(fruit[2]);
console.log(fruit[3]);
console.log(fruit[4]);
// update data

const food = ["ayam", "telur", "jeruk ", "nanas"];
food[3] = "ikan";

// array methods

const number = [1, 2, 3, 4, 5];
// push menambahkan item baru di index paling awal array
number.push(1000);
console.log(number);

// unshift: menambahkan item baru di index paling awal array
number.unshift(8);
console.log(number);

//shift menghapus item di index paling awal
const randomArr = ["Badten", true, 1000];
randomArr.shift();
console.log(randomArr);

// pop : menghapus item di index paling akhir
randomArr.pop();
console.log(randomArr);

// splice : menambah, merubah,menghapus item di array
//splice(startIndex, totalDataToDelete, newData, newData, newData,...)
const fruits = ["Nanas", "Anggur", "Jeruk"];
fruits.splice(0, 2);
console.log(fruits);

const cars = ["toyota", "daihatsu", "honda"];
cars.splice(1, 1, "wuling", "jaecoo");
console.log(cars);

const vegetables = ["Kol", "Brokoli", "Wortel"];
vegetables.splice(2, 0, "Sawi");
console.log(vegetables);

//.concat: menggabungkan 2 array
const nums = [1, 2, 3];
const nums2 = [111, 222, 333];
const result = nums.concat(nums2);
console.log(result);

//slice
const programInPurwadhika = ['jcwd', 'jcdm','jcbda','jcai'];
console.log(programInPurwadhika.slice(0,3))

// includes:ngecek data dlm array

const student = ['maharani', 'adrian', 'daffa'];
console.log(student.includes('daffa'))
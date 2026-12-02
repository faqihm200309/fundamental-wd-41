// let input = 6285814842926;
// let output = input.toString().slice(0,-3).concat("***")

// console.log(`input : ${input}\noutput: ${output}`)

//rumus mencari persegi panjang
let width = 10;
let length = 2;
console.log(`P x L = ${width * length}`);

// rumus mencari keliling persegi panjang
let p = 20;
let l = 10;
console.log(`2 x P + L = 2 x ${p} + ${l} = ${2 * p + l}`);

//rumus untuk mencari diameter, keliling, dan luas lingkaran.

let radius = 10;
let PI = 3.1;
let diameter = 2 * radius;
let circumference = 2 * PI * radius;
let area = PI * radius * radius;

console.log("Diameter = " + diameter);
console.log("Circumference = " + circumference);
console.log("Area = " + area);

//mencari sudut-sudut segitiga jika dua sudut diberikan.
let a = 50;
let b = 70;
let c = 180;

let jumlah = a + b;
let hasil_akhir = `180 : 180 - 120 = ${c / c - jumlah}`;

console.log(hasil_akhir);

// convert hari ke tahun dan sebagainya

let hari = 400;

let tahun = Math.floor(hari / 365);
let sisaHari = hari % 365;

let bulan = Math.floor(sisaHari / 30);
let sisa = sisaHari % 30;

console.log(tahun + " year, " + bulan + " month, " + sisa + " days");

// selisih dua tanggal dalam satuan hari


let tanggal1 = new Date("2022-01-20");
let tanggal2 = new Date("2022-01-22");

let perbedaan = Math.abs(tanggal2 - tanggal1);

let perhitunganAkhirHari = perbedaan / (1000 * 60 * 60 * 24);

console.log(perhitunganAkhirHari);

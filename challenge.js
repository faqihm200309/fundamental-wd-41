// 1
let totalBelanja = 200000;
const member = true;
const minimumPurchase = 200000;
let diskon = 0;
let diduction = 0;

if (totalBelanja >= minimumPurchase && member == true) {
  const diskon = totalBelanja * 0.05;
  diduction = totalBelanja - diskon;
} else if (totalBelanja >= minimumPurchase && member == false) {
  diskon = totalBelanja * 0.03;
  diduction = totalBelanja - diskon;
} else {
    diskon = 0;
    diduction = totalBelanja - diskon;
}
console.log(
  `Total belanja ${totalBelanja} diskon : ${diskon}  total bayar : ${diduction}`,
);

// 1

const titleToNumber = (columnTitle) => {
  let result = 0;

  for (let char of columnTitle) {
    result = result * 26 + char.charCodeAt(0);
  }
  return result;
};
console.log(titleToNumber("A"));
console.log(titleToNumber("Z"));
console.log(titleToNumber("AA"));
console.log(titleToNumber("AB"));

//2

const arrayNum = [2, 2, 1, 1, 5, 5, 6];

const result = arrayNum.filter((item) => {
  return arrayNum.filter((num) => num === item).length === 1;
});
console.log(result);

//3


const lengthString = "keisha";
const lengthString2 = "ahsiel";

const sortedString = lengthString.split("").sort().join("");
const sortedString2 = lengthString2.split("").sort().join("");

if (
  lengthString.length === lengthString2.length &&
  sortedString === sortedString2
) {
  console.log(true);
} else {
  console.log(false);
}


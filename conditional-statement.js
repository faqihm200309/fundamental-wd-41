const readline = require("readline/promises");

// conditional statements : untuk memberikan keputusan

// if else
// nested if
// switch

const umur = 30;
if (umur < 30) {
  console.log("masi muda");
} else {
  console.log("tua");
}

const examScore = 70;

if (examScore >= 80) {
  console.log("Grade A");
} else if (examScore <= 80) {
  console.log("Grade B");
}

const grade = "a";

switch (grade) {
  case "a":
    console.log("excellent");
    break
  case "b":
    console.log("Good");
    break
  case " c":
    console.log("Average");
    break
    case "d":
        default: console.log("lowest")
        console.log("Lowest");
    }

async function inden() {
  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
  });

  const nama = await rl.question("masukan nama: ");
  const umur = await rl.question("masukan umur: ");
  const finalUmur = Number(umur);
  if (finalUmur < 18) {
    console.log(`${nama} masih muda`);
  } else {
    console.log(`${nama} udah tua`);
  }
  rl.close();
}

inden();

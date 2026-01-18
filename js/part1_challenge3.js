console.log("===== Coding Challenge #3 =====");

console.log("Data 1");

const dolphinsAvg1 = (96 + 108 + 89) / 3;
const koalasAvg1 = (88 + 91 + 110) / 3;

console.log("Dolphins average:", dolphinsAvg1);
console.log("Koalas average:", koalasAvg1);

if (dolphinsAvg1 > koalasAvg1) {
  console.log("Dolphins win the trophy 🏆");
} else if (koalasAvg1 > dolphinsAvg1) {
  console.log("Koalas win the trophy 🏆");
} else {
  console.log("It's a draw 🤝");
}

console.log("\nBonus 1");

const dolphinsAvg2 = (97 + 112 + 101) / 3;
const koalasAvg2 = (109 + 95 + 123) / 3;

console.log("Dolphins average:", dolphinsAvg2);
console.log("Koalas average:", koalasAvg2);

if (dolphinsAvg2 > koalasAvg2 && dolphinsAvg2 >= 100) {
  console.log("Dolphins win the trophy 🏆");
} else if (koalasAvg2 > dolphinsAvg2 && koalasAvg2 >= 100) {
  console.log("Koalas win the trophy 🏆");
} else {
  console.log("No team wins the trophy ❌");
}

console.log("\nBonus 2");

const dolphinsAvg3 = (97 + 112 + 101) / 3;
const koalasAvg3 = (109 + 95 + 106) / 3;

console.log("Dolphins average:", dolphinsAvg3);
console.log("Koalas average:", koalasAvg3);

if (dolphinsAvg3 > koalasAvg3 && dolphinsAvg3 >= 100) {
  console.log("Dolphins win the trophy 🏆");
} else if (koalasAvg3 > dolphinsAvg3 && koalasAvg3 >= 100) {
  console.log("Koalas win the trophy 🏆");
} else if (
  dolphinsAvg3 === koalasAvg3 &&
  dolphinsAvg3 >= 100 &&
  koalasAvg3 >= 100
) {
  console.log("It's a draw 🤝");
} else {
  console.log("No team wins the trophy ❌");
}

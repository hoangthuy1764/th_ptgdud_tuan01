console.log("===== CODING CHALLENGE #1 =====");


console.log("Test dữ liệu 1");

var massMark = 78;
var heightMark = 1.69;

var massJohn = 92;
var heightJohn = 1.95;

var bmiMark = massMark / (heightMark * heightMark);
var bmiJohn = massJohn / (heightJohn * heightJohn);

console.log("BMI của Mark:", bmiMark);
console.log("BMI của John:", bmiJohn);

var markHigherBMI = bmiMark > bmiJohn;

console.log("Mark có BMI cao hơn John không?", markHigherBMI);


console.log("Test dữ liệu 2");

var massMark2 = 95;
var heightMark2 = 1.88;

var massJohn2 = 85;
var heightJohn2 = 1.76;

var bmiMark2 = massMark2 / (heightMark2 * heightMark2);
var bmiJohn2 = massJohn2 / (heightJohn2 * heightJohn2);

console.log("BMI của Mark:", bmiMark2);
console.log("BMI của John:", bmiJohn2);

var markHigherBMI2 = bmiMark2 > bmiJohn2;

console.log("Mark có BMI cao hơn John không?", markHigherBMI2);

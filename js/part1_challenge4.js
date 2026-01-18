console.log("===== Coding Challenge #4 =====");

const bill1 = 275;
const bill2 = 40;
const bill3 = 430;

const tinhTip = bill =>
  bill >= 50 && bill <= 300 ? bill * 0.15 : bill * 0.2;

let tip = tinhTip(bill1);
console.log(
  `Hóa đơn là ${bill1}, tiền tip là ${tip}, tổng tiền phải trả là ${bill1 + tip}`
);

tip = tinhTip(bill2);
console.log(
  `Hóa đơn là ${bill2}, tiền tip là ${tip}, tổng tiền phải trả là ${bill2 + tip}`
);

tip = tinhTip(bill3);
console.log(
  `Hóa đơn là ${bill3}, tiền tip là ${tip}, tổng tiền phải trả là ${bill3 + tip}`
);

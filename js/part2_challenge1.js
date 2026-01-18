console.log("===== Part 2 - Coding Challenge #1 =====");

const tinhTrungBinh = (diem1, diem2, diem3) => {
  return (diem1 + diem2 + diem3) / 3;
};

const kiemTraThang = (tbDolphins, tbKoalas) => {
  if (tbDolphins >= 2 * tbKoalas) {
    console.log(`Dolphins thắng (${tbDolphins} vs. ${tbKoalas})`);
  } else if (tbKoalas >= 2 * tbDolphins) {
    console.log(`Koalas thắng (${tbKoalas} vs. ${tbDolphins})`);
  } else {
    console.log("Không có đội nào thắng");
  }
};

console.log("Data 1");

const tbDolphins1 = tinhTrungBinh(44, 23, 71);
const tbKoalas1 = tinhTrungBinh(65, 54, 49);

console.log("Trung bình Dolphins:", tbDolphins1);
console.log("Trung bình Koalas:", tbKoalas1);

kiemTraThang(tbDolphins1, tbKoalas1);

console.log("\nData 2");

const tbDolphins2 = tinhTrungBinh(85, 54, 41);
const tbKoalas2 = tinhTrungBinh(23, 34, 27);

console.log("Trung bình Dolphins:", tbDolphins2);
console.log("Trung bình Koalas:", tbKoalas2);

kiemTraThang(tbDolphins2, tbKoalas2);

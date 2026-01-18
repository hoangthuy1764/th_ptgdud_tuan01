console.log("===== Part 2 - Coding Challenge #3 =====");

const mark = {
  hoTen: "Mark Miller",
  canNang: 78,     // kg
  chieuCao: 1.69,  // mét

  tinhBMI: function () {
    this.BMI = this.canNang / (this.chieuCao * this.chieuCao);
    return this.BMI;
  }
};

const john = {
  hoTen: "John Smith",
  canNang: 92,     // kg
  chieuCao: 1.95,  // mét

  tinhBMI: function () {
    this.BMI = this.canNang / (this.chieuCao * this.chieuCao);
    return this.BMI;
  }
};

mark.tinhBMI();
john.tinhBMI();

if (mark.BMI > john.BMI) {
  console.log(
    `${mark.hoTen} có BMI (${mark.BMI}) cao hơn ${john.hoTen} (${john.BMI})`
  );
} else if (john.BMI > mark.BMI) {
  console.log(
    `${john.hoTen} có BMI (${john.BMI}) cao hơn ${mark.hoTen} (${mark.BMI})`
  );
} else {
  console.log("BMI của Mark và John bằng nhau");
}

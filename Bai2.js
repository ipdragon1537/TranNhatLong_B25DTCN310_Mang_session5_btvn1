let returnBookLate = [];
let quantityBook = parseInt(prompt("Nhập số lượng sách:"));
let count = 0;
if (isNaN(quantityBook) || quantityBook < 0) {
  console.log("Vui lòng nhập số nguyên dương");
} else {
  for (let i = 0; i < quantityBook; i++) {
    let titleBook = prompt("nhập tên sách thứ" + (i + 1) + ":");
    returnBookLate.push(titleBook);
  }
}
console.log("Tổng số sách bị trả muộn:" + returnBookLate.length);
console.log("Danh sách các quyển sách:");
for (let j = 0; j < returnBookLate; j++) {
  console.log(j + 1 + ". " + returnBookLate[j]);
  if (returnBookLate.length > 20) {
    count++;
  }
}

let idBook = [];
let titleBook = [];
let inventoryQuantity = [];

let n = parseInt(
  prompt("Có bao nhiêu loại sách cần kiểm tra bổ sung hôm nay?"),
);

if (isNaN(n) || n <= 0) {
  console.log("Số lượng không hợp lệ");
} else {
  for (let i = 0; i < n; i++) {
    console.log(`--- Nhập thông tin sách thứ ${i + 1} ---`);
    let id, name, qty;

    do {
      id = prompt(`Nhập mã sách thứ ${i + 1}:`).trim();
    } while (id === "");

    do {
      name = prompt(`Nhập tên sách thứ ${i + 1}:`).trim();
    } while (name === "");

    do {
      qty = parseInt(prompt(`Nhập số lượng tồn kho cho sách ${name}:`));
    } while (isNaN(qty) || qty < 0);

    idBook.push(id);
    titleBook.push(name);
    inventoryQuantity.push(qty);
  }
  console.log("\n--- BÁO CÁO KIỂM KHO ---");
  console.log("Tổng số loại sách đang kiểm tra: " + idBook.length);

  let countLow = 0;
  let outStockID = [];

  for (let i = 0; i < inventoryQuantity.length; i++) {
    if (inventoryQuantity[i] <= 5) {
      countLow++;
    }
    if (inventoryQuantity[i] === 0) {
      outStockID.push(idBook[i]);
    }
  }

  console.log("Số lượng sách cần ưu tiên bổ sung (≤ 5 bản): " + countLow);
  console.log(
    "Các mã sách đã hết hàng: " +
      (outStockID.length > 0 ? outStockID.join(", ") : "Không có"),
  );
  console.log("\nDanh sách chi tiết:");
  for (let i = 0; i < idBook.length; i++) {
    console.log(
      `${i + 1}. Mã: ${idBook[i]} - Tên: ${titleBook[i]} - Tồn: ${inventoryQuantity[i]}`,
    );
  }
}

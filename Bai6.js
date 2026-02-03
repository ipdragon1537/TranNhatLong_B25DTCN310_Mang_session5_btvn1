let readerIds = [];
let readerNames = [];
let borrowedBooks = [];
let overdueDays = [];

let n = parseInt(prompt("Hôm nay có bao nhiêu bạn đọc bị ghi nhận quá hạn?"));

for (let i = 0; i < n; i++) {
  let id;

  while (true) {
    id = prompt("Nhập mã thẻ bạn đọc thứ " + (i + 1) + ":").trim();
    if (id === "") continue;

    let duplicate = false;
    for (let j = 0; j < readerIds.length; j++) {
      if (readerIds[j] === id) {
        duplicate = true;
        break;
      }
    }
    if (!duplicate) break;
    alert("Mã thẻ đã tồn tại, nhập lại!");
  }

  let name = "";
  while (name.trim() === "") {
    name = prompt("Nhập tên bạn đọc thứ " + (i + 1) + ":");
  }

  let books = "";
  while (books.trim() === "") {
    books = prompt("Nhập các mã sách đang mượn (cách nhau bởi dấu phẩy):");
  }

  let days;
  do {
    days = parseInt(prompt("Nhập số ngày quá hạn:"));
  } while (isNaN(days) || days < 0);

  readerIds.push(id);
  readerNames.push(name);
  borrowedBooks.push(books);
  overdueDays.push(days);
}

let countOver10 = 0;
for (let i = 0; i < overdueDays.length; i++) {
  if (overdueDays[i] >= 10) countOver10++;
}
console.log("Tổng số bạn đọc quá hạn ≥ 10 ngày:", countOver10);

console.log("Mã thẻ bạn đọc mượn cả sách JS và PYT:");
let found = false;

for (let i = 0; i < borrowedBooks.length; i++) {
  let list = borrowedBooks[i].split(",");
  let hasJS = false;
  let hasPYT = false;

  for (let j = 0; j < list.length; j++) {
    let code = list[j].trim().toUpperCase();
    if (code.startsWith("JS")) hasJS = true;
    if (code.startsWith("PYT")) hasPYT = true;
  }

  if (hasJS && hasPYT) {
    console.log(readerIds[i]);
    found = true;
  }
}

if (!found) {
  console.log("Không có bạn đọc nào phù hợp");
}

let maxIndex = 0;
for (let i = 1; i < overdueDays.length; i++) {
  if (overdueDays[i] > overdueDays[maxIndex]) {
    maxIndex = i;
  }
}

console.log("Bạn đọc quá hạn nhiều nhất:", readerNames[maxIndex], "-", overdueDays[maxIndex], "ngày");

let countOver7 = 0;
for (let i = 0; i < overdueDays.length; i++) {
  if (overdueDays[i] >= 7) countOver7++;
}

if (countOver7 === 0) {
  console.log("Tình hình trả sách hôm nay khá tốt!");
} else if (countOver7 <= 4) {
  console.log("Cần gửi nhắc nhở cho một số bạn đọc!");
} else {
  console.log("Tình trạng quá hạn nghiêm trọng! Cần liên hệ ngay!");
}

let booksId = [];
let booksName = [];
let bookStatus = [];

function statusFromChoice(choice) {
  switch (choice) {
    case 1: return "Hỏng nhẹ";
    case 2: return "Hỏng nặng";
    case 3: return "Cần sửa gấp";
    case 4: return "Đã sửa xong";
    case 5: return "Loại bỏ";
    default: return null;
  }
}

function printList() {
  console.log("===== DANH SÁCH HIỆN TẠI =====");
  if (booksId.length === 0) {
    console.log("Không còn sách nào.");
    return;
  }

  for (let i = 0; i < booksId.length; i++) {
    console.log(
      (i + 1) + ". Mã: " + booksId[i] +
      " | Tên: " + booksName[i] +
      " | Tình trạng: " + bookStatus[i]
    );
  }
}

let n = parseInt(prompt("Có bao nhiêu cuốn sách cần kiểm tra tình trạng hôm nay?"));

for (let i = 0; i < n; i++) {
  let id = "";
  while (id.trim() === "") {
    id = prompt("Nhập mã sách:");
  }

  let name = "";
  while (name.trim() === "") {
    name = prompt("Nhập tên sách:");
  }

  let choice;
  do {
    choice = parseInt(prompt(
      "Chọn tình trạng ban đầu:\n" +
      "1. Hỏng nhẹ\n" +
      "2. Hỏng nặng\n" +
      "3. Cần sửa gấp"
    ));
  } while (choice < 1 || choice > 3);

  booksId.push(id);
  booksName.push(name);
  bookStatus.push(statusFromChoice(choice));
}

printList();

let action;

do {
  action = parseInt(prompt(
    "\nChọn chức năng:\n" +
    "1. Sửa tình trạng một cuốn sách\n" +
    "2. Loại bỏ (xóa) một cuốn sách\n" +
    "0. Kết thúc và in báo cáo cuối"
  ));

  if (action === 1) {
    let findId = prompt("Nhập mã sách cần sửa:");
    let foundIndex = -1;

    for (let i = 0; i < booksId.length; i++) {
      if (booksId[i] === findId) {
        foundIndex = i;
        break;
      }
    }

    if (foundIndex !== -1) {
      let newChoice;
      do {
        newChoice = parseInt(prompt(
          "Chọn tình trạng mới:\n" +
          "1. Hỏng nhẹ\n" +
          "2. Hỏng nặng\n" +
          "3. Cần sửa gấp\n" +
          "4. Đã sửa xong\n" +
          "5. Loại bỏ"
        ));
      } while (newChoice < 1 || newChoice > 5);

      bookStatus[foundIndex] = statusFromChoice(newChoice);
      alert("Đã cập nhật!");
    } else {
      alert("Không tìm thấy mã sách!");
    }

    printList();
  }

  else if (action === 2) {
    let deleteId = prompt("Nhập mã sách cần xóa:");
    let deleteIndex = -1;

    for (let i = 0; i < booksId.length; i++) {
      if (booksId[i] === deleteId) {
        deleteIndex = i;
        break;
      }
    }

    if (deleteIndex !== -1) {
      booksId.splice(deleteIndex, 1);
      booksName.splice(deleteIndex, 1);
      bookStatus.splice(deleteIndex, 1);
      alert("Đã xóa sách khỏi danh sách!");
    } else {
      alert("Không tìm thấy mã sách!");
    }

    printList();
  }

} while (action !== 0);

let total = booksId.length;
let doneCount = 0;
let removedCount = 0;

for (let i = 0; i < bookStatus.length; i++) {
  if (bookStatus[i] === "Đã sửa xong") doneCount++;
  if (bookStatus[i] === "Loại bỏ") removedCount++;
}

console.log("===== BÁO CÁO CUỐI =====");
console.log("Tổng số sách còn lại trong danh sách: " + total);
console.log("Số sách 'Đã sửa xong': " + doneCount);
console.log("Số sách có tình trạng 'Loại bỏ': " + removedCount);
console.log("Danh sách sách còn lại:");
printList();

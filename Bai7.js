let books = ["Nha Gia Kim", "Dac Nhan Tam", "Tuan Lam Viec 4 Gio"];
let choice;

do {
  choice = parseInt(
    prompt(
      `--- THƯ VIỆN KHOA HỌC ---
1. Xem danh sách
2. Nhập sách mới
3. Mượn sách (Xóa)
4. Sửa tên sách
5. Sắp xếp kệ
0. Thoát

Bạn chọn:`,
    ),
  );
  switch (choice) {
    case 1:
      console.log("Danh sách hiện tại (" + books.length + " cuốn):");
      if (books.length === 0) {
        console.log("Kho sách đang trống.");
      } else {
        for (let i = 0; i < books.length; i++) {
          console.log(i + 1 + ". " + books[i]);
        }
      }
      break;
    case 2:
      let newBook = prompt("Nhập tên sách mới:");
      if (newBook && newBook.trim() !== "") {
        books.push(newBook.trim());
        console.log("Đã thêm thành công!");
      }
      break;
    case 3:
      let borrowName = prompt("Nhập tên sách muốn mượn:");
      let indexBorrow = books.indexOf(borrowName);
      if (indexBorrow === -1) {
        console.log("=> Lỗi: Không tìm thấy sách " + borrowName + "!");
      } else {
        let removed = books.splice(indexBorrow, 1);
        console.log("=> Đã cho mượn cuốn '" + removed[0] + "'.");
      }
      break;

    case 4:
      let oldName = prompt("Nhập tên sách cũ cần sửa:");
      let indexEdit = books.indexOf(oldName);
      if (indexEdit === -1) {
        console.log("=> Không tìm thấy sách cần sửa!");
      } else {
        let newName = prompt("Nhập tên sách mới:");
        if (newName && newName.trim() !== "") {
          books[indexEdit] = newName.trim();
          console.log("=> Đã cập nhật tên sách!");
        }
      }
      break;
    case 5:
      books.sort();
      console.log("=> Danh sách sau khi sắp xếp:");
      for (let i = 0; i < books.length; i++) {
        console.log(i + 1 + ". " + books[i]);
      }
      break;
    case 0:
      console.log("Đã thoát chương trình.");
      break;
    default:
      console.log("=> Lựa chọn không hợp lệ, vui lòng nhập từ 0-5.");
      break;
  }
} while (choice !== 0);

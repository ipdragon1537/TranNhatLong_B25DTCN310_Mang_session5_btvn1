let booksId = [];
let booksName = [];
let bookStatus = [];

let n = parseInt(prompt("Có bao nhiêu cuốn sách cần kiểm tra tình trạng hôm nay?"));

while (isNaN(n) || n <= 0) {
    n = parseInt(prompt("Vui lòng nhập một số nguyên dương:"));
}

for (let i = 0; i < n; i++) {
    let id = "";
    while (id.trim() === "") {
        id = prompt(`Nhập mã sách thứ ${i + 1}:`);
    }

    let name = "";
    while (name.trim() === "") {
        name = prompt(`Nhập tên sách thứ ${i + 1}:`);
    }

    let statusChoice = "";
    let statusText = "";
    while (!["1", "2", "3"].includes(statusChoice)) {
        statusChoice = prompt("Nhập tình trạng (1: Hỏng nhẹ, 2: Hỏng nặng, 3: Cần sửa gấp):");
    }

    if (statusChoice === "1") statusText = "Hỏng nhẹ";
    else if (statusChoice === "2") statusText = "Hỏng nặng";
    else statusText = "Cần sửa gấp";

    booksId.push(id);
    booksName.push(name);
    bookStatus.push(statusText);
}

console.log("--- DANH SÁCH BAN ĐẦU ---");
for (let i = 0; i < booksId.length; i++) {
    console.log(`${i + 1}. ID: ${booksId[i]} | Tên: ${booksName[i]} | Tình trạng: ${bookStatus[i]}`);
}

let choice = "";
while (choice !== "0") {
    choice = prompt("CHẾ ĐỘ CHỈNH SỬA:\n1: Sửa tình trạng\n2: Loại bỏ sách\n0: Kết thúc và in báo cáo");

    if (choice === "1") {
        let searchId = prompt("Nhập mã sách cần sửa:");
        let foundIndex = -1;
        for (let i = 0; i < booksId.length; i++) {
            if (booksId[i] === searchId) {
                foundIndex = i;
                break;
            }
        }

        if (foundIndex !== -1) {
            let newChoice = prompt("Chọn tình trạng mới:\n1: Hỏng nhẹ\n2: Hỏng nặng\n3: Cần sửa gấp\n4: Đã sửa xong\n5: Loại bỏ");
            if (newChoice === "1") bookStatus[foundIndex] = "Hỏng nhẹ";
            else if (newChoice === "2") bookStatus[foundIndex] = "Hỏng nặng";
            else if (newChoice === "3") bookStatus[foundIndex] = "Cần sửa gấp";
            else if (newChoice === "4") bookStatus[foundIndex] = "Đã sửa xong";
            else if (newChoice === "5") bookStatus[foundIndex] = "Loại bỏ";
            console.log("Cập nhật thành công!");
        } else {
            console.log("Không tìm thấy mã sách!");
        }
    } else if (choice === "2") {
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
            console.log("Đã xóa sách khỏi danh sách!");
        } else {
            console.log("Không tìm thấy mã sách để xóa!");
        }
    }

    if (choice === "1" || choice === "2") {
        console.log("--- DANH SÁCH HIỆN TẠI ---");
        for (let i = 0; i < booksId.length; i++) {
            console.log(`${i + 1}. ID: ${booksId[i]} | Tên: ${booksName[i]} | Tình trạng: ${bookStatus[i]}`);
        }
    }
}

let countDone = 0;
let countRemoved = 0;
for (let i = 0; i < bookStatus.length; i++) {
    if (bookStatus[i] === "Đã sửa xong") countDone++;
    if (bookStatus[i] === "Loại bỏ") countRemoved++;
}

console.log("--- BÁO CÁO CUỐI CÙNG ---");
console.log(`Tổng số sách còn lại trong danh sách: ${booksId.length}`);
console.log(`Số sách đã sửa xong: ${countDone}`);
console.log(`Số sách cần loại bỏ: ${countRemoved}`);
if (booksId.length > 0) {
    console.log("Danh sách chi tiết:");
    for (let i = 0; i < booksId.length; i++) {
        console.log(`- ${booksId[i]}: ${booksName[i]} (${bookStatus[i]})`);
    }
}

let booksId = [];
let booksName = [];
let booksCategory = [];
let inventoryQuantity = [];
let n = parseInt(prompt("Có bao nhiêu loại sách cần nhập thông tin hôm nay?"));

if (isNaN(n) || n <= 0) {
    console.log("Số lượng không hợp lệ!");
} else {
    for (let i = 0; i < n; i++) {
        console.log(`--- Nhập sách thứ ${i + 1} ---`);
        let id;
        while (true) {
            id = prompt(`Nhập mã sách thứ ${i + 1}:`).trim();
            if (id === "") {
                alert("Mã sách không được để trống!");
                continue;
            }
            let isDuplicate = false;
            for (let j = 0; j < booksId.length; j++) {
                if (booksId[j] === id) {
                    isDuplicate = true;
                    break;
                }
            }
            if (isDuplicate) {
                alert("Mã sách này đã tồn tại, vui lòng nhập mã khác!");
            } else {
                break;
            }
        }
        let name,qty;
        do {
            name = prompt(`Nhập tên sách cho mã ${id}:`).trim();
        } while (name === "");
        let categories = prompt(`Nhập các thể loại (cách nhau bởi dấu phẩy):`); 
        do {
            qty = parseInt(prompt(`Nhập số lượng tồn kho cho ${name}:`));
        } while (isNaN(qty) || qty < 0);
        booksId.push(id);
        booksName.push(name);
        booksCategory.push(categories);
        inventoryQuantity.push(qty);
    }
    console.log("\n--- BÁO CÁO THỐNG KÊ ---");
    let countProgramming = 0;
    for (let i = 0; i < booksCategory.length; i++) {
        if (booksCategory[i].toLowerCase().includes("lập trình")) {
            countProgramming++;
        }
    }
    console.log(`a. Tổng số sách thuộc thể loại "Lập trình": ${countProgramming}`);
    let jsWebIds = [];
    for (let i = 0; i < booksCategory.length; i++) {
        let catLower = booksCategory[i].toLowerCase();
        if (catLower.includes("javascript") && catLower.includes("web")) {
            jsWebIds.push(booksId[i]);
        }
    }
    console.log(`b. Các mã sách thuộc cả "JavaScript" và "Web": ${jsWebIds.length > 0 ? jsWebIds.join(", ") : "Không có"}`);
    let minIndex = 0;
    for (let i = 1; i < inventoryQuantity.length; i++) {
        if (inventoryQuantity[i] < inventoryQuantity[minIndex]) {
            minIndex = i;
        }
    }
    console.log(`c. Sách có tồn kho thấp nhất: ${booksName[minIndex]} (Mã: ${booksId[minIndex]} - Tồn: ${inventoryQuantity[minIndex]})`);
}
let arrayBook = [];
let quantityBook = parseInt(prompt("Nhập số lượng sách:"));
if (isNaN(quantityBook) || quantityBook <= 0){
    console.log("Vui lòng nhập số nguyên dương");
} else {
    for (let i = 0;i<quantityBook;i++){
        let titleBook = prompt("Nhậpp tên sách thứ" + (i+1)+":");
        arrayBook.push(titleBook);
    }
} 
let sumBook = 0;
for (let i in arrayBook){
    sumBook++;
}
console.log("---Kết quả---");
console.log("Tổng số sách:"+sumBook);
console.log("Danh sách các quyển sách:");
for (let j = 0;j<arrayBook;j++){
    console.log((j+1)+". "+arrayBook[j]);
    
}


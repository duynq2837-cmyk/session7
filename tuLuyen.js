const { listProducts, totalPrice, countStock } = require("./products");
const { findStudentsByClass } = require("./studentService");
const { listCourses, addCourse } = require("./courseService");

console.log("Phần 6 - Bài 1: Tổng giá sản phẩm");
console.log("Mảng mẫu:", totalPrice(listProducts()));
console.log("Mảng rỗng:", totalPrice([]));

console.log("\nPhần 6 - Bài 2: Lọc học viên theo lớp");
console.log("A1:", findStudentsByClass("A1"));
console.log("A2:", findStudentsByClass("A2"));
console.log("A3:", findStudentsByClass("A3"));

console.log("\nPhần 6 - Bài 3: Quản lý khóa học");
console.log("Trước khi thêm:", listCourses());
console.log("Thêm CSS:", addCourse("CSS"));
console.log("Sau khi thêm:", listCourses());

console.log("\nPhần 6 - Bài 5: Thống kê kho hàng");
console.log("Mảng mẫu:", countStock(listProducts()));
console.log("Mảng rỗng:", countStock([]));

console.log("\nBài 4, Bài 5 và phần 6 bài 4, 5, 6: chạy npm start rồi test Postman.");

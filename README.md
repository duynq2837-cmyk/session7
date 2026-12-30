# Bài tập buổi 7

Hoàn thành Bài 4, Bài 5 và tất cả 6 bài trong phần 6 của giáo trình:
https://hackmd.io/X6bArdMGSZa74PicFE7a_g

Dùng CommonJS (`require`, `module.exports`), `node:http`, hàm, mảng, vòng lặp và `async/await`. Không cần cài package, không dùng Express, không có giao diện hay database.

## Chạy bài

Mở terminal tại thư mục bài:

```powershell
cd "D:\Users\ADMIN\Documents\Aptech\NodeJS\bvn\buổi 7"
npm run luyen
npm start
```

`npm run luyen` chạy các bài dùng hàm rồi thoát. `npm start` mở HTTP server tại cổng 3000. Nhấn Ctrl+C để dừng server. Nếu bài buổi 6 đang chạy ở cổng 3000, dừng bài đó trước khi chạy bài này.

## Bài 4 và Bài 5

- Bài 4: `products.js` có `listProducts()` và `findProductById()`. `GET /products` trả hai sản phẩm; `GET /books` vẫn trả hai sách.
- Bài 5: `GET /students/count` tính số học viên bằng `listStudents().length`. Bản nộp đã thêm Hạnh vào dữ liệu mẫu nên trả `{"count":3}`.
- Để thử lại bước đầu Bài 5: bỏ dòng dữ liệu Hạnh trong `studentService.js`, đổi `nextId` thành 3, rồi restart server. Kết quả là `{"count":2}`. Thêm lại Hạnh và đặt `nextId = 4`, restart sẽ được `{"count":3}`. Không sửa handler để thay số đếm.

## Phần 6: Bài tập tự luyện

| Bài | File | Cách kiểm tra | Kết quả |
| --- | --- | --- | --- |
| 1. Tổng giá sản phẩm | `products.js`, `tuLuyen.js` | `npm run luyen` | 500000; mảng rỗng trả 0 |
| 2. Lọc học viên theo lớp | `studentService.js`, `tuLuyen.js` | `npm run luyen` | A1 có An và Bình, A2 có Hạnh, A3 trả [] |
| 3. Module khóa học | `courseService.js`, `tuLuyen.js` | `npm run luyen` | Thêm CSS có id 2, danh sách có HTML và CSS |
| 4. Đọc khóa học qua HTTP | `app.js`, `courseService.js` | `GET /courses` | 200, chỉ có HTML khi khởi động |
| 5. Thống kê kho | `products.js`, `app.js` | `GET /products/stock` | 200, productCount = 2, totalStock = 10 |
| 6. Đọc danh mục lớp từ file | `classes.json`, `app.js` | `GET /classes-file` | 200, lớp A1; thiếu file trả 500 |

`tuLuyen.js` thêm CSS trong tiến trình chạy thử riêng. Server khởi động bằng `npm start` vẫn chỉ có khóa HTML ban đầu. Dữ liệu mảng mất khi dừng chương trình.

Sản phẩm có thêm trường `stock` để dùng chung dữ liệu cho Bài 4 và bài thống kê kho. Hàm `countStock([])` trả `{"productCount":0,"totalStock":0}`; kết quả này cũng được in trong `npm run luyen`.

## Test Postman

Import `Buoi7.postman_collection.json`, chạy server rồi gửi các request có sẵn. Tất cả là GET, không cần Body hoặc Authorization.

| URL | Status | Kết quả |
| --- | --- | --- |
| `http://localhost:3000/books` | 200 | Hai sách |
| `http://localhost:3000/products` | 200 | Chuột và Bàn phím |
| `http://localhost:3000/students/count` | 200 | `{"count":3}` |
| `http://localhost:3000/courses` | 200 | `[{"id":1,"title":"HTML"}]` |
| `http://localhost:3000/products/stock` | 200 | `{"productCount":2,"totalStock":10}` |
| `http://localhost:3000/classes-file` | 200 | `[{"id":1,"name":"A1"}]` |
| `http://localhost:3000/unknown` | 404 | `{"error":"Route not found"}` |

Các response đều có header `Content-Type: application/json; charset=utf-8`.

Để thử trường hợp thiếu file: đổi tên `classes.json` thành `classes-backup.json`, gửi lại `GET /classes-file` sẽ nhận 500 và `{"error":"Không đọc được file lớp"}`. Đổi lại tên file sau khi thử; không cần restart server.

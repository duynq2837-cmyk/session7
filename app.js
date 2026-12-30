const http = require("node:http");
const { readFile } = require("node:fs/promises");
const { listBooks } = require("./bookService");
const { listProducts, countStock } = require("./products");
const { listStudents } = require("./studentService");
const { listCourses } = require("./courseService");

const server = http.createServer(async (req, res) => {
  console.log(req.method, req.url);
  res.setHeader("Content-Type", "application/json; charset=utf-8");

  if (req.method === "GET" && req.url === "/books") {
    res.statusCode = 200;
    res.end(JSON.stringify(listBooks()));
    return;
  }

  // Bài 4: Đọc danh sách sản phẩm qua HTTP.
  if (req.method === "GET" && req.url === "/products") {
    res.statusCode = 200;
    res.end(JSON.stringify(listProducts()));
    return;
  }

  // Bài 5: Đếm học viên từ mảng đang có trong module.
  if (req.method === "GET" && req.url === "/students/count") {
    const students = listStudents();
    res.statusCode = 200;
    res.end(JSON.stringify({ count: students.length }));
    return;
  }

  // Phần 6 - Bài 4: Đọc khóa học qua HTTP.
  if (req.method === "GET" && req.url === "/courses") {
    res.statusCode = 200;
    res.end(JSON.stringify(listCourses()));
    return;
  }

  // Phần 6 - Bài 5: Thống kê kho hàng.
  if (req.method === "GET" && req.url === "/products/stock") {
    const products = listProducts();
    res.statusCode = 200;
    res.end(JSON.stringify(countStock(products)));
    return;
  }

  // Phần 6 - Bài 6: Đọc danh mục lớp từ file.
  if (req.method === "GET" && req.url === "/classes-file") {
    try {
      const content = await readFile(__dirname + "/classes.json", "utf8");
      res.statusCode = 200;
      res.end(content);
    } catch {
      res.statusCode = 500;
      res.end(JSON.stringify({ error: "Không đọc được file lớp" }));
    }
    return;
  }

  res.statusCode = 404;
  res.end(JSON.stringify({ error: "Route not found" }));
});

const port = process.env.PORT || 3000;
server.listen(port, () => {
  console.log("Server đang chạy tại http://localhost:" + port);
});

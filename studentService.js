// Bài 5: Đã thêm Hạnh vào dữ liệu mẫu, nên nextId bắt đầu từ 4.
const students = [
  { id: 1, name: "An", className: "A1" },
  { id: 2, name: "Bình", className: "A1" },
  { id: 3, name: "Hạnh", className: "A2" }
];
let nextId = 4;

function addStudent(name, className) {
  const student = { id: nextId, name: name.trim(), className: className.trim() };
  nextId++;
  students.push(student);
  return student;
}

function listStudents() {
  return students;
}

// Phần 6 - Bài 2: Lọc học viên theo lớp.
function findStudentsByClass(className) {
  className = className.trim();
  return students.filter(student => student.className === className);
}

module.exports = { addStudent, listStudents, findStudentsByClass };

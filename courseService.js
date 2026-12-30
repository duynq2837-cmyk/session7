// Phần 6 - Bài 3 và Bài 4: Module quản lý khóa học.
const courses = [
  { id: 1, title: "HTML" }
];
let nextId = 2;

function listCourses() {
  return courses;
}

function addCourse(title) {
  const course = { id: nextId, title: title.trim() };
  nextId++;
  courses.push(course);
  return course;
}

module.exports = { listCourses, addCourse };

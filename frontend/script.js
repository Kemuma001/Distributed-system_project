const studentForm = document.getElementById("studentForm");
const studentTable = document.getElementById("studentTable");

studentForm.addEventListener("submit", async (e) => {
  e.preventDefault();

  const student = {
    name: document.getElementById("name").value,
    reg: document.getElementById("reg").value,
    course: document.getElementById("course").value
  };

  try {
    const res = await fetch("http://localhost:4000/add", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(student)
    });
    const data = await res.json();
    alert(data.message || data.error);
    studentForm.reset();
    fetchStudents();
  } catch (err) {
    console.log(err);
  }
});

// Fetch all students
async function fetchStudents() {
  const res = await fetch("http://localhost:4000/students");
  const students = await res.json();
  studentTable.innerHTML = "";
  students.forEach(stu => {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${stu.name}</td>
      <td>${stu.reg}</td>
      <td>${stu.course}</td>
    `;
    studentTable.appendChild(row);
  });
}

// Load students on page load
fetchStudents();

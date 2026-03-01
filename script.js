let students = JSON.parse(localStorage.getItem("students")) || [];

function saveToStorage() {
    localStorage.setItem("students", JSON.stringify(students));
}

function calculateGrade(avg) {
    if (avg >= 90) return "A";
    else if (avg >= 75) return "B";
    else if (avg >= 60) return "C";
    else if (avg >= 40) return "D";
    else return "F";
}

function addStudent() {
    let name = document.getElementById("name").value;
    let m1 = parseInt(document.getElementById("m1").value);
    let m2 = parseInt(document.getElementById("m2").value);
    let m3 = parseInt(document.getElementById("m3").value);

    if (!name || isNaN(m1) || isNaN(m2) || isNaN(m3)) {
        alert("Enter valid details!");
        return;
    }

    let total = m1 + m2 + m3;
    let average = total / 3;
    let grade = calculateGrade(average);
    let status = average >= 40 ? "Pass" : "Fail";

    let student = { name, total, average, grade, status };
    students.push(student);

    saveToStorage();
    displayStudents();
    clearInputs();
}

function displayStudents() {
    let tbody = document.querySelector("#studentTable tbody");
    tbody.innerHTML = "";

    let pass = 0;
    let fail = 0;

    students.forEach((student, index) => {
        let row = `<tr>
            <td>${student.name}</td>
            <td>${student.total}</td>
            <td>${student.average.toFixed(2)}</td>
            <td>${student.grade}</td>
            <td class="${student.status === "Pass" ? "pass" : "fail"}">${student.status}</td>
            <td><button onclick="deleteStudent(${index})">Delete</button></td>
        </tr>`;
        tbody.innerHTML += row;

        if (student.status === "Pass") pass++;
        else fail++;
    });

    document.getElementById("totalCount").textContent = students.length;
    document.getElementById("passCount").textContent = pass;
    document.getElementById("failCount").textContent = fail;
}

function deleteStudent(index) {
    students.splice(index, 1);
    saveToStorage();
    displayStudents();
}

function searchStudent() {
    let searchValue = document.getElementById("search").value.toLowerCase();
    let rows = document.querySelectorAll("#studentTable tbody tr");

    rows.forEach(row => {
        let name = row.cells[0].textContent.toLowerCase();
        row.style.display = name.includes(searchValue) ? "" : "none";
    });
}

function clearInputs() {
    document.getElementById("name").value = "";
    document.getElementById("m1").value = "";
    document.getElementById("m2").value = "";
    document.getElementById("m3").value = "";
}

displayStudents();
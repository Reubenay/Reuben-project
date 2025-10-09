let students = [];

function saveStudents() {
    localStorage.setItem('students', JSON.stringify(students));
}

function loadStudents() {
    const savedStudents = localStorage.getItem('students');
    if (savedStudents) {
        students = JSON.parse(savedStudents);
        displayStudents();
    }
}

function calculateAverage(subject1, subject2, subject3) {
    return ((subject1 + subject2 + subject3) / 3).toFixed(2);
}

function getPerformanceCategory(average) {
    if (average >= 75) {
        return { text: 'Excellent', class: 'excellent' };
    } else if (average >= 50) {
        return { text: 'Good', class: 'good' };
    } else {
        return { text: 'Needs Help', class: 'needsHelp' };
    }
}

function displayStudents(filteredStudents = null) {
    const tableBody = document.getElementById('studentTableBody');
    const table = document.getElementById('studentTable');
    const emptyState = document.getElementById('emptyState');
    const studentsToDisplay = filteredStudents !== null ? filteredStudents : students;

    tableBody.innerHTML = '';

    if (studentsToDisplay.length === 0) {
        table.classList.add('hidden');
        emptyState.classList.add('show');
        return;
    }

    table.classList.remove('hidden');
    emptyState.classList.remove('show');

    studentsToDisplay.forEach((student, index) => {
        const average = parseFloat(student.average);
        const performance = getPerformanceCategory(average);

        const row = document.createElement('tr');
        row.innerHTML = `
            <td><img src="${student.image}" alt="${student.name}" class="student-img" onerror="this.src='https://via.placeholder.com/50'"></td>
            <td>${student.name}</td>
            <td>${student.age}</td>
            <td>${student.class}</td>
            <td>${student.average}</td>
            <td><span class="performance-badge ${performance.class}">${performance.text}</span></td>
            <td><button class="btn-delete" onclick="deleteStudent(${student.id})">Delete</button></td>
        `;

        tableBody.appendChild(row);
    });
}

function addStudent(event) {
    event.preventDefault();

    const name = document.getElementById('studentName').value;
    const age = parseInt(document.getElementById('studentAge').value);
    const studentClass = document.getElementById('studentClass').value;
    const image = document.getElementById('studentImage').value;
    const subject1 = parseFloat(document.getElementById('subject1').value);
    const subject2 = parseFloat(document.getElementById('subject2').value);
    const subject3 = parseFloat(document.getElementById('subject3').value);

    const average = calculateAverage(subject1, subject2, subject3);

    const student = {
        id: Date.now(),
        name,
        age,
        class: studentClass,
        image,
        subject1,
        subject2,
        subject3,
        average
    };

    students.push(student);
    saveStudents();
    displayStudents();

    document.getElementById('studentForm').reset();
}

function deleteStudent(id) {
    if (confirm('Are you sure you want to delete this student?')) {
        students = students.filter(student => student.id !== id);
        saveStudents();
        displayStudents();
    }
}

function searchStudents() {
    const searchTerm = document.getElementById('searchInput').value.toLowerCase();

    if (searchTerm === '') {
        displayStudents();
    } else {
        const filtered = students.filter(student =>
            student.name.toLowerCase().includes(searchTerm)
        );
        displayStudents(filtered);
    }
}

document.getElementById('studentForm').addEventListener('submit', addStudent);
document.getElementById('searchInput').addEventListener('input', searchStudents);

loadStudents();

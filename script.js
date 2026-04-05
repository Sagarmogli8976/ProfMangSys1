let students = []; // This will be populated from students.js
let filteredStudents = [];

// DOM Elements
const searchInput = document.getElementById('searchInput');
const searchBtn = document.getElementById('searchBtn');
const tableBody = document.getElementById('tableBody');
const tablesContainer = document.getElementById('tablesContainer');
const sortButtons = document.querySelectorAll('.sort-btn');

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    students = window.studentsData || [];
    filteredStudents = [...students];
    renderTable(filteredStudents);
});

// Search functionality
searchInput.addEventListener('input', () => {
    performSearch();
});

searchBtn.addEventListener('click', () => {
    performSearch();
});

function performSearch() {
    const searchTerm = searchInput.value.toLowerCase().trim();
    
    if (searchTerm === '') {
        filteredStudents = [...students];
    } else {
        filteredStudents = students.filter(student => 
            student.first_name.toLowerCase().includes(searchTerm) ||
            student.last_name.toLowerCase().includes(searchTerm) ||
            student.email.toLowerCase().includes(searchTerm)
        );
    }
    
    renderTable(filteredStudents);
}

// Sorting functionality
sortButtons.forEach(button => {
    button.addEventListener('click', () => {
        const sortType = button.dataset.sort;
        handleSort(sortType);
    });
});

function handleSort(sortType) {
    let sortedData = [...filteredStudents];
    
    switch (sortType) {
        case 'name-asc':
            sortedData.sort((a, b) => 
                `${a.first_name} ${a.last_name}`.localeCompare(`${b.first_name} ${b.last_name}`)
            );
            break;
            
        case 'name-desc':
            sortedData.sort((a, b) => 
                `${b.first_name} ${b.last_name}`.localeCompare(`${a.first_name} ${a.last_name}`)
            );
            break;
            
        case 'marks':
            sortedData.sort((a, b) => a.marks - b.marks);
            break;
            
        case 'passing':
            sortedData = sortedData.filter(student => student.passing);
            break;
            
        case 'class':
            sortedData.sort((a, b) => a.class - b.class);
            break;
            
        case 'gender':
            renderGenderTables(sortedData);
            return;
    }
    
    renderTable(sortedData);
}

function renderGenderTables(students) {
    const maleStudents = students.filter(s => s.gender === 'Male');
    const femaleStudents = students.filter(s => s.gender === 'Female');
    
    tablesContainer.innerHTML = `
        <div class="gender-table">
            <div class="gender-header">Female Students</div>
            <table>
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Marks</th>
                        <th>Passing</th>
                        <th>Class</th>
                        <th>Gender</th>
                    </tr>
                </thead>
                <tbody>
                    ${femaleStudents.map(createTableRow).join('')}
                </tbody>
            </table>
        </div>
        
        <div class="gender-table">
            <div class="gender-header">Male Students</div>
            <table>
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Marks</th>
                        <th>Passing</th>
                        <th>Class</th>
                        <th>Gender</th>
                    </tr>
                </thead>
                <tbody>
                    ${maleStudents.map(createTableRow).join('')}
                </tbody>
            </table>
        </div>
    `;
}

function renderTable(studentsToRender) {
    tablesContainer.innerHTML = `
        <table id="studentTable">
            <thead>
                <tr>
                    <th>ID</th>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Marks</th>
                    <th>Passing</th>
                    <th>Class</th>
                    <th>Gender</th>
                </tr>
            </thead>
            <tbody>
                ${studentsToRender.map(createTableRow).join('')}
            </tbody>
        </table>
    `;
}

function createTableRow(student) {
    return `
        <tr>
            <td>${student.id}</td>
            <td>
                <div class="student-name">
                    <img src="${student.img_src}" alt="${student.first_name}" class="student-image">
                    ${student.first_name} ${student.last_name}
                </div>
            </td>
            <td>${student.email}</td>
            <td>${student.marks}</td>
            <td class="${student.passing ? 'passing' : 'failed'}">
                ${student.passing ? 'passing' : 'failed'}
            </td>
            <td>${student.class}</td>
            <td>${student.gender}</td>
        </tr>
    `;
}

// ------------------- In-Memory & Sample Data -------------------
let students = [];
let nextStudentID = 1001;
let currentStudentForAction = null;

const sampleStudents = [
    { studentID: 2301001, firstName: "Nguyen", lastName: "Van An", dateOfBirth: "2003-05-15", gender: "Male", email: "nguyen.vanan2301001@std.ttu.edu.vn", phone: "0912345678", address: "123 Nguyen Hue, Ho Chi Minh City", department: "Computer Science", major: "Software Engineering", yearOfStudy: 3, gpa: 3.8, enrollmentDate: "2023-09-01", status: "Active", courses: ["CS101", "CS201", "CS301", "MATH201"] },
    { studentID: 2301002, firstName: "Tran", lastName: "Thi Binh", dateOfBirth: "2004-08-22", gender: "Female", email: "tran.thibinh2301002@std.ttu.edu.vn", phone: "0923456789", address: "456 Le Loi, Hanoi", department: "Business", major: "Marketing", yearOfStudy: 2, gpa: 3.5, enrollmentDate: "2023-09-01", status: "Active", courses: ["BUS101", "MKT201", "ECON101"] },
    { studentID: 2201003, firstName: "Le", lastName: "Minh Cuong", dateOfBirth: "2002-12-10", gender: "Male", email: "le.minhcuong2201003@std.ttu.edu.vn", phone: "0934567890", address: "789 Tran Phu, Da Nang", department: "Engineering", major: "Mechanical Engineering", yearOfStudy: 4, gpa: 3.9, enrollmentDate: "2022-09-01", status: "Active", courses: ["ENG101", "MECH301", "MECH401"] },
    { studentID: 2201004, firstName: "Pham", lastName: "Thu Dung", dateOfBirth: "2003-03-18", gender: "Female", email: "pham.thudung2201004@std.ttu.edu.vn", phone: "0945678901", address: "321 Hai Ba Trung, Hue", department: "Medicine", major: "General Medicine", yearOfStudy: 3, gpa: 3.7, enrollmentDate: "2022-09-01", status: "Active", courses: ["MED201", "MED202", "BIO301"] },
    { studentID: 2101005, firstName: "Hoang", lastName: "Van Ethem", dateOfBirth: "2001-07-25", gender: "Male", email: "hoang.vanethem2101005@std.ttu.edu.vn", phone: "0956789012", address: "654 Nguyen Trai, Can Tho", department: "Law", major: "Civil Law", yearOfStudy: 4, gpa: 3.6, enrollmentDate: "2021-09-01", status: "Active", courses: ["LAW301", "LAW401", "LAW402"] },
    { studentID: 2301006, firstName: "Vo", lastName: "Thi Phuong", dateOfBirth: "2004-11-05", gender: "Female", email: "vo.thiphuong2301006@std.ttu.edu.vn", phone: "0967890123", address: "987 Le Duan, Nha Trang", department: "Arts", major: "Fine Arts", yearOfStudy: 2, gpa: 3.4, enrollmentDate: "2023-09-01", status: "Active", courses: ["ART101", "ART201", "HIST101"] },
    { studentID: 2201007, firstName: "Do", lastName: "Minh Gia", dateOfBirth: "2003-09-12", gender: "Male", email: "do.minhgia2201007@std.ttu.edu.vn", phone: "0978901234", address: "147 Vo Thi Sau, Vung Tau", department: "Computer Science", major: "Artificial Intelligence", yearOfStudy: 3, gpa: 3.95, enrollmentDate: "2022-09-01", status: "Active", courses: ["CS301", "AI201", "MATH301", "CS401"] },
    { studentID: 2101008, firstName: "Bui", lastName: "Thi Hong", dateOfBirth: "2002-04-08", gender: "Female", email: "bui.thihong2101008@std.ttu.edu.vn", phone: "0989012345", address: "258 Ly Tu Trong, Bien Hoa", department: "Business", major: "Finance", yearOfStudy: 4, gpa: 3.65, enrollmentDate: "2021-09-01", status: "Graduated", courses: ["FIN301", "FIN401", "ACCT301"] },
    { studentID: 2401009, firstName: "Ngo", lastName: "Van Khanh", dateOfBirth: "2004-01-20", gender: "Male", email: "ngo.vankhanh2401009@std.ttu.edu.vn", phone: "0990123456", address: "369 Quang Trung, Quy Nhon", department: "Engineering", major: "Civil Engineering", yearOfStudy: 1, gpa: 3.3, enrollmentDate: "2024-09-01", status: "Active", courses: ["ENG101", "MATH101", "PHYS101"] },
    { studentID: 2301010, firstName: "Dang", lastName: "Thi Lan", dateOfBirth: "2003-06-14", gender: "Female", email: "dang.thilan2301010@std.ttu.edu.vn", phone: "0901234567", address: "741 Phan Chu Trinh, Buon Ma Thuot", department: "Medicine", major: "Pharmacy", yearOfStudy: 2, gpa: 3.55, enrollmentDate: "2023-09-01", status: "Active", courses: ["PHAR101", "CHEM201", "BIO201"] },
    { studentID: 2201011, firstName: "Truong", lastName: "Van Manh", dateOfBirth: "2002-10-30", gender: "Male", email: "truong.vanmanh2201011@std.ttu.edu.vn", phone: "0912345670", address: "852 Bach Dang, Phan Thiet", department: "Law", major: "Criminal Law", yearOfStudy: 3, gpa: 3.45, enrollmentDate: "2022-09-01", status: "Active", courses: ["LAW201", "LAW301", "CRIM201"] },
    { studentID: 2401012, firstName: "Ly", lastName: "Thi Nga", dateOfBirth: "2004-02-17", gender: "Female", email: "ly.thinga2401012@std.ttu.edu.vn", phone: "0923456781", address: "963 Tran Hung Dao, Phu Quoc", department: "Arts", major: "Music", yearOfStudy: 1, gpa: 3.2, enrollmentDate: "2024-09-01", status: "Active", courses: ["MUS101", "MUS102", "HIST101"] }
];

// ------------------- LocalStorage Support -------------------
function saveToLocalStorage() {
    localStorage.setItem('students', JSON.stringify(students));
}

function initializeApp() {
    const stored = localStorage.getItem('students');
    if (stored) {
        students = JSON.parse(stored);
    } else {
        students = [...sampleStudents];
        saveToLocalStorage();
    }

    nextStudentID = Math.max(...students.map(s => s.studentID)) + 1;

    updateDisplayStudentID();
    updateDashboard();
}

// Initialize app
function initializeApp() {
    students = [...sampleStudents];
    nextStudentID = Math.max(...students.map(s => s.studentID)) + 1;
    
    updateDisplayStudentID();
    updateDashboard();
}

// Navigation
function showView(viewId) {
    document.querySelectorAll('.view').forEach(view => {
        view.classList.remove('active');
    });
    document.querySelectorAll('.nav-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    
    document.getElementById(viewId).classList.add('active');
    event.target.classList.add('active');
    
    if (viewId === 'dashboard') {
        updateDashboard();
    } else if (viewId === 'all-students') {
        renderStudentsTable();
    } else if (viewId === 'statistics') {
        renderStatistics();
    }
}

// Dashboard functions
function updateDashboard() {
    const stats = calculateDashboardStats();
    const statsGrid = document.getElementById('dashboardStats');
    
    statsGrid.innerHTML = `
        <div class="stat-card">
            <div class="stat-icon">👨‍🎓</div>
            <div class="stat-value">${stats.totalStudents}</div>
            <div class="stat-label">Total Students</div>
        </div>
        <div class="stat-card">
            <div class="stat-icon">📊</div>
            <div class="stat-value">${stats.averageGPA}</div>
            <div class="stat-label">Average GPA</div>
        </div>
        <div class="stat-card">
            <div class="stat-icon">✅</div>
            <div class="stat-value">${stats.activeStudents}</div>
            <div class="stat-label">Active Students</div>
        </div>
        <div class="stat-card">
            <div class="stat-icon">🏢</div>
            <div class="stat-value">${stats.departmentCount}</div>
            <div class="stat-label">Departments</div>
        </div>
    `;
    
    renderRecentStudents();
}

function calculateDashboardStats() {
    const totalStudents = students.length;
    const activeStudents = students.filter(s => s.status === 'Active').length;
    const averageGPA = totalStudents > 0 
        ? (students.reduce((sum, s) => sum + s.gpa, 0) / totalStudents).toFixed(2)
        : '0.00';
    const departments = new Set(students.map(s => s.department));
    
    return {
        totalStudents,
        activeStudents,
        averageGPA,
        departmentCount: departments.size
    };
}

function renderRecentStudents() {
    const recentList = document.getElementById('recentStudentsList');
    const recent = students.slice(-5).reverse();
    
    if (recent.length === 0) {
        recentList.innerHTML = '<div class="empty-state">No students added yet</div>';
        return;
    }
    
    recentList.innerHTML = recent.map(student => `
        <div class="student-item" onclick="showStudentDetails(${student.studentID})">
            <div class="student-info">
                <div class="student-name">${student.firstName} ${student.lastName}</div>
                <div class="student-detail">ID: ${student.studentID} • ${student.department} • Year ${student.yearOfStudy}</div>
            </div>
            <div class="${getGPAClass(student.gpa)}">${student.gpa.toFixed(2)}</div>
        </div>
    `).join('');
}

function getGPAClass(gpa) {
    if (gpa >= 3.5) return 'gpa-badge gpa-excellent';
    if (gpa >= 3.0) return 'gpa-badge gpa-good';
    return 'gpa-badge gpa-average';
}

function getStatusClass(status) {
    const statusMap = {
        'Active': 'status-active',
        'Graduated': 'status-graduated',
        'Suspended': 'status-suspended',
        'Withdrawn': 'status-withdrawn'
    };
    return `status-badge ${statusMap[status] || ''}`;
}

// Quick search
function quickSearch(query) {
    if (!query.trim()) return;
    
    const results = students.filter(s => {
        const searchText = query.toLowerCase();
        return s.studentID.toString().includes(searchText) ||
               `${s.firstName} ${s.lastName}`.toLowerCase().includes(searchText);
    });
    
    // Could display results in a dropdown, for now just filter
}

// Add Student
function updateDisplayStudentID() {
    document.getElementById('displayStudentID').value = nextStudentID;
}

function addCourseInput(event, input) {
    if (event.key === 'Enter') {
        event.preventDefault();
        if (input.value.trim()) {
            const container = document.getElementById('courseInputs');
            const currentInputs = container.querySelectorAll('input');
            if (currentInputs.length < 10) {
                const newInput = document.createElement('input');
                newInput.type = 'text';
                newInput.className = 'form-input';
                newInput.placeholder = 'Enter course code';
                newInput.onkeypress = (e) => addCourseInput(e, newInput);
                container.appendChild(newInput);
                newInput.focus();
            }
        }
    }
}

function addStudent(event) {
    event.preventDefault();
    
    const courseInputs = document.getElementById('courseInputs').querySelectorAll('input');
    const courses = Array.from(courseInputs)
        .map(input => input.value.trim())
        .filter(val => val !== '');
    
    const newStudent = {
        studentID: nextStudentID,
        firstName: document.getElementById('firstName').value.trim(),
        lastName: document.getElementById('lastName').value.trim(),
        dateOfBirth: document.getElementById('dateOfBirth').value,
        gender: document.getElementById('gender').value,
        email: document.getElementById('email').value.trim(),
        phone: document.getElementById('phone').value.trim(),
        address: document.getElementById('address').value.trim(),
        department: document.getElementById('department').value,
        major: document.getElementById('major').value.trim(),
        yearOfStudy: parseInt(document.getElementById('yearOfStudy').value),
        gpa: parseFloat(document.getElementById('gpa').value),
        enrollmentDate: new Date().toISOString().split('T')[0],
        status: document.getElementById('status').value,
        courses: courses
    };
    
    // Validation
    if (!validateEmail(newStudent.email)) {
        showMessage('addMessage', 'Please enter a valid email address', 'error');
        return;
    }
    
    if (newStudent.gpa < 0 || newStudent.gpa > 4) {
        showMessage('addMessage', 'GPA must be between 0.0 and 4.0', 'error');
        return;
    }
    
    students.push(newStudent);
    nextStudentID++;
    
    showMessage('addMessage', `Student added successfully! Student ID: ${newStudent.studentID}`, 'success');
    
    document.getElementById('addStudentForm').reset();
    updateDisplayStudentID();
    
    // Reset course inputs
    document.getElementById('courseInputs').innerHTML = '<input type="text" class="form-input" placeholder="Enter course code" onkeypress="addCourseInput(event, this)">';
    
    updateDashboard();
}

function resetAddForm() {
    document.getElementById('addStudentForm').reset();
    updateDisplayStudentID();
    document.getElementById('courseInputs').innerHTML = '<input type="text" class="form-input" placeholder="Enter course code" onkeypress="addCourseInput(event, this)">';
}

function validateEmail(email) {
    return email.includes('@') && email.includes('.');
}

// View All Students
function renderStudentsTable(filteredStudents = null) {
    const container = document.getElementById('studentsTableContainer');
    const studentsToShow = filteredStudents || students;
    
    if (studentsToShow.length === 0) {
        container.innerHTML = '<div class="empty-state"><div class="empty-state-icon">📭</div><div>No students found</div></div>';
        return;
    }
    
    container.innerHTML = `
        <table class="student-table">
            <thead>
                <tr>
                    <th>Student ID</th>
                    <th>Full Name</th>
                    <th>Department</th>
                    <th>Major</th>
                    <th>Year</th>
                    <th>GPA</th>
                    <th>Status</th>
                    <th>Actions</th>
                </tr>
            </thead>
            <tbody>
                ${studentsToShow.map(student => `
                    <tr onclick="showStudentDetails(${student.studentID})">
                        <td>${student.studentID}</td>
                        <td>${student.firstName} ${student.lastName}</td>
                        <td>${student.department}</td>
                        <td>${student.major}</td>
                        <td>Year ${student.yearOfStudy}</td>
                        <td><span class="${getGPAClass(student.gpa)}">${student.gpa.toFixed(2)}</span></td>
                        <td><span class="${getStatusClass(student.status)}">${student.status}</span></td>
                        <td onclick="event.stopPropagation()">
                            <button class="btn btn-secondary btn-small" onclick="openEditModal(${student.studentID})">Edit</button>
                            <button class="btn btn-danger btn-small" onclick="deleteStudent(${student.studentID})">Delete</button>
                        </td>
                    </tr>
                `).join('')}
            </tbody>
        </table>
    `;
}

function applyFilters() {
    const dept = document.getElementById('filterDepartment').value;
    const year = document.getElementById('filterYear').value;
    const status = document.getElementById('filterStatus').value;
    
    let filtered = students;
    
    if (dept !== 'all') {
        filtered = filtered.filter(s => s.department === dept);
    }
    if (year !== 'all') {
        filtered = filtered.filter(s => s.yearOfStudy === parseInt(year));
    }
    if (status !== 'all') {
        filtered = filtered.filter(s => s.status === status);
    }
    
    renderStudentsTable(filtered);
}

// Student Details Modal
function showStudentDetails(studentID) {
    const student = students.find(s => s.studentID === studentID);
    if (!student) return;
    
    currentStudentForAction = studentID;
    
    const content = document.getElementById('studentDetailsContent');
    content.innerHTML = `
        <div class="detail-grid">
            <div class="detail-section">
                <div class="detail-label">Student ID</div>
                <div class="detail-value">${student.studentID}</div>
            </div>
            <div class="detail-section">
                <div class="detail-label">Full Name</div>
                <div class="detail-value">${student.firstName} ${student.lastName}</div>
            </div>
            <div class="detail-section">
                <div class="detail-label">Date of Birth</div>
                <div class="detail-value">${formatDate(student.dateOfBirth)}</div>
            </div>
            <div class="detail-section">
                <div class="detail-label">Gender</div>
                <div class="detail-value">${student.gender}</div>
            </div>
            <div class="detail-section">
                <div class="detail-label">Email</div>
                <div class="detail-value">${student.email}</div>
            </div>
            <div class="detail-section">
                <div class="detail-label">Phone</div>
                <div class="detail-value">${student.phone || 'N/A'}</div>
            </div>
            <div class="detail-section">
                <div class="detail-label">Department</div>
                <div class="detail-value">${student.department}</div>
            </div>
            <div class="detail-section">
                <div class="detail-label">Major</div>
                <div class="detail-value">${student.major}</div>
            </div>
            <div class="detail-section">
                <div class="detail-label">Year of Study</div>
                <div class="detail-value">Year ${student.yearOfStudy}</div>
            </div>
            <div class="detail-section">
                <div class="detail-label">GPA</div>
                <div class="detail-value"><span class="${getGPAClass(student.gpa)}">${student.gpa.toFixed(2)}</span></div>
            </div>
            <div class="detail-section">
                <div class="detail-label">Status</div>
                <div class="detail-value"><span class="${getStatusClass(student.status)}">${student.status}</span></div>
            </div>
            <div class="detail-section">
                <div class="detail-label">Enrollment Date</div>
                <div class="detail-value">${formatDate(student.enrollmentDate)}</div>
            </div>
        </div>
        <div style="margin-top: var(--space-24);">
            <div class="detail-label" style="margin-bottom: var(--space-12);">Address</div>
            <div class="detail-value">${student.address || 'N/A'}</div>
        </div>
        <div style="margin-top: var(--space-24);">
            <div class="detail-label" style="margin-bottom: var(--space-12);">Enrolled Courses</div>
            <div class="course-list">
                ${student.courses.length > 0 ? student.courses.map(c => `<span class="course-tag">${c}</span>`).join('') : '<span>No courses enrolled</span>'}
            </div>
        </div>
    `;
    
    document.getElementById('detailsModal').classList.add('show');
}

function closeDetailsModal() {
    document.getElementById('detailsModal').classList.remove('show');
    currentStudentForAction = null;
}

function editStudentFromModal() {
    closeDetailsModal();
    if (currentStudentForAction) {
        openEditModal(currentStudentForAction);
    }
}

function deleteStudentFromModal() {
    if (currentStudentForAction) {
        closeDetailsModal();
        deleteStudent(currentStudentForAction);
    }
}

// Edit Student
function openEditModal(studentID) {
    const student = students.find(s => s.studentID === studentID);
    if (!student) return;
    
    document.getElementById('editStudentID').value = student.studentID;
    document.getElementById('editFirstName').value = student.firstName;
    document.getElementById('editLastName').value = student.lastName;
    document.getElementById('editDateOfBirth').value = student.dateOfBirth;
    document.getElementById('editGender').value = student.gender;
    document.getElementById('editEmail').value = student.email;
    document.getElementById('editPhone').value = student.phone;
    document.getElementById('editAddress').value = student.address;
    document.getElementById('editDepartment').value = student.department;
    document.getElementById('editMajor').value = student.major;
    document.getElementById('editYearOfStudy').value = student.yearOfStudy;
    document.getElementById('editGPA').value = student.gpa;
    document.getElementById('editStatus').value = student.status;
    
    document.getElementById('editModal').classList.add('show');
}

function closeEditModal() {
    document.getElementById('editModal').classList.remove('show');
}

function saveEdit(event) {
    event.preventDefault();
    
    const studentID = parseInt(document.getElementById('editStudentID').value);
    const student = students.find(s => s.studentID === studentID);
    
    if (!student) return;
    
    student.firstName = document.getElementById('editFirstName').value.trim();
    student.lastName = document.getElementById('editLastName').value.trim();
    student.dateOfBirth = document.getElementById('editDateOfBirth').value;
    student.gender = document.getElementById('editGender').value;
    student.email = document.getElementById('editEmail').value.trim();
    student.phone = document.getElementById('editPhone').value.trim();
    student.address = document.getElementById('editAddress').value.trim();
    student.department = document.getElementById('editDepartment').value;
    student.major = document.getElementById('editMajor').value.trim();
    student.yearOfStudy = parseInt(document.getElementById('editYearOfStudy').value);
    student.gpa = parseFloat(document.getElementById('editGPA').value);
    student.status = document.getElementById('editStatus').value;
    
    if (!validateEmail(student.email)) {
        alert('Please enter a valid email address');
        return;
    }
    
    if (student.gpa < 0 || student.gpa > 4) {
        alert('GPA must be between 0.0 and 4.0');
        return;
    }
    
    closeEditModal();
    renderStudentsTable();
    updateDashboard();
    alert('Student updated successfully!');
}

// Delete Student
function deleteStudent(studentID) {
    if (confirm('Are you sure you want to delete this student? This action cannot be undone.')) {
        students = students.filter(s => s.studentID !== studentID);
        renderStudentsTable();
        updateDashboard();
        alert('Student deleted successfully');
    }
}

// Statistics
function renderStatistics() {
    renderOverallStats();
    renderYearChart();
    renderDepartmentChart();
    renderGPAChart();
    renderTopPerformers();
}

function renderOverallStats() {
    const container = document.getElementById('overallStats');
    const stats = calculateDashboardStats();
    
    const gpaDistribution = {
        excellent: students.filter(s => s.gpa >= 3.5).length,
        good: students.filter(s => s.gpa >= 3.0 && s.gpa < 3.5).length,
        average: students.filter(s => s.gpa >= 2.5 && s.gpa < 3.0).length,
        belowAverage: students.filter(s => s.gpa >= 2.0 && s.gpa < 2.5).length,
        poor: students.filter(s => s.gpa < 2.0).length
    };
    
    container.innerHTML = `
        <div class="stat-card">
            <div class="stat-icon">👨‍🎓</div>
            <div class="stat-value">${stats.totalStudents}</div>
            <div class="stat-label">Total Students</div>
        </div>
        <div class="stat-card">
            <div class="stat-icon">📊</div>
            <div class="stat-value">${stats.averageGPA}</div>
            <div class="stat-label">Average GPA</div>
        </div>
        <div class="stat-card">
            <div class="stat-icon">🌟</div>
            <div class="stat-value">${gpaDistribution.excellent}</div>
            <div class="stat-label">Excellent (3.5-4.0)</div>
        </div>
        <div class="stat-card">
            <div class="stat-icon">✅</div>
            <div class="stat-value">${gpaDistribution.good}</div>
            <div class="stat-label">Good (3.0-3.5)</div>
        </div>
    `;
}

function renderYearChart() {
    const container = document.getElementById('yearChart');
    const yearData = {};
    
    for (let i = 1; i <= 4; i++) {
        yearData[i] = students.filter(s => s.yearOfStudy === i).length;
    }
    
    const maxCount = Math.max(...Object.values(yearData), 1);
    
    container.innerHTML = Object.entries(yearData).map(([year, count]) => {
        const percentage = (count / maxCount) * 100;
        return `
            <div class="bar-item">
                <div class="bar-label">Year ${year}</div>
                <div class="bar-wrapper">
                    <div class="bar-fill" style="width: ${percentage}%">
                        <span class="bar-value">${count}</span>
                    </div>
                </div>
            </div>
        `;
    }).join('');
}

function renderDepartmentChart() {
    const container = document.getElementById('departmentChart');
    const deptData = {};
    
    students.forEach(s => {
        deptData[s.department] = (deptData[s.department] || 0) + 1;
    });
    
    const maxCount = Math.max(...Object.values(deptData), 1);
    
    container.innerHTML = Object.entries(deptData)
        .sort((a, b) => b[1] - a[1])
        .map(([dept, count]) => {
            const percentage = (count / maxCount) * 100;
            return `
                <div class="bar-item">
                    <div class="bar-label">${dept}</div>
                    <div class="bar-wrapper">
                        <div class="bar-fill" style="width: ${percentage}%">
                            <span class="bar-value">${count}</span>
                        </div>
                    </div>
                </div>
            `;
        }).join('');
}

function renderGPAChart() {
    const container = document.getElementById('gpaChart');
    
    const ranges = [
        { label: 'Excellent (3.5-4.0)', min: 3.5, max: 4.0 },
        { label: 'Good (3.0-3.5)', min: 3.0, max: 3.5 },
        { label: 'Average (2.5-3.0)', min: 2.5, max: 3.0 },
        { label: 'Below Average (2.0-2.5)', min: 2.0, max: 2.5 },
        { label: 'Poor (0-2.0)', min: 0, max: 2.0 }
    ];
    
    const data = ranges.map(range => ({
        label: range.label,
        count: students.filter(s => s.gpa >= range.min && s.gpa < range.max).length
    }));
    
    const maxCount = Math.max(...data.map(d => d.count), 1);
    
    container.innerHTML = data.map(item => {
        const percentage = (item.count / maxCount) * 100;
        return `
            <div class="bar-item">
                <div class="bar-label">${item.label}</div>
                <div class="bar-wrapper">
                    <div class="bar-fill" style="width: ${percentage}%">
                        <span class="bar-value">${item.count}</span>
                    </div>
                </div>
            </div>
        `;
    }).join('');
}

function renderTopPerformers() {
    const container = document.getElementById('topPerformers');
    const top = [...students]
        .sort((a, b) => b.gpa - a.gpa)
        .slice(0, 10);
    
    container.innerHTML = top.map(student => `
        <div class="student-item" onclick="showStudentDetails(${student.studentID})">
            <div class="student-info">
                <div class="student-name">${student.firstName} ${student.lastName}</div>
                <div class="student-detail">ID: ${student.studentID} • ${student.department} • Year ${student.yearOfStudy}</div>
            </div>
            <div class="${getGPAClass(student.gpa)}">${student.gpa.toFixed(2)}</div>
        </div>
    `).join('');
}

// Search
function performSearch(event) {
    event.preventDefault();
    
    const searchID = document.getElementById('searchStudentID').value.trim();
    const searchName = document.getElementById('searchName').value.trim().toLowerCase();
    const searchEmail = document.getElementById('searchEmail').value.trim().toLowerCase();
    const searchDept = document.getElementById('searchDepartment').value;
    const searchYear = document.getElementById('searchYear').value;
    const searchMinGPA = document.getElementById('searchMinGPA').value;
    
    let results = students;
    
    if (searchID) {
        results = results.filter(s => s.studentID.toString().includes(searchID));
    }
    if (searchName) {
        results = results.filter(s => `${s.firstName} ${s.lastName}`.toLowerCase().includes(searchName));
    }
    if (searchEmail) {
        results = results.filter(s => s.email.toLowerCase().includes(searchEmail));
    }
    if (searchDept) {
        results = results.filter(s => s.department === searchDept);
    }
    if (searchYear) {
        results = results.filter(s => s.yearOfStudy === parseInt(searchYear));
    }
    if (searchMinGPA) {
        results = results.filter(s => s.gpa >= parseFloat(searchMinGPA));
    }
    
    displaySearchResults(results);
}

function displaySearchResults(results) {
    const container = document.getElementById('searchResults');
    
    if (results.length === 0) {
        container.innerHTML = `
            <div class="table-container">
                <div class="empty-state">
                    <div class="empty-state-icon">🔍</div>
                    <div>No students found matching your criteria</div>
                </div>
            </div>
        `;
        return;
    }
    
    container.innerHTML = `
        <div class="table-container">
            <div class="table-header">
                <h2 class="table-title">Search Results (${results.length})</h2>
            </div>
            <table class="student-table">
                <thead>
                    <tr>
                        <th>Student ID</th>
                        <th>Full Name</th>
                        <th>Department</th>
                        <th>Year</th>
                        <th>GPA</th>
                        <th>Status</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    ${results.map(student => `
                        <tr onclick="showStudentDetails(${student.studentID})">
                            <td>${student.studentID}</td>
                            <td>${student.firstName} ${student.lastName}</td>
                            <td>${student.department}</td>
                            <td>Year ${student.yearOfStudy}</td>
                            <td><span class="${getGPAClass(student.gpa)}">${student.gpa.toFixed(2)}</span></td>
                            <td><span class="${getStatusClass(student.status)}">${student.status}</span></td>
                            <td onclick="event.stopPropagation()">
                                <button class="btn btn-secondary btn-small" onclick="openEditModal(${student.studentID})">Edit</button>
                            </td>
                        </tr>
                    `).join('')}
                </tbody>
            </table>
        </div>
    `;
}

function resetSearch() {
    document.getElementById('searchForm').reset();
    document.getElementById('searchResults').innerHTML = '';
}

// Export to CSV
function exportToCSV() {
    if (students.length === 0) {
        alert('No students to export');
        return;
    }
    
    const headers = ['Student ID', 'First Name', 'Last Name', 'Date of Birth', 'Gender', 'Email', 'Phone', 'Address', 'Department', 'Major', 'Year', 'GPA', 'Status', 'Enrollment Date', 'Courses'];
    
    const rows = students.map(s => [
        s.studentID,
        s.firstName,
        s.lastName,
        s.dateOfBirth,
        s.gender,
        s.email,
        s.phone,
        s.address,
        s.department,
        s.major,
        s.yearOfStudy,
        s.gpa,
        s.status,
        s.enrollmentDate,
        s.courses.join('; ')
    ]);
    
    let csvContent = headers.join(',') + '\n';
    rows.forEach(row => {
        csvContent += row.map(cell => `"${cell}"`).join(',') + '\n';
    });
    
    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'students_export.csv';
    a.click();
    URL.revokeObjectURL(url);
}

// Utility Functions
function formatDate(dateString) {
    const date = new Date(dateString);
    const options = { year: 'numeric', month: 'short', day: 'numeric' };
    return date.toLocaleDateString('en-US', options);
}

function showMessage(elementId, message, type) {
    const messageEl = document.getElementById(elementId);
    messageEl.textContent = message;
    messageEl.className = `message message-${type} show`;
    
    setTimeout(() => {
        messageEl.classList.remove('show');
    }, 5000);
}

// Close modals when clicking outside
window.onclick = function(event) {
    const detailsModal = document.getElementById('detailsModal');
    const editModal = document.getElementById('editModal');
    
    if (event.target === detailsModal) {
        closeDetailsModal();
    }
    if (event.target === editModal) {
        closeEditModal();
    }
}

// Initialize on page load
window.onload = initializeApp; 
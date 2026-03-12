// Data Loader Module
// Loads JSON data from data/ folder and provides API to access it
// Usage: <script src="data-loader.js"></script> before your portal scripts

class DataLoader {
  constructor() {
    this.dataPath = 'data/';
    this.students = [];
    this.teachers = [];
    this.grades = [];
    this.isLoaded = false;
  }

  /**
   * Load all data - uses embedded data, tries to fetch from files if server running
   * Works with file:// (embedded) and http:// (files)
   */
  async loadAllData() {
    console.log('🔄 Loading data...');
    
    // ALWAYS load embedded data first (guaranteed to work)
    this.students = this.getEmbeddedStudents();
    this.teachers = this.getEmbeddedTeachers();
    this.grades = this.getEmbeddedGrades();
    console.log('✅ Embedded data loaded');
    
    // TRY to fetch from files if running on HTTP server (optional)
    // Avoid attempting fetch when the page is opened via file:// because
    // browsers block cross-origin requests from the null/file origin.
    if (location.protocol === 'http:' || location.protocol === 'https:') {
      setTimeout(async () => {
        try {
          console.log('📡 Attempting to fetch fresh data from files...');
          this.students = await this.fetchJSON(this.dataPath + 'students.json');
          this.teachers = await this.fetchJSON(this.dataPath + 'teachers.json');
          this.grades = await this.fetchJSON(this.dataPath + 'grades.json');
          console.log('✅ Fresh data loaded from files');
        } catch (error) {
          console.log('ℹ️  Using embedded data (failed to fetch fresh files):', error);
        }
      }, 100);
    } else {
      console.log(`ℹ️  Skipping file fetch (served via ${location.protocol}). Use an HTTP server to enable fetching local files.`);
    }
    
    this.isLoaded = true;
    console.log(`   📚 Students: ${this.students.length}`);
    console.log(`   👨‍🏫 Teachers: ${this.teachers.length}`);
    console.log(`   📊 Grades: ${this.grades.length}`);
    
    return true;
  }

  /**
   * Fetch and parse JSON file
   */
  async fetchJSON(path) {
    const response = await fetch(path);
    if (!response.ok) {
      throw new Error(`Failed to load ${path}: ${response.status}`);
    }
    return response.json();
  }

  // ===== STUDENT METHODS =====

  /**
   * Get all students
   */
  getAllStudents() {
    return this.students;
  }

  /**
   * Get student by ID
   */
  getStudent(studentId) {
    return this.students.find(s => s.id === studentId);
  }

  /**
   * Get students by grade level
   */
  getStudentsByGrade(grade) {
    return this.students.filter(s => s.grade === grade);
  }

  /**
   * Add new student (to memory only - not persistent)
   */
  addStudent(student) {
    const newStudent = {
      id: "001",
      name: student.name || "AUSTRIA, MARTIN JOE MARABE",
      email: student.email || "austria@gmail.com",
      phone: student.phone || '09123456789',
      grade: student.grade || 90,
      enrollmentDate: student.enrollmentDate || new Date().toISOString().split('T')[0],
      status: student.status || 'active',
      address: student.address || ''
    };
    this.students.push(newStudent);
    console.log(`✅ Student added (in-memory): ${newStudent.name}`);
    return newStudent;
  }

  /**
   * Update student (to memory only)
   */
  updateStudent(studentId, updates) {
    const index = this.students.findIndex(s => s.id === studentId);
    if (index === -1) {
      console.error('Student not found:', studentId);
      return null;
    }
    this.students[index] = { ...this.students[index], ...updates };
    console.log(`✅ Student updated: ${this.students[index].name}`);
    return this.students[index];
  }

  /**
   * Delete student (from memory only)
   */
  deleteStudent(studentId) {
    const index = this.students.findIndex(s => s.id === studentId);
    if (index === -1) {
      console.error('Student not found:', studentId);
      return false;
    }
    this.students.splice(index, 1);
    console.log(`✅ Student deleted: ${studentId}`);
    return true;
  }

  // ===== TEACHER METHODS =====

  /**
   * Get all teachers
   */
  getAllTeachers() {
    return this.teachers;
  }

  /**
   * Get teacher by ID
   */
  getTeacher(teacherId) {
    return this.teachers.find(t => t.id === teacherId);
  }

  /**
   * Get teachers by subject
   */
  getTeachersBySubject(subject) {
    return this.teachers.filter(t => t.subject === subject);
  }

  /**
   * Add new teacher (to memory only)
   */
  addTeacher(teacher) {
    const newTeacher = {
      id: teacher.id || `T${Date.now()}`,
      name: teacher.name,
      email: teacher.email,
      subject: teacher.subject,
      department: teacher.department || '',
      phone: teacher.phone || '',
      hireDate: teacher.hireDate || new Date().toISOString().split('T')[0],
      status: teacher.status || 'active',
      officeLocation: teacher.officeLocation || ''
    };
    this.teachers.push(newTeacher);
    console.log(`✅ Teacher added (in-memory): ${newTeacher.name}`);
    return newTeacher;
  }

  /**
   * Update teacher (to memory only)
   */
  updateTeacher(teacherId, updates) {
    const index = this.teachers.findIndex(t => t.id === teacherId);
    if (index === -1) {
      console.error('Teacher not found:', teacherId);
      return null;
    }
    this.teachers[index] = { ...this.teachers[index], ...updates };
    console.log(`✅ Teacher updated: ${this.teachers[index].name}`);
    return this.teachers[index];
  }

  /**
   * Delete teacher (from memory only)
   */
  deleteTeacher(teacherId) {
    const index = this.teachers.findIndex(t => t.id === teacherId);
    if (index === -1) {
      console.error('Teacher not found:', teacherId);
      return false;
    }
    this.teachers.splice(index, 1);
    console.log(`✅ Teacher deleted: ${teacherId}`);
    return true;
  }

  // ===== GRADE METHODS =====

  /**
   * Get all grades
   */
  getAllGrades() {
    return this.grades;
  }

  /**
   * Get grades for a specific student
   */
  getStudentGrades(studentId) {
    return this.grades.filter(g => g.studentId === studentId);
  }

  /**
   * Get all students that a teacher taught (all grades given by teacher)
   */
  getTeacherStudents(teacherId) {
    return this.grades.filter(g => g.teacherId === teacherId);
  }

  /**
   * Get grades by subject
   */
  getGradesBySubject(subject) {
    return this.grades.filter(g => g.subject === subject);
  }

  /**
   * Get grades by semester
   */
  getGradesBySemester(semester) {
    return this.grades.filter(g => g.semester === semester);
  }

  /**
   * Add new grade (to memory only)
   */
  addGrade(grade) {
    const newGrade = {
      id: `G${Date.now()}`,
      studentId: grade.studentId,
      teacherId: grade.teacherId,
      subject: grade.subject,
      score: grade.score,
      percentile: `${grade.score}%`,
      gradePoint: grade.gradePoint,
      remark: grade.remark || 'Good',
      semester: grade.semester || 'A',
      period: grade.period || new Date().toISOString().split('T')[0]
    };
    this.grades.push(newGrade);
    console.log(`✅ Grade added (in-memory): ${newGrade.studentId} - ${newGrade.subject}`);
    return newGrade;
  }

  /**
   * Update grade (to memory only)
   */
  updateGrade(gradeId, updates) {
    const index = this.grades.findIndex(g => g.id === gradeId);
    if (index === -1) {
      console.error('Grade not found:', gradeId);
      return null;
    }
    this.grades[index] = { ...this.grades[index], ...updates };
    console.log(`✅ Grade updated: ${this.grades[index].subject}`);
    return this.grades[index];
  }

  /**
   * Delete grade (from memory only)
   */
  deleteGrade(gradeId) {
    const index = this.grades.findIndex(g => g.id === gradeId);
    if (index === -1) {
      console.error('Grade not found:', gradeId);
      return false;
    }
    this.grades.splice(index, 1);
    console.log(`✅ Grade deleted: ${gradeId}`);
    return true;
  }

  // ===== CALCULATION METHODS =====

  /**
   * Calculate weighted average for a student
   */
  calculateStudentAverage(studentId) {
    const grades = this.getStudentGrades(studentId);
    if (grades.length === 0) return 0;
    
    const total = grades.reduce((sum, g) => sum + g.score, 0);
    return (total / grades.length).toFixed(2);
  }

  /**
   * Calculate class average for a subject
   */
  calculateSubjectAverage(subject) {
    const grades = this.getGradesBySubject(subject);
    if (grades.length === 0) return 0;
    
    const total = grades.reduce((sum, g) => sum + g.score, 0);
    return (total / grades.length).toFixed(2);
  }

  /**
   * Get student statistics
   */
  getStudentStats(studentId) {
    const student = this.getStudent(studentId);
    const grades = this.getStudentGrades(studentId);
    
    if (!student) return null;
    
    const scores = grades.map(g => g.score);
    const average = scores.length > 0 ? (scores.reduce((a, b) => a + b) / scores.length).toFixed(2) : 0;
    const highest = scores.length > 0 ? Math.max(...scores) : 0;
    const lowest = scores.length > 0 ? Math.min(...scores) : 0;
    
    return {
      studentName: student.name,
      grade: student.grade,
      totalGrades: grades.length,
      average: average,
      highest: highest,
      lowest: lowest,
      subjects: grades.map(g => g.subject)
    };
  }

  /**
   * Export all data as JSON (for backup)
   */
  exportData() {
    return {
      students: this.students,
      teachers: this.teachers,
      grades: this.grades,
      exportDate: new Date().toISOString()
    };
  }

  /**
   * Get summary statistics
   */
  getSummary() {
    return {
      totalStudents: this.students.length,
      totalTeachers: this.teachers.length,
      totalGrades: this.grades.length,
      gradesPerStudent: (this.grades.length / this.students.length).toFixed(2),
      subjects: [...new Set(this.teachers.map(t => t.subject))],
      departments: [...new Set(this.teachers.map(t => t.department))]
    };
  }

  /**
   * Get embedded students data (fallback if files can't be loaded)
   */
  getEmbeddedStudents() {
    return [
  {
    "id": "TVET-C0001-2023",
    "name": "AUSTRIA, MARTIN JOE MARABE",
    "email": "martin@school.edu",
    "grade": 11
  },
  {
    "id": "TVET-C0002-2023",
    "name": "SMITH, JOHN DOE",
    "email": "john@school.edu",
    "grade": 12
  },
  {
    "id": "TVET-C0003-2023",
    "name": "GARCIA, MARIA SANTOS",
    "email": "maria@school.edu",
    "grade": 11
  },
  {
    "id": "TVET-C0004-2024",
    "name": "JOHNSON, ROBERT JAMES",
    "email": "robert@school.edu",
    "grade": 10
  },
  {
    "id": "TVET-C0005-2023",
    "name": "WILLIAMS, SARAH ANN",
    "email": "sarah@school.edu",
    "grade": 12
  }
];
  }

  /**
   * Get embedded teachers data (fallback if files can't be loaded)
   */
  getEmbeddedTeachers() {
    return [
  {
    "id": "T001",
    "name": "CALDOZA, RYAN POTOT",
    "email": "ryan@school.edu",
    "subject": "General Physics 2",
    "status": "active"
  },
  {
    "id": "T002",
    "name": "TABANGCURA, KRISTI MARIE",
    "email": "kristi@school.edu",
    "subject": "Research Project",
    "status": "active"
  },
  {
    "id": "T003",
    "name": "RODRIGUEZ, CARLOS MIGUEL",
    "email": "carlos@school.edu",
    "subject": "Mathematics",
    "status": "active"
  },
  {
    "id": "T004",
    "name": "MARTINEZ, DIANA LOUISE",
    "email": "diana@school.edu",
    "subject": "English Literature",
    "status": "active"
  },
  {
    "id": "T005",
    "name": "SANTOS, ANTONIO JOSE",
    "email": "antonio@school.edu",
    "subject": "Chemistry",
    "status": "active"
  }
];
  }

  /**
   * Get embedded grades data (fallback if files can't be loaded)
   */
  getEmbeddedGrades() {
    return [
  {
    "id": "G001",
    "studentId": "S001",
    "teacherId": "T001",
    "subject": "General Physics 2",
    "score": 92,
    "percentile": "92%",
    "gradePoint": 1,
    "remark": "Excellent",
    "semester": "A",
    "period": "2024-01-01"
  },
  {
    "id": "G002",
    "studentId": "S001",
    "teacherId": "T002",
    "subject": "Research Project",
    "score": 88,
    "percentile": "88%",
    "gradePoint": 1.5,
    "remark": "Very Good",
    "semester": "A",
    "period": "2024-01-01"
  },
  {
    "id": "G003",
    "studentId": "S001",
    "teacherId": "T003",
    "subject": "Mathematics",
    "score": 85,
    "percentile": "85%",
    "gradePoint": 1.75,
    "remark": "Very Good",
    "semester": "A",
    "period": "2024-01-01"
  },
  {
    "id": "G004",
    "studentId": "S002",
    "teacherId": "T001",
    "subject": "General Physics 2",
    "score": 78,
    "percentile": "78%",
    "gradePoint": 2.5,
    "remark": "Good",
    "semester": "A",
    "period": "2024-01-01"
  },
  {
    "id": "G005",
    "studentId": "S002",
    "teacherId": "T005",
    "subject": "Chemistry",
    "score": 82,
    "percentile": "82%",
    "gradePoint": 2,
    "remark": "Very Good",
    "semester": "A",
    "period": "2024-01-01"
  },
  {
    "id": "G006",
    "studentId": "S003",
    "teacherId": "T004",
    "subject": "English Literature",
    "score": 90,
    "percentile": "90%",
    "gradePoint": 1.25,
    "remark": "Excellent",
    "semester": "A",
    "period": "2024-01-01"
  },
  {
    "id": "G007",
    "studentId": "S003",
    "teacherId": "T003",
    "subject": "Mathematics",
    "score": 87,
    "percentile": "87%",
    "gradePoint": 1.5,
    "remark": "Very Good",
    "semester": "A",
    "period": "2024-01-01"
  }
];
  }
}

// Create global instance
const data = new DataLoader();

// Load data immediately (don't wait for DOMContentLoaded)
data.loadAllData();

// Also try on DOMContentLoaded (backup)
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => {
    if (!data.isLoaded) {
      data.loadAllData();
    }
  });
}

// Database Manager using IndexedDB
// Save as: db-manager.js
// Usage: <script src="db-manager.js"></script> before other scripts

class LocalDatabase {
  constructor(dbName = 'GistPortal') {
    this.dbName = dbName;
    this.db = null;
    this.isReady = false;
  }

  /**
   * Initialize the IndexedDB database
   */
  async init() {
    return new Promise((resolve, reject) => {
      const request = indexedDB.open(this.dbName, 1);

      request.onerror = () => {
        console.error('Database failed to open');
        reject(request.error);
      };

      request.onsuccess = () => {
        this.db = request.result;
        this.isReady = true;
        console.log('Database initialized successfully');
        resolve(this.db);
      };

      request.onupgradeneeded = (event) => {
        const db = event.target.result;
        console.log('Database upgrade needed - creating stores...');

        // Create Students store
        if (!db.objectStoreNames.contains('students')) {
          const studentStore = db.createObjectStore('students', { keyPath: 'id' });
          studentStore.createIndex('email', 'email', { unique: false });
          studentStore.createIndex('grade', 'grade', { unique: false });
          studentStore.createIndex('name', 'name', { unique: false });
          console.log('Students store created');
        }

        // Create Teachers store
        if (!db.objectStoreNames.contains('teachers')) {
          const teacherStore = db.createObjectStore('teachers', { keyPath: 'id' });
          teacherStore.createIndex('email', 'email', { unique: false });
          teacherStore.createIndex('subject', 'subject', { unique: false });
          teacherStore.createIndex('name', 'name', { unique: false });
          console.log('Teachers store created');
        }

        // Create Grades store (links students to grades)
        if (!db.objectStoreNames.contains('grades')) {
          const gradesStore = db.createObjectStore('grades', { keyPath: 'id', autoIncrement: true });
          gradesStore.createIndex('studentId', 'studentId', { unique: false });
          gradesStore.createIndex('teacherId', 'teacherId', { unique: false });
          gradesStore.createIndex('subject', 'subject', { unique: false });
          console.log('Grades store created');
        }

        // Create Sessions store for login info
        if (!db.objectStoreNames.contains('sessions')) {
          const sessionStore = db.createObjectStore('sessions', { keyPath: 'userId' });
          sessionStore.createIndex('role', 'role', { unique: false });
          sessionStore.createIndex('timestamp', 'timestamp', { unique: false });
          console.log('Sessions store created');
        }
      };
    });
  }

  // ===== STUDENT OPERATIONS =====

  /**
   * Add a new student
   */
  async addStudent(student) {
    if (!this.isReady) throw new Error('Database not initialized');
    
    const tx = this.db.transaction('students', 'readwrite');
    const store = tx.objectStore('students');
    
    const studentData = {
      id: student.id || `S${Date.now()}`,
      name: student.name,
      email: student.email,
      phone: student.phone || '',
      grade: student.grade || 10,
      enrollmentDate: student.enrollmentDate || new Date().toISOString(),
      status: student.status || 'active',
      address: student.address || '',
      parentContact: student.parentContact || ''
    };

    return new Promise((resolve, reject) => {
      const request = store.add(studentData);
      request.onsuccess = () => {
        console.log(`Student added: ${studentData.name}`);
        resolve(studentData);
      };
      request.onerror = () => reject(request.error);
    });
  }

  /**
   * Get all students
   */
  async getAllStudents() {
    if (!this.isReady) throw new Error('Database not initialized');
    
    const tx = this.db.transaction('students', 'readonly');
    const store = tx.objectStore('students');
    
    return new Promise((resolve, reject) => {
      const request = store.getAll();
      request.onsuccess = () => resolve(request.result || []);
      request.onerror = () => reject(request.error);
    });
  }

  /**
   * Get student by ID
   */
  async getStudent(id) {
    if (!this.isReady) throw new Error('Database not initialized');
    
    const tx = this.db.transaction('students', 'readonly');
    const store = tx.objectStore('students');
    
    return new Promise((resolve, reject) => {
      const request = store.get(id);
      request.onsuccess = () => resolve(request.result || null);
      request.onerror = () => reject(request.error);
    });
  }

  /**
   * Get students by grade
   */
  async getStudentsByGrade(grade) {
    if (!this.isReady) throw new Error('Database not initialized');
    
    const tx = this.db.transaction('students', 'readonly');
    const index = tx.objectStore('students').index('grade');
    
    return new Promise((resolve, reject) => {
      const request = index.getAll(grade);
      request.onsuccess = () => resolve(request.result || []);
      request.onerror = () => reject(request.error);
    });
  }

  /**
   * Update student
   */
  async updateStudent(id, updates) {
    if (!this.isReady) throw new Error('Database not initialized');
    
    const student = await this.getStudent(id);
    if (!student) throw new Error('Student not found');
    
    const updated = { ...student, ...updates };
    const tx = this.db.transaction('students', 'readwrite');
    const store = tx.objectStore('students');
    
    return new Promise((resolve, reject) => {
      const request = store.put(updated);
      request.onsuccess = () => {
        console.log(`Student updated: ${updated.name}`);
        resolve(updated);
      };
      request.onerror = () => reject(request.error);
    });
  }

  /**
   * Delete student
   */
  async deleteStudent(id) {
    if (!this.isReady) throw new Error('Database not initialized');
    
    const tx = this.db.transaction('students', 'readwrite');
    const store = tx.objectStore('students');
    
    return new Promise((resolve, reject) => {
      const request = store.delete(id);
      request.onsuccess = () => {
        console.log(`Student deleted: ${id}`);
        resolve(true);
      };
      request.onerror = () => reject(request.error);
    });
  }

  // ===== TEACHER OPERATIONS =====

  /**
   * Add a new teacher
   */
  async addTeacher(teacher) {
    if (!this.isReady) throw new Error('Database not initialized');
    
    const tx = this.db.transaction('teachers', 'readwrite');
    const store = tx.objectStore('teachers');
    
    const teacherData = {
      id: teacher.id || `T${Date.now()}`,
      name: teacher.name,
      email: teacher.email,
      subject: teacher.subject,
      phone: teacher.phone || '',
      department: teacher.department || '',
      hireDate: teacher.hireDate || new Date().toISOString(),
      status: teacher.status || 'active',
      officeLocation: teacher.officeLocation || ''
    };

    return new Promise((resolve, reject) => {
      const request = store.add(teacherData);
      request.onsuccess = () => {
        console.log(`Teacher added: ${teacherData.name}`);
        resolve(teacherData);
      };
      request.onerror = () => reject(request.error);
    });
  }

  /**
   * Get all teachers
   */
  async getAllTeachers() {
    if (!this.isReady) throw new Error('Database not initialized');
    
    const tx = this.db.transaction('teachers', 'readonly');
    const store = tx.objectStore('teachers');
    
    return new Promise((resolve, reject) => {
      const request = store.getAll();
      request.onsuccess = () => resolve(request.result || []);
      request.onerror = () => reject(request.error);
    });
  }

  /**
   * Get teacher by ID
   */
  async getTeacher(id) {
    if (!this.isReady) throw new Error('Database not initialized');
    
    const tx = this.db.transaction('teachers', 'readonly');
    const store = tx.objectStore('teachers');
    
    return new Promise((resolve, reject) => {
      const request = store.get(id);
      request.onsuccess = () => resolve(request.result || null);
      request.onerror = () => reject(request.error);
    });
  }

  /**
   * Get teachers by subject
   */
  async getTeachersBySubject(subject) {
    if (!this.isReady) throw new Error('Database not initialized');
    
    const tx = this.db.transaction('teachers', 'readonly');
    const index = tx.objectStore('teachers').index('subject');
    
    return new Promise((resolve, reject) => {
      const request = index.getAll(subject);
      request.onsuccess = () => resolve(request.result || []);
      request.onerror = () => reject(request.error);
    });
  }

  /**
   * Update teacher
   */
  async updateTeacher(id, updates) {
    if (!this.isReady) throw new Error('Database not initialized');
    
    const teacher = await this.getTeacher(id);
    if (!teacher) throw new Error('Teacher not found');
    
    const updated = { ...teacher, ...updates };
    const tx = this.db.transaction('teachers', 'readwrite');
    const store = tx.objectStore('teachers');
    
    return new Promise((resolve, reject) => {
      const request = store.put(updated);
      request.onsuccess = () => {
        console.log(`Teacher updated: ${updated.name}`);
        resolve(updated);
      };
      request.onerror = () => reject(request.error);
    });
  }

  /**
   * Delete teacher
   */
  async deleteTeacher(id) {
    if (!this.isReady) throw new Error('Database not initialized');
    
    const tx = this.db.transaction('teachers', 'readwrite');
    const store = tx.objectStore('teachers');
    
    return new Promise((resolve, reject) => {
      const request = store.delete(id);
      request.onsuccess = () => {
        console.log(`Teacher deleted: ${id}`);
        resolve(true);
      };
      request.onerror = () => reject(request.error);
    });
  }

  // ===== GRADE OPERATIONS =====

  /**
   * Add a grade record
   */
  async addGrade(grade) {
    if (!this.isReady) throw new Error('Database not initialized');
    
    const tx = this.db.transaction('grades', 'readwrite');
    const store = tx.objectStore('grades');
    
    const gradeData = {
      studentId: grade.studentId,
      teacherId: grade.teacherId,
      subject: grade.subject,
      score: grade.score,
      gradePoint: grade.gradePoint,
      semester: grade.semester || 'A',
      panel: grade.panel || grade.semester || 'A',
      subjectTitle: grade.subjectTitle || grade.subject,
      teacherName: grade.teacherName || '',
      period: grade.period || new Date().toISOString()
    };

    return new Promise((resolve, reject) => {
      const request = store.add(gradeData);
      request.onsuccess = () => {
        console.log(`Grade added for student ${grade.studentId}`);
        resolve(gradeData);
      };
      request.onerror = () => reject(request.error);
    });
  }

  /**
   * Get grades for a student
   */
  async getStudentGrades(studentId) {
    if (!this.isReady) throw new Error('Database not initialized');
    
    const tx = this.db.transaction('grades', 'readonly');
    const index = tx.objectStore('grades').index('studentId');
    
    return new Promise((resolve, reject) => {
      const request = index.getAll(studentId);
      request.onsuccess = () => resolve(request.result || []);
      request.onerror = () => reject(request.error);
    });
  }

  /**
   * Get grades for a teacher (students they teach)
   */
  async getTeacherGrades(teacherId) {
    if (!this.isReady) throw new Error('Database not initialized');
    
    const tx = this.db.transaction('grades', 'readonly');
    const index = tx.objectStore('grades').index('teacherId');
    
    return new Promise((resolve, reject) => {
      const request = index.getAll(teacherId);
      request.onsuccess = () => resolve(request.result || []);
      request.onerror = () => reject(request.error);
    });
  }

  /**
   * Clear all data (for testing)
   */
  async clearAllData() {
    if (!this.isReady) throw new Error('Database not initialized');
    
    const stores = ['students', 'teachers', 'grades', 'sessions'];
    
    for (const storeName of stores) {
      const tx = this.db.transaction(storeName, 'readwrite');
      const store = tx.objectStore(storeName);
      
      await new Promise((resolve, reject) => {
        const request = store.clear();
        request.onsuccess = () => resolve();
        request.onerror = () => reject(request.error);
      });
    }
    
    console.log('All data cleared');
  }

  /**
   * Export all data as JSON (for backup)
   */
  async exportAllData() {
    if (!this.isReady) throw new Error('Database not initialized');
    
    const students = await this.getAllStudents();
    const teachers = await this.getAllTeachers();
    const grades = await this.getGrades();
    
    return {
      students,
      teachers,
      grades,
      exportDate: new Date().toISOString()
    };
  }

  /**
   * Import data from JSON (for restore)
   */
  async importData(data) {
    if (!this.isReady) throw new Error('Database not initialized');
    
    try {
      if (data.students) {
        for (const student of data.students) {
          await this.addStudent(student);
        }
      }
      
      if (data.teachers) {
        for (const teacher of data.teachers) {
          await this.addTeacher(teacher);
        }
      }
      
      if (data.grades) {
        for (const grade of data.grades) {
          await this.addGrade(grade);
        }
      }
      
      console.log('Data imported successfully');
      return true;
    } catch (error) {
      console.error('Import failed:', error);
      throw error;
    }
  }

  /**
   * Get all grades
   */
  async getGrades() {
    if (!this.isReady) throw new Error('Database not initialized');
    
    const tx = this.db.transaction('grades', 'readonly');
    const store = tx.objectStore('grades');
    
    return new Promise((resolve, reject) => {
      const request = store.getAll();
      request.onsuccess = () => resolve(request.result || []);
      request.onerror = () => reject(request.error);
    });
  }
}

// Create global instance
const db = new LocalDatabase();

// Auto-initialize when script loads
document.addEventListener('DOMContentLoaded', async () => {
  if (!db.isReady) {
    try {
      await db.init();
      console.log('✅ Database ready');
    } catch (error) {
      console.error('❌ Database initialization failed:', error);
    }
  }
});

const express = require("express");
const fs = require("fs");
const path = require("path");
const bodyParser = require("body-parser");
const cors = require("cors");

const app = express();
const PORT = 3000;

app.use(cors());
app.use(bodyParser.json());
app.use(express.static(__dirname));

// Ensure db folders exist
const studentsDir = path.join(__dirname, 'db', 'students');
const teachersDir = path.join(__dirname, 'db', 'teachers');
const gradesDir = path.join(__dirname, 'db', 'grades');

function ensureDir(dir) {
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
}

ensureDir(studentsDir);
ensureDir(teachersDir);
ensureDir(gradesDir);


// ===== STUDENT ROUTES =====

// Save new student
app.post('/api/students/save', (req, res) => {
  try {
    const student = req.body;
    
    if (!student.id || !student.name) {
      return res.json({ success: false, message: 'Student ID and name are required' });
    }

    const filePath = path.join(studentsDir, `${student.id}.json`);

    // Check if already exists
    if (fs.existsSync(filePath)) {
      return res.json({ success: false, message: 'Student account already exists' });
    }

    // Save student file
    fs.writeFileSync(filePath, JSON.stringify(student, null, 2));
    console.log(`✅ Student saved: ${student.name} (${student.id})`);

    res.json({ success: true, message: 'Student saved successfully' });
  } catch (error) {
    console.error('Error saving student:', error);
    res.json({ success: false, message: 'Error saving student: ' + error.message });
  }
});

// Get student
app.get('/api/students/:id', (req, res) => {
  try {
    const studentId = req.params.id;
    const filePath = path.join(studentsDir, `${studentId}.json`);

    if (fs.existsSync(filePath)) {
      const student = JSON.parse(fs.readFileSync(filePath, 'utf8'));
      res.json({ success: true, student });
    } else {
      res.json({ success: false, message: 'Student not found' });
    }
  } catch (error) {
    console.error('Error getting student:', error);
    res.json({ success: false, message: 'Error: ' + error.message });
  }
});

// Get all students
app.get('/api/students', (req, res) => {
  try {
    if (!fs.existsSync(studentsDir)) {
      return res.json({ success: true, students: [] });
    }

    const files = fs.readdirSync(studentsDir).filter(f => f.endsWith('.json'));
    const students = files.map(file => {
      const data = fs.readFileSync(path.join(studentsDir, file), 'utf8');
      return JSON.parse(data);
    });

    res.json({ success: true, students });
  } catch (error) {
    console.error('Error getting students:', error);
    res.json({ success: false, message: 'Error: ' + error.message });
  }
});

// ===== TEACHER ROUTES =====

// Save new teacher
app.post('/api/teachers/save', (req, res) => {
  try {
    const teacher = req.body;
    
    if (!teacher.id || !teacher.name) {
      return res.json({ success: false, message: 'Teacher ID and name are required' });
    }

    const filePath = path.join(teachersDir, `${teacher.id}.json`);

    // Check if already exists
    if (fs.existsSync(filePath)) {
      return res.json({ success: false, message: 'Teacher account already exists' });
    }

    // Save teacher file
    fs.writeFileSync(filePath, JSON.stringify(teacher, null, 2));
    console.log(`✅ Teacher saved: ${teacher.name} (${teacher.id})`);

    res.json({ success: true, message: 'Teacher saved successfully' });
  } catch (error) {
    console.error('Error saving teacher:', error);
    res.json({ success: false, message: 'Error saving teacher: ' + error.message });
  }
});

// Get teacher
app.get('/api/teachers/:id', (req, res) => {
  try {
    const teacherId = req.params.id;
    const filePath = path.join(teachersDir, `${teacherId}.json`);

    if (fs.existsSync(filePath)) {
      const teacher = JSON.parse(fs.readFileSync(filePath, 'utf8'));
      res.json({ success: true, teacher });
    } else {
      res.json({ success: false, message: 'Teacher not found' });
    }
  } catch (error) {
    console.error('Error getting teacher:', error);
    res.json({ success: false, message: 'Error: ' + error.message });
  }
});

// Get all teachers
app.get('/api/teachers', (req, res) => {
  try {
    if (!fs.existsSync(teachersDir)) {
      return res.json({ success: true, teachers: [] });
    }

    const files = fs.readdirSync(teachersDir).filter(f => f.endsWith('.json'));
    const teachers = files.map(file => {
      const data = fs.readFileSync(path.join(teachersDir, file), 'utf8');
      return JSON.parse(data);
    });

    res.json({ success: true, teachers });
  } catch (error) {
    console.error('Error getting teachers:', error);
    res.json({ success: false, message: 'Error: ' + error.message });
  }
});

// ===== GRADES ROUTES =====

// Save grade
app.post('/api/grades/save', (req, res) => {
  try {
    const gradeData = req.body;
    const { studentId, teacherId } = gradeData;
    
    if (!studentId || !teacherId) {
      return res.json({ success: false, message: 'Student ID and Teacher ID are required' });
    }

    // teacher-specific folder
    const teacherFolder = path.join(gradesDir, teacherId);
    ensureDir(teacherFolder);

    const fileName = `${studentId}-${Date.now()}.json`;
    const filePath = path.join(teacherFolder, fileName);

    // persist the full object so semester, subject, etc. are retained
    fs.writeFileSync(filePath, JSON.stringify(gradeData, null, 2));
    console.log(`✅ Grade saved for teacher ${teacherId}:`, gradeData);

    // also duplicate the record in a student-specific folder
    const studentFolder = path.join(gradesDir, 'students', studentId);
    ensureDir(studentFolder);
    const studentFilePath = path.join(studentFolder, fileName);
    try {
      fs.writeFileSync(studentFilePath, JSON.stringify(gradeData, null, 2));
      console.log(`✅ Grade also saved to student folder: ${studentId}`);
    } catch (e) {
      console.warn('⚠️ Failed to write student folder copy:', e.message);
    }

    res.json({ success: true, message: 'Grade saved successfully' });
  } catch (error) {
    console.error('Error saving grade:', error);
    res.json({ success: false, message: 'Error: ' + error.message });
  }
});

// Get grades for student
app.get('/api/grades/student/:studentId', (req, res) => {
  try {
    const studentId = req.params.studentId;

    if (!fs.existsSync(gradesDir)) {
      return res.json({ success: true, grades: [] });
    }

    let grades = [];
    const teacherDirs = fs.readdirSync(gradesDir, { withFileTypes: true }).filter(d => d.isDirectory()).map(d => d.name);
    teacherDirs.forEach(tid => {
      const teacherFolder = path.join(gradesDir, tid);
      const files = fs.readdirSync(teacherFolder).filter(f => f.startsWith(`${studentId}-`) && f.endsWith('.json'));
      files.forEach(file => {
        const data = fs.readFileSync(path.join(teacherFolder, file), 'utf8');
        grades.push(JSON.parse(data));
      });
    });

    res.json({ success: true, grades });
  } catch (error) {
    console.error('Error getting grades:', error);
    res.json({ success: false, message: 'Error: ' + error.message });
  }
});

// Get grades for teacher
app.get('/api/grades/teacher/:teacherId', (req, res) => {
  try {
    const teacherId = req.params.teacherId;

    const teacherFolder = path.join(gradesDir, teacherId);
    if (!fs.existsSync(teacherFolder)) {
      return res.json({ success: true, grades: [] });
    }

    const files = fs.readdirSync(teacherFolder).filter(f => f.endsWith('.json'));
    const grades = files.map(file => {
      const data = fs.readFileSync(path.join(teacherFolder, file), 'utf8');
      return JSON.parse(data);
    });

    res.json({ success: true, grades });
  } catch (error) {
    console.error('Error getting grades:', error);
    res.json({ success: false, message: 'Error: ' + error.message });
  }
});

// Get grades stored in student-specific folder (mirror of teacher entries)
app.get('/api/grades/studentfolder/:studentId', (req, res) => {
  try {
    const studentId = req.params.studentId;
    const studentFolder = path.join(gradesDir, 'students', studentId);
    if (!fs.existsSync(studentFolder)) {
      return res.json({ success: true, grades: [] });
    }

    const files = fs.readdirSync(studentFolder).filter(f => f.endsWith('.json'));
    const grades = files.map(file => {
      const data = fs.readFileSync(path.join(studentFolder, file), 'utf8');
      return JSON.parse(data);
    });

    res.json({ success: true, grades });
  } catch (error) {
    console.error('Error getting student-folder grades:', error);
    res.json({ success: false, message: 'Error: ' + error.message });
  }
});

app.listen(PORT, () => {
  console.log(`🚀 GIST Portal Server running at http://localhost:${PORT}`);
  console.log(`📁 Student data: ${studentsDir}`);
  console.log(`📁 Teacher data: ${teachersDir}`);
  console.log(`📁 Grades data: ${gradesDir}`);
});

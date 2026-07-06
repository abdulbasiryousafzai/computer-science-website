-- 1. classes table
CREATE TABLE classes (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL
);


CREATE TABLE research (
    research_id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(150) NOT NULL,
    description TEXT,
    image_url VARCHAR(255),
    author_name VARCHAR(100),
    department_id INT,
    publish_date DATE,
    FOREIGN KEY (department_id) REFERENCES departments(department_id)
);

CREATE TABLE semesters (
    semester_id INT AUTO_INCREMENT PRIMARY KEY,
    class_id INT,
    semester_name VARCHAR(50) NOT NULL,
    FOREIGN KEY (class_id) REFERENCES classes(class_id)
);

CREATE TABLE results (
    result_id INT AUTO_INCREMENT PRIMARY KEY,
    subject_id INT,
    FOREIGN KEY (student_id) REFERENCES students(student_id),
    FOREIGN KEY (subject_id) REFERENCES subjects(subject_id)
);

CREATE TABLE subjects (
    subject_id INT AUTO_INCREMENT PRIMARY KEY,
    semester_id INT,
    subject_name VARCHAR(100) NOT NULL,
    short_description TEXT,
    image_url VARCHAR(255),
    FOREIGN KEY (semester_id) REFERENCES semesters(semester_id)
); 

-- 2. departments table
CREATE TABLE departments (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    imageUrl VARCHAR(500),
    detailedDescription TEXT
);
-- ODD and Even is not necessary 
-- THIS IS INCORRECT 
-- 3. subjects table
-- CREATE TABLE subjects (
--     id INT AUTO_INCREMENT PRIMARY KEY,
--     classId INT,
--     departmentId INT,
--     semester VARCHAR(50),
--     name VARCHAR(255),
--     shortDescription TEXT,
--     image VARCHAR(500),
--     oddTimetable VARCHAR(500),
--     evenTimetable VARCHAR(500),
--     activeTimetable ENUM('odd','even'),
--     FOREIGN KEY (classId) REFERENCES classes(id),
--     FOREIGN KEY (departmentId) REFERENCES departments(id)
-- );

-- 4. teachers table
CREATE TABLE teachers (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    departmentId INT,
    shortInfo TEXT,
    image VARCHAR(500),
    FOREIGN KEY (departmentId) REFERENCES departments(id)
);

-- 5. students table
-- CREATE TABLE students (
--     id INT AUTO_INCREMENT PRIMARY KEY,
--     name VARCHAR(255) NOT NULL,
--     classId INT,
--     departmentId INT,
--     image VARCHAR(500),
--     FOREIGN KEY (classId) REFERENCES classes(id),
--     FOREIGN KEY (departmentId) REFERENCES departments(id)
-- );

-- 6. student_projects table
CREATE TABLE student_projects (
    project_id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(150) NOT NULL,
    description TEXT,
    class_id INT,
    department_id INT,
    image_url VARCHAR(255),
    project_link VARCHAR(255),
    FOREIGN KEY (class_id) REFERENCES classes(class_id),
    FOREIGN KEY (department_id) REFERENCES departments(department_id)
);
-- 7. mission_vision table
CREATE TABLE mission_vision (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255),
    description TEXT
);

-- 8. top_students table
CREATE TABLE top_students (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255),
    classId INT,
    departmentId INT,
    image VARCHAR(500),
    FOREIGN KEY (classId) REFERENCES classes(id),
    FOREIGN KEY (departmentId) REFERENCES departments(id)
);

-- 9. internship table
CREATE TABLE internship (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255),
    company VARCHAR(255),
    description TEXT,
    duration VARCHAR(50),
    studentId INT,
    FOREIGN KEY (studentId) REFERENCES students(id)
);

-- 10. final_projects table
CREATE TABLE final_year_projects (
    final_project_id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(150) NOT NULL,
    students_name VARCHAR(1000) NOT NULL,
    description TEXT,
    department_id INT,
    image_url VARCHAR(255),
    project_year YEAR,
    FOREIGN KEY (department_id) REFERENCES departments(department_id)
);

-- 11. news table
CREATE TABLE news (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255),
    description TEXT,
    image VARCHAR(500),
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- 12. seminar table
CREATE TABLE seminar (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255),
    description TEXT,
    speaker VARCHAR(255),
    date DATE,
    time TIME
    -- here department is not necessary
);

















-- ----------------------DATABASE ----------------------
    CREATE DATABASE IF NOT EXISTS NUCSF;
USE NUCSF;

-- ----------------------CLASSES ----------------------
    CREATE TABLE classes(
        id INT AUTO_INCREMENT PRIMARY KEY,
        name VARCHAR(50) NOT NULL
    );

-- ----------------------DEPARTMENTS ----------------------
    CREATE TABLE departments(
        id INT AUTO_INCREMENT PRIMARY KEY,
        title VARCHAR(50) NOT NULL,
        description TEXT,
        imageUrl VARCHAR(255),
        detailedDescription TEXT
    );

-- ----------------------SUBJECTS ----------------------
    CREATE TABLE subjects(
        id INT AUTO_INCREMENT PRIMARY KEY,
        classId INT NOT NULL,
        departmentId INT NOT NULL,
        semester VARCHAR(50),
        name VARCHAR(100) NOT NULL,
        shortDescription TEXT,
        image VARCHAR(255),
        oddTimetable VARCHAR(255),
        evenTimetable VARCHAR(255),
        activeTimetable ENUM('odd', 'even') DEFAULT 'odd',
        FOREIGN KEY(classId) REFERENCES classes(id) ON DELETE CASCADE,
        FOREIGN KEY(departmentId) REFERENCES departments(id) ON DELETE CASCADE
    );

-- ----------------------TEACHERS ----------------------
    CREATE TABLE teachers(
        id INT AUTO_INCREMENT PRIMARY KEY,
        name VARCHAR(100) NOT NULL,
        departmentId INT NOT NULL,
        shortInfo TEXT,
        image VARCHAR(255),
        FOREIGN KEY(departmentId) REFERENCES departments(id) ON DELETE CASCADE
    );

-- ----------------------STUDENTS ----------------------
    CREATE TABLE students(
        id INT AUTO_INCREMENT PRIMARY KEY,
        name VARCHAR(100) NOT NULL,
        classId INT NOT NULL,
        departmentId INT NOT NULL,
        image VARCHAR(255),
        FOREIGN KEY(classId) REFERENCES classes(id) ON DELETE CASCADE,
        FOREIGN KEY(departmentId) REFERENCES departments(id) ON DELETE CASCADE
    );

-- ----------------------STUDENT PROJECTS----------------------
    CREATE TABLE student_projects(
        id INT AUTO_INCREMENT PRIMARY KEY,
        projectName VARCHAR(100) NOT NULL,
        studentId INT NOT NULL,
        classId INT NOT NULL,
        departmentId INT NOT NULL,
        description TEXT,
        studentImage VARCHAR(255),
        FOREIGN KEY(studentId) REFERENCES students(id) ON DELETE CASCADE,
        FOREIGN KEY(classId) REFERENCES classes(id) ON DELETE CASCADE,
        FOREIGN KEY(departmentId) REFERENCES departments(id) ON DELETE CASCADE
    );

-- ----------------------MISSION & VISION----------------------
    CREATE TABLE mission_vision(
        id INT AUTO_INCREMENT PRIMARY KEY,
        title VARCHAR(100) NOT NULL,
        description TEXT
    );

-- ----------------------SAMPLE DATA----------------------
--Classes
INSERT INTO classes(name) VALUES
    ('First Class'), ('Second Class'), ('Third Class'), ('Fourth Class');

--Departments
INSERT INTO departments(title, description, imageUrl, detailedDescription) VALUES
    ('Network', 'Explore networking, design, security, administration', 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1200&q=80', 'Lorem ipsum dolor sit amet...'),
    ('Software', 'Dive into software development, programming languages, and design', 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=crop&w=1200&q=80', 'Lorem ipsum dolor sit amet...'),
    ('Database', 'Learn database management, SQL, and data modeling', 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80', 'Lorem ipsum dolor sit amet...');

--Mission & Vision
INSERT INTO mission_vision(title, description) VALUES
    ('Our Mission', 'To provide high-quality education in computer science...'),
    ('Our Vision', 'To be a leading center of excellence in computer science...');

--Add your subjects, teachers, students, and projects similarly...

// Exercise 3A
let classRoster = ["Alice", "Tom", "Charlie", "Diana", "Evan"];

// 5
console.log("Array as string:", classRoster.toString());

// 6.
console.log("Initial roster (unchanged):", classRoster);

// 7
classRoster.push("Fiona", "Nancy");

// 8
let removedStudent = classRoster.shift();
console.log("Removed student:", removedStudent);

// 9
console.log("Updated roster:", classRoster);

// 10
console.log("Total number of students:", classRoster.length);



// Exercise 3B

// 1
let classInfo = {
    className: 'ENSF381: Full-Stack Web Development',
    instructor: 'Dr. Smith',
    students: classRoster, 
    details: {
        semester: 'Winter',
        year: 2025
    }
};

// 2
classInfo.schedule = ['Monday', 'Wednesday', 'Friday'];

// 3
classInfo.instructor = 'Dr. Abdellatif';

// 4
console.log("Class Name:", classInfo.className);
console.log("Instructor:", classInfo.instructor);
console.log("Students:", classInfo.students);

// 5
console.log("Semester:", classInfo.details.semester);

// 6
console.log("Full classInfo Object:", classInfo);

// 7
const { className, students } = classInfo;
console.log("Destructured Class Name:", className);
console.log("Destructured Students:", ...students);

// 8
const { semester, year } = classInfo.details;
console.log("Destructured Semester:", semester);
console.log("Destructured Year:", year);

// 9 & 10
const [student1, student2, ...remainingStudents] = classRoster;

// 11
console.log("Student 1:", student1);
console.log("Student 2:", student2);
console.log("Remaining Students:", ...remainingStudents);

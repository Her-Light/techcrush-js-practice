function summarizeStudent(students) {
  return students.map(student => {
    let grade;
    
    // Logic to determine the letter grade
    if (student.score >= 90) grade = 'A';
    else if (student.score >= 80) grade = 'B';
    else if (student.score >= 70) grade = 'C';
    else if (student.score >= 60) grade = 'D';
    else grade = 'F';

    // Return the formatted string using template literals
    return `${student.name} scored ${student.score} — Grade: ${grade}`;
  });
}

// Example Usage:
const studentList = [
  { name: 'Amara', score: 88 },
  { name: 'Leo', score: 92 },
  { name: 'Sam', score: 75 }
];

console.log(summarizeStudent(studentList));
// Output: ["Amara scored 88 — Grade: B", "Leo scored 92 — Grade: A", "Sam scored 75 — Grade: C"]

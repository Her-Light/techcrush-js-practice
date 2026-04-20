function gradeScore(score) {
  if (score >= 70) return 'A';
  if (score >= 60) return 'B';
  if (score >= 50) return 'C';
  if (score >= 40) return 'D';
  return 'F';
}

// Testing the function
console.log(gradeScore(85)); // Output: 'A'
console.log(gradeScore(62)); // Output: 'B'
console.log(gradeScore(45)); // Output: 'D'
console.log(gradeScore(30)); // Output: 'F'






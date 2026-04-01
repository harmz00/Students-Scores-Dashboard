const student = [
  { name: "Usman", score: 75 },
  { name: "Hamzah", score: 65 },
  { name: "Fash", score: 55 },
  { name: "Tesirah", score: 80 },
  { name: "Umimi", score: 45 },
  { name: "Oyin", score: 69 },
  { name: "Hakeem", score: 74 },
  { name: "Jawad", score: 59 },
  { name: "Zainab", score: 64 },
  { name: "Mariam", score: 49 },
];

// Chosen passing score
const passingScore = 60;

// Sort by score (highest first)
student.sort(function (a, b) {
  return b.score - a.score;
});

// Calculate statistics
let totalStudents = student.length;

let totalScore = 0;
for (let i in student) {
  totalScore += student[i].score;
}
let averageScore = totalScore / totalStudents;

let highestScore = student[0].score;

let passCount = 0;
for (let i in student) {
  if (student[i].score >= passingScore) {
    passCount++;
  }
}

// Display statistics
let statsHTML = `
            <p><strong>Total Students:</strong> ${totalStudents}</p>
            <p><strong>Average Score:</strong> ${averageScore.toFixed(2)}</p>
            <p><strong>Highest Score:</strong> ${highestScore}</p>
            <p><strong>Students who Passed (>${passingScore}):</strong> ${passCount} out of ${totalStudents}</p>
            <p><strong>Students who Failed (<${passingScore}):</strong> ${totalStudents - passCount}</p>
        `;
document.getElementById("stats").innerHTML = statsHTML;

// Display ALL students (both passing and failing)
let html = `<h2>All Students (Sorted by Score)</h2>
            <div class="student-card-container">`;

for (let i in student) {
  let passed = student[i].score >= passingScore;

  // Determine card class
  let cardClass;
  if (passed) {
    cardClass = "pass-card"; 
  } else {
    cardClass = "fail-card"; 
  }

  // Status and status class
  let status = passed ? "Passed" : "Failed";
  let statusClass = passed ? "pass" : "fail";

  html += `
                    <div class="student-card ${cardClass}">
                    <h3>${student[i].name}</h3>
                    <p><strong>Score:</strong> ${student[i].score}</p>
                    <p class="${statusClass}">${status}</p>
                </div>
            `;
}

document.getElementById("student-container").innerHTML = `${html} </div>`;
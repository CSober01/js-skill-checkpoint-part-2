const students = [
  { name: "Alice", score: 42 },
  { name: "Bob", score: 55 },
  { name: "Charlie", score: 68 },
  { name: "David", score: 48 },
  { name: "Eve", score: 91 },
];

// เริ่มเขียนโค้ดตรงนี้
function calculateTotalScore(students) {
  let total = students
    .filter((item) => item.score > 50)
    .reduce((acc, cur) => acc + cur.score * 1.1, 0);

    return `Total score is ${total}`
}

console.log(calculateTotalScore(students));
// โปรแกรมของเราต้องแสดงผลออกมาว่า
// "Total score is 235.4"

// ถ้าใครได้ "Total score is 235.40000000000003" ถือว่าโอเค

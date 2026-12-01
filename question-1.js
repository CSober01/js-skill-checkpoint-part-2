const techupPeople = [
  { name: "Alice", age: 17 },
  { name: "Bob", age: 22 },
  { name: "Charlie", age: 16 },
];

const techcoolPeople = [
  { name: "David", age: 25 },
  { name: "Eve", age: 19 },
];

// เริ่มเขียนโค้ดตรงนี้

let allPeople = [];
let result = [];

allPeople = [...techupPeople, ...techcoolPeople];
result = allPeople.filter((item) => item.age < 20);

//ลองย่อให้สั้นลง
// let result = [...techupPeople, ...techcoolPeople].filter((item) => item.age < 20)


console.log(result);
// [
//   { name: 'Alice', age: 17 },
//   { name: 'Charlie', age: 16 },
//   { name: 'Eve', age: 19 }
// ]



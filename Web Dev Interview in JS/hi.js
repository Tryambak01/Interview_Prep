// function ab() {
//   console.log(ab.xy);
// }

// ab();

// ab.xy = 400;
// ab.xy = 200;

// ab();
// const array = [2, 4, 5, 8];
// array[100] = 500;
// console.log(array);

// console.log(typeof 100);
// const arr = [..."Praveen"];
// console.log(arr);

// console.log(
//   [1, 2].map((num) => {
//     if (num > 0) {
//       return;
//     } else {
//       return num * 2;
//     }
//   })
// );

// function abc() {
//   return;
// }

// console.log(abc());

// {
//   function abc() {
//     console.log("abc");
//   }
// }

// abc();

const people = [
  { name: "A", age: 20 },
  { name: "B", age: 20 },
  { name: "C", age: 30 },
];

const grouped = people.reduce((acc, curr) => {
  if (!acc[curr.age]) acc[curr.age] = [];
  acc[curr.age].push(curr);
  return acc;
}, {});

console.log(grouped);

// let hi = "Hello";
// let s3 = `Hi Tryambak ${hi}`;
// console.log(s3);

// let str = "Hello";
// console.log(str.length);
// console.log(str[0]);
// console.log(str.charAt(0));

//SUBSTRING METHODS
// console.log(str.substring(2, 5));
// console.log(str.slice(2, 5));

// console.log(str.includes("o"));

// PATTERN MATCHING QUESTIONS

// for (let i = 1; i <= 5; i++) {
//   let row = "";
//   for (let j = 1; j <= i; j++) {
//     row += "*";
//   }
//   console.log(row);
// }

// JAVACRIPT ARRAYS
// refer slides.

// Reverse a string :

// let str = "Adarsh";
// function reverseStr(str) {
//   return str.split("").reverse().join("");
// }
// console.log(reverseStr(str));

// Check is a string is a palindrome
//be sure to convert string to lowercase before comparing it with palindrome
// let str = "maaim";
// let palindrome = str.split("").reverse().join("");

// if (str == palindrome) {
//   console.log("Yes");
// } else {
//   console.log("No");
// }

// Count Vowels in a string
// let str = "Yamily";
// function countVowels(str) {
//   let count = 0;
//   const vowels = "aeiouAEIOU";
//   for (let ch of str) {
//     if (vowels.includes(ch)) {
//       count++;
//     }
//   }
//   return count;
// }
// console.log(countVowels(str));

//MAPS IN JAVASCRIPT
// const freq = new Map();
// const str = "aabbccc";

// for (const ch of str) {
//   freq.set(ch, (freq.get(ch) || 0) + 1);
// }

// for (const [key, value] of freq) {
//   console.log(key, value);
// }
// const users = [
//   { name: "A", city: "Bangalore", age: 21 },
//   { name: "B", city: "Delhi", age: 25 },
//   { name: "C", city: "Bangalore", age: 30 },
//   { name: "D", city: "Mumbai", age: 21 },
// ];

// const group = users.reduce((acc, item) => {
//   const key = item.city;

//   if (!acc[key]) {
//     acc[key] = [];
//   }

//   acc[key].push(item);
//   return acc;
// }, {});
// console.log(group);

// const arr = [1, 5, 2, 3, 6, 2, 1];

// let nums = [2, 7, 11, 15, -2];
// let target = 9;

// function twoSum(nums, target) {
//   let map = new Map();
//   for (let i = 0; i < nums.length; i++) {
//     const needed = target - nums[i]; //important piece of logic.
//     if (map.has(needed)) {
//       return [map.get(needed), i];
//     } else {
//       map.set(nums[i], i);
//     }
//   }
// }

// const result = twoSum(nums, target);
// console.log(result);

// obj = {
//   name: "Tryambak",
//   age: 22,
// };

// for (const key in obj) {
//   console.log(key);
// }

// console.log("start");

// setTimeout(() => {
//   console.log("timeout");
// }, 0);

// Promise.resolve().then(() => {
//   console.log("promise1");

//   queueMicrotask(() => {
//     console.log("microtask inside promise");
//   });
// });

// queueMicrotask(() => {
//   console.log("microtask1");

//   queueMicrotask(() => {
//     console.log("microtask2");
//   });
// });

// console.log("end");

// for (var i = 0; i < 3; i++) {
//   setTimeout(() => console.log(i), 100);
// }

// console.log("start");

// setTimeout(() => console.log("timeout"), 0);

// Promise.resolve().then(() => console.log("promise"));

// console.log("end");

// async function add(a, b) {
//   return a + b;
// }

// const result = await add(3, 4);
// console.log(result);

// console.log(!!undefined);

// (function () {
//   console.log(a);
//   let a = 20;
// })();

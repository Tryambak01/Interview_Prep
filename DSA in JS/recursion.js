//Print name 5 times
// function printName(name, number) {
//   if (number == 1) {
//     console.log(name);
//     return;
//   }
//   console.log(name);
//   printName(name, number - 1);
// }
// printName("Adarsh", 5);

//print linearly from N to 1
// function printLinearly(number) {
//   if (number == 0) {
//     return;
//   }
//   console.log(number);
//   printLinearly(number - 1);
// }
// printLinearly(10);

// print linearly from 1 to N                                 //this takes in two arguments 1 and n , contition checked between 1 and n
// function printLinearly1toN(i, n) {
//   if (i > n) {
//     return;
//   }
//   console.log(i);
//   printLinearly1toN(i + 1, n);
// }
// printLinearly1toN(1, 10);

// What is Back Tracking ?
// Print statement or any operation done after writing the recursive call line.
// The magic of Back tracking can be learned from simple 1 to N and N to 1 Problems.

//print linearly from 1 to N using Back Tracking
// function printLinearly1toNusingBacktracking(i, n) {
//   if (i < 1) {
//     return;
//   }
//   printLinearly1toNusingBacktracking(i - 1, n);
//   console.log(i);
// }

// printLinearly1toNusingBacktracking(10, 10);

// What is the difference between functional and parametrerised ?
// Parameterised recursion calls have more than one parameter actively particippating in the recursive calls.
// But when compared to functional calls, we see that functional recursion calls accept a single parameter and return a value. No bigge both are kinda similar.

//Parameterised Recursion : Sum of N Numbers
// function sumOfNumbers(n, sum) {
//   if (n < 1) {
//     console.log(sum);
//     return;
//   }
//   sumOfNumbers(n - 1, sum + n);
// }
// sumOfNumbers(5, 0);

// Functional Recursion : Sum of N Numbers
// function sumOfNumbers(n) {
//   if (n == 1) {
//     return 1;
//   }
//   return n + sumOfNumbers(n - 1);
// }
// const sum = sumOfNumbers(10);
// console.log(sum);

// Reverse an Array using Recursion

// Reverse a string using Recursion

// Fibonacci using Recursion

// Find armstrong number using Recursion

// Print all Subsequences using Recursion

// Combination Sum 1

// Combination Sum 2

// Subset Sum 1

// Subset Sum 2

// N Queens

// Print All Permutations of a string

// Rat in a Maze

// Kth Permutation Sequence

// ONE
// class Person {
//   constructor(name, age) {
//     this.name = name;
//     this.age = age;
//   }

//   sayHello() {
//     console.log(
//       `Hello, my name is ${this.name} and I'm ${this.age} years old.`
//     );
//   }
// }

// const person = new Person("Adarsh", 21);
// person.sayHello();

//TWO
//Reverse a string, strings are immutable in javascript, hence always new strings are created, thats why you got to assign the returned value into a new string.
// let a = "HelloWorld";
// let b = a.split("").reverse().join("");
// console.log(a);
// console.log(b);

//THREE
//Palindrome
// function check(string) {
//   return string == string.split("").reverse().join("");
// }

// console.log(check("malayalam"));

//FOUR
// const arr = [1, 2, 3, 4, 5, 32, 7, 99, 82, 22, 1008, 11];
// arr.sort((a, b) => b - a);
// console.log(arr[arr.length - 1]);
// console.log(Math.max(...arr));

// Important, spread operator is used inorder to displaay each element , not as an array.
// console.log(arr);
// console.log(...arr);

//FIVE
// let arr = [5, 6, 7];
// // arr.pop(); // .pop() does not accept any arguments, it only removes the last element in the array.
// arr = arr.slice(1); //this is similar to the slice in python, starts from one-element and goes till the end
// console.log(arr);

//SIX
// Write an arrow function
// const sayHello = (name) => {
//   return `Hello ${name}`;
// };

// console.log(sayHello("Tryambak"));

//SEVEN
// Write a simple callback function
// function greet(name, callback) {
//   callback(`Hello, ${name}!`);
// }
// greet("Geek", (message) => console.log(message));

//Explanatioon of the above callback function
// Very important rule

// Whatever you put inside callback( ... ) must be a VALUE

// That value becomes the parameter of the callback function.

// callback function is a reference which points to the argument which is passed onto the main function, and after what is evaluated inside the callback function, that value is passed on to the referenced function as a paratmeter.

// Real-life example of a callback function
// function fetchData(cb) {
//   const data = { user: "Geek", age: 22 };
//   cb(data);
// }

// fetchData((user) => {
//   console.log(user.user);
// });

//Basically -> function is passed as argument from main function, whatever is inside cb/callback is evaluated and that avlue is passed on as argument into the function passed on my the main function in its argument.

//7th question left :
// const object = {
//   name: "Riya",
// };

// object.age = "Riya";                 // Inserting a property into the object

// // delete object.name;               // Deleting a property from an object

// console.log(object);

// 9th question:
// console.log([1, 4, 3, 2].reduce((acc, val) => acc + val));

//10th question
// console.log("gfg".repeat(3));      // gfggfggfg

// console.log(typeof (1 + "2")); // Number is converted to a string

//11th question

// console.log("9" - 1); // When JS sees the '-' operator, it converts the string into a number

// console.log(1 === "1");

// console.log(null == undefined); // true

// Program to check if a number is prime or not

// let x = 43;

// function primeNumber(x) {
//   if (x <= 1) {
//     return false;
//   }

//   for (let i = 2; i < x; i++) {
//     if (x % i == 0) {
//       return false;
//     }
//   }

//   return true;
// }

// const isPrime = primeNumber(x);
// console.log(isPrime);

// Program to find a factorial of a number

// function factorialOfNumber(num) {
//   if (num == 1) {
//     return 1;
//   }
//   return num * factorialOfNumber(num - 1);
// }

// let num = 6;
// console.log(factorialOfNumber(num));

// Calculate the power of a number provided a base and exponent [base ** exponent] "**" is the exponent operator

// function power(base, exponent) {
//   return base ** exponent;
// }

// console.log(power(2, 3));

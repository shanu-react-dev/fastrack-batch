//! Functions
// Named Function
// function sum() {
//   let a = 9;
//   let b = 10;
//   console.log(a + b);
// }
// sum();
// function difference(a, b) {
//   let result = a - b;
//   console.log(result);
// }
// difference(19, 10);

// function product(a, b) {
//   return a * b;
// }
// let val = product(10, 5);
// console.log(val);
// Anonymous function :- generally used as an argument
// function () {
//     console.log("I am anonymous function")
// }
// function expression
// let anonymous = function () {
//   console.log("Hii This is shanu");
// };
// anonymous();
// IIFE Function:- IIFE stands for Immediately Invoked Function Expression, executes just after declaration
// (function () {
//   console.log("I'm an IIFE function");
// })();
// Arrow Function:- Shorthand function reduces the syntax, without using function keyword we can create a function
// let arrow = () => console.log("I am arrow function");
// arrow();

// let arrow2 = (a, b) => {
//   //   let a = 9;
//   //   let b = 10;
//   console.log(a + b, "Sum");
// };
// arrow2(1000, 200);
//! Higher Order function
//! Callback Function
//! Generator function
//! Nested Function
//! Function currying

// let shanu = function dabba() {
//   console.log("I am function expression");
// };

// shanu();
// // dabba();

// let store = sum;
// store();
// sum();

//! HOF
//? Function which accepts another function as an argument
//Callback function is a function which is passed as an argument to another function
// function hof(a) {
//   console.log(a);
//   let res = a();
//   console.log(res);
// }
// hof(12);
// hof(function () {
//   console.log("Hello"); // callback function
// });

// hof(() => console.log("Shanu"));
// hof(() => 10 + 20);

// let d = function () {
//   console.log("dabba");
// };
// d();

// let hof2 = (a) => {
//   console.log(a);
//   let res = a();
//   console.log(res);
// };

// let user = () => "Shanu";

// hof2(user);

//! Nested Function
//? Function created inside another function is known as nested functiion

//? whenever a outer function results depend on inner function results
// function parent() {
//   console.log("parent");

//   function child() {
//     console.log("child");
//   }
//   child();
// }
// parent();

//! Function currying
// function OuterFunc() {
//   let firstName = "Shanu";
//   function innerFunc() {
//     let lastName = "Singh";
//     let fullName = firstName + " " + lastName;
//     console.log(fullName);
//   }
//   innerFunc();
//   return "Dabba";
// }

// let retVal = OuterFunc();
// console.log(retVal);

// function OuterFunc() {
//   let firstName = "Shanu";
//   function innerFunc() {
//     let lastName = "Singh";
//     let fullName = firstName + " " + lastName;
//     // console.log(fullName);
//     return fullName;
//   }
//   return innerFunc;
// }

// let res = OuterFunc();
// console.log(res);
// let retVal = res();
// console.log(retVal);

//! Function currying
// let res = OuterFunc()();
// console.log(res);

//! Generator function
//? Pause and start the execution from where it is paused

// function* setOfStatements() {
//   yield console.log("this is the first statement");
//   yield console.log("this is the second statement");
//   yield console.log("this is the third statement");
//   yield console.log("this is the fourth statement");
//   return "Shanu";
// }
// let setOfFun = setOfStatements();
// console.log(setOfFun);


// let res = setOfFun.next();
// console.log(res)

// res = setOfFun.next()
// console.log(res)
// res = setOfFun.next()
// console.log(res)
// res = setOfFun.next()
// console.log(res)
// res = setOfFun.next()
// console.log(res)

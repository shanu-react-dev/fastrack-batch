//! Functions
// Named Function
function sum() {
  let a = 9;
  let b = 10;
  console.log(a + b);
}
sum();
function difference(a, b) {
  let result = a - b;
  console.log(result);
}
difference(19, 10);

function product(a, b) {
  return a * b;
}
let val = product(10, 5);
console.log(val);
// Anonymous function :- generally used as an argument
// function () {
//     console.log("I am anonymous function")
// }
// function expression
let anonymous = function () {
  console.log("Hii This is shanu");
};
anonymous();
// IIFE Function:- IIFE stands for Immediately Invoked Function Expression, executes just after declaration
(function () {
  console.log("I'm an IIFE function");
})();
// Arrow Function:- Shorthand function reduces the syntax, without using function keyword we can create a function
let arrow = () => console.log("I am arrow function");
arrow();

let arrow2 = (a, b) => {
  //   let a = 9;
  //   let b = 10;
  console.log(a + b, "Sum");
};
arrow2(1000, 200);
// Higher Order function
// Callback Function
// Generator function
// Nested Function
// Function currying

let shanu = function dabba() {
  console.log("I am function expression");
};

shanu();
// dabba();

let store = sum;
store();
sum();

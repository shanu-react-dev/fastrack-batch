//? Closures
//? It is a mechanism where a child function can access the parent function variables even after parent function is executed

// function parent() {
//   let count = 0;
//   console.log(count + " Count value printing from parent function");
//   function child() {
//     console.log(count + " Count value printing from child function");
//     return count++;
//   }
//   return child;
// }
// let res = parent();
// console.log(res);
// let retVal = res();
// console.log(retVal);
// res();
// res();
// res();
// res();

//! hoisting
console.log(value);
var value = 1;
console.log(value);
// console.log(data);
// let data = "Shanu";

data();
function data() {
  console.log("I am a data function");
}
// data();

dabba();

//! Variables created using let and const keyword will be hoisted in TDZ. Temporl Dead Zone(Time duration between declaration and intialization of a variable)
let dabba = function () {
  console.log("I am a dabba function");
};

// dabba();
let data;
console.log(data);



data = "Dabba data"

console.log(data)

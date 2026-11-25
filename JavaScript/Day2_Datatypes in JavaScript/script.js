//! Datatypes in JS
//? primitive and non-primitive
//? Primitive datatypes are single value datatype it can store only one value inside a variable, it is immutable in nature and it is value based.

//? Non Primitive datatypes are mutable in nature and it can store multiple values inside a variable. It is reference based.

//! Primitive
//? In primitive we have seven different datatypes
//! number
//! string:- Anything written enclosed within double or single quotes
//! boolean:- true and false
//! null:- intentionally absence of the value or empty value
//! undefined:- something is there but not defined or uninitialized variable
//! symbol:- makes the variables unique or provides uniqueness to the variables
//! bigint:- It can store integer value greater than 16 digits.

let username = "Shanu";
console.log(username);
console.log(typeof username);
console.log(username.toUpperCase());
console.log(username);
username = "Shalu";
console.log(username);
username[0] = "A";
console.log(username);

let age = 19.5;
console.log(age);
console.log(typeof age);

let ismarried = true;
console.log(ismarried);
console.log(typeof ismarried);

let placement = null;
console.log(placement);
console.log(typeof placement);

let details = undefined;
console.log(details);
console.log(typeof details);

let bigNumber = 123412890480189048914124980n;
console.log(bigNumber);
console.log(typeof bigNumber);

let uniqueVal = Symbol;
console.log(uniqueVal);
console.log(typeof Symbol);

//! Non Primitive datatypes
//! array: it can store multiple values in a single variable. Each and every value will be considered as an element and it will have position as index.
let arrOfFruits = ["Grapes", "orange", "Pineapple", "Papaya"];
console.log(arrOfFruits);
console.log(arrOfFruits[3]);

// arrOfFruits[3] = "Dragon fruit";
console.log(arrOfFruits[3]);
arrOfFruits[3] = "Shanu";
console.log(arrOfFruits[3]);
// console.log(arrOfFruits);

//! object
//? object is a non primitive datatype which can store values in the form of key and value pairs. To access any specific value we can use . symbol followed by keyname. it is also mutable
let user = {
  username: "Shanu",
  age: 20,
  gender: "male",
  city: "chennai",
};

console.log(user);
console.log(user.username);
console.log(user.age);
user.username = "Sailaja";
console.log(user);
console.log(user["username"]);

//! Operators in JavaScript
//! Arithmetic operators
let a = 9;
let b = 10;
let sum = a + b;
console.log(sum);
let num1 = 10;
let num2 = "30";
let res = num1 + num2; // concatenation
console.log(res);
//! Implicit typecasting
//! Type Coercion:- Automatically converts the datatype into another datatype
let bool = true;
let num3 = 10;
let res2 = bool + num3; // true  + 10 =>  1 + 10
console.log(res2); // 11

let val = null; // Intentionally absence of value and it will get converted into 0 in arithmetic operator
let val2 = 10;
console.log(val + val2);

let val3 = undefined; // NaN when cnverted to number
console.log(val2 + val3); // NaN

//! Type Casting
//? Explicit typecasting
//! Type Conversion:- Here developer converts the data into another datatype
console.log(Number(true));
console.log(Number("Amar"));
console.log(Boolean("amar"));
console.log(Boolean(""));
console.log(Boolean(null));
console.log(Boolean(undefined));
console.log(Boolean(NaN));
console.log(Boolean(false));
console.log(Boolean(0));
console.log(Boolean(19));
console.log(String(100));
console.log(Number("18a")); //NaN
console.log(Number(NaN));

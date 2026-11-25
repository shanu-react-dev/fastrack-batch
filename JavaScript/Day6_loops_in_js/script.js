//! loops
//? control flow statement
// while
// do while
// for

let val = 1; // 2, 3, 4, 11,

//! val <= 10 => 1 <= 10
//? entry control loop, Not defined the number of iterations
// while (val <= 10) {
//   // block of code
//   console.log("The value of val: " + val);
//   val++;
// }

// console.log(val);

//! Syntax of do-while
//? Minimum number of iterations will be one
//? Exit control loop
// do{

// }while()

let count = 0;
do {
  console.log("Hello This is count:", count);
  count++;
} while (count <= 10);

//! for
// Entry and exit control loop and here we have known number of iterations
for (let i = 0; i <= 10; i++) {
  console.log(i);
}

for (let i = 0; i <= 10; i++) {
  //   if (i % 2 == 0) {
  //     console.log(i);
  //   }

  switch (i % 2 === 0) {
    case true:
      console.log(i);
      break;
  }
}
for (let i = 0; i < 5; i++) {
  for (let j = 0; j <= i; j++) {
    console.log("Shanu");
  }
}

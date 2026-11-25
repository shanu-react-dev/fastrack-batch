//! if
//? true block

let val = false;
// if (val !== true) {
//   console.log("It is a true statement");
// }

//! if else
if (val === true) {
  console.log("I am a true statement");
} else {
  console.log("I am a false statement");
}

//! else if
//? we can add multiple conditions
let age = 80;

if (age >= 0 && age <= 5) {
  console.log("I am a kid");
} else if (age > 5 && age <= 18) {
  console.log("I am a teenage");
} else if (age > 18 && age < 40) {
  console.log("I am an adult");
} else if (age > 40 && age <= 70) {
  console.log("I am old");
} else {
  console.log("Human does not exist");
}

//! switch
let day = 3;
switch (day) {
  case 1:
    console.log("Monday");
    break;
  case 2:
    console.log("Tuesday");
    break;
  case 3:
    console.log("Wednesday");
    break;
  case 4:
    console.log("Thursday");
    break;
  case 5:
    console.log("Friday");
    break;
  case 6:
    console.log("Saturday");
    break;
  case 7:
    console.log("Sunday");
    break;
  default:
    console.log("Invalid number");
}

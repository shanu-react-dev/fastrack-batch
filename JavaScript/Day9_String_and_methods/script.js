// let str = "shanu"
// console.log(str)
// console.log(typeof str)
// let str2 = 'radha'
// console.log(str2)
// console.log(typeof str2);

// let str3 = `This is String 3 data`
// console.log(str3)
// console.log(typeof str3);

// let mystr = new String("Shanu")
// console.log(mystr)
// console.log(typeof mystr)

// let str = "Shashi Singh";
// console.log(str.length);

// console.log(str.at(-1));
// console.log(str.at(10));

// console.log(str.charAt(0));
// console.log(str.charAt(5));
// console.log(str.charAt(-1)); //""
// console.log(str.charAt(-1)); //""
// console.log(str.charAt(10)); //""

// console.log(str.charCodeAt(2));
// console.log(str.charCodeAt(-4)); // NaN
// console.log("Amar".charCodeAt(0));

// console.log(str.concat(true, false, 1234, "Shsa"));

// console.log(str.endsWith("i"));
// console.log(str.endsWith("shi"));
// console.log(str.endsWith("hsi"));

// console.log(str.startsWith("S"));

// console.log(str.includes("h"));
// console.log(str.includes("has"));
// console.log(str.includes("shan"));

// console.log(str.indexOf("S"));

// console.log(str.lastIndexOf("S"));

// console.log(str.localeCompare("Shashi"));

// padend and padstart
// console.log(str.repeat(5));
// console.log(str.replace("S", "D"));
// console.log(str.replaceAll("S", "D"));

//! slice, substring, substr
let username = "Shashi Singh";
let res = username.slice(2);
console.log(res);

res = username.slice(2, 8);
console.log(res);

res = username.slice(-5, -1);
console.log(res);

res = username.slice(-1, -5);
console.log(res);

res = username.slice(5, 1);
console.log(res);

let res2 = username.substring(4);
console.log(res2)

res2 = username.substring(4,8)
console.log(res2)

res2 = username.substring(-4, 8) //negative index will be converted to zero
console.log(res2)

res2 = username.substring(8, 4)// (4,8)
console.log(res2)

let res3 = username.substr(4)
console.log(res3)
res3 = username.substr(4, 5) //(start index, length)
console.log(res3)


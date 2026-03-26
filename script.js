// // VARIABLES IN JAVASCRIPT





// /*

// CONDITIONS IN JAVA SCRIPT

// Conditional statements include:
// if
// if...else
// if...else if...else
// switch
// ternary (? :)


// When to use Conditionals
// Use if to specify a code block to be executed, if a specified condition is true
// Use else to specify a code block to be executed, if the same condition is false
// Use else if to specify a new condition to test, if the first condition is false
// Use switch to specify many alternative code blocks to be executed
// Use (? :) (ternary) as a shorthand for if...else

//  The if Statement
//  Use if to specify a code block to be executed, if a specified condition is true.
//  Syntax
// if (condition) {
//   // code to execute if the condition is true
// }

// */

// const person = "Mike";

// if (person == "Mike"){
// alert("The person you are looking for is Mike")
// }

// // The else Statement
// // Use else to specify a code block to be executed, if the same condition is false.
// // Syntax
// // if (condition) {
// //   // code to execute if the condition is true
// // } else {
// //   // code to execute if the condition is false
// // }

// const userName = "John";

// if (userName == "James"){
// alert("The user you are looking for is James")
// }else{
//     alert(`The user you are looking for is not James, it is userName`)
// }

// // The else if Statement
// // Use else if to specify a new condition to test, if the first condition is false.

// // Syntax
// // if (condition1) {
// //   // code to execute if condition1 is true
// // } else if (condition2) {
// //   // code to execute if the condition1 is false and condition2 is true
// // } else {
// //   // code to execute if the condition1 is false and condition2 is false
// // }

// const student ="Mike"

// if (student == "James"){
//     alert("The user you are looking for is James")
//     }else if (student == "John"){
//         alert("The user you are looking for is John")
//     }else if (student == "Bob"){
//         alert(`The user you are looking for is Bob`)
//     }else{
//         alert(`The user you are looking for is not James, it is ${userName}`)
//     }



// //   The switch Statement
// // Use switch to specify many alternative code blocks to be executed.

// // Syntax
// // switch(expression) {
// //   case x:
// //     // code block
// //     break;
// //   case y:
// //     // code block
// //     break;
// //   default:
// //     // code block
// // }

// // Example 1:

let month;
let date = new Date().getMonth();
let day = new Date().getDate();

switch (date) {
    case 0:
     month = "January";
     break;
    case 1:
     month = "Febuary";
     break;
    case 2:
     month = "March";
     break;
    case 3:
     month = "April";
     break;   
}
document.getElementById("demo").innerHTML = `The current month is ${month},  ${day}`;


const hours = new Date().getHours();
const greeting = document.getElementById("demo1");
const time = new Date().getMinutes();

if (hours < 12) {
  greeting.innerHTML = `Good morning! the current time is ${hours} : ${time} o'clock`;
}else if (hours < 18) {
  greeting.innerHTML = `Good afternoon! the current time is ${hours} : ${time} o'clock`;
}else {
  greeting.innerHTML = `Good evening! the current time is ${hours} : ${time} o'clock`;
}


// FUNCTIONS IN JAVASCRIPT

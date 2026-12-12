// function greet(name, callback) {
//     console.log("Hello " + name);
//     callback();
// }

// function sayBye() {
//     console.log("Goodbye ");
// }

// greet("Shreyansh", sayBye);


//if we want to use callback by defining a saperate function here is how we can do it

// function greet(name, callback) {
//     console.log("Hello " + name);
//     callback();
// }

// function sayBye(name) {
//     console.log("Goodbye " + name);
// }

// greet("Shreyansh", function() {
//     sayBye("Shreyansh");
// });


// //or we can also do it like this using arrow function

// greet("Shreyansh", () => {
//     sayBye("Shreyansh");
// });
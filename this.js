/* 

Potential Pitfalls

Loss of Context:
When a method is passed as a standalone callback, it loses the context (this) it originally had.
Common in asynchronous code, like event handlers, setTimeout, or passing methods as arguments.

Unexpected Behavior:
The this keyword may refer to the global object or undefined, leading to incorrect behavior or runtime errors.
Debugging Complexity:

Debugging issues related to this can be tricky, as the value depends on the runtime environment and the calling pattern

solution 

Using the this keyword in callback functions can lead to loss of context, 
especially in asynchronous operations. To avoid pitfalls, use .bind(),
, or arrow functions, or explicitly pass the context. Understanding
 how this works in JavaScript is crucial to writing robust and predictable code.

*/
const user = {
  name: "Alice",
  greet() {
    console.log(`Hello, ${this.name}!`);
  },
};

function executeCallback(callback) {
  callback();
}
function executeCallback(callback, context) {
  callback.call(context);
}
executeCallback(user.greet, user); // Pass `user` as context

executeCallback(user.greet); // Issue: What does `this` refer to? undefiend
executeCallback(user.greet.bind(user)); // Ensures `this` refers to `user`
executeCallback(() => user.greet()); // Lexical `this`

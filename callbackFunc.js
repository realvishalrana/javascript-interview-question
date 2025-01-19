// https://www.javascripttutorial.net/javascript-callback/

function callbackFunc(callback, message) {
  callback(message);
}

const myCallback = (message) => {
  console.log("This is my callback function: " + message);
};

callbackFunc(myCallback, "Hello"); // This is my callback function: undefined

function isOdd(number) {
  return number % 2 != 0;
}

function isEven(number) {
  return number % 2 === 0;
}

function filter(numbers, fn) {
  let results = [];
  for (const number of numbers) {
    if (fn(number)) {
      results.push(number);
    }
  }
  return results;
}
let numbers = [1, 2, 4, 7, 3, 5, 6];
console.log(filter(numbers, isOdd));
console.log(filter(numbers, isEven));

/* How do callback functions help in asynchronous programming? */

function fetchDataFromSever(callback) {
  setTimeout(() => {
    const data = { id: 1, name: "xyz" };
    callback(null, data);
  }, 2000);
}

function handleData(err, data) {
  if (err) {
    console.error("Error fetching data:", err);
  } else {
    console.log("Fetched data:", data);
  }
}

fetchDataFromSever(handleData);

/* What is the difference between a regular function and a callback function?

Regular Function: Called directly by the programmer.
Callback Function: Passed as an argument to another function and executed later, often after an asynchronous task completes.
*/

// Regular function
function add(a, b) {
  return a + b;
}

// Callback function
function add(a, b, callback) {
  const result = a + b;
  callback(result);
}

/*
Implement a function calculate that takes two numbers, a callback function, 
    and performs an operation (e.g., add, subtract) using the callback.
 */

function calculate(a, b, operation) {
  return operation(a, b);
}

function add(a, b) {
  return a + b;
}
function subtract(a, b) {
  return a - b;
}

console.log(calculate(10, 5, add)); //15
console.log(calculate(10, 5, subtract)); //5

/* Simulate a scenario where multiple callback functions are executed sequentially (callback hell). */

function step1(callback) {
  setTimeout(() => {
    console.log("Step 1 completed");
    callback();
  }, 1000);
}

function step2(callback) {
  setTimeout(() => {
    console.log("Step 2 completed");
    callback();
  }, 1000);
}

function step3(callback) {
  setTimeout(() => {
    console.log("Step 3 completed");
    callback();
  }, 1000);
}

step1(() => {
  step2(() => {
    step3(() => {
      console.log("All steps completed");
    });
  });
});

/* Modify a callback-based function to handle both success and failure scenarios using separate callbacks. */

// Payment Gateway API
function processPayment(amount, callback) {
  // Simulate payment processing time
  setTimeout(() => {
    const paymentResult = {
      success: true,
      transactionId: "1234567890",
    };
    callback(paymentResult);
  }, 2000); // 2 seconds
}

function handlePayment() {
  const amount = 10.99;
  processPayment(amount, (paymentResult) => {
    if (paymentResult.success) {
      console.log(
        `Payment successful! Transaction ID: ${paymentResult.transactionId}`
      );
      // Update order status, send confirmation email, etc.
    } else {
      console.log("Payment failed!");
      // Handle payment failure, display error message, etc.
    }
  });
}

handlePayment();

/* What is the "callback hell" problem, and how can you avoid it?

Callback hell refers to the situation where multiple nested callbacks are used, leading to 
code that is difficult to read and maintain.

Avoiding callback hell
Use named functions instead of anonymous functions.
Modularize code by breaking it into smaller functions.
Use promises or async/await for better control flow.

*/

/* How do callbacks compare to newer constructs like Promises and async/await? */

// Callbacks
function fetchData(callback) {
  setTimeout(() => {
    const data = { id: 1, name: "xyz" };
    callback(null, data);
  }, 2000);
}

function handleData(err, data) {
  if (err) {
    console.error("Error fetching data:", err);
  } else {
    console.log("Fetched data:", data);
  }
}

fetchData(handleData);

// Promises
function fetchData() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const data = { id: 1, name: "xyz" };
      resolve(data);
    }, 2000);
  });
}

fetchData()
  .then((data) => {
    console.log("Fetched data:", data);
  })
  .catch((err) => {
    console.error("Error fetching data:", err);
  });

// async/await
async function fetchData() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const data = { id: 1, name: "xyz" };
      resolve(data);
    }, 2000);
  });
}

async function handleData() {
  try {
    const data = await fetchData();
    console.log("Fetched data:", data);
  } catch (err) {
    console.error("Error fetching data:", err);
  }
}

handleData();

/* What happens if you call the callback function multiple times in the same execution? Demonstrate with an example.

Calling a callback function multiple times in the same execution context can lead to unexpected behavior, 
depending on how the callback and its context are designed. Here's an example to illustrate this scenario:

*/

function fetchData(callback) {
  setTimeout(() => {
    const data = { id: 1, name: "xyz" };
    callback(null, data);
    callback(null, data); // Calling the callback function multiple times
  }, 2000);
}

fetchData((err, data) => {
  if (err) {
    console.error("Error fetching data:", err);
  } else {
    console.log("Fetched data:", data);
  }
});

fetchData((err, data) => {
  if (err) {
    console.error("Error fetching data:", err);
  } else {
    console.log("Fetched data:", data);
  }
});

function processCallback(callback) {
  console.log("Processing callback...");
  callback(); // First invocation
  callback(); // Second invocation
}

function greet() {
  console.log("Hello, World!");
}

processCallback(greet);

/* What are the advantages of using callbacks over promises and async/await? */
// Callbacks are simpler and more lightweight than promises and async/await.
// Callbacks are more flexible and can be used in a wider range of scenarios.
// Callbacks are easier to understand for beginners and can be used in simple asynchronous tasks.

/* What are the disadvantages of using callbacks over promises and async/await? */
// Callback hell: Nested callbacks can lead to code that is difficult to read and maintain.
// Error handling: Error handling in callbacks can be cumbersome and error-prone.
// Lack of built-in features: Callbacks do not have built-in features like promises and async/await, such as chaining and error propagation.

/* 
Closures and Callback Functions

Closures and callback functions are deeply connected in JavaScript.
  A closure is a function that "remembers" the variables from its outer scope even after
  the outer function has executed. When a callback function is created inside another function,
  it forms a closure that allows it to access and retain the outer function's variables.

*/

exampleClosure = () => {
  let outerVar = "I'm from the outer function";
  return function innerFunction() {
    console.log(outerVar);
  };
};
const closureFunc = exampleClosure();
closureFunc(); // Output: I'm from the outer function

function createCounter() {
  let count = 0;

  return function callback() {
    count++;
    console.log(`Count: ${count}`);
  };
}

const counter = createCounter(); // Returns the callback function with a closure
counter(); // Count: 1
counter(); // Count: 2
counter(); // Count: 3

for (var i = 1; i <= 3; i++) {
  setTimeout(() => {
    console.log(`i = ${i}`); // i is shared across all callbacks
  }, i * 1000);
}

//  i = 4
// i = 4
// i = 4

// Here, all callbacks share the same i (due to var being function-scoped), and its value is 4 after the loop finishes.

// To fix this issue, you can use let (block-scoped) instead of var:

for (var i = 1; i < 3; i++) {
  (function a(j) {
    console.log(j);
  })(i);
}

for (var i = 1; i < 3; i++) {
  var p = i + 1; // `p` is updated in each loop iteration
  (function a(j) {
    // IIFE capturing the current value of `i`
    console.log(j); // Logs `j`, which is the current value of `i`
  })(i); // Passes the current value of `i` as an argument to the IIFE
}

console.log(p, "line"); // Logs the last value of `p`

// Create a function that adds n number of parameters by using arguments property of the function.

function add(...args) {
  return args.reduce((acc, curr) => acc + curr, 0);
}

// console.log(add(1, 2, 3, 4, 5)); // 15

// Write a curry function to return the sum of “n” no. of numbers.

function currySum(a) {
  return function (b) {
    if (b !== undefined) {
      return currySum(a + b); // Continue currying
    }
    return a; // If no more arguments, return the total sum
  };
}

// Example Usage
const result = currySum(1)(2)(3)(4)(); // Curried function
console.log(result); // Output: 10

function currySum(a) {
  return function next(...args) {
    if (args.length === 0) return a; // Return the sum when no arguments are passed
    return currySum(a + args.reduce((acc, curr) => acc + curr, 0)); // Add multiple arguments
  };
}

// Example Usage:
const sum = currySum(10);
console.log(sum(1, 2)(3)(4, 5)()); // Output: 25

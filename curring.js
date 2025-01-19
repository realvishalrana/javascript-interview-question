// Write a curry function to return the sum of “n” no. of numbers.

const curry = function (func) {
  return function (a) {
    return function (b) {
      return function (c) {
        return function (d) {
          return function (e) {
            return func(a, b, c, d, e);
          };
        };
      };
    };
  };
};

const getSum = (...args) => {
  return args.reduce((sum, value) => sum + value, 0);
};

const currySum = (n) => {
  const curried = (...args) => {
    if (args.length >= n) {
        console.log("inside if")
        console.log('args.length: ', args.length);
        return args.slice(0, n).reduce((acc, num) => acc + num, 0);
    } else {
        console.log("inside else")
      return (...moreArgs) => curried(...args, ...moreArgs);
    }
  };
  return curried;
};

// Example usage:
const sum3 = currySum(3);
console.log(sum3(1)(2)(3)); // Output: 6
console.log(sum3(1, 2)(3)); // Output: 6
console.log(sum3(1, 2, 3)); // Output: 6

console.log(curry(getSum)(15)(20)(25)(30)(35));

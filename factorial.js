// Write a recursive function to calculate the factorial of a given number.

// 5! => 5 * 4 * 3 * 2 * 1

// base case
/*

if ( n > 1) return value

*/

const factorial = (num) => {
  if (num <= 1) return 1;

  return num * factorial(num - 1);
};

console.log(factorial(5))

const factorial1 = (num, memo = {}) => {
    if (num <= 1) return 1;
    if (memo[num]) return memo[num];
    memo[num] = num * factorial(num - 1, memo);
    return memo[num];
  };
  
  console.log(factorial1(5)); // Output: 120
  

  const factorial2 = (num) => {
    let result = 1;
    for (let i = 2; i <= num; i++) {
      result *= i;
    }
    return result;
  };
  
  console.log(factorial2(5)); // Output: 120
  
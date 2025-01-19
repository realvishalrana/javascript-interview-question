// Create a function that adds n number of parameters by using arguments property of the function.

const add = (...args) => {
  let ans = 0;
  for (let i = 0; i < args.length; i++) {
    ans = ans + args[i];
  }
  return ans;
};

const add1 = (...args) => {
  const ans = args.reduce((curr, acc) => {
    return curr + acc;
  }, 0);
  console.log(ans);
};

add(3, 4, 5, 6, 7);

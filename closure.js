/*What is a closure in JavaScript? Provide an example.

A closure is a function defined inside another function (called the parent function),
 and has access to variables that are declared and defined in the parent function scope.

The closure has access to variables in three scopes:
Variables declared in its own scope
Variables declared in the scope of the parent function
Variables declared in the global scope

issue : memory leak issue in closure

*/

function outerFunction() {
  let outerVariable = "I am outside!";

  function innerFunction() {
    console.log(outerVariable); // I am outside!
  }

  return innerFunction;
}

const closure = outerFunction();
closure();

// Output: I am outside!

/*

Lexical scoping defines the rules.
Closures utilize those rules to retain variable access over time.

*/
function outerFunction(outerVariable) {
  const innerVariable = "I'm from outerFunction";

  return function innerFunction(innerParameter) {
    console.log(`Outer Variable: ${outerVariable}`);
    console.log(`Inner Variable: ${innerVariable}`);
    console.log(`Inner Parameter: ${innerParameter}`);
  };
}

const closureExample = outerFunction("Hello, Closure!");
closureExample("I'm an argument!");

//   Outer Variable: Hello, Closure!
// Inner Variable: I'm from outerFunction
// Inner Parameter: I'm an argument!

function abc() {
  var name = "raj";

  /*xyz is closure*/
  function xyz() {
    console.log(name);
  }
  xyz();
}

abc();

/* Closures Interview Questions */

// function pqr() {
//   /* whether var name is defined above or the below the funciton ddd is print */
//   function abc() {
//     console.log(name);
//   }
//   var name = "ddd";
//   abc();
// }

// pqr();

//ddd

function pqr() {
  function abc() {
    var name = "123";
    // print 123 if name is not defiend that time take above value for the name and print ddd here
    // check in prerent scope
    function def() {
      console.log(name);
    }
    def();
  }
  var name = "ddd";
  abc();
}

pqr();

/*Question 2 :  */

(function immediateA(a) {
  return (function immediateB(b) {
    console.log(a); // 0
  })(1);
})(0);

/*Question 3 :  */
let count = 0;
(function immediate() {
  if (count === 0) {
    let count = 1;
    console.log(count); // 1
  }
  console.log(count); // 0
})();

/* question 4: 

Variables declared with var are hoisted to the top of their function scope and initialized as undefined.
When the function runs, the var count declaration inside the function shadows the outer let count variable.
 This means the count inside the function is a new variable entirely separate from the count in the outer scope.

 if(count1 ===0)
 At this point, the count in the function scope is undefined. Comparing undefined === 0 is false,
  so the if block is not executed. Thus, console.log("count inside", count); is never reached.

  console.log("count1 outside", count1); // undefined

  This count refers to the var count inside the function, which remains undefined.
   However, after the if block, count = 1 is assigned. Therefore, it prints 1.

*/

let count1 = 0;
(function immediate() {
  if (count1 === 0) {
    var count1 = 0; // beacuse var is function scope and it's Hoisting and Shadowing:
    console.log("count1 inside", count1); // conditoin is false not execute
  }
  console.log("count1 outside", count1); // undefined
})();

/* count outside undefined*/

/*Question 5 :  */

for (var i = 0; i < 3; i++) {
  setTimeout(() => {
    console.log(i); // 3 3 3
  }, i * 1000);
}

// above quesiton fix using let keyword

/*when every time iife is called it's generate new scope so it's not shared */
for (var i = 0; i < 3; i++) {
  (function (i) {
    setTimeout(() => {
      console.log(i);
    }, 1000);
  })(i);
}

/*Question 6 : 

clouser do encapsulation of variable 
*/

function counter() {
  var count = 0;
  return function () {
    return count++;
  };
}

const myCounter = counter(); // Create a closure
console.log(myCounter()); // 0
console.log(myCounter()); // 1
console.log(myCounter()); // 2

/*Question 7 : 

memorize sum function
*/

// const obj = {}; without closuer logic

// function sum(a, b) {
//   const key = `${a},${b}`;
//   if (obj[key]) {
//     console.log(`Fetching from cache: ${key} = ${obj[key]}`);
//     return obj[key];
//   }

//   const ans = a + b;
//   console.log(`Calculating and storing: ${key} = ${ans}`);
//   obj[key] = ans;

//   return ans;
// }

// console.log(sum(2, 3)); // First time, calculates and stores.
// console.log(sum(2, 34)); // First time, calculates and stores.
// console.log(sum(2, 3)); // Second time, fetches from cache.
// console.log(sum(2, 34)); // Second time, fetches from cache.

/* 
To maintain a persistent obj for caching between calls, you need a closure to preserve the state of obj.
 This is achieved by returning a new function from sum.

*/
function sum() {
  let obj = {};
  return function (a, b) {
    const key = `${a},${b}`;
    if (obj[key]) {
      console.log(`Fetching from cache: ${key} = ${obj[key]}`);
      return obj[key];
    }

    const ans = a + b;
    console.log(`Calculating and storing: ${key} = ${ans}`);
    obj[key] = ans;

    return ans;
  };
}
const memorizeSum = sum();
memorizeSum(2, 3);
memorizeSum(2, 3);
memorizeSum(5, 6);

/*Question 8 : 

increment , decrement and log function
*/

function createCounter() {
  let coutner = 0;

  // const increment = () => {
  //   coutner++;
  // };
  // const decrement = () => {
  //   coutner--;
  // };
  // const log = () => {
  //   console.log(coutner);
  // };
  // return { increment, decrement, log };

  return {
    increment: function () {
      coutner++;
    },
    decrement: function () {
      coutner--;
    },
    log: function () {
      console.log(coutner);
    },
  };
}

const counter = createCounter();
counter.increment();
counter.increment();
counter.increment();
counter.decrement();

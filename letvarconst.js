function createFunctions() {
  const functions = [];

  for (let i = 0; i < 3; i++) {
    functions.push(function () {
      console.log(i);
    });
  } // let is block scope

  // for (var i = 0; i < 3; i++) {
  //     functions.push(function () {
  //       console.log(i);
  //     });
  //   } // Output: 3 3 3 due to var hoisting and closure scope
  //   var keyword is function scope

  return functions;
}

const funcs = createFunctions();
funcs[0](); // Output: 0
funcs[1](); // Output: 1
funcs[2](); // Output: 2

function createFunctions1() {
  const functions = [];

  for (var i = 0; i < 3; i++) {
    (function (j) {
      functions.push(function () {
        console.log(j);
      });
    })(i);
  }

  return functions;
}

const funcs1 = createFunctions1();
funcs1[0](); // Output: 0
funcs1[1](); // Output: 1
funcs1[2](); // Output: 2

for (var i = 0; i < 10; i++) {
    (function (j) {
        console.log(j); 
    })(i);
}
console.log(i); // => 10



function foo() {
  if (true) {
    var fruit1 = "apple"; // Function scope
    const fruit2 = "banana"; // Block scope
    let fruit3 = "strawberry"; // Block scope
  }
  console.log(fruit1); // Accessible because `var` is function-scoped.
  console.log(fruit2); // Error: fruit2 is block-scoped, not accessible outside the `if` block.
  console.log(fruit3); // Error: fruit3 is block-scoped, not accessible outside the `if` block.
}

foo();

for (var i = 0; i < 10; i++) {
  // block scope for the for statement
}
console.log(i); // => 10 (why oh why)

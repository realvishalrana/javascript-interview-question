let Person = {
  name: "John Doe",
  regularFunction: function () {
    console.log("Regular Function: ", this.name);
  },
  arrowFunction: () => {
    console.log("Arrow Function: ", this.name);
  },
};

Person.arrowFunction(); // Output: Arrow Function: undefined
Person.regularFunction(); // Output: Regular Function: John Doe

/* whenever function called independently take thier own context 
this depends on how the function is called (object method call, global call, or bound explicitly).
*/

/* Arrow functions do not have their own this context and are lexically scoped. 
In an arrow function, this refers to the this value of the surrounding regular function or enclosing scope. */

// Example with regular function
const regularFunctionExample = {
  name: "Regular Function",
  logThis: function () {
    console.log(this.name); // Refers to the object
  },
};

regularFunctionExample.logThis(); // Output: "Regular Function"

// Example with arrow function
const arrowFunctionExample = {
  name: "Arrow Function",
  logThis: function () {
    const arrowFunc = () => {
      console.log(this.name); // Refers to the enclosing 'this' (object's context)
    };
    arrowFunc();
  },
};

arrowFunctionExample.logThis(); // Output: "Arrow Function"

// Difference in behavior
function RegularFunction() {
  this.name = "Outer Scope";
  const arrowFunc = () => {
    console.log(this.name); // Inherits 'this' from the function scope
  };

  function regularFunc() {
    console.log(this.name); // 'this' depends on the calling context
  }

  arrowFunc(); // Output: "Outer Scope"
  regularFunc(); // Output: undefined (in strict mode) or the global object in non-strict mode
}

const instance = new RegularFunction();

const obj = {
  name: "Arrow Example",
  arrowFunc: () => {
    console.log(this.name); // `this` is inherited from the outer scope (global or undefined)
  },
  regularFunc: function () {
    console.log(this.name); // `this` depends on the calling context
  },
  a: function () {
    const b = () => {
      console.log(this.name);
    };
    b();
  },
};

obj.arrowFunc(); // Output: undefined (or global object's `name` if exists)
obj.regularFunc(); // Output: "Arrow Example"
obj.a(); // Output: "Arrow Example"

function outerFunction() {
  this.name = "Outer Scope";

  const arrowFunc = () => {
    console.log(this.name); // Inherits `this` from `outerFunction`
  };

  function regularFunc() {
    console.log(this.name); // `this` depends on the call site
  }

  regularFunc(); // Output: undefined (in strict mode) or the global object in non-strict mode
  arrowFunc(); // Output: "Outer Scope"
}

outerFunction();

function outerFunction() {
  this.name = "Outer Scope";

  //   function regularFunc() {
  //     const arrowFunc = () => {
  //       console.log(this.name); // Inherits `this` from `outerFunction`
  //     };
  //     arrowFunc();
  //   }

  //   regularFunc(); // Output: undefined (in strict mode) or the global object in non-strict mode

  //   const self = this; // Save the context of `outerFunction`

  //   function regularFunc() {
  //     console.log(self.name); // Use `self` to refer to the context
  //   }

  function regularFunc() {
    console.log(this.name); // `this` refers to the bound context
  }

  regularFunc.bind(this)();

  //   function regularFunc() {
  //     console.log(this.name); // `this` refers to the passed context
  //   }

  //   regularFunc.call(this); // Explicitly set `this` to the outerFunction context
}

outerFunction();

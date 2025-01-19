/*
call apply bind is used for define context of this

call apply and bind is explicit binding
*/

const obj = {
  fName: "te",
  lName: "rad",
};

function getName(message, message2) {
  console.log(this.fName + " " + this.lName + " " + message + " " + message2);
}

// const ans = getName.call(obj, "Hello");
// const ans1 = getName.apply(obj, ["Hello"]);
// console.log(ans);
// console.log(ans1);

const bindName = getName.bind(obj);
bindName("Hello");

/* polyfill of bind */

Function.prototype.MyBind = function (context) {
  const fn = this;
  return function (args) {
    fn.apply(context, args);
  };
};

const bindName2 = getName.MyBind(obj);
bindName2("Hello");

// Function.prototype.MyBind = function (context, ...args1) {
//   const fn = this;
//   return function (...args) {
//     fn.apply(context, [...args, ...args1]);
//   };
// };

// const bindName1 = getName.MyBind(obj, "dddddddddd");
// bindName1("Hello");

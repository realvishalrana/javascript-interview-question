/* normal copy */
const obj1 = {
  name: "abc",
};

const obj2 = obj1;

obj2.name = "xyz";

console.log(obj1);
console.log(obj2);

// shallow copy
/* in shallow copy only work on first level , it will not work on nested level */

const obj3 = {
  name: "abc",
  address: {
    city: "surat",
    street: "Linkin road",
  },
};

const obj4 = { ...obj3 };
const obj5 = Object.assign({}, obj3);

obj4.name = "xyz";
obj4.address.city = "mumbai";

console.log(obj4); // { name: 'xyz', address: { city: 'mumbai',street:"Linkin road"} }
console.log(obj3); // { name: 'xyz', address: { city: 'mumbai',street:"Linkin road" } }

// deepCopy

/* 
 below solution is not good for deep copy because it will not work on function and it will not work on circular reference
*/

const obj6 = {
  name: "abc",
  address: {
    city: "surat",
    street: "Linkin road",
  },
  address1: function () {
    console.log("address1");
  },
};

const obj7 = JSON.parse(JSON.stringify(obj6));

obj7.address.city = "aaa";

console.log(obj7); // { name: 'abc', address: { city: 'aaa', street: 'Linkin road' } }
console.log(obj6); // { name: 'abc', address: { city: 'surat', street: 'Linkin road' } }
console.log(obj6); // { name: 'abc', address: { city: 'surat', street: 'Linkin road' } } // deep copy will not change the original object

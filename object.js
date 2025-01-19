/*
An object can inherit its behavior or (methods) from another object
 by referencing its prototype object, true or false? Explain with examplesexample.
*/



class MyFamily {
    constructor(name, age) {
        this.name = name;
        this.age = age;
    }

    getName() {
        return this.name;
    }

    getAge() {
        return this.age;
    }
}

class MyFamily1 extends MyFamily {
    constructor(name, age) {
        super(name, age);
    }
}

const familyMember = new MyFamily1('John', 30);

console.log(familyMember.getName()); // Output: John
console.log(familyMember.getAge());  // Output: 30

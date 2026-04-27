'use strict';
// JavaScript is prototype-based, not class-based.ES6 classes are not real classes like Java or C++. They are syntactic sugar over constructor functions and prototypes.
// Behind the scenes, JavaScript still uses prototype-based inheritance.
// PROTOTYPES & Protoype delegation: JavaScript is prototype-based, not class-based (classes came later as syntax sugar). Every JavaScript object has a hidden property. Each object in JS connects to Protype object. A prototype is simply another object from which the current object can inherit properties and methods.Everything in JS uses prototypes
// There are 3 ways to implement OOPS in JS: Constructor Functioning, ES6 and Object.create
// Constructor functions and classes create objects using new, while Object.create() directly sets the prototype.
// Object.create() gives the most direct control over the prototype chain because we manually choose which object should become the prototype.
console.log(
  '-----------------------------Constructor Functioning--------------------------------',
);
// A constructor function is a regular function used to create multiple objects with the same structure.
// We use it to avoid duplicating object creation logic and to follow OOP principles like reuse and inheritance.
// When a constructor function is called using the new keyword, JavaScript automatically creates a new object, binds it to this, links it to the function’s prototype, and returns the object.

//1. Constructor Functioning: A constructor function does NOT explicitly return an object. Instead, when we use new, JavaScript automatically creates and returns the object.. use new and constructor
// STEPS:
// a. New object {} is created
// b. function is called , this = {}
// c. {} object linked to prototype. The new object is linked to (__proto__ property) to constructor fucntion's prototype property. ie __proto__ (awlays points to an object's prototype); of Person.prototype
// d. function automatically returns this empty {}

// EXAMPLE 1
const Human = function () {
  console.log(this);
};
const jonas = new Human();
console.log(jonas instanceof Human);
// output Person{}

// EXAMPLE 2
const Person = function (firstName, birthYear) {
  // instance properties
  this.firstName = firstName;
  this.birthYear = birthYear;

  // Never create method like this in object bcz if same method called n times, then it affects perfromance
  //   this.calAge = function(){
  //     console.log(2037 - this.birthYear);
  //   }
};
const riya = new Person('Riya', 2000); //instance(means object w data) of the class we can say
console.log(riya);
console.log(riya instanceof Person);

console.log(
  '-----------------------------Prototypes--------------------------------',
);
// Each function in JS has a property called PROTOTYPE, includes constructor functions, and Every object created by constructor function has access to its medthod and properties that we define on the constructor prototype property.
console.log(Person.prototype);

// We add methods to the constructor’s prototype so that all objects share a single copy of the method.
// If we define methods inside the constructor, every object gets its own copy, which wastes memory.
// Using the prototype improves performance and enables inheritance.
// Every object created by constructor function has access to its medthod and properties that we define on the constructor prototype property. Manually set methods on contrustor function's prototype property.
Person.prototype.calcAge = function () {
  console.log(2037 - this.birthYear);
};
riya.calcAge(); //jonas object is object of Person constructor function thats why its able to access method defined in protoype due to prototype inheritance

// also we can define properties in prototype of Person, so we can access it through our object. It is not object's own property but prototype property which every object of that constructor function can access
Person.prototype.species = 'Homo Sapiens';
console.log(riya.species);

console.log(riya.__proto__); //{species: 'Homo Sapiens', calcAge: ƒ} prototype of riya object
console.log(riya.__proto__ === Person.prototype);
console.log(Person.prototype.isPrototypeOf(riya));
console.log(Person.prototype.isPrototypeOf(jonas));

console.log(riya.hasOwnProperty('firstName'));
console.log(riya.hasOwnProperty('species'));

console.log('Prototypal Inheritance and The Prototype Chain');

console.log(
  '-----------------------------Prototypal Inheritance on Built-In Objects (Arrays) --------------------------------',
);

console.log(riya.__proto__);
// Object.prototype (top of prototype chain)
console.log(riya.__proto__.__proto__); //contains all the built in func of Object Prototype
console.log(riya.__proto__.__proto__.__proto__); //above Object prototype is top of the scope chain, the prototype is null
console.log(Person.prototype.constructor); //Person.prototype constructor property points to itsefl

const arr = [3, 6, 6, 5, 6, 9, 9]; //new Array === []
console.log(arr.__proto__); //contains all the method of the Array.prototype
console.log(arr.__proto__ === Array.prototype);
console.log(arr.__proto__.__proto__);

Array.prototype.uniqueElements = function () {
  return [...new Set(this)];
};
console.log(arr.uniqueElements());

// Person.prototype is a property of the constructor function.
// It is the object that will be used as the prototype for all objects created using that constructor.

// obj.__proto__ is a property of the object instance.
// It points to the prototype from which the object inherits properties.

console.log(
  '-------------------------------------------ES6 classes--------------------------------------------------',
);

// class Expression
// const PersonCl = class{}

// class declaration
class PersonCl {
  constructor(name, year) {
    this.name = name;
    this.year = year;
  }

  // Methods will be added to .prototype property
  // all the methods we write outside the constructor will be at prototype of an Object, not on object itself
  calAge() {
    console.log(2037 - this.year);
  }

  // greet(){
  //   console.log(`Hey ${this.name}`);
  // }

  static vlogger() {
    console.log('Vlogging done');
  }
}

const jessica = new PersonCl('Riya', 2000);
console.log(jessica);
jessica.calAge();
console.log(jessica.__proto__ == PersonCl.prototype);

PersonCl.prototype.greet = function () {
  console.log(`Hey ${this.name}`);
};

jessica.greet();

// 1. Classes are not hoisted
// 2. classes are also first class citizens like function. we can pass and return them from functions. classes are just special kind of functions behind the scene.
// 3. classses are executed in strict mode

console.log(
  '-------------------------------Setters and Getters------------------------------------',
);
// Every object in JS has getter and setter properties. These are special accessor properties.

console.log('--------------------STATIC METHODS------------------------');
// Static methods are methods that belong to the constructor/ES6class itself, not to the objects (instances).They are called without creating an object.
// Instance methods → go on Constructor.prototype
// Static methods → go directly on Constructor

console.log('----------STATIC METHODS USING CONSTRUCTOR FUNCTIONS----------');

// static method
Person.vlog = function () {
  console.log('Vlogging done');
};
Person.vlog();

console.log(
  '----------calling STATIC METHODS USING CLASSES, go to class----------',
);

PersonCl.vlogger();

console.log(
  '-------------------------Object.create--------------------------------------',
);
// Object.create create new object and protoype of that object will be that object we passed in.
// Object.create() creates a new object and sets its prototype to the object we provide.
// Object.create() creates a new object and directly sets its prototype.
// We manually set the prototype

const PersonProto = {
  calculateAge() {
    console.log(2037 - this.bYear);
  },

  init(fullName, bYear) {
    this.fullName = fullName;
    this.bYear = bYear;
  },
};
const stefan = Object.create(PersonProto); //PersonProto is a prototype of object stefan
console.log(stefan);
stefan.fullName = 'Elena'; //set properties
stefan.bYear = 1864;
stefan.calculateAge();
console.log(stefan.__proto__ == PersonProto);

const damon = Object.create(PersonProto);
damon.init('Damon', 1865); //set properties in fancy way
damon.calculateAge();

// we learnt prototype inheritance w these threee

console.log(
  '----------------------------------REAL INHERITANCE: Inheritance Between "Classes"------------------------------------------------------',
);
console.log(
  '-------------------------------Constructor Functions-------------------------------',
);

// parent
const Parent = function (firstName, birthYear) {
  this.firstName = firstName;
  this.birthYear = birthYear;
};
Parent.prototype.ageCal = function () {
  console.log(2037 - this.birthYear);
};

// children
const Child = function (firstName, birthYear, course) {
  Parent.call(this, firstName, birthYear); //inheritance
  this.course = course;
};

Child.prototype = Object.create(Parent.prototype); //manually linking prototyye, Parent.prototype of Child.prototype
Child.prototype.introduce = function () {
  console.log(`My name is ${this.firstName} and I study ${this.course}`);
};

const elena = new Child('Elena', 1990, 'Computer Science');
elena.introduce();
elena.ageCal(); //can access parents method through prototpye , child has paretn protoype

console.log(elena.__proto__);
console.log(elena.__proto__.__proto__);
console.log(elena instanceof Child);
console.log(elena instanceof Parent);
console.log(elena instanceof Object);

console.log(
  '---------------------------------------Inheritance Between "Classes": ES6 Classes--------------------------------------------',
);
// using parent class of ES6 PersonCl class
// we dont need to wrtie the constructor when we dont have any new property in child class, if we have then write only

// class StudentCl extends PersonCl {
//   introduce() {
//     console.log(`Hi! I am ${this.name}`);
//   }
// }
// const mike = new StudentCl('Mike', 2024);
// mike.introduce();

// we have new param course

class StudentCl extends PersonCl {
  constructor(name, year, course) {
    // Always needs to happen first, it assign constructor of parent class then this will use
    super(name, year);
    this.course = course;
  }
  introduce() {
    console.log(
      `Hi! I am ${this.name},year: ${this.year} course: ${this.course}  `,
    );
  }

  //method override- always child class will be picked first bcz of prototype first avaialblity of this
  calAge() {
    console.log(`Child calAge: ${2037} - ${this.year}}`);
  }
}

const mike = new StudentCl('Mike', 2024, 'CSE');
mike.introduce();
mike.calAge();

console.log(
  '-------------------------------------Inheritance Between "Classes": Object.create---------------------------------------------',
);

const ParentRiyaProto = {
  calculateAge() {
    console.log(2037 - this.bYear);
  },

  init(fullName, bYear) {
    this.fullName = fullName;
    this.bYear = bYear;
  },
};
//ParentRiyaProto <- RoyceProto <- bruno
const RoyceProto = Object.create(ParentRiyaProto);
RoyceProto.init = function (fullName, bYear, course) {
  ParentRiyaProto.init.call(this, fullName, bYear);
  this.course = course;
};
const bruno = Object.create(RoyceProto);
bruno.init('Bruno', 2, 'DOG COURSE');
console.log(bruno);

console.log(
  '------------------------------------Encapsulation: Private Class Fields and Methods------------------------------------------------',
);

class Accounts {
  locale = navigator.language;
  bank = 'bankist';
  #movements = []; //private property
  #pin;

  constructor(owner, curreny, pin) {
    this.owner = owner;
    this.curreny = curreny;
    this.#pin = pin;
    // this.movements = [];
  }

  deposit(val) {
    this.#movements.push(val);
    return this;
  }

  balance() {
    console.log(this.curreny);
    return this;
  }

  // private method
  #withdraw(val) {
    this.#movements.push(-val);
    // not chainable bcz private so nor return, can't call other methods on this like piublic
  }

  newAcct() {
    this.#withdraw(-200);
  }
}

const obj = new Accounts('rr', 'rupee', 176402);
console.log(obj.deposit());
console.log(obj.deposit(300).balance()); //Chaining Methods

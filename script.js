// practice problems for advanced JavaScript concepts
// foundation questions
// 1. create a user object that stores name, email and has a login method that logs "User logged in"
let user1 = {
  name: "Kshitiz",
  email: "test@test.com",
  login: function () {
    console.log("user logged in");
  },
};

user1.login();

// 2. Imagine you have 5 users
// first think how you would manage them without using class.
// then create a User class and create 5 user objects using that class.
// without using class
let user01 = {
  name: "User1",
  email: "user1@test.com",
  login: function () {
    console.log("user1 logged in");
  },
};
let user02 = {
  name: "User2",
  email: "user2@test.com",
  login: function () {
    console.log("user2 logged in");
  },
};
// ... similarly create user03, user04, user05

// using class
class User {
  constructor(name, email) {
    this.name = name;
    this.email = email;
  }
  loggedIn() {
    console.log(this.name + " logged in");
  }
}
let user001 = new User("user001", "user001@test.com");
let user002 = new User("user002", "user002@test.com");
let user003 = new User("user003", "user003@test.com");
// ... similarly create user004, user005
user001.loggedIn();
user002.loggedIn();
user003.loggedIn();

// 3. create a product object that stores name and price and has a method which returns final price after discount
let product = {
  name: "toy",
  price: 1000,
  finalPrice: function (discount) {
    return this.price - (this.price * discount) / 100;
  },
};
console.log(product.finalPrice(20)); // 800

// Section 2: classes and objects
// 4.create a car class with prop like brand,top speed and a method to get car details
class Car {
  constructor(brand, speed) {
    this.brand = brand;
    this.speed = speed;
  }
  drive() {
    console.log(
      `The car ${this.brand} is driving at the speed of ${this.speed} km/h`,
    );
  }
}
let car1 = new Car("BMW", 200);
let car2 = new Car("Audi", 220);
car1.drive();
car2.drive();

// Section3 : Constructors and this keyword
// 5.Create a student class whose constructor accepts name,roll no and has a method to get student details.
class Student {
  constructor(name, rollNo) {
    this.name = name;
    this.rollNo = rollNo;
  }
  getDetails() {
    console.log(`Student Name: ${this.name}, Roll No: ${this.rollNo}`);
  }
}
let student1 = new Student("Kshitiz", 101);
let student2 = new Student("Sanu", 102);
student1.getDetails();
student2.getDetails();

// 6. create an object and use normal method and arrow method
let obj1 = {
  sayName: function () {
    console.log("Normal Method:", this);
  },
  sayArrowName: () => {
    console.log("Arrow Method:", this);
  },
};
obj1.sayName(); // this refers to obj1
obj1.sayArrowName(); // this refers to global object (window in browsers)

// Section 4: Constructor functions and prototypes
// 7. create a user constructor function(don't use class syntax)
// bina class k bhi constructor function bana skte h
function userConstructor(name, email) {
  this.name = name;
  this.email = email;
  // this.login = function(){
  //   console.log("User logged in from constructor function");
  // }
}
userConstructor.prototype.login = function () {
  console.log("User logged in from constructor function");
};
let userA = new userConstructor("Chinu", "test@abc.com");
console.log(userA.name); // Chinu
userA.login(); // User logged in from constructor function

// 8. create 2 users and compare login methods with equality operator
let userB = new userConstructor("Mintu", "meow@abc.com");
userA.login === userB.login; // true, because both share the same prototype method
// but if login method was defined inside constructor function, it would be false

// Section 5 : call,apply and bind
// 9. create a function that prints full name and use call
function abcd() {
  console.log(this.name);
}

let obj = {
  name: "Chinu",
};

abcd(); // blank
abcd.call(obj); // Chinu

// using apply
function efgh(e, f, g, h) {
  console.log(this.name);
  console.log(e, f, g, h);
}
let obj2 = {
  name: "Mintu",
};
efgh.apply(obj2, [1, 2, 3, 4]); // Mintu

// using bind
let bind_fun = abcd.bind(obj);
bind_fun(); // Chinu

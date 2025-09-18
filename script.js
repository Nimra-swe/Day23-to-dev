const pers= {
  firstName: "Nimra",
  lastName : "Sattar",
  id       : 55,
  fullName : function() {
    return this.firstName + " " + this.lastName;
  }
};
document.getElementById("demo").innerHTML = pers.fullName();
/////////////////////////////////////////////////////////////
const prson = {
    name:"Nimra",
    age:22,
    city:"Karachi"
};
let text = prson.name + ", " + prson.age + ", " + prson.city;
document.getElementById("demo").innerHTML = text;
/////////////////////////////////////////////////////////////
// =========================
// 1. Object Literal
// =========================
const person = {
  name: "Ali",
  age: 25,
  city: "Lahore"
};
console.log("Person Object:", person);
console.log("Name:", person.name);
console.log("Age:", person["age"]); // another way to access

// =========================
// 2. Adding & Updating Properties
// =========================
person.country = "Pakistan"; // adding
person.age = 26;             // updating
console.log("Updated Person:", person);

// =========================
// 3. Constructor Function
// =========================
function Car(brand, model, year) {
  this.brand = brand;
  this.model = model;
  this.year = year;
}

const car1 = new Car("Toyota", "Corolla", 2020);
const car2 = new Car("Honda", "Civic", 2022);

console.log("Car 1:", car1);
console.log("Car 2:", car2);

// =========================
// 4. Nested Objects
// =========================
const student = {
  name: "Nimra",
  marks: {
    math: 85,
    english: 90,
    science: 88
  }
};
console.log("Student Name:", student.name);
console.log("Math Marks:", student.marks.math);

// =========================
// 5. Array of Objects
// =========================
const users = [
  { id: 1, username: "user1", isActive: true },
  { id: 2, username: "user2", isActive: false },
  { id: 3, username: "user3", isActive: true }
];

users.forEach(user => {
  console.log(`ID: ${user.id}, Username: ${user.username}, Active: ${user.isActive}`);
});

// =========================
// 6. for...in Loop
// =========================
const book = {
  title: "JavaScript Basics",
  author: "John Doe",
  year: 2021
};

for (let key in book) {
  console.log(`${key}: ${book[key]}`);
}

// =========================
// 7. Object Methods
// =========================
const calculator = {
  add: function(a, b) {
    return a + b;
  },
  subtract(a, b) {
    return a - b;
  }
};

console.log("Add:", calculator.add(10, 5));
console.log("Subtract:", calculator.subtract(10, 5));

// =========================
// 8. Object.keys(), Object.values(), Object.entries()
// =========================
console.log("Book Keys:", Object.keys(book));
console.log("Book Values:", Object.values(book));
console.log("Book Entries:", Object.entries(book));

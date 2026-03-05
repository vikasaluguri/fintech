//Datatypes
//primitive datatypes
let a = 30; // Number
let name = "John"; // String
let flag = true; // Boolean
let prompted= undefined; // Undefined
let section = null; // Null
let num= 123456789012345678901234567890 // BigInt
//non-primitive datatypes
const student={
    name:"Alice",
    age:20,
}
console.log(student) // Accessing object property
const s1=student
console.log(s1)
student.age=21
console.log(s1) // s1 also reflects the change because it references the same object in memory
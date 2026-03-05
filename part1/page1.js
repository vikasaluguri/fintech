//let, var, const
let a=10
console.log(a)
a=11
console.log(a)
var b= 20
console.log(b)
b=21
console.log(b)
const c=30
console.log(c)
//c=31 not possible to change the value of const
//console.log(c)

//let a=20 //let,const wont allow to re declare the variable

//hoisting
var d
console.log(d) //undefined
d=40
console.log(d)

console.log(e) //ReferenceError: e is not defined
let e=50

let f
console.log(f) //undefined
f=60
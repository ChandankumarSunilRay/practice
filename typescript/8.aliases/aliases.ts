// aliases -- predefined types
// let username: string = "Chandan"

type Username = string;

let myname: Username = "Chandankumar"
console.log(myname);

// we don't have to swrite string again and again
// use it in fn obj
// let user:{
//   username:string,
//   age:number
// }

type User = {
  username: string,
  age: number
}

let user1: User = {
  username: "Chandankumar",
  age: 27
}
let user2: User = {
  username: "ChandankumarRay",
  age: 22
}
let user3: User = {
  username: "Chandankumar Sunil Ray",
  age: 21
}

// use it in fn
type addfunction = (
  a: number,
  b: number
) => number;

let add: addfunction = (x, y) => {
  return x + y
}

console.log(add(10, 33));

// combine with union and intersection
// union
type ID = string | number;
let userId: ID = 101;
userId = "Chandankumar"

// intersection
type Person = {
  username: string,

}
type Emp = {
  salary: number,


}

type Staff = Person & Emp
let worker: Staff = {
  username: "Chandankumar",
  salary: 3333
}


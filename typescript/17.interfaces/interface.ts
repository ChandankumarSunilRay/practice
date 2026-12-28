// obj structure define by interface
interface Employee {
  readonly id: number,
  userName: string,
  salary?: number // optional
}

let Employee: Employee = {
  id: 123,
  userName: "chan",
  salary: 30000
}

// interface usually work with object and type can be with union parameters etc
// type more flexible
// api user profile

// interface with fn [fn interface]
interface MultiplyFun {
  (x: number, y: number): number

}
let multiple: MultiplyFun = (a, b) => {
  return a * b
}
console.log(multiple(5, 4))


// resuable fun contracts with interface
interface Calculator { (a: number, b: number): number }

let add: Calculator = (x, y) => x + y
let sub: Calculator = (x, y) => x - y
let mult: Calculator = (x, y) => x * y
let div: Calculator = (x, y) => x / y

// login vlidation api call payment fn write once use many times




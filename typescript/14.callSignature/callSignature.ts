// callSignature:
// type FunctionName={
//   (
//     parameter:type
//   ):Return Type;
// }

type Multiply = {
  (
    x: number,
    y: number
  ): number;
}

let MultiplyNumber: Multiply = (a, b) => {
  return a * b;
}
console.log(MultiplyNumber(10, 22));


// working with interface
interface LoginFunction {
  (
    email: string,
    password: string
  ): boolean
}

let login: LoginFunction = (email, password) => {
  return true
}
console.log(login("chan@gmail.com", "1234"));


// fn type and call signature
// fn type means give type to fn
// fn type is simple

// call signature
// inside object or inside interface - give type
// big projects need call signatures

// api call event hand auth

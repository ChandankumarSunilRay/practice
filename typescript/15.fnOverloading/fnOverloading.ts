// one function can work with different logic
// function addd(
//   a:number,
//   b:number
// ):number;

// function addd(
//   a:string,
//   b:string
// ):string

function add(a: any, b: any) {
  return a + b
}
console.log(add(20, 30));
console.log(add("Hello", "chan"));


// multiple fn signature (overloading signature)
// function show(
//   value : string
// ):void

// function show(
//   value:number
// ):void

// function show(value: any) {
//   console.log(value);

// }

// -- user search fn
function search(value: any): string {
  if (typeof value === "number") {
    return `search by id : ${value}`
  } else {
    return `search by name : ${value}`

  }
}

console.log(search(101));
console.log(search("Chan"));

// fn overloading and union
// fn overloading means multiple signature and union means single signature
// fn overloading means better control union is siplest version
// fn overloading different return type is possible union have limited
// fn overloading more reliable union type has less type


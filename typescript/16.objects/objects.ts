// objects - multiple related values stored in 1 place. [key:value]
// define obj type
let user: {
  userName: string,
  age?: number,  // age is optional here
  readonly married: boolean
}
user = {
  userName: "chan",
  age: 23,
  married: false,

}
console.log(user.userName);
console.log(user.age);
console.log(user.married);

// nested obj
let products = {
  productName: " laptop",
  price: 333,
  address: {
    city: "Delhi",
    pincode: 33333
  }
}

console.log(products.address.pincode)




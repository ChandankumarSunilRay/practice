// never - value doesn't exist we will not get anything in return it will stop execution
function throwError(message: string): never {
  throw new Error(message)
}

throwError("404 Error")

function infinityLoop(): never {
  while (true) {
    console.log("Running...");


  }
}

infinityLoop()

// void -- it will not return anything .
function greet(): void {
  console.log("Hello")

}
const result = greet()
console.log(result);

// never - use when there is some infinity scenerio
// -- no value no undefined

// void -- no return only undefined

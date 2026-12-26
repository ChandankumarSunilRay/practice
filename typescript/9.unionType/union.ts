// union types with fn and parameters
// type narrowing with union types

// both are allowed
let id: string | number;
id = 101
id = "chan"

// union with fn and parameter
function printId(id: string | number) {
  console.log(id);
}
printId(101)

// type narrowing
function printData(data:string|number){
  // console.log(data.toUppercase());    // it throws error bcz number can't be converted to uppercase so we take if else called type narawing
  if(typeof data === "string"){
    console.log(data.toUpperCase());


  }else{
    console.log(data);


  }
}


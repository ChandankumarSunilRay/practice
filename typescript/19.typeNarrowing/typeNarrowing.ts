// typeNarrowing
function printVal(value: string | number) {
  if (typeof value === "string") {
    console.log(value.toUpperCase())
  } else {
    console.log(value.toFixed(2))
  }
}

printVal("hello");
printVal(123);

// check type conditionally and use as per need


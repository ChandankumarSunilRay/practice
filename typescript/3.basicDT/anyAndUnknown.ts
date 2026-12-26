// Any Type - can keep any type here
let data: any = "chandan"
console.log(data);
data = 122
data = true

// unknown type (safest version of any) first it checks ether the value is what we aspect if yes you can run it.
let value : unknown = "typescript"

if(typeof value === "string"){
  console.log(value.toUpperCase())

}


// avoid any if possible
// used unknown instead of any


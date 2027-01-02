// re usable components
// if we don't have generics
function printString(value: string) {
  return value
}
function printNumber(value: number) {
  return value
}
//generics example
function printValue<T>(value: T): T {
  return value
}

// more optimize way
function getData<T>(data: T): T {
  return data
}
let username = getData<string>("chandan")
let age = getData<number>(30)

console.log(username);
console.log(age);

// another example
function getFirstElement<T>(arr: T[]): T {
  return arr[0]

}
console.log(getFirstElement(["React", "Angular", "NextJS"]));

// generic interface -- interfaces can also be used in generics
interface ApiResponse<T> {
  success: boolean,
  data: T;
}
const responce1: ApiResponse<string> = {
  success: true,
  data: "User Found"
}
const responce2: ApiResponse<{ name: string; age: number }> = {
  success: true,
  data: {
    name: "chandan",
    age: 30
  }
}
console.log(responce2);

// generic constants -- restrictions on generic types
function getLength<T extends { length: number }>(item: T) {
  return item.length
}
console.log(getLength([1, 2, 3]));  // can't write true here

// constants with interface
interface HasId {
  id: number
}
function printId<T extends HasId>(obj: T) {
  console.log(obj.id);
}

printId({
  id: 101,
  name: "Chandan"
})


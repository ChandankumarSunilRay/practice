type CheckString<T> = T extends string ? "yes" : "no"
type Result1 = CheckString<String>
type Result2 = CheckString<number>
const result: Result1 = "no"
console.log(result);


// let's check users role:
type IsAdmin<T> = T extends "admin" ? true : false

type User1 = IsAdmin<"admin">
// true or false



// let's learn through interfaces
interface Admin {
  permission: string[]
}
interface Emp {
  department: string
}
type UserType<T> = T extends Admin ? "Admin User" : "Emp User"

// infer keyword extract return type
function getUser() {
  return {
    name: "mohit",
    age: 32

  }
}

type GetUserType<T> = T extends (...args: any[]) => infer R ? R : never

type User = GetUserType<typeof getUser>;


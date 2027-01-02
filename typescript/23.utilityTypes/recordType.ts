// record type -
// record<keys, valueType>
// type UserRole = {
//   admin: string;
//   user: string;
//   guest: string
// }

// using record: clean syntax
type UserRole = Record<"admin" | "user" | "guest", string>;

const roles: UserRole = {
  admin: "Full access",
  user: "Limited access only",
  guest: "Read only"
}
console.log(roles);

type StudentMarks = Record<string, number>;
const marks: StudentMarks = {
  chandan: 33,
  rahul: 60,
  amit: 30
}

type user = {
  name: string;
  age: number
}
type Users = Record<string, user>;
const user: Users = {
  user1: {
    name: "Chandan",
    age: 20
  }
}

// in record we write less code
// record is more flexible
// easy to scale


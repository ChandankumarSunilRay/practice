type User = {
  id: number,
  name: string,
  email: string,
  age: number
}

// partial type
type UpdatedUser = Partial<User>

const user: UpdatedUser = {
  name: "chandan"

}
console.log(user)

// pick type -- selected type choose
type UserBasicInfo = Pick<User, "name" | "email">;
const UserBasicInfo = {
  name:"Chandankumar",
  email:"test@gmail.com"
}
console.log(user)

// omit - remove selected property
type PublicUser = Omit<User,"age">;
const userr:PublicUser={
  id:1,
  name:"chandan",
  email:"test@gmail.com"
}


// record type - one obj key predefined and value same -- something like this

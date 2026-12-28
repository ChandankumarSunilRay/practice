type User = {
  username: string,
  age: number
}
let user1: User = {
  username: "chan",
  age: 33
}
let user2: User = {
  username: "chan",
  age: 33
}
console.log(user1.username); // we can use like this
// types can be used with union too
type ID = string | number

// interface
// mostly used to give structure to fn and obj
interface Productt {
  tittle: string,
  price: number
}
let laptop: Productt = {
  tittle: "hary",
  price: 22
}

// difference is it's keyword
// type  is mostly flexible

// type can br used
type Admin = User&{
  role:string
}

type add =(
  a:number,
  b:number
)=> number


// type is flexible
// interface can use extends
interface Userrr{
  userName:string

}
interface Adminn extends Userrr{
  role:string
}


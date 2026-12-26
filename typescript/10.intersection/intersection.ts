// combine multiple types with &
type Persons ={
  username:string,
}

type Emps={
  salary:number
}
type staff = Persons & Emps
// ---------------------------
type Users={
  username:string
}
type Admin = {
  permission:string[]

}
type AdminUser = Users & Admin
// ------------------------------

let admin: AdminUser = {
  username:"Chandankumar",
  permission:["read","write"]
  // both parameters should be given
}

console.log(admin);


// interface same as intersection

// index signature:
// api res
// dynamic res
// translation
// dictionary

// syntax
interface UserRoles {
  [key: string]: string

}

// real use
interface Languages{
  [key:string]:string
}
let languages:Languages={
  en:"English",
  hi:"Hindi",
  fr:"French"
}
console.log(languages.en); // use like this

// use with no signature
interface Scores{
[index:number]:string
}

let studentScore:Scores={
  1:"A",
  2:"B"
}

// signatures are mostly used with interfaces

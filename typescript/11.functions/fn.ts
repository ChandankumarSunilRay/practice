// reusable block of code.
function greet(a: string): string {
  console.log("Hellow world" + a);
  return a
}
greet("chan")

// optional ? : -> depends on you if you want paas the value or not
function greetUser(username?: string) {
  console.log(username);

}
greetUser("chandan")
greetUser()


// optional parameter -> aspects a given type but if didn't get is runs
// default parameter has a default string like username ? : string= string

// arrow fn:
const addNumber = (a: number, b: number): number => {
  return a+b

}


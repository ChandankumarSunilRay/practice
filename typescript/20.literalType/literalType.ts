// one veriable can only hold a specific type value
let role: "admin"
role = "admin"
console.log(role);

// here role type is admin not string.

type UserRole = "admin" | "user" | "guest";
let uRole: UserRole = "admin"
console.log(uRole);

// use no in literal type
type DiceValue =
  | 1
  | 2
  | 3
  | 4
  | 5
  | 6
let dice: DiceValue = 4
console.log(dice);

// use boolean literal type
let isVeryfied: true;
isVeryfied = true
console.log(isVeryfied);




// symbol datatype
// create unique datatype

let id1 = Symbol("id");
let id2 = Symbol("id");

let user={
  [id1]:1,
  [id2]:2,

}

// in typescript
// symbol and string keys
let token : symbol = Symbol("token")

// unique object key without conflecting key
// can't be changed
// keep primitive values

// no automatic converstion
// can be done by
console.log(Symbol("id").toString());



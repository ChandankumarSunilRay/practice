// map filter reduce
// map -    transfirom
// filter - filter
// reduce - summerize


//map- original array stays same new array created with performed intention
let number: number[] = [1, 2, 3, 4]
let double = number.map(num => num * 2)
console.log(double);

// filter - with a condition
let numberr: number[] = [1, 2, 3, 4, 5]
let filtered = number.filter(num => num > 20)
console.log(filtered);

// reduce - multiple value to single value
let price = [100, 200, 300]
let total = price.reduce(
  (sum, price) => sum + price, 0
)
console.log(total);




// rest -- collect values
// spread -- expend values

// rest
function addNumber(...num: number[]) {
  console.log(num);


}
addNumber(10, 20, 30, 40)

function total(...prices: number[]): number {
  return prices.reduce((sum, price) => sum + price), 0
}
console.log(total(100,200,300));
// we always put this at last.


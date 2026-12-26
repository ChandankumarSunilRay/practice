// login signup searchbox calculator
// typecasting - as HTMLInputElement
const inputField = document.getElementById("username") as HTMLInputElement


const button = document.getElementById("btn") as HTMLInputElement

button.addEventListener("click", () => {
  console.log(inputField.value);

})





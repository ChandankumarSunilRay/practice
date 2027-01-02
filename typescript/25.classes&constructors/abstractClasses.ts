// abstract classes
abstract class Animal{
  abstract makeSound(): void;

}

class Dog extends Animal{
  makeSound() {
    console.log("Woof Woof");

  }
}

const dog = new Dog()
dog.makeSound()


// abstract class with property
abstract class Emp{
  constructor(
    public name:string
  ){}
  abstract calCuSalary():number

}
class Dev extends Emp{
  calCuSalary(): number {
    return 40000;
  }
}

const dev = new Dev("chandan")
console.log(dev.calCuSalary())


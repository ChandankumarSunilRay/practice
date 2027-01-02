// access modifiers
// public
// private
// protected

// // public
class User{
  public name: string;   // public is default modifier
  constructor (name: string){
    this.name = name
  }
}

const user = new User("Chandan");
console.log(user.name);

// private -- can be accessed under a class
class BankAcc {
  private balance: number
  constructor(balance: number) {
    this.balance = balance
  }
  showBalance() {
    console.log(this.balance);
  }
}
const account = new BankAcc(5000);
account.showBalance()

// protected -- only class and it's members can access it
class Emp {
  protected salary: number;
  constructor(salary: number) {
    this.salary = salary
  }
}
class Developer extends Emp {
  showSalary() {
    console.log(this.salary)

  }
}
const dev = new Developer(50000)
dev.showSalary()


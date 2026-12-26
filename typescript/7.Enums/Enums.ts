// Enums
enum Direction{
  up="East",
  down="West",
  left="North",
  right="South"

}
console.log(Direction.up);

enum Statuscode{
  success=200,
  NotFound= 404,
  ServerError = 500
}

console.log(Statuscode.success);


// through fn
enum PaymentStatus{
  pending="PENDING",
  success="SUCCESS",
  failed = "FAILED"
}

function checkPayment(status:PaymentStatus){[
  console.log(status)

]}
checkPayment(PaymentStatus.failed)

// user role
// payment status

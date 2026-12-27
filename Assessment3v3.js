//v2 do not work with change
//create a port for input and output
const readline = require("readline");
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

//welcome message
console.log("Welcome to the Car Rental Service!"
);

//input questions for the user
rl.question("How many Small Cars?",(smallcars)=>{
  rl.question("How many Sedans?",(sedans)=>{
    rl.question("How many SUVs?",(suvs)=>{
      rl.question("How many Luxury Cars?",(luxurycars)=>{
        rl.question("How many Vans?",(vans)=>{
          rl.question("How many days will you rent the cars?",(days)=>{
            rl.question("Do you want GPS? (yes/no)",(gps)=>{
              rl.question("Do you want a Child Seat? (yes/no)",(childseat)=>{
                rl.question("Do you want Insurance? (yes/no)",(insurance)=>{

                  //calculate total cost
                  let vehicle = (smallcars * 45 + sedans * 60 + suvs * 85 + luxurycars * 120 + vans * 100) * days;
                  let add = gps * 10 + childseat * 8 + insurance * 15;
                  if (vehicle >= 300) {
                      discount = 30;
                  } else {
                      discount = 0;
                  }
                  let finalAmount = vehicle - discount + add;
                  console.log("Total: $" + finalAmount);
                  //while loop for payment input
                  let payment = 0;
                  function askPayment() {
                    payment = rl.question("Please enter payment amount: ", (payment) => {
                      let change = payment - finalAmount;
                      if (change < 0) {
                        console.log("Insufficient payment. Please enter a valid amount.");
                        askPayment(); // Ask for payment again
                      } else {
                        console.log("Change: $" + change);
                        rl.close(); // Close the readline interface after successful payment
                      }
                    })}
                  askPayment();
                    })})})})})})})})});

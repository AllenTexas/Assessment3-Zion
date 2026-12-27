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
rl.question("How many Small Cars?",(smallcars)=>{})
rl.question("How many Sedans?",(sedans)=>{})
rl.question("How many SUVs?",(suvs)=>{})
rl.question("How many Luxury Cars?",(luxurycars)=>{})
rl.question("How many Vans?",(vans)=>{})
rl.question("How many days do you want to rent?",(days)=>{})
rl.question("Do you want GPS Navigation? (1=Yes, 0=No)",(gps)=>{})
rl.question("Do you want Child Seat? (1=Yes, 0=No)",(childseat)=>{})
rl.question("Do you want Insurance? (1=Yes, 0=No)",(insurance)=>{})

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

while (payment < finalAmount) {
    payment = rl.question("Please enter payment amount: ", (payment) => {

    }  )
}

let change = payment - finalAmount;

console.log("Change: $" + change);

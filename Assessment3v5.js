//v4 do not display results of calculations
//create a port for input and output
const readline = require("readline");
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

//welcome message
console.log("Welcome to the Car Rental Service!");

//function to check if the input is valid
function checkInput(value, name, min, max) {//function to check if the input is valid
    let num = Number(value);//let string be a number
    let range;
    if (max === Infinity) {//determine whether max is Infinity
        if (min === 0) {//determine whether min is 0
            range = "0 or a positive integer";
        } else {
            range = "a positive integer";
        }
    } else {
        range = min + " or " + max;//determine the range of the input
    }

    if (value.trim() === "" || !Number.isInteger(num) || num < min || num > max) {//must not be empty after removing spaces, be an integer, not be less than min, and not greater than max
        console.log("Invalid input: " + name + " must be " + range + ", please try again.");//display error message
        rl.close();//close the program
        return null;//end the program if the input is invalid
    }
    return num;//return the number if the input is valid
}

//input questions for the user
rl.question("How many Small Cars? (0 or positive integer) ", (answer) => {//input for small cars
    let smallcars = checkInput(answer, "Small Cars", 0, Infinity);//check if the input is valid
    if (smallcars === null) return;//end the program if the input is invalid
    rl.question("How many Sedans? (0 or positive integer) ", (answer) => {//input for sedans
        let sedans = checkInput(answer, "Sedans", 0, Infinity);//check if the input is valid
        if (sedans === null) return;//end the program if the input is invalid
        rl.question("How many SUVs? (0 or positive integer) ", (answer) => {//input for suvs
            let suvs = checkInput(answer, "SUVs", 0, Infinity);//check if the input is valid
            if (suvs === null) return;//end the program if the input is invalid
            rl.question("How many Luxury Cars? (0 or positive integer) ", (answer) => {//input for luxury cars
                let luxurycars = checkInput(answer, "Luxury Cars", 0, Infinity);//check if the input is valid
                if (luxurycars === null) return;//end the program if the input is invalid
                rl.question("How many Vans? (0 or positive integer) ", (answer) => {//input for vans
                    let vans = checkInput(answer, "Vans", 0, Infinity);//check if the input is valid
                    if (vans === null) return;//end the program if the input is invalid
                    rl.question("How many days will you rent the cars? (positive integer) ", (answer) => {//input for days
                        let days = checkInput(answer, "Days", 1, Infinity);//check if the input is valid
                        if (days === null) return;//end the program if the input is invalid
                        rl.question("Do you want GPS? (1=Yes, 0=No) ", (answer) => {//input for gps
                            let gps = checkInput(answer, "GPS", 0, 1);//check if the input is valid
                            if (gps === null) return;//end the program if the input is invalid
                            rl.question("Do you want a Child Seat? (1=Yes, 0=No) ", (answer) => {//input for child seat
                                let childseat = checkInput(answer, "Child Seat", 0, 1);//check if the input is valid
                                if (childseat === null) return;//end the program if the input is invalid
                                rl.question("Do you want Insurance? (1=Yes, 0=No) ", (answer) => {//input for insurance
                                    let insurance = checkInput(answer, "Insurance", 0, 1);//check if the input is valid
                                    if (insurance === null) return;//end the program if the input is invalid

                                    //calculate the total cost
                                    let vehicle = (smallcars * 45 + sedans * 60 + suvs * 85 + luxurycars * 120 + vans * 100) * days;
                                    let add = gps * 10 + childseat * 8 + insurance * 15;
                                    //determine whether there is a discount
                                    let discount;

                                    //determine whether there is a discount
                                    if (vehicle >= 300) {
                                        discount = 30;
                                    } else {
                                        discount = 0;
                                    }

                                    //calculate the final amount
                                    finalAmount = vehicle + add - discount;
                                    //display the receipt
                                    console.log("===== CITYDRIVE RENTAL RECEIPT =====");
                                    console.log("Small Car: " + smallcars + " x $45 x " + days + " days = $" + (smallcars * 45 * days));
                                    console.log("Sedan: " + sedans + " x $60 x " + days + " days = $" + (sedans * 60 * days));
                                    console.log("SUV: " + suvs + " x $85 x " + days + " days = $" + (suvs * 85 * days));
                                    console.log("Luxury Car: " + luxurycars + " x $120 x " + days + " days = $" + (luxurycars * 120 * days));
                                    console.log("Van: " + vans + " x $100 x " + days + " days = $" + (vans * 100 * days));
                                    console.log("");
                                    console.log("Additional Services:");
                                    console.log("GPS Navigation: $" + (gps * 10));
                                    console.log("Child Seat: $" + (childseat * 8));
                                    console.log("Insurance: $" + (insurance * 15));
                                    console.log("");
                                    console.log("-----------------------------------");
                                    console.log("Vehicle rental total: $" + vehicle);
                                    console.log("Additional services: $" + add);
                                    console.log("Discount: $" + discount);
                                    console.log("Final amount: $" + finalAmount);

                                    function askPayment() {//function to ask for payment
                                        rl.question("Please enter payment amount (positive integer): ", (answer) => {//ask for payment
                                            let payment = checkInput(answer, "Payment", 1, Infinity);
                                            if (payment === null) return;//end the program if the input is invalid

                                            let change = payment - finalAmount;//calculate change
                                            if (change < 0) {//check if payment is more than final amount
                                                console.log("Insufficient payment. Please enter a valid amount.");
                                                askPayment();
                                            } else {
                                                console.log("Payment received: $" + payment);
                                                console.log("Change: $" + change);//display change
                                                rl.close();//end the program
                                            }
                                        });
                                    }
                                    askPayment();
                                });
                            });
                        });
                    });
                });
            });
        });
    });
});


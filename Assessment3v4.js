//v3 do not error when input is not a number
//create a port for input and output
const readline = require("readline");
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

//welcome message
console.log("Welcome to the Car Rental Service!");

//function to check if the input is valid
function checkInput(value, name, min, max) {
    let num = Number(value);//let string be a number
    let range;
    if (max === Infinity) {//determine whether max is Infinity
        if (min === 0) {
            range = "0 or a positive integer";
        } else {
            range = "a positive integer";
        }
    } else {
        range = min + " or " + max;
    }

    if (value.trim() === "" || !Number.isInteger(num) || num < min || num > max) {//must not be empty after removing spaces, be an integer, not be less than min, and not greater than max
        console.log("Invalid input: " + name + " must be " + range + ", please try again.");
        rl.close();
        return null;//end the program if the input is invalid
    }
    return num;//return the number if the input is valid
}

//input questions for the user
rl.question("How many Small Cars? (0 or positive integer) ", (answer) => {
    let smallcars = checkInput(answer, "Small Cars", 0, Infinity);
    if (smallcars === null) return;
    rl.question("How many Sedans? (0 or positive integer) ", (answer) => {
        let sedans = checkInput(answer, "Sedans", 0, Infinity);
        if (sedans === null) return;
        rl.question("How many SUVs? (0 or positive integer) ", (answer) => {
            let suvs = checkInput(answer, "SUVs", 0, Infinity);
            if (suvs === null) return;
            rl.question("How many Luxury Cars? (0 or positive integer) ", (answer) => {
                let luxurycars = checkInput(answer, "Luxury Cars", 0, Infinity);
                if (luxurycars === null) return;
                rl.question("How many Vans? (0 or positive integer) ", (answer) => {
                    let vans = checkInput(answer, "Vans", 0, Infinity);
                    if (vans === null) return;
                    rl.question("How many days will you rent the cars? (positive integer) ", (answer) => {
                        let days = checkInput(answer, "Days", 1, Infinity);
                        if (days === null) return;
                        rl.question("Do you want GPS? (1=Yes, 0=No) ", (answer) => {
                            let gps = checkInput(answer, "GPS", 0, 1);
                            if (gps === null) return;
                            rl.question("Do you want a Child Seat? (1=Yes, 0=No) ", (answer) => {
                                let childseat = checkInput(answer, "Child Seat", 0, 1);
                                if (childseat === null) return;
                                rl.question("Do you want Insurance? (1=Yes, 0=No) ", (answer) => {
                                    let insurance = checkInput(answer, "Insurance", 0, 1);
                                    if (insurance === null) return;

                                    //calculate the total cost
                                    let vehicle = (smallcars * 45 + sedans * 60 + suvs * 85 + luxurycars * 120 + vans * 100) * days;
                                    let add = gps * 10 + childseat * 8 + insurance * 15;
                                    //determine whether there is a discount
                                    let discount;

                                    if (vehicle >= 300) {
                                        discount = 30;
                                    } else {
                                        discount = 0;
                                    }

                                    let finalAmount = vehicle - discount + add;
                                    console.log("Total: $" + finalAmount);

                                    function askPayment() {
                                        rl.question("Please enter payment amount (positive integer): ", (answer) => {
                                            let payment = checkInput(answer, "Payment", 1, Infinity);
                                            if (payment === null) return;

                                            let change = payment - finalAmount;
                                            if (change < 0) {
                                                console.log("Insufficient payment. Please enter a valid amount.");
                                                askPayment();
                                            } else {
                                                console.log("Payment received: $" + payment);
                                                console.log("Change: $" + change);
                                                rl.close();
                                            }})}
                                    askPayment();
                                    })})})})})})})})});

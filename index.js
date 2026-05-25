//JavaScript Conditional Logic and  Operators

// 1. ATM Withdrawal
let balance =50000;
let withdrawalAmount =10000;


console.log(balance >= withdrawalAmount);   // true
console.log(balance === 0);   // false
console.log(!(withdrawalAmount > balance));   // true

//2. Student Admission
let marks =75;
let hasCertificate =true;

console.log(marks >= 70); // true
console.log(hasCertificate); // true
console.log(marks >= 70 || hasCertificate); // true

//3. online food delivery

let orderAmount = 25000;
let isPremiumUser = false;


console.log(orderAmount > 20000); // true
console.log(isPremiumUser); // false
console.log(orderAmount > 20000 || isPremiumUser); // true

//4.school attennce
let attendance = 92;

console.log(attendance >= 90); // true
console.log(attendance < 75); // false
console.log(attendance !== 100); // true


// 5.password validation

let savedPassword = "admin123";
let inputPassword = "admin123";

console.log(savedPassword === inputPassword); // true
console.log(savedPassword !== inputPassword); // false
console.log(inputPassword === "admin123"); // true


//6.car speed monitaring
let speed = 65;

console.log(speed > 80); // false
console.log(speed < 30); // false
console.log(speed >= 30 && speed <= 80); // true

//7. bus seat booking
let availableSeats = 20;
let requestedSeats = 5;


if (availableSeats >= requestedSeats) {
    console.log("Enough seats available");
} else {
    console.log("Not enough seats");
}


if (availableSeats === 0) {
    console.log("Bus is full");
} else {
    console.log("Bus still has seats");
}


if (requestedSeats <= availableSeats) {
    console.log("Booking can proceed");
} else {
    console.log("Booking cannot proceed");
}

// 8. Electrical usage 
let unitsUsed = 140;

if (unitsUsed < 10) {
    console.log("Units are above 100");
} else {
    console.log("Units are 100 or below");
}


if (unitsUsed <= 50) {
    console.log("Units are 50 or below");
} else {
    console.log("Units are above 50");
}

if (unitsUsed !== 0) {
    console.log("Electricity is being used");
} else {
    console.log("No electricity used");
}
//9.Employee salary

let salary = 350000
console.log(salary > 300000); // true
console.log(salary < 100000); // false
console.log(salary === 500000); // false

//10 hospital emergency


let temperature = 40;
let heartRate = 55;

console.log(temperature > 39); // true
console.log(heartRate < 60); // true
console.log(temperature > 39 && heartRate < 60); // true

//11.Mobile data bundle

let dataBalance = 500;

console.log(dataBalance > 1000); // false
console.log(dataBalance < 100); // false
console.log(dataBalance !== 0); // true

//12 Gym membership
let age = 22;
let membershipPaid = true;

console.log(age >= 18); // true
console.log(membershipPaid); // true
console.log(age >= 18 && membershipPaid); // true


//13.Phone baterry

let battery = 15;

console.log(battery < 20); // true
console.log(battery === 100); // false
console.log(battery !== 0); // true

//14 Hotel booking

let roomsAvailable = 12;
let roomsRequested = 3;

console.log(roomsAvailable > 0); // true
console.log(roomsAvailable === 0); // false
console.log(roomsRequested <= roomsAvailable); // true

//15.Flight Check-in
let passportValid = true;
let ticketPaid = true;

if (passportValid) {
    console.log("Passport is valid");
} else {
    console.log("Passport is not valid");
}

if (ticketPaid) {
    console.log("Ticket is paid");
} else {
    console.log("Ticket is not paid");
}

if (passportValid && ticketPaid) {
    console.log("Passenger can board");
} else {
    console.log("Passenger cannot board");
}

//16. E-learning Platform
let completedLessons = 15;
let quizPassed = true;


if (completedLessons > 10) {
    console.log("Lessons requirement met");
} else {
    console.log("Lessons requirement not met");
}

if (quizPassed) {
    console.log("Quiz passed");
} else {
    console.log("Quiz not passed");
}

if (completedLessons > 10 && quizPassed) {
    console.log("Certificate awarded");
} else {
    console.log("No certificate");
}

//17.Smart Home Security

let doorLocked = true;
let alarmOn = true;

if (doorLocked) {
    console.log("Door is locked");
} else {
    console.log("Door is unlocked");
}

if (alarmOn) {
    console.log("Alarm is active");
} else {
    console.log("Alarm is off");
}

if (doorLocked && alarmOn) {
    console.log("House is secure");
} else {
    console.log("House is not secure");
}

//18. Online Gaming Access

let old = 15;
let parentPermission = true;

if (old >= 18) {
    console.log("User is 18 or older");
} else {
    console.log("User is under 18");
}

if (parentPermission) {
    console.log("Parent permission granted");
} else {
    console.log("No parent permission");
}

if (old >= 18 || parentPermission) {
    console.log("Access granted");
} else {
    console.log("Access denied");
}

//19.Fuel Station

let fuelAvailable = 100;
let fuelNeeded = 40;


if (fuelAvailable >= fuelNeeded) {
    console.log("Enough fuel available");
} else {
    console.log("Not enough fuel");
}

if (fuelAvailable === 0) {
    console.log("Fuel is empty");
} else {
    console.log("Fuel available");
}

if (fuelNeeded <= fuelAvailable) {
    console.log("Fuel can be supplied");
} else {
    console.log("Fuel cannot be supplied");
}

//20. Online Course Payment

let paymentMade = true;
let coursePrice = 75000;


if (paymentMade) {
    console.log("Payment completed");
} else {
    console.log("Payment not made");
}

if (coursePrice > 50000) {
    console.log("Course price is above 50000");
} else {
    console.log("Course price is 50000 or below");
}

if (paymentMade) {
    console.log("Student can access course");
} else {
    console.log("Access denied");
}


let stock = 200;
let soldItems = 50;


if (stock > soldItems) {
    console.log("Stock is greater than sold items");
} else {
    console.log("Stock is not greater");
}


if (stock === 0) {
    console.log("Out of stock");
} else {
    console.log("Stock available");
}


if (soldItems <= stock) {
    console.log("Sale is valid");
} else {
    console.log("Sale is invalid");
}

//22.Movie Streaming Access

let subscriptionActive = true;
let internetConnected = true;


if (subscriptionActive) {
    console.log("Subscription active");
} else {
    console.log("Subscription inactive");
}


if (internetConnected) {
    console.log("Internet connected");
} else {
    console.log("No internet");
}


if (subscriptionActive && internetConnected) {
    console.log("Streaming can start");
} else {
    console.log("Streaming cannot start");
}

//23.Traffic Right System

let lightColor = "green";


if (lightColor === "red") {
    console.log("Stop");
} else {
    console.log("Not red");
}


if (lightColor === "green") {
    console.log("Go");
} else {
    console.log("Not green");
}


if (lightColor !== "yellow") {
    console.log("Not yellow");
} else {
    console.log("Yellow light");
}

//24.Wheather alert

let wheather = 8;
let isRaining = true;

if (wheather < 10) {
    console.log("Cold weather");
} else {
    console.log("Temperature normal");
}


if (isRaining) {
    console.log("It is raining");
} else {
    console.log("Not raining");
}


if (wheather < 10 && isRaining) {
    console.log("Cold weather alert!");
} else {
    console.log("No alert");
}

//25.Library borrowing

let booksBorrowed = 2;
let maxBooks = 5;


if (booksBorrowed < maxBooks) {
    console.log("Can borrow more books");
} else {
    console.log("Limit reached");
}

if (booksBorrowed === maxBooks) {
    console.log("Borrowing limit reached");
} else {
    console.log("Still can borrow");
}


if (booksBorrowed < maxBooks) {
    console.log("Another book can be borrowed");
} else {
    console.log("Cannot borrow more books");
}

let tablesAvailable = 4;
let customers = 2;


if (tablesAvailable > 0) {
    console.log("Tables are available");
} else {
    console.log("No tables available");
}


if (tablesAvailable === 0) {
    console.log("Restaurant is full");
} else {
    console.log("Restaurant has space");
}


if (customers <= tablesAvailable) {
    console.log("Reservation can proceed");
} else {
    console.log("Reservation cannot proceed");
}
//27: Water Tank Monitoring

let waterLevel = 15;

if (waterLevel < 20) {
    console.log("Water level is low");
} else {
    console.log("Water level is okay");
}

if (waterLevel === 100) {
    console.log("Tank is full");
} else {
    console.log("Tank is not full");
}

if (waterLevel !== 0) {
    console.log("Water is available");
} else {
    console.log("Tank is empty");
}

//28.Employee Login System

let username = "admin";
let password = "12345";

if (username === "admin") {
    console.log("Username correct");
} else {
    console.log("Username incorrect");
}

if (password === "12345") {
    console.log("Password correct");
} else {
    console.log("Password incorrect");
}

if (username === "admin" && password === "12345") {
    console.log("Login successful");
} else {
    console.log("Login failed");
}

//29.Online Donation Platform

let donationAmount = 15000;
let isVerified = true;

if (donationAmount > 10000) {
    console.log("Donation above 10000");
} else {
    console.log("Donation below or equal to 10000");
}

if (isVerified) {
    console.log("User is verified");
} else {
    console.log("User is not verified");
}

if (donationAmount > 10000 && isVerified) {
    console.log("Donation qualifies for recognition");
} else {
    console.log("No recognition");
}

//30.Smart Parking System

let hoursParked = 7;
let paymentCompleted = false;

if (hoursParked > 5) {
    console.log("Parking exceeded 5 hours");
} else {
    console.log("Parking within allowed time");
}

if (paymentCompleted) {
    console.log("Payment completed");
} else {
    console.log("Payment not completed");
}
if (hoursParked > 5 && !paymentCompleted) {
    console.log("Penalty applies");
} else {
    console.log("No penalty");
}
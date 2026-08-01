// Q1: Reverse a number
// Example: 532443  ->  344235

function Q1() {

    let number = prompt("Enter a number to reverse:", "532443");

    let reversed = "";

    let digits = String(number);

    for (let i = digits.length - 1; i >= 0; i--) {
        reversed += digits[i];
    }

    alert("Reversed number: " + reversed);

    console.log("Reversed number: " + reversed);

}


// Q2: Loop from 0 to 15 and say if the number is odd or even

function Q2() {

    for (let i = 0; i <= 15; i++) {

        if (i % 2 == 0) {
            console.log(i + " is even");
        }

        else {
            console.log(i + " is odd");
        }

    }

    alert("Check the console to see the results");

}


// Q3: Return a string with its letters in alphabetical order
// Example: 'Orange'  ->  'aegnor'

function alphabetical(text) {

    let letters = text.toLowerCase().split("");

    letters.sort();

    return letters.join("");

}

function Q3() {

    let text = prompt("Enter a word:", "Orange");

    let result = alphabetical(text);

    alert(text + "  ->  " + result);

    console.log(text + " -> " + result);

}


// Q4: Insert a dash (-) between each two even numbers
// Example: 025468  ->  0-254-6-8

function insertDashes(number) {

    let digits = String(number);

    let result = digits[0];

    for (let i = 1; i < digits.length; i++) {

        let previous = Number(digits[i - 1]);
        let current = Number(digits[i]);

        if (previous % 2 == 0 && current % 2 == 0) {
            result += "-";
        }

        result += digits[i];

    }

    return result;

}

function Q4() {

    let number = prompt("Enter a number:", "025468");

    let result = insertDashes(number);

    alert(number + "  ->  " + result);

    console.log(number + " -> " + result);

}


// Q5: Agechecker using the ternary operator

function Agechecker(age) {

    return age >= 18 ? "The user is Adult" : "The user is Minor";

}

function Q5() {

    let age = prompt("Enter your age:");

    while (isNaN(age) || age == "") {
        age = prompt("Please enter a valid age:");
    }

    let result = Agechecker(Number(age));

    alert(result);

    console.log(result);

}

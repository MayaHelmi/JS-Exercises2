// Q7: Display numbers 0 through 5, each in a separate alert window

function Q7() {

    for (let i = 0; i <= 5; i++) {
        alert(i);
    }

}

// from rawan
// Q8: Display numbers 0 through 5 in a single alert window

function Q8() {

    let numbers = "";

    for (let i = 0; i <= 5; i++) {
        numbers += i + "\n";
    }

    alert(numbers);

}


// Q9: Display numbers from 0 to 20 that are multiples of 3

function Q9() {

    let result = "";

    for (let i = 0; i <= 20; i++) {

        if (i % 3 == 0) {
            result += i + "\n";
        }

    }

    alert(result);

}


// Q10: Prompt for a number between 0 and 100

function Q10() {

    let number = prompt("Enter a number between 0 and 100:");

    while (number < 0 || number > 100) {

        alert("Error: Number must be between 0 and 100");
        number = prompt("Enter a number between 0 and 100:");

    }

    alert("Valid number: " + number);

}


// Q11: Prompt for a number between 0 and 100 using isNaN()

function Q11() {

    let number = prompt("Enter a number between 0 and 100:");

    while (isNaN(number) || number < 0 || number > 100) {

        alert("Error: Please enter a valid number between 0 and 100");
        number = prompt("Enter a number between 0 and 100:");

    }

    alert("Valid number: " + number);

}


// Q12: Sum of integers from 0 through the entered number

function Q12() {

    let number = prompt("Enter an integer:");

    let sum = 0;

    for (let i = 0; i <= number; i++) {
        sum += i;
    }

    alert("The sum is: " + sum);

}


// Q13: Average of integers from 0 through the entered number

function Q13() {

    let number = prompt("Enter an integer:");

    let sum = 0;

    for (let i = 0; i <= number; i++) {
        sum += i;
    }

    let average = sum / (Number(number) + 1);

    alert("The average is: " + average);

}
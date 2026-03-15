// JavaScript file to handle math functions and display results

function displaySquareRoot() {
    const result = Math.sqrt(25);
    document.getElementById("result").textContent = `Square root of 25: ${result}`;
}

function displayRandomNumber() {
    const min = 1, max = 10;
    const result = Math.floor(Math.random() * (max - min + 1)) + min;
    document.getElementById("result").textContent = `Random number between 1 and 10: ${result}`;
}

function displayRoundedNumber() {
    const result = Math.round(4.6);
    document.getElementById("result").textContent = `Rounded value of 4.6: ${result}`;
}

function displayPower() {
    const result = Math.pow(2, 3);
    document.getElementById("result").textContent = `2 to the power of 3: ${result}`;
}

function displayAbsoluteValue() {
    const result = Math.abs(-10);
    document.getElementById("result").textContent = `Absolute value of -10: ${result}`;
}

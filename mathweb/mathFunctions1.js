function displaySquareRoot() {
    const input = document.getElementById("sqrtInput").value;
    const result = Math.sqrt(Number(input));
    document.getElementById("result").textContent = `Square root of ${input}: ${result}`;
}

function displayRandomNumber() {
    const min = parseInt(document.getElementById("minInput").value, 10);
    const max = parseInt(document.getElementById("maxInput").value, 10);
    if (!isNaN(min) && !isNaN(max) && min < max) {
        const result = Math.floor(Math.random() * (max - min + 1)) + min;
        document.getElementById("result").textContent = `Random number between ${min} and ${max}: ${result}`;
    } else {
        document.getElementById("result").textContent = "Please enter valid minimum and maximum values.";
    }
}

function displayRoundedNumber() {
    const input = document.getElementById("roundInput").value;
    const result = Math.round(Number(input));
    document.getElementById("result").textContent = `Rounded value of ${input}: ${result}`;
}

function displayPower() {
    const base = document.getElementById("baseInput").value;
    const exponent = document.getElementById("exponentInput").value;
    const result = Math.pow(Number(base), Number(exponent));
    document.getElementById("result").textContent = `${base} to the power of ${exponent}: ${result}`;
}

function displayAbsoluteValue() {
    const input = document.getElementById("absInput").value;
    const result = Math.abs(Number(input));
    document.getElementById("result").textContent = `Absolute value of ${input}: ${result}`;
}

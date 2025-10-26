/**
 * Simple Calculator Logic
 */

// --- Arithmetic Functions ---

/**
 * Adds two numbers.
 * @param {number} number1 - The first number.
 * @param {number} number2 - The second number.
 * @returns {number} The sum of the two numbers.
 */
function add(number1, number2) {
    return number1 + number2;
}

/**
 * Subtracts the second number from the first.
 * @param {number} number1 - The first number (minuend).
 * @param {number} number2 - The second number (subtrahend).
 * @returns {number} The difference.
 */
function subtract(number1, number2) {
    return number1 - number2;
}

/**
 * Multiplies two numbers.
 * @param {number} number1 - The first number.
 * @param {number} number2 - The second number.
 * @returns {number} The product.
 */
function multiply(number1, number2) {
    return number1 * number2;
}

/**
 * Divides the first number by the second.
 * @param {number} number1 - The numerator (dividend).
 * @param {number} number2 - The denominator (divisor).
 * @returns {number|string} The quotient, or an error message if division by zero occurs.
 */
function divide(number1, number2) {
    if (number2 === 0) {
        return "Error: Division by zero";
    }
    return number1 / number2;
}


// --- Main Logic and Event Listeners ---

/**
 * Utility function to retrieve and clean the input values.
 * Uses parseFloat and defaults to 0 if the input is empty or invalid (NaN).
 */
function getInputs() {
    const num1 = parseFloat(document.getElementById('number1').value) || 0;
    const num2 = parseFloat(document.getElementById('number2').value) || 0;
    return { num1, num2 };
}

/**
 * Utility function to display the result.
 */
function displayResult(result) {
    document.getElementById('calculation-result').textContent = result;
}


// Event listeners are attached inside DOMContentLoaded to ensure elements exist
document.addEventListener('DOMContentLoaded', function() {
    
    // Add Event Listener
    document.getElementById('add').addEventListener('click', function() {
        const { num1, num2 } = getInputs();
        const result = add(num1, num2);
        displayResult(result);
    });

    // Subtract Event Listener
    document.getElementById('subtract').addEventListener('click', function() {
        const { num1, num2 } = getInputs();
        const result = subtract(num1, num2);
        displayResult(result);
    });

    // Multiply Event Listener
    document.getElementById('multiply').addEventListener('click', function() {
        const { num1, num2 } = getInputs();
        const result = multiply(num1, num2);
        displayResult(result);
    });

    // Divide Event Listener
    document.getElementById('divide').addEventListener('click', function() {
        const { num1, num2 } = getInputs();
        const result = divide(num1, num2);
        displayResult(result);
    });

});
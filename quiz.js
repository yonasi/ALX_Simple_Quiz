/**
 * Function to check the user's selected answer against the correct answer
 * and display appropriate feedback.
 */
function checkAnswer() {
    // 1. Identify the Correct Answer:
    const correctAnswer = "4";

    // 2. Retrieve the User’s Answer:
    // Use document.querySelector to select the checked radio button (by name="quiz:checked")
    const selectedRadio = document.querySelector('input[name="quiz"]:checked');
    
    // Check if an answer was selected before proceeding
    if (!selectedRadio) {
        document.getElementById('feedback').textContent = "Please select an answer first.";
        return; // Exit the function if no answer is selected
    }

    const userAnswer = selectedRadio.value;

    // 3. Compare the User’s Answer with the Correct Answer:
    const feedbackElement = document.getElementById('feedback');
    
    if (userAnswer === correctAnswer) {
        // Correct answer logic
        feedbackElement.textContent = "Correct! Well done.";
        feedbackElement.style.color = "green"; // Optional: Enhance visual feedback
    } else {
        // Incorrect answer logic
        feedbackElement.textContent = "That's incorrect. Try again!";
        feedbackElement.style.color = "red"; // Optional: Enhance visual feedback
    }
}

// 4. Add an Event Listener to the Submit Button:
// Wait for the DOM to be fully loaded before adding the event listener
document.addEventListener('DOMContentLoaded', function() {
    const submitButton = document.getElementById('submit-answer');
    
    // Attach the checkAnswer function to the button's click event
    submitButton.addEventListener('click', checkAnswer);
});
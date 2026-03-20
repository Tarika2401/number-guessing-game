// Generate random number from 1 to 10
let randomNumber = Math.floor(Math.random() * 10) + 1;
let attemptCount = 0;

function check() {
    let userGuess = document.getElementById("guess").value;
    let result = document.getElementById("result");
    let attempts = document.getElementById("attempts");

    if (userGuess === "") {
        result.textContent = "⚠️ Please enter a number!";
        return;
    }

    attemptCount++;

    if (userGuess == randomNumber) {
        result.textContent = "🎉 Correct! You guessed it!";
        attempts.textContent = "Total Attempts: " + attemptCount;
    } 
    else if (userGuess > randomNumber) {
        result.textContent = "📉 Too High! Try again.";
        attempts.textContent = "Attempts: " + attemptCount;
    } 
    else {
        result.textContent = "📈 Too Low! Try again.";
        attempts.textContent = "Attempts: " + attemptCount;
    }
}

function restartGame() {
    randomNumber = Math.floor(Math.random() * 10) + 1;
    attemptCount = 0;
    document.getElementById("result").textContent = "";
    document.getElementById("attempts").textContent = "";
    document.getElementById("guess").value = "";
}
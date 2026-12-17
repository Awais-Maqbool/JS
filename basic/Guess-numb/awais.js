const form = document.querySelector(".form");
const input = document.querySelector(".guessField");
const submit = document.querySelector(".guessSubmit");
const guesses = document.querySelector(".guesses");
const remaining = document.querySelector(".lastResult");
const message = document.querySelector(".lowOrHi");
const reset = document.createElement("button");
reset.type = "button";
reset.textContent = "Play again";
document.querySelector(".resultParas").appendChild(reset);

const maxGuesses = 10;
let answer;
let attempts;

function startGame() {
    answer = Math.floor(Math.random() * 100) + 1;
    attempts = [];
    guesses.textContent = "";
    remaining.textContent = String(maxGuesses);
    message.textContent = "";
    input.value = "";
    input.disabled = false;
    submit.disabled = false;
    reset.hidden = true;
    input.focus();
}

form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (input.disabled) return;

    const guess = Number(input.value);
    if (!Number.isInteger(guess) || guess < 1 || guess > 100) {
        message.textContent = "Enter a whole number from 1 to 100.";
        return;
    }

    attempts.push(guess);
    guesses.textContent = attempts.join(", ");
    remaining.textContent = String(maxGuesses - attempts.length);
    input.value = "";

    if (guess === answer || attempts.length === maxGuesses) {
        message.textContent = guess === answer
            ? "You guessed it!"
            : "No guesses left. The number was " + answer + ".";
        input.disabled = true;
        submit.disabled = true;
        reset.hidden = false;
        reset.focus();
    } else {
        message.textContent = guess < answer ? "Too low." : "Too high.";
        input.focus();
    }
});

reset.addEventListener("click", startGame);
startGame();

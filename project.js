let gameName = "Guess the word";

document.title = gameName;
document.querySelector("h1").innerHTML = gameName;
document.querySelector(
  "footer"
).innerHTML = `${gameName}: is prepared by Ahmed Talaat`;

let numberOfTries = 6;
let numberOfLetters = 6;
let currentTry = 1;
let numberOfHints = 2;
let hintButton = document.querySelector(".hint");
let hintspan = hintButton.querySelector("span");
hintspan.innerHTML = numberOfHints;
hintButton.addEventListener("click", randomHint);

let guessWord = "";
let guessWords = [
  "master",
  "abroad",
  "accept",
  "action",
  "casual",
  "chance",
  "change",
  "charge",
  "attack",
  "attend",
  "august",
  "author",
  "battle",
  "beauty",
  "budget",
  "camera",
  "device",
  "differ",
  "dinner",
];
guessWord =
  guessWords[Math.floor(Math.random() * guessWords.length)].toLowerCase();
let messageArea = document.querySelector(".message");

console.log(guessWord);

for (let i = 1; i <= numberOfTries; i++) {
  let div = document.createElement("div");
  div.classList.add(`try-${i}`);
  if (i != "1") {
    div.classList.add(`disabled`);
  }
  let span = document.createElement("span");
  span.innerHTML = `Try ${i}`;
  div.appendChild(span);
  let inputs = document.querySelector(".inputs");
  for (let j = 1; j <= numberOfLetters; j++) {
    let input = document.createElement("input");
    input.type = "text";
    input.maxLength = "1";
    input.id = `Try${i}-letter${j}`;
    div.appendChild(input);
  }
  inputs.appendChild(div);
}
let disabled = document.querySelectorAll(".disabled input");
disabled.forEach((t) => (t.disabled = true));

let allInputs = document.querySelectorAll("input");
allInputs.forEach((input, index) => {
  input.addEventListener("keydown", (e) => {
    // let inputIndex = Array.from(allInputs).indexOf(e.target);
    if (e.key === "ArrowRight") {
      let nextIndex = index + 1;
      if (nextIndex <= allInputs.length) {
        allInputs[nextIndex].focus();
      }
    }
    if (e.key === "ArrowLeft") {
      let prevIndex = index - 1;
      if (prevIndex >= 0) allInputs[prevIndex].focus();
    }
  });
  input.addEventListener("input", (e) => {
    input.value = input.value.toUpperCase();
    let nextInput = allInputs[index + 1];
    nextInput.focus();
  });
});

let checkButton = document.querySelector(".button");
checkButton.addEventListener("click", checkLetter);

function checkLetter() {
  let successfulGuess = true;
  for (i = 1; i <= numberOfLetters; i++) {
    let inputField = document.querySelector(`#Try${currentTry}-letter${i}`);
    let letter = inputField.value.toLowerCase();
    let trueLetter = guessWord[i - 1];
    if (letter === trueLetter) {
      inputField.classList.add("right");
      successfulGuess = true;
    } else if (guessWord.includes(letter) && letter != "") {
      inputField.classList.add("nright");
      successfulGuess = false;
    } else {
      inputField.classList.add("no");
      successfulGuess = false;
    }
  }
  if (successfulGuess === true) {
    messageArea.innerHTML = `You win the word is <span>${guessWord}</span>`;
    let tryInput = document.querySelectorAll(".inputs > div");
    tryInput.forEach((i) => i.classList.add("disabled"));
    checkButton.disabled = true;
    hintButton.disabled = true;
  } else {
    document.querySelector(`.try-${currentTry}`).classList.add("disabled");
    document
      .querySelectorAll(`.try-${currentTry} input`)
      .forEach((e) => (e.disabled = true));
    currentTry++;
    let el = document.querySelector(`.try-${currentTry}`);
    if (el) {
      el.classList.remove("disabled");
      el.querySelectorAll("input").forEach((e) => (e.disabled = false));
      el.children[1].focus();
    } else {
      messageArea.innerHTML = `You lose the word is <span>${guessWord}</span>`;
      messageArea.querySelector("span").style.color = "red";
      checkButton.disabled = true;
      hintButton.disabled = true;
    }
  }
}

// function randomHint() {
//     numberOfHints--;
//     hintspan.innerHTML = numberOfHints;
//     if(numberOfHints <= 0) {
//         hintButton.disabled = true;
//     }
// }

function randomHint() {
  let chosenInputs = document.querySelectorAll("input:not([disabled])");
  let emptyChosenInputs = Array.from(chosenInputs).filter(
    (e) => e.value === ""
  );
  let randomIndex = Math.floor(Math.random() * emptyChosenInputs.length);
  let randomInput = emptyChosenInputs[randomIndex];
  let indextofill = Array.from(chosenInputs).indexOf(randomInput);
  let randomValue = guessWord[indextofill];
  if (indextofill !== -1) {
    randomInput.value = randomValue.toUpperCase();
  }
  if (numberOfHints > 0) {
    numberOfHints--;
    hintspan.innerHTML = numberOfHints;
    if (hintspan.innerHTML <= 0) {
      hintButton.disabled = true;
    }
  }
}

document.addEventListener("keydown", backspace);

function backspace(e) {
  if (e.key === "Backspace") {
    let inputs = document.querySelectorAll("input:not(disabled)");
    let currentIndex = Array.from(inputs).indexOf(e.target);
    let previnput = inputs[currentIndex - 1];
    if (currentIndex > 0) {
      inputs[currentIndex].value = "";
      previnput.value = "";
      previnput.focus();
    }
  }
  console.log(e.key);
}
let inputs = document.querySelectorAll("input:not([disabled])");

window.onload = inputs[0].focus();

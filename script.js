
const passwordCorrect = "0201";
let enteredPassword = "";
let unlocked = false;

// PAGE NAVIGATION
function showPage(id) {
  document.querySelectorAll(".page").forEach(page => {
    page.classList.remove("active");
  });

  document.getElementById(id).classList.add("active");

  if (id === "letter") {
    startTyping();
  }
}

// CUSTOM PASSWORD KEYPAD
function updatePasswordDisplay() {
  const dots = document.querySelectorAll(".password-display .dot");

  dots.forEach((dot, index) => {
    dot.classList.toggle("filled", index < enteredPassword.length);
  });
}

function addDigit(digit) {
  if (enteredPassword.length >= 4 || unlocked) return;

  enteredPassword += digit;
  updatePasswordDisplay();

  document.getElementById("error").textContent = "";

  if (enteredPassword.length === 4) {
    setTimeout(checkPassword, 250);
  }
}

function clearPassword() {
  enteredPassword = "";
  updatePasswordDisplay();
  document.getElementById("error").textContent = "";
}

function deleteDigit() {
  enteredPassword = enteredPassword.slice(0, -1);
  updatePasswordDisplay();
  document.getElementById("error").textContent = "";
}

function unlock() {
  if (enteredPassword.length === 4) {
    checkPassword();
  } else {
    document.getElementById("error").textContent =
      "Please enter all four digits.";
  }
}

function checkPassword() {
  if (enteredPassword !== passwordCorrect) {
    document.getElementById("error").textContent =
      "Wrong password! Try again 💗";

    enteredPassword = "";
    updatePasswordDisplay();
    return;
  }

  if (unlocked) return;
  unlocked = true;

  startMusic();
  showPage("magic");

  setTimeout(() => {
    showPage("welcome");
    confetti();
  }, 3500);
}

// FOUR BALLOONS: WORD APPEARS INSIDE EACH BALLOON
const balloonWords = ["SMALL", "SURPRISE", "FOR", "U 💗"];
const popped = [false, false, false, false];

function popBalloon(index, button) {
  if (popped[index]) return;

  popped[index] = true;

  const word = balloonWords[index];
  const wordElement = button.querySelector(".balloon-word");

  // Reveal the full word inside the balloon
  wordElement.textContent = word;
  button.classList.add("revealed");

  playTone(700 + index * 100);
  confettiSmall();

  const count = popped.filter(Boolean).length;

  if (count === 4) {
    setTimeout(() => {
      document.getElementById("balloonMessage").textContent =
        "A SMALL SURPRISE FOR U! 💗✨";

      document.getElementById("balloonNext").classList.remove("hidden");

      confetti();
    }, 700);
  } else {
    document.getElementById("balloonMessage").textContent =
      count + " of 4 surprises revealed! 💕";
  }
}

// MOOD: NEXT BUTTON ONLY AFTER SELECTION
function chooseMood(mood) {
  const messages = {
    Happy: "Keep smiling, Akka! 😊",
    Angry: "Birthday queen deserves extra chocolates! 🍫",
    Sleepy: "Even queens need their beauty sleep! 😴",
    Hungry: "Cake time is coming! 🍰",
    Queen: "Today the whole world is yours, Queen! 👑",
    Crazy: "Never stop being wonderfully crazy! 🤪"
  };

  document.getElementById("moodText").textContent =
    messages[mood];

  document.getElementById("moodNext").classList.remove("hidden");

  playTone(659);
}

// CAKE: TAP CAKE TO BLOW CANDLE
let cakeBlown = false;

function blowCandle() {
  if (cakeBlown) return;
  cakeBlown = true;

  const cake = document.getElementById("cakeArea");

  document.getElementById("flame").style.display = "none";
  cake.classList.add("blown");

  document.getElementById("cakeText").textContent =
    "Your wish is on its way! ✨💗";

  confetti();
  playTone(784);

  setTimeout(() => {
    document.getElementById("cakeNext").classList.remove("hidden");
  }, 900);
}

// TYPING LETTER
const letterMessage =
  "You are one of the most special people in my life. Thank you for all the memories, laughter and happiness. Even when we fight, you will always be an important part of my life. I hope this new year brings you beautiful moments, endless smiles and everything your heart wishes for. Keep shining and keep being yourself. Happy Birthday, Akka! ❤️";

let typingStarted = false;

function startTyping() {
  if (typingStarted) return;
  typingStarted = true;

  const output = document.getElementById("typedLetter");
  const cursor = document.getElementById("cursor");
  const ending = document.getElementById("letterEnd");

  output.textContent = "";
  let index = 0;

  const typingTimer = setInterval(() => {
    output.textContent += letterMessage.charAt(index);
    index++;

    if (index >= letterMessage.length) {
      clearInterval(typingTimer);
      cursor.style.display = "none";
      ending.textContent = "With lots of love, always! 💕";
    }
  }, 45);
}

// GIFT: REVEAL MESSAGE FROM THE BOX
let giftOpened = false;

function openGift() {
  if (giftOpened) return;
  giftOpened = true;

  document.getElementById("giftBox").classList.add("open");

  document.getElementById("giftText").textContent =
    "A little gift, filled with lots of love! 💝";

  playTone(880);
  confetti();

  setTimeout(() => {
    document.getElementById("giftNext").classList.remove("hidden");
  }, 1000);
}

// FEEDBACK: SHOW QR BUTTON AFTER CHOICE
function answer(message) {
  document.getElementById("answerText").textContent =
    message + " That makes this surprise worth it! 🥹❤️";

  document.getElementById("qrNext").classList.remove("hidden");

  confettiSmall();
  playTone(784);
}

// FINAL CELEBRATION
function celebrate() {
  document.getElementById("finalText").textContent =
    "HAPPY BIRTHDAY AKKA! LOVE YOU ALWAYS! ❤️🎉";

  confetti();
  playTone(880);
}

// CONFETTI
function createParticle(emoji) {
  const item = document.createElement("div");

  item.className = "float-item";
  item.textContent = emoji;
  item.style.left = Math.random() * 100 + "vw";
  item.style.fontSize = (18 + Math.random() * 20) + "px";
  item.style.animationDuration = (3 + Math.random() * 4) + "s";

  document.getElementById("floating").appendChild(item);

  setTimeout(() => item.remove(), 8000);
}

function confettiSmall() {
  const emojis = ["✨", "💕", "🌸", "💗", "🦋"];

  for (let i = 0; i < 12; i++) {
    createParticle(emojis[Math.floor(Math.random() * emojis.length)]);
  }
}

function confetti() {
  const emojis = ["🎉", "💗", "✨", "🎀", "💕", "🌸", "🦋"];

  for (let i = 0; i < 35; i++) {
    createParticle(emojis[Math.floor(Math.random() * emojis.length)]);
  }
}

// FLOATING DECORATIONS
function createFloating() {
  const emojis = ["💗", "💕", "🌸", "✨", "🦋"];
  createParticle(emojis[Math.floor(Math.random() * emojis.length)]);
}

setInterval(createFloating, 1000);

// CUTE BACKGROUND MUSIC
let audioContext;
let musicTimer;
let musicPlaying = false;
let noteIndex = 0;

const notes = [523, 659, 784, 659, 587, 698, 880, 698];

function playTone(frequency) {
  if (!audioContext) return;

  const oscillator = audioContext.createOscillator();
  const gain = audioContext.createGain();

  oscillator.type = "sine";
  oscillator.frequency.value = frequency;

  gain.gain.setValueAtTime(0.0001, audioContext.currentTime);
  gain.gain.exponentialRampToValueAtTime(
    0.045, audioContext.currentTime + 0.03
  );
  gain.gain.exponentialRampToValueAtTime(
    0.0001, audioContext.currentTime + 0.35
  );

  oscillator.connect(gain);
  gain.connect(audioContext.destination);

  oscillator.start();
  oscillator.stop(audioContext.currentTime + 0.4);
}

function startMusic() {
  if (musicPlaying) return;

  const AudioContextClass =
    window.AudioContext || window.webkitAudioContext;

  if (!AudioContextClass) return;

  audioContext = audioContext || new AudioContextClass();
  audioContext.resume();

  musicPlaying = true;

  document.getElementById("musicButton").textContent =
    "🎵 Music ON";

  musicTimer = setInterval(() => {
    if (musicPlaying) {
      playTone(notes[noteIndex]);
      noteIndex = (noteIndex + 1) % notes.length;
    }
  }, 500);
}

function toggleMusic() {
  if (!musicPlaying) {
    startMusic();
  } else {
    musicPlaying = false;
    clearInterval(musicTimer);

    document.getElementById("musicButton").textContent =
      "🔇 Music OFF";
  }
}

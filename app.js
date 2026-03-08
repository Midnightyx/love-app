// --------------------------
// LOVE COUNTER
// --------------------------
const anniversaryDate = new Date("December 6, 2023 04:45:00");

function updateCounter() {
  const now = new Date();
  const diff = now - anniversaryDate;

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  document.getElementById("days").innerText = days;
  document.getElementById("hours").innerText = hours;
  document.getElementById("minutes").innerText = minutes;
  document.getElementById("seconds").innerText = seconds;
}

setInterval(updateCounter, 1000);
updateCounter();

// --------------------------
// COMPLIMENT ENGINE
// --------------------------
const compliments = [
  "You make my heart skip a beat ❤️",
  "You're the sunshine in my life ☀️",
  "Every day with you is magical ✨",
  "Your smile brightens my day 😍",
  "I love you more than words can say 💖"
];

const loveBtn = document.getElementById("loveBtn");
const complimentText = document.getElementById("compliment");

loveBtn.addEventListener("click", () => {
  if (navigator.vibrate) navigator.vibrate(50);
  const randomCompliment = compliments[Math.floor(Math.random() * compliments.length)];
  complimentText.innerText = randomCompliment;
});

// --------------------------
// MINI GAME: Catch the Heart
// --------------------------
const startBtn = document.getElementById("startGame");
const gameArea = document.getElementById("gameArea");
const scoreText = document.getElementById("scoreText");

let score = 0;
let gameInterval;
const gameTime = 10; // seconds

startBtn.addEventListener("click", () => {
  score = 0;
  scoreText.innerText = "";
  startBtn.disabled = true;

  let timeLeft = gameTime;
  const timer = setInterval(() => {
    timeLeft--;
    if(timeLeft <= 0){
      clearInterval(timer);
      clearInterval(gameInterval);
      gameArea.innerHTML = "";
      scoreText.innerText = `You caught ${score} ❤️!`;
      startBtn.disabled = false;
    }
  }, 1000);

  spawnHeart();
  gameInterval = setInterval(spawnHeart, 1000);
});

function spawnHeart() {
  const heart = document.createElement("div");
  heart.classList.add("moving-heart");
  heart.innerText = "💖";

  const maxX = gameArea.offsetWidth - 40;
  const maxY = gameArea.offsetHeight - 40;

  heart.style.left = Math.floor(Math.random() * maxX) + "px";
  heart.style.top = Math.floor(Math.random() * maxY) + "px";

  heart.addEventListener("click", () => {
    score++;
    if(navigator.vibrate) navigator.vibrate(30);
    heart.remove();
  });

  gameArea.appendChild(heart);

  setTimeout(() => {
    if(heart.parentElement) heart.remove();
  }, 900);
}

// --------------------------
// BIRTHDAY MESSAGE + FULL SCREEN CONFETTI
// --------------------------
const birthdayBtn = document.getElementById("birthdayBtn");
const birthdayMessage = document.getElementById("birthdayMessage");
const fullConfettiContainer = document.getElementById("fullConfettiContainer");

// Personalized messages for Omoladun
const birthdayMessages = [
  `Happy Birthday, Omoladun! 🎉❤️  
Today, we celebrate YOU — your laughter, your kindness, your beauty, and everything that makes you the most amazing person in my life.  
I am so grateful for every moment we've shared and can't wait for all the adventures ahead. You are my sunshine, my heart, my everything. 💖`,

  `Omoladun, my love, happy birthday! 🎂💖  
You light up every day with your smile and make my world infinitely better.  
I hope this day brings you as much happiness as you bring into my life.  
Forever yours, with all my heart. ❤️`,

  `Happy Birthday to my dearest Omoladun! 💕🎉  
Every moment with you is a treasure.  
May this year be filled with love, laughter, and endless joy.  
You deserve the world and more. 🌸❤️`
];

birthdayBtn.addEventListener("click", () => {
  if(navigator.vibrate) navigator.vibrate(80);

  // Show message
  const msg = birthdayMessages[Math.floor(Math.random() * birthdayMessages.length)];
  birthdayMessage.innerText = msg;

  // Launch full-screen confetti
  spawnFullScreenConfetti();
});

function spawnFullScreenConfetti() {
  const emojis = ["💖","🎉","✨","❤️","🌸","🎂"];
  const count = 50 + Math.floor(Math.random()*50);

  for(let i=0; i<count; i++){
    const piece = document.createElement("div");
    piece.classList.add("fullConfettiPiece");
    piece.innerText = emojis[Math.floor(Math.random()*emojis.length)];
    piece.style.left = Math.random()*100 + "vw";
    piece.style.fontSize = (20 + Math.random()*30) + "px";
    piece.style.animationDuration = (2 + Math.random()*3) + "s";
    piece.style.animationDelay = (Math.random()*1.5) + "s";

    fullConfettiContainer.appendChild(piece);

    setTimeout(() => piece.remove(), 5000);
  }
}
const closeBtn = document.getElementById("closeBirthdayMessage");

closeBtn.addEventListener("click", () => {
  birthdayMessage.innerText = "";       // hide the message
  if(navigator.vibrate) navigator.vibrate(50);  // optional feedback
});
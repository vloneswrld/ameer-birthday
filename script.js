const intro = document.getElementById("intro");
const minute = document.getElementById("minute");
const windowPage = document.getElementById("windowPage");
const ending = document.getElementById("ending");
const rainSound = document.getElementById("rainSound");
const voice = document.getElementById("voice");
const message = document.getElementById("message");
const voiceButton = document.getElementById("voiceButton");
const audioWarning = document.getElementById("audioWarning");

rainSound.volume = 0.22;
voice.volume = 1;

let time = 60;
let index = 0;
let canvas;
let ctx;
let wiped = 0;

const messages = [
  "Happy birthday, Ameer.",
  "I know one minute is not a lot...",
  "but I wanted to give you a moment that was only yours.",
  "a moment to remind you how loved you are.",
  "thank you for being my safe place.",
  "thank you for calming my overthinking.",
  "your voice is genuinely my peace.",
  "I hope this year gives you endless happiness.",
  "never forget how special you are.",
  "I love you."
];

function showPage(page) {
  document.querySelectorAll(".page").forEach(p => p.classList.remove("active"));
  page.classList.add("active");
}

function startExperience() {
  showPage(minute);

  rainSound.play().catch(() => {
    audioWarning.textContent = "Audio was blocked. Refresh and click enter again.";
  });

  const timer = setInterval(() => {
    time--;

    let seconds = time < 10 ? "0" + time : time;
    document.getElementById("timer").textContent = "00:" + seconds;

    if (time % 6 === 0 && index < messages.length) {
      message.textContent = messages[index];
      index++;
    }

    if (time <= 0) {
      clearInterval(timer);
      showPage(windowPage);
      createRain();
      setupFog();
    }
  }, 1000);
}

function createRain() {
  const container = document.querySelector(".rainContainer");
  container.innerHTML = "";

  for (let i = 0; i < 180; i++) {
    const drop = document.createElement("div");
    drop.className = "drop";
    drop.style.left = Math.random() * 100 + "%";
    drop.style.animationDuration = 0.5 + Math.random() * 1.6 + "s";
    drop.style.animationDelay = Math.random() * 2 + "s";
    drop.style.opacity = 0.15 + Math.random() * 0.35;
    container.appendChild(drop);
  }
}

function setupFog() {
  canvas = document.getElementById("fog");
  ctx = canvas.getContext("2d");

  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  drawFog();
}

function drawFog() {
  ctx.fillStyle = "rgba(225,230,235,0.96)";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  for (let i = 0; i < 260; i++) {
    ctx.beginPath();
    ctx.fillStyle = "rgba(255,255,255,0.045)";
    ctx.arc(
      Math.random() * canvas.width,
      Math.random() * canvas.height,
      Math.random() * 140,
      0,
      Math.PI * 2
    );
    ctx.fill();
  }

  ctx.fillStyle = "rgba(255,255,255,0.35)";
  ctx.font = "28px Georgia";
  ctx.fillText("wipe me", canvas.width / 2 - 55, canvas.height / 2);
}

function wipe(x, y) {
  if (!ctx) return;

  ctx.globalCompositeOperation = "destination-out";

  const gradient = ctx.createRadialGradient(x, y, 10, x, y, 85);
  gradient.addColorStop(0, "rgba(0,0,0,1)");
  gradient.addColorStop(1, "rgba(0,0,0,0)");

  ctx.fillStyle = gradient;
  ctx.beginPath();
  ctx.arc(x, y, 85, 0, Math.PI * 2);
  ctx.fill();

  ctx.globalCompositeOperation = "source-over";
  wiped++;

  if (wiped > 85) {
    voiceButton.style.display = "block";
    document.querySelector(".topHint").textContent = "you found enough... now listen 🤍";
  }
}

document.addEventListener("mousemove", (e) => {
  if (!canvas) return;
  wipe(e.clientX, e.clientY);
});

document.addEventListener("touchmove", (e) => {
  if (!canvas) return;
  e.preventDefault();
  const touch = e.touches[0];
  wipe(touch.clientX, touch.clientY);
}, { passive: false });

function playVoice() {
  rainSound.pause();
  rainSound.currentTime = 0;

  voice.play().catch(() => {
    alert("Your voice message could not play. Check that the file is named voice-message.mp3 inside the Audio folder.");
  });
}

voice.addEventListener("ended", () => {
  showPage(ending);
  createStars();
});

function createStars() {
  const stars = document.getElementById("stars");
  stars.innerHTML = "";

  for (let i = 0; i < 140; i++) {
    const star = document.createElement("div");
    star.className = "star";
    star.style.left = Math.random() * 100 + "%";
    star.style.top = Math.random() * 100 + "%";
    star.style.animationDelay = Math.random() * 3 + "s";
    stars.appendChild(star);
  }
}

function secret() {
  document.getElementById("secretMessage").textContent =
    "🐝 you found the secret, baee. thank you for letting me love you, annoy you, laugh with you, and make memories with you. i hope this year is as amazing as you are. 🤍";
}
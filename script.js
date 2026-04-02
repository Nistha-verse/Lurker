let audioCtx = null;
let started = false;

// INIT AUDIO
function initAudio() {
  if (!audioCtx) {
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  }
}

//  CLICK SOUND (clean + consistent)
function playClick() {
  if (!audioCtx) return;

  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();

  osc.type = "square";
  osc.frequency.value = 600 + Math.random() * 1000;

  gain.gain.setValueAtTime(0.06, audioCtx.currentTime);
  gain.gain.exponentialRampToValueAtTime(
    0.0001,
    audioCtx.currentTime + 0.025
  );

  osc.connect(gain);
  gain.connect(audioCtx.destination);

  osc.start();
  osc.stop(audioCtx.currentTime + 0.025);
}

//  AMBIENT HUM (creepy background)
let ambientOsc;

function startAmbient() {
  if (!audioCtx) return;

  ambientOsc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();

  ambientOsc.type = "sine";
  ambientOsc.frequency.value = 40; // low rumble

  gain.gain.value = 0.02;

  ambientOsc.connect(gain);
  gain.connect(audioCtx.destination);

  ambientOsc.start();
}

// TYPE TEXT
function typeLine(container, text, speed, callback) {
  let i = 0;
  const line = document.createElement("div");
  container.appendChild(line);

  function typing() {
    if (i < text.length) {
      line.textContent += text[i];
      playClick();
      i++;

      setTimeout(typing, speed + Math.random() * 20);
    } else {
      if (callback) callback();
    }
  }

  typing();
}

// FULLSCREEN
function goFullscreen() {
  const elem = document.documentElement;

  if (elem.requestFullscreen) elem.requestFullscreen();
  else if (elem.webkitRequestFullscreen) elem.webkitRequestFullscreen();
  else if (elem.msRequestFullscreen) elem.msRequestFullscreen();
}

// START
function startLurker() {
  if (started) return;
  started = true;

  initAudio();
  goFullscreen();
  startAmbient();

  const overlay = document.getElementById("overlay");
  const terminal = document.getElementById("terminal");
  const reveal = document.getElementById("reveal");
  const hint = document.getElementById("hint");

  overlay.style.display = "flex";
  terminal.textContent = "";

  reveal.style.opacity = 0;
  hint.style.opacity = 0;

  const lines = [
    "Initializing system...",
    "Bypassing security...",
    "Injecting payload...",
    "Accessing kernel...",
    "WARNING: breach detected",
    "Tracking user activity...",
    "Extracting data...",
    "Finalizing..."
  ];

  let index = 0;

  function next() {
    if (index < lines.length) {
      typeLine(terminal, lines[index], 30, () => {
        index++;
        setTimeout(next, 250);
      });
    } else {
      finalSequence();
    }
  }

  next();

  //  RANDOM GLITCH FLICKER
  setInterval(() => {
    if (Math.random() > 0.85) {
      overlay.style.opacity = 0.2;
      setTimeout(() => {
        overlay.style.opacity = 1;
      }, 60);
    }
  }, 150);

  //  RANDOM COLOR GLITCH
  setInterval(() => {
    if (Math.random() > 0.92) {
      overlay.style.color = "#ff0033";
      setTimeout(() => {
        overlay.style.color = "#00ff9f";
      }, 80);
    }
  }, 200);

  // AUTO EXIT
  setTimeout(endLurker, 15 * 60 * 1000);
}

// FINAL JUMPSCARE
function finalSequence() {
  const reveal = document.getElementById("reveal");
  const hint = document.getElementById("hint");
  const overlay = document.getElementById("overlay");

  setTimeout(() => {
    // ⚡ FLASH
    overlay.style.background = "white";

    setTimeout(() => {
      overlay.style.background = "black";

      //  SHOW TEXT PROPERLY
      reveal.style.opacity = 1;
      reveal.style.transform = "translate(-50%, -50%) scale(1.6)";

      //  SHAKE
      let count = 0;
      const shake = setInterval(() => {
        overlay.style.transform =
          `translate(${Math.random() * 20 - 10}px, ${Math.random() * 20 - 10}px)`;

        count++;
        if (count > 25) {
          clearInterval(shake);
          overlay.style.transform = "translate(0,0)";
        }
      }, 30);

      // ⏳ SHOW ESC AFTER DELAY (ONLY HERE)
      setTimeout(() => {
        hint.style.opacity = 1;
      }, 1500);

    }, 120);

  }, 600);
}

// END
function endLurker() {
  document.body.innerHTML =
    "<h1 style='color:#00ffcc;text-align:center;margin-top:20%'>Just kidding 😄</h1>";
}

// ESC EXIT
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    endLurker();
  }
});

// START BUTTON
document.getElementById("startBtn").addEventListener("click", startLurker);

// 🧹 REMOVE RANDOM "<" BUG (safety fix)
document.body.childNodes.forEach(node => {
  if (node.nodeType === 3 && node.textContent.trim() === "<") {
    node.remove();
  }
});
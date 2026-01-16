const topicInput = document.getElementById("topicInput");
const startBtn = document.getElementById("startDebateBtn");
const pauseBtn = document.getElementById("pauseResumeBtn");
const themeToggle = document.getElementById("themeToggle");
const soundToggle = document.getElementById("soundToggle");

const proBox = document.getElementById("proBox");
const conBox = document.getElementById("conBox");
const judgeBox = document.getElementById("judgeBox");
const judgeVerdict = document.getElementById("judgeVerdict");

const status = document.getElementById("status");
const title = document.getElementById("debateTitle");

let paused = false;
let soundOn = true;
let queue = [];
let debateRunning = false;

/* ---------- VOICES ---------- */

let voices = [];
speechSynthesis.onvoiceschanged = () => {
  voices = speechSynthesis.getVoices();
};
voices = speechSynthesis.getVoices();

/* ---------- EVENTS ---------- */

startBtn.onclick = startDebate;
pauseBtn.onclick = togglePause;
themeToggle.onclick = toggleTheme;
soundToggle.onclick = toggleSound;

/* ---------- MAIN ---------- */

async function startDebate() {
  if (debateRunning) return;

  resetUI();
  const topic = topicInput.value.trim();
  if (!topic) return;

  debateRunning = true;
  startBtn.disabled = true;

  title.textContent = `🧠 Debate Topic: ${topic}`;
  status.textContent = "Debate is in progress...";

  try {
    const response = await fetch("http://127.0.0.1:8000/api/debate/", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ topic })
    });

    const data = JSON.parse(await response.text());

    // Backend finished → now show debate
    prepareQueue(data);
    playNext(() => conclude(data));

  } catch (err) {
    console.error(err);
    status.textContent = "⚠️ Debate failed. Try again.";
    debateRunning = false;
    startBtn.disabled = false;
  }
}

/* ---------- QUEUE ---------- */

function prepareQueue(data) {
  const pro = split(data.pro_argument || "");
  const con = split(data.con_argument || "");
  const max = Math.max(pro.length, con.length);

  for (let i = 0; i < max; i++) {
    if (pro[i]) queue.push({ side: "PRO", text: pro[i] });
    if (con[i]) queue.push({ side: "CON", text: con[i] });
  }
}

function playNext(done) {
  if (queue.length === 0) return done();

  if (paused) {
    setTimeout(() => playNext(done), 300);
    return;
  }

  const item = queue.shift();
  const box = item.side === "PRO" ? proBox : conBox;

  const el = document.createElement("div");
  el.className = "point";
  el.textContent = item.text;
  box.appendChild(el);

  speak(item.text, el, () => {
    setTimeout(() => playNext(done), 500);
  }, item.side);
}

/* ---------- JUDGE ---------- */

function conclude(data) {
  status.textContent = "⚖️ Judge is delivering the verdict...";

  const emoji = data.judge_verdict === "PRO" ? "🏆🟥" : "🏆🟦";
  judgeVerdict.innerHTML =
    `<div class="winner">${emoji} Winner: ${data.judge_verdict}</div>`;

  judgeBox.textContent = data.judge_reasoning || "";

  speak(data.judge_reasoning || "", null, () => {
    status.textContent = "🎉 Debate finished";
    debateRunning = false;
    startBtn.disabled = false;
  }, "JUDGE");
}

/* ---------- SPEECH ---------- */

function speak(text, el, onEnd, role) {
  if (!soundOn || !text) {
    onEnd();
    return;
  }

  // 🔹 Clean text ONLY for speech
  const cleanText = text
    .replace(/[#*_~`]/g, "")        // markdown symbols
    .replace(/[.,!?%]/g, "")        // punctuation
    .replace(/\s+/g, " ")           // extra spaces
    .trim();

  const u = new SpeechSynthesisUtterance(cleanText);

  if (voices.length) {
    if (role === "PRO") {
      u.voice = voices[0];
      u.pitch = 1.0;
    } else if (role === "CON") {
      u.voice = voices[voices.length > 1 ? 1 : 0];
      u.pitch = 1.25;
    } else {
      u.voice = voices[0];
      u.pitch = 0.85;
    }
  }

  u.rate = 1;

  u.onstart = () => el && el.classList.add("active");
  u.onend = () => {
    if (el) {
      el.classList.remove("active");
      el.classList.add("spoken");
    }
    onEnd();
  };

  speechSynthesis.speak(u);
}


/* ---------- CONTROLS ---------- */

function togglePause() {
  paused = !paused;

  if (paused) {
    speechSynthesis.pause();
    pauseBtn.textContent = "▶ Resume";
  } else {
    speechSynthesis.resume();
    pauseBtn.textContent = "⏸ Pause";
  }
}

function toggleSound() {
  soundOn = !soundOn;

  if (!soundOn) {
    speechSynthesis.cancel();
  }

  soundToggle.textContent = soundOn ? "🔊" : "🔇";
}

function toggleTheme() {
  document.body.classList.toggle("dark");
  document.body.classList.toggle("light");
}

/* ---------- HELPERS ---------- */

function split(text) {
  return text
    .split(/\.\s+/)
    .map(t => t.trim())
    .filter(t => t.length > 25);
}

function resetUI() {
  proBox.innerHTML = "";
  conBox.innerHTML = "";
  judgeBox.innerHTML = "";
  judgeVerdict.innerHTML = "";
  status.textContent = "";
  queue = [];
  paused = false;
  pauseBtn.textContent = "⏸ Pause";
  speechSynthesis.cancel();
}

const axes = {
  energy: { left: "inner", right: "outer" },
  rhythm: { left: "order", right: "flow" },
  lens: { left: "dream", right: "do" },
  heart: { left: "soft", right: "spark" },
  texture: { left: "deep", right: "light" }
};

const prompts = [
  ["A quiet window seat", "A table full of voices", "energy"],
  ["A plan written in ink", "A plan discovered on the way", "rhythm"],
  ["A room that feels like a poem", "A room that works perfectly", "lens"],
  ["A handwritten apology", "A bold honest conversation", "heart"],
  ["A long night walk", "A bright afternoon errand", "texture"],
  ["Soft music in headphones", "Music loud enough to move you", "energy"],
  ["A finished checklist", "A surprising detour", "rhythm"],
  ["Reading between the lines", "Getting straight to the point", "lens"],
  ["Protecting the peace", "Starting the fire", "heart"],
  ["A secret little ritual", "A spontaneous little treat", "texture"],
  ["Being known by one person", "Being welcomed by everyone", "energy"],
  ["A calendar that behaves", "A day with open edges", "rhythm"],
  ["Symbolism and hidden meaning", "Evidence and clean facts", "lens"],
  ["Tender reassurance", "Electric encouragement", "heart"],
  ["A museum alone", "A market with friends", "texture"],
  ["A slow voice note", "A fast group chat", "energy"],
  ["Returning to the familiar", "Letting the mood decide", "rhythm"],
  ["Imagining what could be", "Improving what exists", "lens"],
  ["Gentle patience", "Brave impatience", "heart"],
  ["A candlelit bath", "A last-minute drive", "texture"],
  ["One deep conversation", "Five funny catch-ups", "energy"],
  ["A recipe followed exactly", "Cooking by instinct", "rhythm"],
  ["A dream journal", "A habit tracker", "lens"],
  ["A soft landing", "A clean challenge", "heart"],
  ["Old letters", "New photos", "texture"],
  ["Staying home to reset", "Going out to remember yourself", "energy"],
  ["A neat desk", "A creative mess", "rhythm"],
  ["The question behind the question", "The answer that solves it", "lens"],
  ["Being held", "Being hyped", "heart"],
  ["Rain against glass", "Sun on skin", "texture"],
  ["A private playlist", "A shared anthem", "energy"],
  ["A mapped route", "A wandering route", "rhythm"],
  ["A myth that explains you", "A method that helps you", "lens"],
  ["A forgiving pause", "A decisive move", "heart"],
  ["A quiet bookstore", "A glowing arcade", "texture"],
  ["A small circle", "A wide orbit", "energy"],
  ["Packing the night before", "Packing at the last second", "rhythm"],
  ["Reading the atmosphere", "Reading the instructions", "lens"],
  ["A softer truth", "A sharper truth", "heart"],
  ["Vintage velvet", "Chrome and neon", "texture"],
  ["A message saved for later", "A call right now", "energy"],
  ["Keeping a promise to yourself", "Changing your mind freely", "rhythm"],
  ["A tarot-like metaphor", "A spreadsheet-like answer", "lens"],
  ["Comfort first", "Momentum first", "heart"],
  ["A slow morning", "A bright night", "texture"],
  ["Being invisible for a while", "Being seen in the room", "energy"],
  ["A labeled drawer", "A beautiful pile", "rhythm"],
  ["A story with atmosphere", "A story with action", "lens"],
  ["Letting feelings breathe", "Letting courage speak", "heart"],
  ["A garden path", "A city corner", "texture"],
  ["A cozy two-person plan", "An open invite", "energy"],
  ["A favorite routine", "A fresh experiment", "rhythm"],
  ["Following intuition", "Testing the idea", "lens"],
  ["Saying it gently", "Saying it clearly", "heart"],
  ["A handwritten note", "A perfect meme", "texture"],
  ["Listening more", "Joining in fast", "energy"],
  ["A tidy ending", "A cliffhanger", "rhythm"],
  ["A symbolic gift", "A useful gift", "lens"],
  ["Peaceful repair", "Passionate reset", "heart"],
  ["Soft blankets", "Statement shoes", "texture"],
  ["A hidden cafe", "A buzzing rooftop", "energy"],
  ["A clear rule", "A flexible exception", "rhythm"],
  ["A beautiful possibility", "A practical next step", "lens"],
  ["A compassionate yes", "A powerful no", "heart"],
  ["Pale morning colors", "High contrast colors", "texture"],
  ["Writing before speaking", "Speaking to figure it out", "energy"],
  ["Arriving early", "Arriving exactly when the story starts", "rhythm"],
  ["The mood of a place", "The function of a place", "lens"],
  ["A safe harbor", "A spark of mischief", "heart"],
  ["A slow film", "A fast montage", "texture"],
  ["A solo reset day", "A people-powered reset", "energy"],
  ["A five-year vision", "A five-minute impulse", "rhythm"],
  ["A question that opens", "An answer that closes", "lens"],
  ["Being understood", "Being challenged", "heart"],
  ["Pearls and linen", "Leather and glitter", "texture"],
  ["A soft boundary", "A grand entrance", "energy"],
  ["A clean inbox", "A wild inspiration folder", "rhythm"],
  ["A metaphor that clicks", "A tool that works", "lens"],
  ["Nurturing the feeling", "Moving the energy", "heart"],
  ["A moonlit balcony", "A taxi with music", "texture"],
  ["Keeping your mystery", "Sharing your sparkle", "energy"],
  ["A planned rest", "A sudden adventure", "rhythm"],
  ["The inner weather", "The outer result", "lens"],
  ["A gentle pep talk", "A brave dare", "heart"],
  ["A long bathrobe", "A dramatic jacket", "texture"],
  ["A voice memo to one person", "A story posted for everyone", "energy"],
  ["A ritual you repeat", "A novelty you chase", "rhythm"],
  ["A dream interpreted", "A problem debugged", "lens"],
  ["A warm hug", "A victorious high five", "heart"],
  ["A ceramic cup", "A glossy can", "texture"],
  ["A day with no notifications", "A day full of invitations", "energy"],
  ["A playlist in exact order", "Shuffle and surrender", "rhythm"],
  ["A soft theory", "A sharp tactic", "lens"],
  ["Protecting tenderness", "Choosing boldness", "heart"],
  ["Foggy hills", "Electric streets", "texture"],
  ["A journal kept private", "A laugh shared loudly", "energy"],
  ["A dependable favorite", "A random discovery", "rhythm"],
  ["A question mark", "An exclamation point", "lens"],
  ["A quiet promise", "A bright declaration", "heart"],
  ["A tiny charm", "A bright souvenir", "texture"]
].map((item, index) => ({
  id: index + 1,
  question: "Which feels more like you today?",
  a: item[0],
  b: item[1],
  axis: item[2]
}));

const typeCards = {
  "inner-order-dream": ["Moonlit Archivist", "You gather meaning quietly, arrange it with care, and turn private feelings into a small internal library."],
  "inner-order-do": ["Quiet Architect", "You like calm, control, and useful beauty. Your mind makes shelters: plans, routines, and little systems that soothe."],
  "inner-flow-dream": ["Velvet Oracle", "You move by atmosphere. Your personality is intuitive, private, romantic, and surprisingly accurate about the unseen."],
  "inner-flow-do": ["Secret Field Guide", "You are soft-spoken but adaptive, practical when needed, and best when life gives you enough room to choose your route."],
  "outer-order-dream": ["Radiant Curator", "You bring people into a world with taste, symbolism, and intention. You are expressive, but never random."],
  "outer-order-do": ["Golden Strategist", "You like momentum with a map. You can be charming, direct, and good at making a vague day feel possible."],
  "outer-flow-dream": ["Wild Muse", "You are animated by novelty, feeling, aesthetics, and the odd little sign that makes the whole day interesting."],
  "outer-flow-do": ["Spark Pilot", "You turn restlessness into motion. Your gift is making the next step feel brighter, faster, and more alive."]
};

let order = [];
let current = 0;
let answers = {};

const screens = {
  intro: document.getElementById("intro-screen"),
  quiz: document.getElementById("quiz-screen"),
  report: document.getElementById("report-screen")
};

const els = {
  questionCount: document.getElementById("question-count"),
  answeredCount: document.getElementById("answered-count"),
  progressBar: document.getElementById("progress-bar"),
  deckLabel: document.getElementById("deck-label"),
  questionText: document.getElementById("question-text"),
  choices: document.getElementById("choices"),
  meters: {
    energy: document.getElementById("meter-energy"),
    rhythm: document.getElementById("meter-rhythm"),
    lens: document.getElementById("meter-lens")
  },
  moodWindow: document.getElementById("mood-window")
};

document.getElementById("start-btn").addEventListener("click", startQuiz);
document.getElementById("sample-btn").addEventListener("click", startQuiz);
document.getElementById("restart-btn").addEventListener("click", startQuiz);
document.getElementById("retake-btn").addEventListener("click", startQuiz);
document.getElementById("finish-btn").addEventListener("click", showReport);
document.getElementById("skip-btn").addEventListener("click", nextQuestion);
document.getElementById("back-btn").addEventListener("click", () => {
  current = Math.max(0, current - 1);
  renderQuestion();
});

function startQuiz() {
  order = shuffle([...prompts.keys()]);
  current = 0;
  answers = {};
  showScreen("quiz");
  renderQuestion();
}

function shuffle(items) {
  for (let i = items.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [items[i], items[j]] = [items[j], items[i]];
  }
  return items;
}

function showScreen(name) {
  Object.entries(screens).forEach(([key, screen]) => {
    screen.classList.toggle("hidden", key !== name);
  });
}

function renderQuestion() {
  if (current >= order.length) {
    showReport();
    return;
  }

  const prompt = prompts[order[current]];
  const answeredTotal = Object.keys(answers).length;
  const axis = axes[prompt.axis];
  const selected = answers[prompt.id];

  els.questionCount.textContent = `Question ${current + 1} of ${prompts.length}`;
  els.answeredCount.textContent = `${answeredTotal} answered`;
  els.progressBar.style.width = `${(answeredTotal / prompts.length) * 100}%`;
  els.deckLabel.textContent = `${axis.left} or ${axis.right}`;
  els.questionText.textContent = prompt.question;
  els.choices.innerHTML = "";

  const choices = Math.random() > 0.5
    ? [["a", prompt.a, axis.left], ["b", prompt.b, axis.right]]
    : [["b", prompt.b, axis.right], ["a", prompt.a, axis.left]];

  choices.forEach(([value, label, trait]) => {
    const button = document.createElement("button");
    button.className = "choice";
    if (selected === value) button.classList.add("selected");
    button.innerHTML = `<span class="mark">${trait.slice(0, 1).toUpperCase()}</span><strong>${label}</strong><span>${trait} pull</span>`;
    button.addEventListener("click", () => {
      answers[prompt.id] = { axis: prompt.axis, value, label, trait };
      updateMeters();
      nextQuestion();
    });
    els.choices.appendChild(button);
  });

  updateMeters();
}

function nextQuestion() {
  current = Math.min(order.length, current + 1);
  renderQuestion();
}

function getScores() {
  const scores = {
    energy: 0,
    rhythm: 0,
    lens: 0,
    heart: 0,
    texture: 0
  };

  Object.values(answers).forEach(answer => {
    scores[answer.axis] += answer.value === "a" ? -1 : 1;
  });

  return scores;
}

function updateMeters() {
  const scores = getScores();
  Object.entries(els.meters).forEach(([axis, meter]) => {
    const total = Object.values(answers).filter(answer => answer.axis === axis).length || 1;
    const pct = Math.round(((scores[axis] / total + 1) / 2) * 100);
    meter.style.width = `${Math.max(8, Math.min(100, pct))}%`;
  });

  const hue = 28 + (scores.energy * 8) + (scores.rhythm * 4);
  els.moodWindow.style.filter = `hue-rotate(${hue}deg) saturate(${1 + Math.min(0.35, Object.keys(answers).length / 240)})`;
}

function showReport() {
  const answeredTotal = Object.keys(answers).length;
  if (answeredTotal === 0) {
    startQuiz();
    return;
  }

  const scores = getScores();
  const key = [
    scores.energy <= 0 ? "inner" : "outer",
    scores.rhythm <= 0 ? "order" : "flow",
    scores.lens <= 0 ? "dream" : "do"
  ].join("-");
  const type = typeCards[key];

  document.getElementById("type-name").textContent = type[0];
  document.getElementById("type-summary").textContent = type[1];
  document.getElementById("answered-note").textContent = `Based on ${answeredTotal} answered prompt${answeredTotal === 1 ? "" : "s"} out of 100. The report only uses what she chose today.`;

  renderPulls(scores, answeredTotal);
  renderRadar(scores);
  document.getElementById("care-label").textContent = getCareLabel(scores);
  document.getElementById("ritual").textContent = getRitual(scores);
  showScreen("report");
}

function renderPulls(scores) {
  const labels = {
    energy: ["inner", "outer"],
    rhythm: ["order", "flow"],
    lens: ["dream", "do"],
    heart: ["soft", "spark"],
    texture: ["deep", "light"]
  };

  const list = document.getElementById("pull-list");
  list.innerHTML = "";

  Object.entries(scores).forEach(([axis, score]) => {
    const answeredOnAxis = Object.values(answers).filter(answer => answer.axis === axis).length || 1;
    const pct = Math.round(((score / answeredOnAxis + 1) / 2) * 100);
    const label = score <= 0 ? labels[axis][0] : labels[axis][1];
    const row = document.createElement("div");
    row.className = "pull";
    row.innerHTML = `<span>${labels[axis][0]}</span><div><i style="width:${pct}%"></i></div><span>${labels[axis][1]}</span>`;
    row.title = `Today leans ${label}`;
    list.appendChild(row);
  });
}

function renderRadar(scores) {
  const radar = document.getElementById("radar");
  const dots = radar.querySelectorAll("i");
  const values = Object.keys(scores).map(axis => {
    const total = Object.values(answers).filter(answer => answer.axis === axis).length || 1;
    return Math.min(0.46, 0.16 + Math.abs(scores[axis] / total) * 0.3);
  });

  dots.forEach((dot, index) => {
    const angle = ((Math.PI * 2) / dots.length) * index - Math.PI / 2;
    const radius = values[index] * 100;
    dot.style.transform = `translate(${Math.cos(angle) * radius}px, ${Math.sin(angle) * radius}px)`;
  });
}

function getCareLabel(scores) {
  if (scores.heart < 0 && scores.energy < 0) return "Handle with quiet kindness. She may look calm while carrying a lot, and small steady gestures will reach her faster than big noisy ones.";
  if (scores.heart > 0 && scores.energy > 0) return "Needs room to move, laugh, declare, and reset dramatically. Give her warmth, but do not make her shrink to receive it.";
  if (scores.rhythm < 0) return "Thrives when the day has a little shape. A plan, a playlist, a cleaned corner, or a known next step can make everything feel less heavy.";
  if (scores.rhythm > 0) return "Gets lighter when there is room for surprise. A tiny spontaneous plan may do more for her mood than a perfect schedule.";
  return "Best treated like weather and art: observe gently, do not over-explain, and let the mood move through.";
}

function getRitual(scores) {
  if (scores.lens < 0) return "Make a tiny mood board from five images, name the chapter you are in, then choose one small beautiful thing to do next.";
  if (scores.lens > 0) return "Pick one annoying loose end, set a ten-minute timer, and give yourself a ridiculously good reward when it is done.";
  if (scores.texture < 0) return "Dim the lights, play one soft song twice, and write three lines you do not have to show anyone.";
  if (scores.texture > 0) return "Put on the outfit detail that changes your posture, step outside, and let the day become a little cinematic.";
  return "Drink something nice from the wrong cup, answer one more question, and call it self-knowledge.";
}

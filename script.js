// Défilement fluide entre sections
document.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', function(e) {
    if (this.hash) {
      e.preventDefault();
      document.querySelector(this.hash).scrollIntoView({
        behavior: 'smooth'
      });
    }
  });
});

// Filtres
document.querySelectorAll(".filter-btn").forEach((btn) => {
  btn.addEventListener("click", function () {
    const filter = this.getAttribute("data-filter");
    document.querySelectorAll(".character-card").forEach((card) => {
      if (filter === "all" || card.classList.contains(filter)) {
        card.style.display = "block";
      } else {
        card.style.display = "none";
      }
    });
  });
});

document.addEventListener("DOMContentLoaded", () => {
  const buttons = document.querySelectorAll(".filter-btn");
  const cards = document.querySelectorAll(".character-card");

  function showCards(filter) {
    cards.forEach(card => {
      if (filter === "all" || card.classList.contains(filter)) {
        card.style.display = "flex";
      } else {
        card.style.display = "none";
      }
    });
  }

  showCards("principal");

  buttons.forEach(button => {
    button.addEventListener("click", () => {
      buttons.forEach(btn => btn.classList.remove("active"));
      button.classList.add("active");
      showCards(button.dataset.filter);
    });
  });
});


// ============================
//   CAROUSEL TITANS (amélioré)
// ============================
const titans = [
  {
    bg: 'img/actionassaillant.jpg',
    nom: 'Titan Assaillant',
    taille: '15 mètres',
    pouvoirs: 'Liberté de mouvement, vision des mémoires futures',
    detenteur: { nom: 'Eren Jäger', img: 'img/Eren.png' },
    anciens: [
      { nom: 'Grisha Jäger', img: 'img/Grisha.webp' }
    ]
  },
  {
    bg: 'img/actioncuirasse.jpg',
    nom: 'Titan Cuirassé',
    taille: '15 mètres',
    pouvoirs: 'Armure protectrice sur tout le corps, résistance extrême',
    detenteur: { nom: 'Reiner Braun', img: 'img/Reiner.webp' },
    anciens: []
  },
  {
    bg: 'img/actioncolossal.jpg',
    nom: 'Titan Colossal',
    taille: '60 mètres',
    pouvoirs: 'Explosion thermique dévastatrice, transformation massive',
    detenteur: { nom: 'Armin Arlert', img: 'img/armin.jpg' },
    anciens: [
      { nom: 'Bertolt Hoover', img: 'img/bertolt.jpg' }
    ]
  },
  {
    bg: 'img/actionfeminin.jpg',
    nom: 'Titan Féminin',
    taille: '14 mètres',
    pouvoirs: 'Agilité supérieure, appel d\'autres Titans, durcissement',
    detenteur: { nom: 'Annie Leonhart', img: 'img/annie.jpg' },
    anciens: []
  },
  {
    bg: 'img/actionbestial.jpg',
    nom: 'Titan Bestial',
    taille: '17 mètres',
    pouvoirs: 'Lancer destructeur, contrôle des Titans purs (sang royal)',
    detenteur: { nom: 'Zeke Jäger', img: 'img/sig.jpg' },
    anciens: []
  },
  {
    bg: 'img/actioncharrette.jpg',
    nom: 'Titan Charrette',
    taille: '4 mètres',
    pouvoirs: 'Endurance exceptionnelle, forme quadrupède, transport d\'armes lourdes',
    detenteur: { nom: 'Pieck Finger', img: 'img/peak.webp' },
    anciens: []
  },
  {
    bg: 'img/actionmachoir.jpg',
    nom: 'Titan Mâchoire',
    taille: '5 mètres',
    pouvoirs: 'Mâchoires et griffes capables de briser n\'importe quoi',
    detenteur: { nom: 'Falco Grice', img: 'img/falco.jpg' },
    anciens: [
      { nom: 'Porco Galliard', img: 'img/porco.jpg' },
      { nom: 'Ymir', img: 'img/ymir.jpg' }
    ]
  },
  {
    bg: 'img/actionmarteau.jpg',
    nom: 'Titan Marteau d\'Armes',
    taille: '15 mètres',
    pouvoirs: 'Création d\'armes et de structures en cristal incassable',
    detenteur: { nom: 'Eren Jäger', img: 'img/Eren.png' },
    anciens: []
  },
  {
    bg: 'img/actionymir.jpg',
    nom: 'Titan Originel',
    taille: '13 mètres',
    pouvoirs: 'Contrôle de tous les Titans, mémoire des ancêtres',
    detenteur: { nom: 'Eren Jäger', img: 'img/Eren.png' },
    anciens: [
      { nom: 'Grisha Jäger', img: 'img/Grisha.webp' }
    ]
  },
  {
    bg: 'img/actionoriginel.jpg',
    nom: 'Titan d\'Ymir Fritz',
    taille: '15 mètres',
    pouvoirs: 'Source originelle du pouvoir des Titans, maîtrise absolue',
    detenteur: { nom: 'Ymir Fritz', img: 'img/ymirf.jpg' },
    anciens: []
  }
];

let titanIndex = 0;
const bgDiv   = document.getElementById('titanCarouselBg');
const descDiv = document.getElementById('titanDescription');
const prevBtn = document.getElementById('titanPrevBtn');
const nextBtn = document.getElementById('titanNextBtn');

function buildThumbStrip() {
  const strip = document.getElementById('titanThumbstrip');
  if (!strip) return;
  strip.innerHTML = '';
  titans.forEach((t, i) => {
    const img = document.createElement('img');
    img.src   = t.bg;
    img.alt   = t.nom;
    img.title = t.nom;
    img.className = 'titan-thumb' + (i === 0 ? ' active' : '');
    img.onclick = () => { titanIndex = i; showTitan(i); };
    strip.appendChild(img);
  });
}

function showTitan(idx) {
  const t = titans[idx];
  bgDiv.style.backgroundImage = `url('${t.bg}')`;

  // Compteur
  const counter = document.getElementById('titanCounter');
  if (counter) counter.textContent = `${idx + 1} / 10`;

  // Miniatures — active
  document.querySelectorAll('.titan-thumb').forEach((th, i) => {
    th.classList.toggle('active', i === idx);
    if (i === idx) th.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
  });

  // Panneau description
  descDiv.innerHTML = `
    <div class="titan-desc-name">${t.nom}</div>
    <div class="titan-desc-body">
      <div class="titan-desc-row">
        <span class="titan-desc-label">Taille</span>${t.taille}
      </div>
      <div class="titan-desc-row">
        <span class="titan-desc-label">Pouvoirs</span>${t.pouvoirs}
      </div>
      <div class="titan-desc-row titan-desc-holder">
        <div class="holder-avatar">
          <img src="${t.detenteur.img}" alt="${t.detenteur.nom}" onerror="this.style.display='none'">
        </div>
        <div>
          <span class="titan-desc-label">Détenteur actuel</span>
          ${t.detenteur.nom}
        </div>
      </div>
      ${t.anciens && t.anciens.length ? `
        <div class="titan-desc-row titan-desc-anciens">
          <span class="titan-desc-label">Anciens détenteurs</span>
          <div class="anciens-list">
            ${t.anciens.map(a => `
              <div class="ancien-item">
                <img src="${a.img}" alt="${a.nom}" onerror="this.style.display='none'">
                <small>${a.nom}</small>
              </div>
            `).join('')}
          </div>
        </div>
      ` : ''}
    </div>
  `;
}

if (bgDiv && descDiv && prevBtn && nextBtn) {
  buildThumbStrip();
  showTitan(titanIndex);
  prevBtn.onclick = () => {
    titanIndex = (titanIndex - 1 + titans.length) % titans.length;
    showTitan(titanIndex);
  };
  nextBtn.onclick = () => {
    titanIndex = (titanIndex + 1) % titans.length;
    showTitan(titanIndex);
  };
}


// ============================
//   QUIZ 1 — Connaissance
// ============================
const questions = [
  { question: "Qui est le protagoniste principal de l'Attaque des Titans ?", answers: ["Eren Jäger", "Levi Ackerman", "Armin Arlert", "Jean Kirstein"], correct: 0 },
  { question: "Quel est le nom du mur le plus extérieur ?", answers: ["Mur Sina", "Mur Maria", "Mur Rose", "Mur Reiss"], correct: 1 },
  { question: "Qui est le chef du Bataillon d'exploration au début de la série ?", answers: ["Erwin Smith", "Dot Pixis", "Hange Zoë", "Kenny Ackerman"], correct: 0 },
  { question: "Quel titan possède Annie Leonhart ?", answers: ["Titan Féminin", "Titan Cuirassé", "Titan Bestial", "Titan Colossal"], correct: 0 },
  { question: "Qui est le porteur du Titan Colossal après Bertholdt ?", answers: ["Armin Arlert", "Jean Kirstein", "Reiner Braun", "Eren Jäger"], correct: 0 },
  { question: "Quel est le nom du père d'Eren ?", answers: ["Grisha Jäger", "Zeke Jäger", "Kenny Ackerman", "Erwin Smith"], correct: 0 },
  { question: "Qui est la sœur adoptive d'Eren ?", answers: ["Mikasa Ackerman", "Historia Reiss", "Sasha Blouse", "Anka Rheinberger"], correct: 0 },
  { question: "Quel est le surnom de Levi ?", answers: ["Le Caporal-Chef", "Le Stratège", "Le Faucon", "Le Titan Tueur"], correct: 0 },
  { question: "Qui est le Titan Bestial ?", answers: ["Zeke Jäger", "Reiner Braun", "Porco Galliard", "Pieck Finger"], correct: 0 },
  { question: "Quel aliment Sasha adore-t-elle ?", answers: ["La pomme de terre", "Le pain", "Le fromage", "La viande"], correct: 0 },
  { question: "Qui est la Reine après la chute de la monarchie ?", answers: ["Historia Reiss", "Mikasa Ackerman", "Annie Leonhart", "Ymir"], correct: 0 },
  { question: "Combien de Titans Primordiaux existe-t-il ?", answers: ["9", "7", "13", "5"], correct: 0 },
  { question: "Qui a mangé Ymir pour obtenir le Titan Mâchoire ?", answers: ["Porco Galliard", "Pieck Finger", "Reiner Braun", "Annie Leonhart"], correct: 0 },
  { question: "Quel est le vrai nom de Krista Lenz ?", answers: ["Historia Reiss", "Ymir Fritz", "Carla Jäger", "Anka Rheinberger"], correct: 0 },
  { question: "Qui sont les deux Titans infiltrés dans le Bataillon d'exploration ?", answers: ["Reiner et Bertholdt", "Eren et Mikasa", "Jean et Connie", "Sasha et Historia"], correct: 0 },
  { question: "Quel est le nom du Titan de Pieck ?", answers: ["Titan Charrette", "Titan Féminin", "Titan Colossal", "Titan Mâchoire"], correct: 0 },
  { question: "Qui a tué la mère d'Eren ?", answers: ["Le Titan Souriant", "Le Titan Colossal", "Le Titan Bestial", "Le Titan Cuirassé"], correct: 0 },
  { question: "Combien d'années un porteur de Titan Primordial peut-il vivre ?", answers: ["13 ans", "7 ans", "20 ans", "10 ans"], correct: 0 },
  { question: "Qui est le créateur originel des Titans ?", answers: ["Ymir Fritz", "Grisha Jäger", "Karl Fritz", "Zeke Jäger"], correct: 0 },
  { question: "Quel est le nom du pouvoir d'Eren qui lui permet de contrôler les Titans ?", answers: ["Le Cri", "La Rage", "La Lumière", "Le Hurlement"], correct: 0 }
];

let current = 0;
let score = 0;

function showQuestion() {
  const q = questions[current];
  const pct = Math.round((current / questions.length) * 100);
  const pw = document.getElementById('quiz-progress-bar-wrap');
  if (pw) pw.innerHTML = `
    <div class="quiz-progress-bar-track">
      <div class="quiz-progress-bar-fill" style="width:${pct}%"></div>
    </div>
    <div class="quiz-progress-text">Question ${current + 1} / ${questions.length}</div>
  `;
  document.getElementById('quiz-question').innerHTML = `<h5>${current + 1}. ${q.question}</h5>`;
  document.getElementById('quiz-answers').innerHTML = q.answers.map((a, i) =>
    `<button class="btn btn-outline-primary w-100 my-1" onclick="selectAnswer(${i})">${a}</button>`
  ).join('');
  document.getElementById('quiz-score').innerHTML = '';
  const rw = document.getElementById('quiz-restart-wrap');
  if (rw) rw.innerHTML = '';
}

function selectAnswer(i) {
  const q = questions[current];
  const buttons = document.querySelectorAll('#quiz-answers button');
  buttons.forEach((btn, idx) => {
    btn.disabled = true;
    if (idx === q.correct) btn.classList.add('btn-success');
    if (idx === i && idx !== q.correct) btn.classList.add('btn-danger');
  });
  if (i === q.correct) score++;
  setTimeout(() => {
    current++;
    if (current < questions.length) {
      showQuestion();
    } else {
      const pw = document.getElementById('quiz-progress-bar-wrap');
      if (pw) pw.innerHTML = `
        <div class="quiz-progress-bar-track">
          <div class="quiz-progress-bar-fill" style="width:100%"></div>
        </div>
      `;
      document.getElementById('quiz-question').innerHTML = `<h4 style="text-align:center;color:#e63946;margin-bottom:8px;">🎉 Quiz terminé !</h4>`;
      document.getElementById('quiz-answers').innerHTML = '';
      document.getElementById('quiz-score').innerHTML = `Score&nbsp;: <span class="text-primary">${score} / ${questions.length}</span>`;
      const rw = document.getElementById('quiz-restart-wrap');
      if (rw) rw.innerHTML = `<button class="btn-recommencer" onclick="restartQuiz1()">🔄 Recommencer</button>`;
    }
  }, 1000);
}

function restartQuiz1() {
  current = 0;
  score = 0;
  showQuestion();
}

showQuestion();


// ============================
//   QUIZ 2 — Quel Titan es-tu ?
// ============================
const snkQuizQuestions = [
  {
    question: "Quel est ton style de combat préféré ?",
    choices: [
      { text: "Direct et brutal", titans: ["Assaillant", "Cuirassé"] },
      { text: "Stratégique et à distance", titans: ["Bestial", "Colossal"] },
      { text: "Rapide et agile", titans: ["Mâchoire", "Femelle"] },
      { text: "Endurant et utile", titans: ["Charrette"] },
      { text: "Créatif et imprévisible", titans: ["Marteau"] },
      { text: "Mystérieux ou ancestral", titans: ["Originel", "Ymir"] }
    ]
  },
  {
    question: "Quel est ton plus grand atout ?",
    choices: [
      { text: "La force et la ténacité", titans: ["Cuirassé", "Assaillant"] },
      { text: "La puissance destructrice", titans: ["Colossal", "Bestial"] },
      { text: "La rapidité", titans: ["Mâchoire"] },
      { text: "La polyvalence", titans: ["Femelle", "Charrette"] },
      { text: "L'ingéniosité", titans: ["Marteau"] },
      { text: "L'héritage ou la sagesse", titans: ["Originel", "Ymir"] }
    ]
  },
  {
    question: "Face à un ennemi plus fort, tu…",
    choices: [
      { text: "N'abandonnes jamais", titans: ["Assaillant", "Cuirassé"] },
      { text: "Utilises la ruse", titans: ["Bestial", "Originel"] },
      { text: "Comptes sur ta rapidité", titans: ["Mâchoire"] },
      { text: "Aides tes alliés", titans: ["Charrette", "Femelle"] },
      { text: "Crées une arme", titans: ["Marteau"] },
      { text: "Fais appel à l'histoire", titans: ["Ymir"] }
    ]
  },
  {
    question: "Quel environnement préfères-tu ?",
    choices: [
      { text: "Le front de la bataille", titans: ["Assaillant", "Cuirassé"] },
      { text: "Les hauteurs", titans: ["Bestial", "Colossal"] },
      { text: "Le mouvement", titans: ["Charrette"] },
      { text: "Les forêts", titans: ["Mâchoire"] },
      { text: "Les lieux symboliques", titans: ["Originel", "Marteau"] },
      { text: "Le monde des souvenirs", titans: ["Ymir", "Femelle"] }
    ]
  },
  {
    question: "Quel mot te décrit le mieux ?",
    choices: [
      { text: "Détermination", titans: ["Assaillant"] },
      { text: "Imposant", titans: ["Colossal"] },
      { text: "Solide", titans: ["Cuirassé"] },
      { text: "Polyvalent", titans: ["Charrette", "Femelle"] },
      { text: "Créatif", titans: ["Marteau"] },
      { text: "Éternel", titans: ["Originel", "Ymir"] }
    ]
  },
  {
    question: "Ta plus grande peur ?",
    choices: [
      { text: "Échouer", titans: ["Assaillant"] },
      { text: "Être impuissant", titans: ["Colossal"] },
      { text: "Être brisé", titans: ["Cuirassé"] },
      { text: "Perdre un allié", titans: ["Charrette"] },
      { text: "Être oublié", titans: ["Marteau", "Ymir"] },
      { text: "Perdre le contrôle", titans: ["Originel", "Bestial", "Femelle"] }
    ]
  },
  {
    question: "Quel est ton rapport à la liberté ?",
    choices: [
      { text: "Je me bats pour elle", titans: ["Assaillant"] },
      { text: "Je l'impose par la force", titans: ["Colossal", "Bestial"] },
      { text: "Je la défends", titans: ["Cuirassé"] },
      { text: "Je la transporte", titans: ["Charrette"] },
      { text: "Je la contemple à travers le temps", titans: ["Originel", "Ymir"] },
      { text: "Je l'adapte à chaque situation", titans: ["Femelle", "Marteau", "Mâchoire"] }
    ]
  },
  {
    question: "Quel pouvoir aimerais-tu posséder ?",
    choices: [
      { text: "Changer le destin", titans: ["Assaillant", "Originel"] },
      { text: "Déclencher la terreur", titans: ["Colossal", "Bestial"] },
      { text: "Être invincible", titans: ["Cuirassé"] },
      { text: "Être rapide et féroce", titans: ["Mâchoire"] },
      { text: "Créer des armes uniques", titans: ["Marteau"] },
      { text: "Voir le passé et le futur", titans: ["Ymir", "Femelle", "Charrette"] }
    ]
  },
  {
    question: "Quel est ton style de vie ?",
    choices: [
      { text: "Toujours en mouvement", titans: ["Charrette", "Mâchoire"] },
      { text: "Leader ou stratège", titans: ["Originel", "Bestial"] },
      { text: "Protecteur", titans: ["Cuirassé"] },
      { text: "Créatif", titans: ["Marteau"] },
      { text: "Adaptable", titans: ["Femelle"] },
      { text: "Mystérieux", titans: ["Ymir", "Colossal", "Assaillant"] }
    ]
  },
  {
    question: "Quel animal te représente le mieux ?",
    choices: [
      { text: "Loup", titans: ["Assaillant"] },
      { text: "Éléphant", titans: ["Colossal"] },
      { text: "Tortue", titans: ["Cuirassé"] },
      { text: "Cheval", titans: ["Charrette"] },
      { text: "Faucon", titans: ["Mâchoire"] },
      { text: "Serpent", titans: ["Ymir", "Originel", "Marteau", "Bestial", "Femelle"] }
    ]
  },
  {
    question: "Quel est ton plus grand rêve ?",
    choices: [
      { text: "Changer le monde", titans: ["Assaillant", "Originel"] },
      { text: "Être reconnu", titans: ["Colossal"] },
      { text: "Protéger les miens", titans: ["Cuirassé"] },
      { text: "Explorer le monde", titans: ["Charrette"] },
      { text: "Créer quelque chose d'unique", titans: ["Marteau"] },
      { text: "Comprendre l'origine de tout", titans: ["Ymir", "Femelle", "Bestial", "Mâchoire"] }
    ]
  },
  {
    question: "Quel est ton point faible ?",
    choices: [
      { text: "L'impulsivité", titans: ["Assaillant"] },
      { text: "La lenteur", titans: ["Colossal"] },
      { text: "La rigidité", titans: ["Cuirassé"] },
      { text: "La dépendance aux autres", titans: ["Charrette"] },
      { text: "La tristesse", titans: ["Ymir", "Originel"] },
      { text: "Le doute", titans: ["Femelle", "Marteau", "Mâchoire", "Bestial"] }
    ]
  },
  {
    question: "Quel type d'allié préfères-tu ?",
    choices: [
      { text: "Un meneur", titans: ["Originel", "Assaillant"] },
      { text: "Un géant", titans: ["Colossal"] },
      { text: "Un bouclier", titans: ["Cuirassé"] },
      { text: "Un soutien", titans: ["Charrette"] },
      { text: "Un éclaireur", titans: ["Mâchoire", "Femelle"] },
      { text: "Un guide", titans: ["Ymir", "Marteau", "Bestial"] }
    ]
  },
  {
    question: "Quel héritage veux-tu laisser ?",
    choices: [
      { text: "La liberté", titans: ["Assaillant"] },
      { text: "La peur", titans: ["Colossal", "Bestial"] },
      { text: "La protection", titans: ["Cuirassé"] },
      { text: "Le service", titans: ["Charrette"] },
      { text: "La création", titans: ["Marteau"] },
      { text: "L'origine", titans: ["Ymir", "Originel", "Femelle", "Mâchoire"] }
    ]
  }
];

const snkQuizScores = {
  "Assaillant": 0, "Colossal": 0, "Cuirassé": 0, "Charrette": 0,
  "Originel": 0, "Mâchoire": 0, "Femelle": 0, "Bestial": 0,
  "Marteau": 0, "Ymir": 0
};

let snkQuizCurrent = 0;

const snkQuizQuestionDiv = document.getElementById('snk-quiz-question');
const snkQuizChoicesDiv  = document.getElementById('snk-quiz-choices');
const snkQuizResultDiv   = document.getElementById('snk-quiz-result');
const snkQuizDiv         = document.getElementById('snk-quiz');

function snkQuizShowQuestion() {
  const pct = Math.round((snkQuizCurrent / snkQuizQuestions.length) * 100);
  const pw = document.getElementById('snk-quiz-progress-bar-wrap');
  if (pw) pw.innerHTML = `
    <div class="quiz-progress-bar-track">
      <div class="quiz-progress-bar-fill" style="width:${pct}%"></div>
    </div>
    <div class="quiz-progress-text">Question ${snkQuizCurrent + 1} / ${snkQuizQuestions.length}</div>
  `;
  snkQuizQuestionDiv.textContent = snkQuizQuestions[snkQuizCurrent].question;
  snkQuizChoicesDiv.innerHTML = '';
  snkQuizQuestions[snkQuizCurrent].choices.forEach((choice, idx) => {
    const btn = document.createElement('button');
    btn.className = 'snk-quiz-choice-btn';
    btn.textContent = choice.text;
    btn.onclick = () => snkQuizHandleChoice(idx, btn);
    snkQuizChoicesDiv.appendChild(btn);
  });
}

function snkQuizHandleChoice(idx, btn) {
  Array.from(snkQuizChoicesDiv.children).forEach(b => b.classList.remove('selected'));
  btn.classList.add('selected');
  const titans = snkQuizQuestions[snkQuizCurrent].choices[idx].titans;
  titans.forEach(t => snkQuizScores[t]++);
  setTimeout(() => {
    snkQuizCurrent++;
    if (snkQuizCurrent < snkQuizQuestions.length) {
      snkQuizShowQuestion();
    } else {
      snkQuizShowResult();
    }
  }, 200);
}

function snkQuizShowResult() {
  snkQuizDiv.classList.add('snk-quiz-hidden');
  snkQuizResultDiv.classList.remove('snk-quiz-hidden');

  const pw = document.getElementById('snk-quiz-progress-bar-wrap');
  if (pw) pw.innerHTML = `
    <div class="quiz-progress-bar-track">
      <div class="quiz-progress-bar-fill" style="width:100%"></div>
    </div>
  `;

  const titan = Object.keys(snkQuizScores).reduce((a, b) =>
    snkQuizScores[a] > snkQuizScores[b] ? a : b
  );

  const messages = {
    "Assaillant" : "Tu es le <b>Titan Assaillant</b>&nbsp;! Courageux, fonceur et déterminé, rien ne t'arrête.",
    "Colossal"   : "Tu es le <b>Titan Colossal</b>&nbsp;! Stratège et imposant, ta présence change le cours de la bataille.",
    "Cuirassé"   : "Tu es le <b>Titan Cuirassé</b>&nbsp;! Protecteur et résistant, tu fais front contre l'adversité.",
    "Charrette"  : "Tu es le <b>Titan Charrette</b>&nbsp;! Polyvalent et endurant, tu soutiens tes alliés sans relâche.",
    "Originel"   : "Tu es le <b>Titan Originel</b>&nbsp;! Leader naturel, tu as le pouvoir de changer le monde.",
    "Mâchoire"   : "Tu es le <b>Titan Mâchoire</b>&nbsp;! Rapide et féroce, tu attaques là où on t'attend le moins.",
    "Femelle"    : "Tu es le <b>Titan Féminin</b>&nbsp;! Adaptable et tenace, tu fais face à toutes les situations.",
    "Bestial"    : "Tu es le <b>Titan Bestial</b>&nbsp;! Rusé et imprévisible, tu surprends toujours tes ennemis.",
    "Marteau"    : "Tu es le <b>Titan Marteau d'Armes</b>&nbsp;! Créatif et puissant, tu façonnes ton propre destin.",
    "Ymir"       : "Tu es le <b>Titan d'Ymir</b>&nbsp;! L'origine de tout, tu portes le poids de l'histoire."
  };

  snkQuizResultDiv.innerHTML = `<h2>✨ Résultat</h2><p>${messages[titan] || ''}</p>`;

  const rw = document.getElementById('snk-quiz-restart-wrap');
  if (rw) {
    rw.classList.remove('snk-quiz-hidden');
    rw.innerHTML = `<button class="btn-recommencer" onclick="restartQuiz2()">🔄 Recommencer</button>`;
  }
}

function restartQuiz2() {
  Object.keys(snkQuizScores).forEach(k => snkQuizScores[k] = 0);
  snkQuizCurrent = 0;
  snkQuizDiv.classList.remove('snk-quiz-hidden');
  snkQuizResultDiv.classList.add('snk-quiz-hidden');
  const rw = document.getElementById('snk-quiz-restart-wrap');
  if (rw) rw.classList.add('snk-quiz-hidden');
  snkQuizShowQuestion();
}

snkQuizShowQuestion();

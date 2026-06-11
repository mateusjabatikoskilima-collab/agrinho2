const menuBtn = document.getElementById('menuBtn');
const navLinks = document.getElementById('navLinks');

menuBtn.addEventListener('click', () => {
  navLinks.classList.toggle('active');
});

const questions = [
  {
    question: 'Qual prática ajuda a proteger o solo contra erosão?',
    answers: ['Queimar a palhada', 'Plantio direto', 'Desmatar beira de rio'],
    correct: 1
  },
  {
    question: 'O que é sustentabilidade no agro?',
    answers: ['Produzir cuidando do ambiente', 'Usar tudo sem controle', 'Parar toda produção'],
    correct: 0
  },
  {
    question: 'Qual tecnologia pode ajudar no uso correto de água?',
    answers: ['Irrigação inteligente', 'Desperdício de água', 'Retirar mata ciliar'],
    correct: 0
  },
  {
    question: 'Por que preservar matas próximas aos rios?',
    answers: ['Para proteger a água', 'Para poluir mais', 'Para aumentar erosão'],
    correct: 0
  }
];

let currentQuestion = 0;
let score = 0;

const questionEl = document.getElementById('question');
const answersEl = document.getElementById('answers');
const resultEl = document.getElementById('result');
const nextBtn = document.getElementById('nextBtn');

function loadQuestion() {
  const item = questions[currentQuestion];
  questionEl.textContent = item.question;
  answersEl.innerHTML = '';
  resultEl.textContent = '';

  item.answers.forEach((answer, index) => {
    const button = document.createElement('button');
    button.className = 'answer-btn';
    button.textContent = answer;
    button.addEventListener('click', () => checkAnswer(button, index));
    answersEl.appendChild(button);
  });
}

function checkAnswer(button, index) {
  const item = questions[currentQuestion];
  const buttons = document.querySelectorAll('.answer-btn');
  buttons.forEach(btn => btn.disabled = true);

  if (index === item.correct) {
    button.classList.add('correct');
    resultEl.textContent = '✅ Acertou! Você ganhou uma moeda sustentável!';
    score++;
  } else {
    button.classList.add('wrong');
    buttons[item.correct].classList.add('correct');
    resultEl.textContent = '❌ Quase! A resposta certa apareceu em verde.';
  }
}

nextBtn.addEventListener('click', () => {
  currentQuestion++;

  if (currentQuestion >= questions.length) {
    questionEl.textContent = `Fim da fase! Sua pontuação foi ${score}/${questions.length}.`;
    answersEl.innerHTML = '';
    resultEl.textContent = score >= 3 ? '🏆 Parabéns, você entende de agro sustentável!' : '🌱 Continue estudando para passar de fase!';
    nextBtn.textContent = 'Jogar novamente';
    currentQuestion = -1;
    score = 0;
    return;
  }

  nextBtn.textContent = 'Próxima pergunta';
  loadQuestion();
});

document.querySelectorAll('.faq-question').forEach(button => {
  button.addEventListener('click', () => {
    const answer = button.nextElementSibling;
    answer.classList.toggle('show');
  });
});

loadQuestion();

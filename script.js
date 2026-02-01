let numeroSecret;
let intentsMaxims = 0;
let intentsFets = 0;

const inputIntents = document.querySelector('header input[type="number"]');
const btnGuardar = document.querySelectorAll('.btn')[0];
const btnReinicia = document.querySelectorAll('.btn')[1];
const inputGuess = document.querySelector('.guess');
const btnProva = document.querySelectorAll('.btn')[2];
const missatge = document.querySelector('.zona-missatge');
const intentsRestantsText = document.querySelector('.zona-joc p');
const body = document.querySelector('body');

function guardarIntents() {
  const valor = Number(inputIntents.value);
  if (valor > 0) {
    intentsMaxims = valor;
    intentsFets = 0;
    numeroSecret = Math.floor(Math.random() * 100) + 1;
    missatge.textContent = "Comencem la partida!!";
    intentsRestantsText.textContent = `Intents restants: ${intentsMaxims}`;
    body.style.backgroundColor = "#222";
  } else {
    missatge.textContent = "Introdueix un nombre d’intents vàlid (>0)!";
  }
}

function jugar() {
  if (intentsMaxims === 0) {
    missatge.textContent = "Primer has de guardar els intents!";
    return;
  }

  const guess = Number(inputGuess.value);
  if (guess < 1 || guess > 100) {
    missatge.textContent = "El número ha d'estar entre 1 i 100!";
    return;
  }

  intentsFets++;
  const intentsRestants = intentsMaxims - intentsFets;
  intentsRestantsText.textContent = `Intents restants: ${intentsRestants}`;

  if (guess === numeroSecret) {
    missatge.textContent = "🎉 Correcte, has endevinat el número!";
    body.style.backgroundColor = "green";
  } else if (intentsRestants === 0) {
    missatge.textContent = `💥 Has perdut! El número era ${numeroSecret}`;
    body.style.backgroundColor = "red";
  } else if (guess > numeroSecret) {
    missatge.textContent = "El número secret és més PETIT!";
  } else {
    missatge.textContent = "El número secret és més GRAN!";
  }
}

function reiniciaJoc() {
  intentsMaxims = 0;
  intentsFets = 0;
  numeroSecret = undefined;
  inputIntents.value = "";
  inputGuess.value = "";
  missatge.textContent = "Comencem una nova partida!";
  intentsRestantsText.textContent = "Intents restants: 0";
  body.style.backgroundColor = "#222";
}

btnGuardar.addEventListener('click', guardarIntents);
btnProva.addEventListener('click', jugar);
btnReinicia.addEventListener('click', reiniciaJoc);

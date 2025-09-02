const players = ["Susan Calvin", "Bogert", "Lanning", "Ash", "Quinn"];
let herbie = "";
let questionCount = 0;

function startGame() {
  herbie = players[Math.floor(Math.random() * players.length)];
  const container = document.getElementById("players");
  container.innerHTML = "";

  players.forEach((name) => {
    const div = document.createElement("div");
    div.className = "player";
    div.innerText = name;
    container.appendChild(div);
  });

  log(`Herbie foi escolhido (em segredo). Tente descobrir quem é!`);
  console.log("Herbie é:", herbie);
}

function makeQuestion() {
  const asker = prompt("Quem faz a pergunta? (Digite um nome)").trim();
  const target = prompt("Para quem é a pergunta? (Digite um nome)").trim();
  const question = prompt("Qual a pergunta?").trim();

  console.log("Asker digitado:", asker);
  console.log("Target digitado:", target);

  const lowerPlayers = players.map(p => p.toLowerCase());

  if (!lowerPlayers.includes(asker.toLowerCase()) || !lowerPlayers.includes(target.toLowerCase())) {
    log("Jogador inválido. Use nomes corretos, por favor!");
    console.log("Jogador inválido:", asker, target);
    return;
  }

  questionCount++;
  const answer = generateAnswer(target, question);
  log(`${capitalize(asker)} perguntou para ${capitalize(target)}: "${question}"`);
  log(`Resposta: "${answer}"`);
}

function generateAnswer(target, question) {
  if (target.toLowerCase() === herbie.toLowerCase()) {
    return "Claro que sim! 😊 (mesmo que não seja verdade)";
  } else {
    return Math.random() > 0.5
      ? "Sim, com certeza."
      : "Acho que não.";
  }
}

function accuse() {
  const accuser = prompt("Quem está acusando?").trim();
  const suspect = prompt("Quem você acha que é Herbie?").trim();

  console.log("Accuser digitado:", accuser);
  console.log("Suspect digitado:", suspect);

  const lowerPlayers = players.map(p => p.toLowerCase());

  if (!lowerPlayers.includes(accuser.toLowerCase()) || !lowerPlayers.includes(suspect.toLowerCase())) {
    log("Jogador inválido. Use nomes corretos, por favor!");
    console.log("Jogador inválido na acusação:", accuser, suspect);
    return;
  }

  if (suspect.toLowerCase() === herbie.toLowerCase()) {
    log(`✅ ${capitalize(accuser)} acertou! ${capitalize(suspect)} era realmente o Herbie!`);
  } else {
    log(`❌ ${capitalize(accuser)} errou. ${capitalize(suspect)} não é o Herbie.`);
  }
}

function log(message) {
  const logBox = document.getElementById("log");
  logBox.innerHTML += `<p>${message}</p>`;
  logBox.scrollTop = logBox.scrollHeight;
}

function capitalize(text) {
  return text
    .toLowerCase()
    .split(' ')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
}

startGame();


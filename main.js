// let nome = prompt("Digite o seu nome!")?.trim();
let nome = "";
let numRandon;

if (!nome) {
  nome = "jogador";
}

function jogar() {
  const wantPlay = confirm(`E aí, ${nome}! Quer jogar?`);

  if (!wantPlay) {
    alert("Raleu viu mofi, raleu.");
    return;
  }

  // Reinicia os valores quando o botão JOGAR é clicado novamente.
  tries = 0;
  score = 100;
  numRandon = chooseDifficulty();

  goodLuck();

  while (true) {
    const num = prompt(
      "Qual número tu quer, ein! Se não digitar nada o jogo acaba!",
    );

    // Verifica a desistência antes de chamar num.trim().
    if (gameOver(tries, score, num)) {
      return;
    }

    const yourTry = Number(num.trim());
    const gotIt = checkNumber(yourTry, numRandon);

    tries++;

    if (gotIt) {
      return;
    }

    // Verifica o limite depois de contabilizar o chute.
    if (gameOver(tries, score, num)) {
      return;
    }

    wantTip(false);
  }
}

if (gameOver(tries, score, num)) {
  return;
}

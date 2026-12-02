// let nome = prompt("Digite o seu nome!")?.trim();
let nome = "";
let numRandon;
let score = 0;
let tries = 0;

if (!nome) {
  nome = "jogador";
}

function jogar() {
  let wantPlay = confirm(`E aí, ${nome}! Quer jogar?`);
  numRandon = chooseDifficulty();

  while (wantPlay) {
    let gotIt = false;

    goodLuck();

    while (!gotIt) {
      const num = prompt("Qual número tu quer, ein! Se não digitar nada o jogo acaba!");

      if(num === null) {
        alert(`Você desistiu. O número era ${numRandon}.`);
        break;
      }

      const yourTry = Number(num.trim());
      gotIt = checkNumber(yourTry, numRandon);

      tries++;

      if (tries >= 5) {
        gotIt = confirm(`Suas tentativas acabaram (tries=${tries}).`);
      }

      gotIt = confirm(`Seu score foi ${score}. Quer jogar novamente?`);
    }
  }

  alert("Raleu viu mofi, raleu.");
}

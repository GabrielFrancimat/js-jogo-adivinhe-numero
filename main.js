// let nome = prompt("Digite o seu nome!")?.trim();
let nome = "";
let numRandon;
let score = 100;
let tries = 0;

if (!nome) {
  nome = "jogador";
}

function jogar() {
  let wantPlay = confirm(`E aí, ${nome}! Quer jogar?`);
  numRandon = chooseDifficulty();

  while (wantPlay) {
    let gotIt = false;
    let tip = false;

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
      } else if (tries == 3) {
        tip = confirm(`Você acabou de ganhar direito a uma dica, vai querer ?`);

        if (tip) {
          if (numRandon % 2 == 0) {
            console.log(`O número sorteado é PAR!!`);
          } else {
            console.log(`O número sorteado é ÍMPAR!!`);
          }
        }
      }
      

      if (score <= 0) gotIt = confirm(`Seus pontos acabaram (scores=${score}).`);

      gotIt = confirm(`Seu score foi ${score}. Quer jogar novamente?`);
    }
  }

  alert("Raleu viu mofi, raleu.");
}

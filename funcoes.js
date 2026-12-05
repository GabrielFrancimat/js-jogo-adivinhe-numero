function chooseDifficulty() {
  let difficulty;
  let validChoice = false;

  while (!validChoice) {
    difficulty = prompt(
      `Escolha a sua dificuldade: 1 (1 a 10), 2 (1 a 50) ou 3 (1 a 100).`,
    );
    difficulty = Number(difficulty);

    if (
      difficulty === "" ||
      !Number.isInteger(difficulty) ||
      difficulty < 1 ||
      difficulty > 3
    ) {
      alert("Escolhe uma dificuldade entre 1 e 3, CABORÉ!");
    } else {
      validChoice = true;
    }
  }

  switch (difficulty) {
    case 1:
      return (numRandon = Math.floor(Math.random() * 10) + 1);
    case 2:
      return (numRandon = Math.floor(Math.random() * 50) + 1);
    case 3:
      return (numRandon = Math.floor(Math.random() * 100) + 1);
  }

  console.log(numRandon);
}

function checkNumber(yourTry, numRandon) {
  if (
    yourTry === "" ||
    !Number.isInteger(yourTry) ||
    yourTry < 1 ||
    yourTry > 10
  ) {
    alert("Coloca um número entre 1 e 10, CABORÉ!");

    return false;
  }

  if (yourTry === numRandon) {
    if (tries == 1) {
      console.log(`Incrível, de primeira!!`);
    } else if (tries >= 2 && tries <= 3) {
      console.log(`Muito bem!`);
    } else if (tries >= 4 && tries <= 5) {
      console.log(`Ufa, foi por pouco!`);
    }

    console.log(`Seu score: ${score}`);

    return true;
  } else if (yourTry > numRandon) {
    alert("Quase, diminui isso aí homi! Cuida, RAI de novo");
    score -= 20;
    return false;
  } else {
    alert("Quase, só marrum poquim! Cuida, RAI de novo");
    score -= 20;
    return false;
  }
}

function wantTip(tip) {
  if (tries == 3) {
    tip = confirm(`Você acabou de ganhar direito a uma dica, vai querer ?`);

    if (tip) {
      if (numRandon % 2 == 0) {
        console.log(`O número sorteado é PAR!!`);
      } else {
        console.log(`O número sorteado é ÍMPAR!!`);
      }
    }
  }
}

function gameOver(tries, score, num) {
  if (tries == 5 || score <= 0) {
    alert(`Fim de Jogo suas tentativas: (tries=${tries}).`);
    return true;
  }

  if (num === null || num.trim() === "") {
    alert(`Você desistiu. O número era ${numRandon}.`);
    return true;
  }

  return false;
}

function goodLuck() {
  console.log("Boa Sorte! Ramo simbora! Tenta acertar entre 1 e 10.");
}

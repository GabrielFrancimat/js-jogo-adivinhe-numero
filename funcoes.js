function chooseDifficulty() {
    let difficulty;
    let validChoice = false;

    while(!validChoice) {
        difficulty = prompt(`Escolha a sua dificuldade: 1 (1 a 10), 2 (1 a 50) ou 3 (1 a 100).`);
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
        return numRandon = Math.floor(Math.random() * 10) + 1;
    case 2:
        return numRandon = Math.floor(Math.random() * 50) + 1;
    case 3:
        return numRandon = Math.floor(Math.random() * 100) + 1;
    }

    console.log(numRandon);
};

function checkNumber(yourTry, numRandon) {
    if (
      yourTry === "" ||
      !Number.isInteger(yourTry) ||
      yourTry < 1 ||
      yourTry > 10
    ) {
      return alert("Coloca um número entre 1 e 10, CABORÉ!");
    }

    if (yourTry === numRandon) {
      console.log(`Acertou em ${tries} tentativa(s)!`);
      console.log(`Seu score: ${score}`);

      return true;

    } else if (yourTry > numRandon) {
      alert("Quase, diminui isso aí homi! Cuida, RAI de novo");
      score-=20;
    } else {
      alert("Quase, só marrum poquim! Cuida, RAI de novo");
      score-=20;
    }
}

function goodLuck() {
    console.log("Boa Sorte! Ramo simbora! Tenta acertar entre 1 e 10.");
}



let currentPlayer = 1;
let score1 = 0;
let score2 = 0;
let gameOver = false;

function rollDice() {

    if (gameOver) return;

    let randomNumber = Math.floor(Math.random() * 6) + 1;

    if (currentPlayer === 1) {

        score1 += randomNumber;
        document.getElementById("score1").innerText = score1;
        document.getElementById("dice1").innerText = getDiceFace(randomNumber);

        if (score1 >= 20) {
            document.getElementById("status").innerText = "🏆 Player 1 Wins!";
            gameOver = true;
            return;
        }

        currentPlayer = 2;
        switchActivePlayer();

    } else {

        score2 += randomNumber;
        document.getElementById("score2").innerText = score2;
        document.getElementById("dice2").innerText = getDiceFace(randomNumber);

        if (score2 >= 20) {
            document.getElementById("status").innerText = "🏆 Player 2 Wins!";
            gameOver = true;
            return;
        }

        currentPlayer = 1;
        switchActivePlayer();
    }

    document.getElementById("status").innerText = 
        "Player " + currentPlayer + " Turn";
}

function switchActivePlayer() {
    document.getElementById("player1").classList.toggle("active");
    document.getElementById("player2").classList.toggle("active");
}

function getDiceFace(number) {
    const faces = ["⚀","⚁","⚂","⚃","⚄","⚅"];
    return faces[number - 1];
}

function newGame() {
    score1 = 0;
    score2 = 0;
    currentPlayer = 1;
    gameOver = false;

    document.getElementById("score1").innerText = 0;
    document.getElementById("score2").innerText = 0;
    document.getElementById("dice1").innerText = "🎲";
    document.getElementById("dice2").innerText = "🎲";
    document.getElementById("status").innerText = "Player 1 Turn";

    document.getElementById("player1").classList.add("active");
    document.getElementById("player2").classList.remove("active");
}

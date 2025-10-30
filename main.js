    let humanScore = 0;
    let computerScore = 0;
    const gameState = document.querySelector("#gameState");
    function updateState() {
        gameState.textContent = ` ${chickenDinner} You chose: ${humanChoice} | Computer chose: ${computerChoice}`;
    }
    const scoreboard = document.querySelector("#scoreboard");
    function updateScoreboard() {
        scoreboard.textContent = `Round ${round} results: Human: ${humanScore} | Computer: ${computerScore}`;
    }

    let humanChoice = "";
    let computerChoice = "";
    let chickenDinner = "";
    let round = 0;


    function getComputerChoice() {
        let random = Math.random();
        if (random >= 0.666) {
            return "Rock";
        } else if (random <= 0.333) {
            return "Paper";
        } else {
            return "Scissors";
        }
    }

    function playRound(humanPick, computerPick) {
        if (humanPick === computerPick) {
            console.log("Draw! Two " + humanPick + "s");
            round++;
            chickenDinner = "Draw!";
        } else if (
            (humanPick === "Scissors" && computerPick === "Paper") ||
            (humanPick === "Paper" && computerPick === "Rock") ||
            (humanPick === "Rock" && computerPick === "Scissors")
        ) {
            console.log("You win! " + humanPick + " beats " + computerPick);
            round++;
            chickenDinner = "Win!";
            humanScore++;
        } else {
            console.log("You lose! " + computerPick + " beats " + humanPick);
            round++;
            computerScore++;
            chickenDinner = "Loss!";
        }

        updateScoreboard();
        updateState();
    }

    function getHumanChoice() {
        const choosingRock = document.querySelector("#choosingRock");
        const choosingPaper = document.querySelector("#choosingPaper");
        const choosingScissors = document.querySelector("#choosingScissors");
        choosingRock.addEventListener("click", rockFunction);
        function rockFunction() {
            humanChoice = "Rock";
            computerChoice = getComputerChoice();
            playRound(humanChoice, computerChoice);
        }
        choosingPaper.addEventListener("click", paperFunction);
        function paperFunction() {
            humanChoice = "Paper";
            computerChoice = getComputerChoice();
            playRound(humanChoice, computerChoice);
        }
        choosingScissors.addEventListener("click", scissorsFunction);
        function scissorsFunction() {
            humanChoice = "Scissors";
            computerChoice = getComputerChoice();
            playRound(humanChoice, computerChoice);
        }
    }
    getHumanChoice();

// -------------------------------
// SELECTING ELEMENTS
// -------------------------------
let boxes = document.querySelectorAll(".box");
let resetBtn = document.querySelector("#reset-btn");
let newGameBtn = document.querySelector("#new-btn");

let msgContainer = document.querySelector(".msg-container");
let msg = document.querySelector("#msg");

let tossContainer = document.querySelector(".toss-container");
let tossBtn = document.querySelector("#toss-btn");
let tossResult = document.querySelector("#toss-result");
let chooseXBtn = document.querySelector("#choose-x");
let chooseOBtn = document.querySelector("#choose-o");

let turnIndicator = document.querySelector("#turn-indicator");

// Name Popup
let namePopup = document.querySelector("#name-popup");
let p1Input = document.querySelector("#p1-name");
let p2Input = document.querySelector("#p2-name");
let saveNameBtn = document.querySelector("#save-names");

// Scoreboard Elements
let sbP1 = document.querySelector("#sb-p1");
let sbP2 = document.querySelector("#sb-p2");
let scoreP1 = document.querySelector("#score-p1");
let scoreP2 = document.querySelector("#score-p2");
let scoreDraw = document.querySelector("#score-draw");

// Sounds
let bgMusic = document.querySelector("#bg-music");
let clickSound = document.querySelector("#click-sound");
let winSound = document.querySelector("#win-sound");
let drawSound = document.querySelector("#draw-sound");
let resetSound = document.querySelector("#reset-sound");

// -------------------------------
// GAME STATE VARIABLES
// -------------------------------
let player1Name = "";
let player2Name = "";

let player1Score = 0;
let player2Score = 0;
let drawScore = 0;

let player1Marker = "";
let player2Marker = "";
let currentMarker = "";

let tossWinner = "";
let tossDone = false;
let gameActive = false;
let musicStarted = false;

// Winning Patterns
const winPatterns = [
    [0,1,2],[0,3,6],[0,4,8],[1,4,7],
    [2,5,8],[2,4,6],[3,4,5],[6,7,8]
];

// -------------------------------
// HELPER FUNCTIONS
// -------------------------------
const disableBoxes = () => {
    boxes.forEach(b => b.disabled = true);
};

const enableBoxes = () => {
    boxes.forEach(b => {
        b.disabled = false;
        b.innerText = "";
    });
};

const updateTurnIndicator = () => {
    if (!gameActive) return;
    let currentPlayer = (currentMarker === player1Marker ? player1Name : player2Name);
    turnIndicator.innerText = `${currentPlayer} (${currentMarker}) turn`;
};

// -------------------------------
// NAME POPUP LOGIC
// -------------------------------
saveNameBtn.addEventListener("click", () => {
    if (p1Input.value.trim() === "" || p2Input.value.trim() === "") {
        alert("Please enter both names");
        return;
    }

    player1Name = p1Input.value.trim();
    player2Name = p2Input.value.trim();

    // Modify label but keep span (so scoreboard stays connected)
    sbP1.childNodes[0].nodeValue = `${player1Name}: `;
    sbP2.childNodes[0].nodeValue = `${player2Name}: `;

    namePopup.style.display = "none";
    turnIndicator.innerText = "Now do the toss to start!";
});

// -------------------------------
// TOSS LOGIC
// -------------------------------
tossBtn.addEventListener("click", () => {
    if (!musicStarted) {
        bgMusic.volume = 0.4;
        bgMusic.play();
        musicStarted = true;
    }

    tossWinner = Math.random() < 0.5 ? player1Name : player2Name;
    tossDone = true;

    tossResult.innerText = `${tossWinner} won the toss! Choose your marker.`;
});

// -------------------------------
// MARKER SELECTION
// -------------------------------
const setMarkers = (choice) => {
    if (!tossDone) return;

    if (tossWinner === player1Name) {
        player1Marker = choice;
        player2Marker = (choice === "X" ? "O" : "X");
    } else {
        player2Marker = choice;
        player1Marker = (choice === "X" ? "O" : "X");
    }

    currentMarker = (tossWinner === player1Name ? player1Marker : player2Marker);

    tossContainer.classList.add("hide");
    gameActive = true;
    enableBoxes();
    updateTurnIndicator();
};

chooseXBtn.addEventListener("click", () => setMarkers("X"));
chooseOBtn.addEventListener("click", () => setMarkers("O"));

// -------------------------------
// CHECK WINNER
// -------------------------------
const checkWinner = () => {
    for (let pattern of winPatterns) {
        let [a, b, c] = pattern;

        if (
            boxes[a].innerText &&
            boxes[a].innerText === boxes[b].innerText &&
            boxes[a].innerText === boxes[c].innerText
        ) {
            showWinner(boxes[a].innerText);
            return;
        }
    }

    if ([...boxes].every(b => b.innerText !== "")) {
        showDraw();
    }
};

// -------------------------------
// SHOW WINNER
// -------------------------------
const showWinner = (winnerMarker) => {
    let winnerName = (winnerMarker === player1Marker ? player1Name : player2Name);

    msg.innerText = `${winnerName} wins (${winnerMarker}) 🎉`;
    msgContainer.classList.remove("hide");

    if (winnerMarker === player1Marker) {
        player1Score++;
        scoreP1.innerText = player1Score;
    } else {
        player2Score++;
        scoreP2.innerText = player2Score;
    }

    winSound.play();
    disableBoxes();
    gameActive = false;
};

// -------------------------------
// SHOW DRAW
// -------------------------------
const showDraw = () => {
    msg.innerText = "Match Draw 🤝";
    msgContainer.classList.remove("hide");

    drawScore++;
    scoreDraw.innerText = drawScore;

    drawSound.play();
    gameActive = false;
};

// -------------------------------
// BOX CLICK EVENT
// -------------------------------
boxes.forEach(box => {
    box.addEventListener("click", () => {
        if (!gameActive || box.innerText !== "") return;

        clickSound.play();
        box.innerText = currentMarker;

        checkWinner();

        if (gameActive) {
            currentMarker = (currentMarker === player1Marker ? player2Marker : player1Marker);
            updateTurnIndicator();
        }
    });
});

// -------------------------------
// RESET GAME
// -------------------------------
const resetGame = () => {
    enableBoxes();
    msgContainer.classList.add("hide");
    tossContainer.classList.remove("hide");

    player1Marker = "";
    player2Marker = "";
    currentMarker = "";
    tossDone = false;

    turnIndicator.innerText = "Do the toss to start!";
    tossResult.innerText = "Click Toss to decide who goes first";

    resetSound.play();
};

resetBtn.addEventListener("click", resetGame);
newGameBtn.addEventListener("click", resetGame);

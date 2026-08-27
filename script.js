/* =========================================
   inGT · SISTEMA DE FLASHCARDS
========================================= */

let currentIndex = -1;
let seenCards = new Set();
let difficultCards = new Set();
const cardImages = {
    6: "pcr-etapas.png",
    9: "primers.png",
    15: "clonamiento.png",
    19: "sticky-blunt.png",
    24: "gateway.png",
    25: "gibson.png",
    26: "golden-gate.png",
    28: "expresion.png",
    33: "bl21.png",
    34: "gal4.png",
    36: "hybrid.png",
    37: "tet.png",
    48: "choque-termico.png",
    50: "electroporacion.png",
    52: "conjugacion.png",
    54: "fagos.png",
    55: "transduccion.png",
    57: "hongos.png",
    60: "agrobacterium.png",
    61: "binario.png",
    63: "biobalistica.png"
};
let currentCategory = "Todas";
let rotation = 0;
let spinning = false;
let difficultMode = false;


/* =========================================
   ELEMENTOS
========================================= */

const flashcard = document.getElementById("flashcard");
const question = document.getElementById("question");
const answer = document.getElementById("answer");
const cardImage = document.getElementById("cardImage");
const category = document.getElementById("cardCategory");

const wheel = document.getElementById("wheel");
const spinButton = document.getElementById("spinButton");

const nextButton = document.getElementById("nextButton");
const previousButton = document.getElementById("previousButton");

const knownButton = document.getElementById("knownButton");
const hardButton = document.getElementById("hardButton");

const progress = document.getElementById("progress");
const progressText = document.getElementById("progressText");
const difficultText = document.getElementById("difficultText");

const difficultButton = document.getElementById("difficultButton");
const difficultCount = document.getElementById("difficultCount");

const categoryButtons =
    document.querySelectorAll(".category");


/* =========================================
   TARJETAS DISPONIBLES
========================================= */

function getAvailableCards() {

    return flashcards
        .map((card, index) => ({
            card,
            index
        }))
        .filter(item => {

            const matchesCategory =
                currentCategory === "Todas" ||
                item.card.category === currentCategory;

            const matchesDifficulty =
                !difficultMode ||
                difficultCards.has(item.index);

            const notSeen =
                !seenCards.has(item.index);

            return (
                matchesCategory &&
                matchesDifficulty &&
                notSeen
            );

        });

}


/* =========================================
   TARJETA ALEATORIA
========================================= */

function getRandomCard() {

    let available =
        getAvailableCards();


    if (available.length === 0) {

        seenCards.clear();

        available =
            getAvailableCards();

    }


    if (available.length === 0) {
        return -1;
    }


    const randomPosition =
        Math.floor(
            Math.random() * available.length
        );


    return available[randomPosition].index;

}


/* =========================================
   MOSTRAR TARJETA
========================================= */

function showCard(index) {

    if (
        index < 0 ||
        index >= flashcards.length
    ) {
        return;
    }


    currentIndex = index;


    const selectedCard =
        flashcards[index];


    question.textContent =
        selectedCard.question;


    answer.textContent =
        selectedCard.answer;
        const cardNumber = index + 1;

const imageFile = cardImages[cardNumber];

if (imageFile) {
    cardImage.src = imageFile;
    cardImage.alt = `Imagen explicativa de la tarjeta ${cardNumber}`;
    cardImage.style.display = "block";
} else {
    cardImage.src = "";
    cardImage.alt = "";
    cardImage.style.display = "none";
}


    category.textContent =
        selectedCard.category;


    flashcard.classList.remove(
        "flipped"
    );


    seenCards.add(index);


    updateProgress();

}


/* =========================================
   RULETA
========================================= */

function spinWheel() {

    if (spinning) {
        return;
    }


    spinning = true;


    const selectedIndex =
        getRandomCard();


    if (selectedIndex === -1) {

        spinning = false;

        alert(
            "No hay tarjetas disponibles para esta selección."
        );

        return;

    }


    rotation +=
        1440 +
        Math.floor(
            Math.random() * 720
        );


    wheel.style.transform =
        `rotate(${rotation}deg)`;


    setTimeout(() => {

        showCard(selectedIndex);

        spinning = false;

    }, 1200);

}


/* =========================================
   SIGUIENTE
========================================= */

function nextCard() {

    const nextIndex =
        getRandomCard();


    if (nextIndex !== -1) {
        showCard(nextIndex);
    }

}


/* =========================================
   ANTERIOR
========================================= */

function previousCard() {

    if (currentIndex === -1) {
        return;
    }


    let previousIndex =
        currentIndex - 1;


    while (
        previousIndex >= 0 &&
        currentCategory !== "Todas" &&
        flashcards[previousIndex].category !==
            currentCategory
    ) {

        previousIndex--;

    }


    if (previousIndex < 0) {

        previousIndex =
            flashcards.length - 1;


        if (currentCategory !== "Todas") {

            while (
                previousIndex >= 0 &&
                flashcards[previousIndex].category !==
                    currentCategory
            ) {

                previousIndex--;

            }

        }

    }


    if (previousIndex >= 0) {
        showCard(previousIndex);
    }

}


/* =========================================
   VOLTEAR TARJETA
========================================= */

flashcard.addEventListener(
    "click",
    () => {

        flashcard.classList.toggle(
            "flipped"
        );

    }
);


/* =========================================
   BOTÓN RULETA
========================================= */

spinButton.addEventListener(
    "click",
    event => {

        event.stopPropagation();

        spinWheel();

    }
);


/* =========================================
   BOTÓN SIGUIENTE
========================================= */

nextButton.addEventListener(
    "click",
    event => {

        event.stopPropagation();

        nextCard();

    }
);


/* =========================================
   BOTÓN ANTERIOR
========================================= */

previousButton.addEventListener(
    "click",
    event => {

        event.stopPropagation();

        previousCard();

    }
);


/* =========================================
   LA SABÍA
========================================= */

knownButton.addEventListener(
    "click",
    event => {

        event.stopPropagation();


        if (currentIndex !== -1) {

            difficultCards.delete(
                currentIndex
            );


            seenCards.add(
                currentIndex
            );


            updateDifficultCount();

            updateProgress();


            setTimeout(() => {

                nextCard();

            }, 250);

        }

    }
);


/* =========================================
   ME CUESTA
========================================= */

hardButton.addEventListener(
    "click",
    event => {

        event.stopPropagation();


        if (currentIndex !== -1) {

            difficultCards.add(
                currentIndex
            );


            seenCards.add(
                currentIndex
            );


            updateDifficultCount();

            updateProgress();


            setTimeout(() => {

                nextCard();

            }, 250);

        }

    }
);


/* =========================================
   REPASAR DIFÍCILES
========================================= */

difficultButton.addEventListener(
    "click",
    event => {

        event.stopPropagation();


        if (difficultCards.size === 0) {

            alert(
                "Todavía no tienes tarjetas marcadas como difíciles."
            );

            return;

        }


        difficultMode =
            !difficultMode;


        difficultButton.classList.toggle(
            "active",
            difficultMode
        );


        seenCards.clear();

        currentIndex = -1;


        flashcard.classList.remove(
            "flipped"
        );


        if (difficultMode) {

            question.textContent =
                "Repasemos las difíciles ⭐";

            answer.textContent =
                "Gira la ruleta para comenzar.";

            category.textContent =
                "REPASO";

        } else {

            question.textContent =
                "Gira la ruleta para comenzar";

            answer.textContent =
                "Aquí aparecerá la respuesta.";

            category.textContent =
                currentCategory === "Todas"
                    ? "CONCEPTO"
                    : currentCategory;

        }


        updateProgress();

    }
);


/* =========================================
   CATEGORÍAS
========================================= */

categoryButtons.forEach(button => {

    button.addEventListener(
        "click",
        event => {

            event.stopPropagation();


            categoryButtons.forEach(
                btn => {

                    btn.classList.remove(
                        "active"
                    );

                }
            );


            button.classList.add(
                "active"
            );


            currentCategory =
                button.dataset.category;


            difficultMode = false;


            difficultButton.classList.remove(
                "active"
            );


            seenCards.clear();

            currentIndex = -1;


            flashcard.classList.remove(
                "flipped"
            );


            question.textContent =
                "Gira la ruleta para comenzar";


            answer.textContent =
                "Aquí aparecerá la respuesta.";


            category.textContent =
                currentCategory === "Todas"
                    ? "CONCEPTO"
                    : currentCategory;


            updateProgress();

        }
    );

});


/* =========================================
   CONTADORES
========================================= */

function updateDifficultCount() {

    difficultCount.textContent =
        difficultCards.size;


    difficultText.textContent =
        `★ ${difficultCards.size} difíciles`;

}


/* =========================================
   PROGRESO
========================================= */

function updateProgress() {

    let totalCards;
    let seen;


    if (difficultMode) {

        totalCards =
            [...difficultCards].filter(
                index => {

                    return (
                        flashcards[index] &&
                        (
                            currentCategory === "Todas" ||
                            flashcards[index].category ===
                                currentCategory
                        )
                    );

                }
            ).length;


        seen =
            [...seenCards].filter(
                index => {

                    return (
                        difficultCards.has(index) &&
                        flashcards[index] &&
                        (
                            currentCategory === "Todas" ||
                            flashcards[index].category ===
                                currentCategory
                        )
                    );

                }
            ).length;


    } else {

        totalCards =
            flashcards.filter(card => {

                return (
                    currentCategory === "Todas" ||
                    card.category === currentCategory
                );

            }).length;


        seen =
            [...seenCards].filter(index => {

                return (
                    flashcards[index] &&
                    (
                        currentCategory === "Todas" ||
                        flashcards[index].category ===
                            currentCategory
                    )
                );

            }).length;

    }


    const percentage =
        totalCards === 0
            ? 0
            : (seen / totalCards) * 100;


    progress.style.width =
        `${percentage}%`;


    progressText.textContent =
        `${seen} / ${totalCards}`;


    updateDifficultCount();

}


/* =========================================
   ⚡ MODO ÚLTIMO DEDO
========================================= */

const fingerGameButton =
    document.getElementById(
        "fingerGameButton"
    );

const fingerGame =
    document.getElementById(
        "fingerGame"
    );

const closeFingerGame =
    document.getElementById(
        "closeFingerGame"
    );

const fingerArena =
    document.getElementById(
        "fingerArena"
    );

const fingerCount =
    document.getElementById(
        "fingerCount"
    );

const fingerGameMessage =
    document.getElementById(
        "fingerGameMessage"
    );

const newFingerRound =
    document.getElementById(
        "newFingerRound"
    );


let activeFingers =
    new Map();

let fingerTimer = null;

let fingerGameFinished =
    false;


/* =========================================
   ABRIR JUEGO
========================================= */

fingerGameButton.addEventListener(
    "click",
    () => {

        fingerGame.classList.add(
            "active"
        );

        resetFingerGame();

    }
);


/* =========================================
   CERRAR JUEGO
========================================= */

closeFingerGame.addEventListener(
    "click",
    () => {

        fingerGame.classList.remove(
            "active"
        );

        activeFingers.clear();

    }
);


/* =========================================
   NUEVA RONDA
========================================= */

newFingerRound.addEventListener(
    "click",
    () => {

        resetFingerGame();

    }
);


/* =========================================
   REINICIAR JUEGO
========================================= */

function resetFingerGame() {

    activeFingers.clear();

    fingerGameFinished =
        false;

    clearTimeout(
        fingerTimer
    );


    fingerArena
        .querySelectorAll(
            ".finger-dot"
        )
        .forEach(
            dot => dot.remove()
        );


    const oldCard =
        document.getElementById(
            "fingerQuestionCard"
        );


    if (oldCard) {
        oldCard.remove();
    }


    fingerCount.textContent =
        "0 / 2";


    fingerGameMessage.textContent =
        "Pongan ambos un dedo sobre la pantalla";


    newFingerRound.style.display =
        "none";

}


/* =========================================
   TOCAR LA PANTALLA
========================================= */

fingerArena.addEventListener(
    "pointerdown",
    event => {

        if (fingerGameFinished) {
            return;
        }


        if (activeFingers.size >= 2) {
            return;
        }


        /*
        Guardamos el dedo.
        El primero será Jugador 1.
        El segundo será Jugador 2.
        */

        activeFingers.set(
            event.pointerId,
            {
                player:
                    activeFingers.size + 1,

                x:
                    event.clientX,

                y:
                    event.clientY
            }
        );


        const playerNumber =
            activeFingers.size;


        const dot =
            document.createElement(
                "div"
            );


        dot.className =
            "finger-dot";


        dot.textContent =
            `👆 JUGADOR ${playerNumber}`;


        const rect =
            fingerArena.getBoundingClientRect();


        dot.style.left =
            `${event.clientX - rect.left}px`;


        dot.style.top =
            `${event.clientY - rect.top}px`;


        dot.dataset.pointer =
            event.pointerId;


        fingerArena.appendChild(
            dot
        );


        fingerCount.textContent =
            `${activeFingers.size} / 2`;


        /*
        Cuando están los dos dedos,
        hacemos el sorteo.
        */

        if (activeFingers.size === 2) {

            fingerGameMessage.textContent =
                "🎲 ¡SORTEANDO!";


            fingerTimer =
                setTimeout(
                    chooseFingerLoser,
                    900
                );

        }

    }
);


/* =========================================
   LEVANTAR DEDO
========================================= */

fingerArena.addEventListener(
    "pointerup",
    event => {

        if (fingerGameFinished) {
            return;
        }


        /*
        Una vez que están los dos dedos
        no permitimos que uno se quite
        antes del sorteo.
        */

        if (activeFingers.size < 2) {

            activeFingers.delete(
                event.pointerId
            );


            const dot =
                fingerArena.querySelector(
                    `[data-pointer="${event.pointerId}"]`
                );


            if (dot) {
                dot.remove();
            }


            fingerCount.textContent =
                `${activeFingers.size} / 2`;

        }

    }
);


/* =========================================
   ELEGIR PERDEDOR
========================================= */

function chooseFingerLoser() {

    if (activeFingers.size !== 2) {
        return;
    }


    fingerGameFinished =
        true;


    const fingers =
        [...activeFingers.entries()];


    /*
    0 = Jugador 1
    1 = Jugador 2

    Math.random() hace que cualquiera
    pueda perder.
    */

    const loserPosition =
        Math.floor(
            Math.random() * 2
        );


    const loserPlayer =
        loserPosition + 1;


    /*
    Marcar visualmente
    */

    fingers.forEach(
        (finger, index) => {

            const dot =
                fingerArena.querySelector(
                    `[data-pointer="${finger[0]}"]`
                );


            if (!dot) {
                return;
            }


            if (
                index === loserPosition
            ) {

                dot.textContent =
                    `💀 JUGADOR ${index + 1} PIERDE`;

                dot.classList.add(
                    "loser-dot"
                );

            } else {

                dot.textContent =
                    `✓ JUGADOR ${index + 1} SE SALVÓ`;

                dot.classList.add(
                    "winner-dot"
                );

            }

        }
    );


    /*
    Mensaje grande
    */

    fingerGameMessage.innerHTML =
    `💀 <strong>TE TOCA RESPONDER, JUGADOR ${loserPlayer}</strong>`;

fingerCount.textContent =
    "Responde la siguiente pregunta 👇";


    /*
    =====================================
    ELEGIR FLASHCARD
    =====================================
    */

    const availableCards =
        flashcards.filter(
            card => {

                return (
                    currentCategory === "Todas" ||
                    card.category === currentCategory
                );

            }
        );


    if (
        availableCards.length === 0
    ) {

        return;

    }


    const randomCard =
        availableCards[
            Math.floor(
                Math.random() *
                availableCards.length
            )
        ];


    /*
    =====================================
    CREAR FLASHCARD
    =====================================
    */

    let gameCard =
        document.getElementById(
            "fingerQuestionCard"
        );


    if (!gameCard) {

        gameCard =
            document.createElement(
                "div"
            );


        gameCard.id =
            "fingerQuestionCard";


        fingerGame
            .querySelector(
                ".finger-game-box"
            )
            .appendChild(
                gameCard
            );

    }


    gameCard.innerHTML = `

        <div class="finger-card-category">
            ${randomCard.category}
        </div>

        <div class="finger-card-title">
            🧬 RESPONDE ESTA PREGUNTA
        </div>

        <div class="finger-card-question">
            ${randomCard.question}
        </div>

        <button
            class="finger-show-answer"
            id="fingerShowAnswer"
        >
            Ver respuesta
        </button>

        <div
            class="finger-card-answer"
            id="fingerCardAnswer"
        >
            ${randomCard.answer}
        </div>

    `;


    gameCard.style.display =
        "block";


    /*
    =====================================
    BOTÓN VER RESPUESTA
    =====================================
    */

    const showAnswer =
        document.getElementById(
            "fingerShowAnswer"
        );


    const cardAnswer =
        document.getElementById(
            "fingerCardAnswer"
        );


    showAnswer.addEventListener(
        "click",
        () => {

            cardAnswer.classList.add(
                "show"
            );


            showAnswer.style.display =
                "none";

        }
    );


    newFingerRound.style.display =
        "block";

}


/* =========================================
   INICIO
========================================= */

updateProgress();

updateDifficultCount();
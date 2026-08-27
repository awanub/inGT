/* =========================================
   inGT · SISTEMA DE FLASHCARDS
========================================= */


/* =========================================
   VARIABLES
========================================= */

let currentIndex = -1;

let seenCards = new Set();

let difficultCards = new Set();

let currentCategory = "Todas";

let rotation = 0;

let spinning = false;

let difficultMode = false;


/* =========================================
   ELEMENTOS
========================================= */

const flashcard =
    document.getElementById("flashcard");

const question =
    document.getElementById("question");

const answer =
    document.getElementById("answer");

const category =
    document.getElementById("cardCategory");

const wheel =
    document.getElementById("wheel");

const spinButton =
    document.getElementById("spinButton");

const nextButton =
    document.getElementById("nextButton");

const previousButton =
    document.getElementById("previousButton");

const knownButton =
    document.getElementById("knownButton");

const hardButton =
    document.getElementById("hardButton");

const progress =
    document.getElementById("progress");

const progressText =
    document.getElementById("progressText");

const difficultText =
    document.getElementById("difficultText");

const difficultButton =
    document.getElementById("difficultButton");

const difficultCount =
    document.getElementById("difficultCount");

const categoryButtons =
    document.querySelectorAll(".category");


/* =========================================
   OBTENER TARJETAS DISPONIBLES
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

    if (index < 0) {
        return;
    }


    currentIndex = index;


    const selectedCard =
        flashcards[index];


    question.textContent =
        selectedCard.question;


    answer.textContent =
        selectedCard.answer;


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


    if (previousIndex < 0) {

        previousIndex =
            flashcards.length - 1;

    }


    showCard(previousIndex);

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
   GIRAR RULETA
========================================= */

spinButton.addEventListener(
    "click",
    event => {

        event.stopPropagation();

        spinWheel();

    }
);


/* =========================================
   SIGUIENTE
========================================= */

nextButton.addEventListener(
    "click",
    event => {

        event.stopPropagation();

        nextCard();

    }
);


/* =========================================
   ANTERIOR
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
   CONTADOR DIFÍCILES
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
                        currentCategory === "Todas" ||
                        flashcards[index].category ===
                            currentCategory
                    );

                }
            ).length;


        seen =
            [...seenCards].filter(
                index => {

                    return (
                        difficultCards.has(index) &&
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
                    currentCategory === "Todas" ||
                    flashcards[index].category ===
                        currentCategory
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
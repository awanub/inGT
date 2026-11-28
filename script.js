
(() => {
    "use strict";

    // ==========================================
    // 1. CARGAR LAS TARJETAS
    // ==========================================

    const cards = (
        Array.isArray(window.flashcards)
            ? window.flashcards
            : (typeof flashcards !== "undefined" ? flashcards : [])
    );

    const $ = id => document.getElementById(id);

    const required = [
        "totalCards", "knownCount", "difficultCount", "sideDifficult",
        "allCount", "topicTotal", "topicFilters", "topicProgress",
        "question", "answer", "answerPanel", "cardCategory", "cardNumber",
        "counter", "cardHint", "showAnswer", "ratingRow", "knownButton",
        "hardButton", "nextButton", "previousButton", "shuffleButton",
        "randomButton", "spinButton", "wheel", "resetProgress",
        "progress", "progressText", "toast"
    ];

    const missing = required.filter(id => !$(id));

    if (missing.length) {
        console.error("Elementos HTML faltantes:", missing);
        return;
    }

    if (!Array.isArray(cards) || cards.length === 0) {
        $("question").textContent =
            "No se pudieron cargar las tarjetas. Revisa cards.js.";

        $("counter").textContent = "0 / 0";
        $("totalCards").textContent = "0";
        $("allCount").textContent = "0";

        console.error("No se encontraron tarjetas en cards.js.");
        return;
    }

    // ==========================================
    // 2. PREPARAR TARJETAS Y CATEGORÍAS
    // ==========================================

    let deck = cards.map((card, index) => ({
        ...card,
        id: card.number ?? index + 1
    }));

    const topics = [
        ...new Set(
            deck
                .map(card => card.category)
                .filter(Boolean)
        )
    ];

    let currentIndex = 0;
    let activeFilter = "all";
    let revealed = false;
    let spinning = false;
    let wheelRotation = 0;

    const colors = [
        "#8474df", "#b3a7ee", "#7564ce", "#c8c0f2",
        "#8f80df", "#d8d1f5", "#6e5dc5", "#aaa0e9",
        "#8474df", "#b3a7ee", "#7564ce", "#c8c0f2",
        "#8f80df", "#d8d1f5", "#6e5dc5", "#aaa0e9",
        "#8474df", "#b3a7ee"
    ];

    // ==========================================
    // 3. GUARDAR PROGRESO
    // ==========================================

    function loadSet(key) {
        try {
            return new Set(
                JSON.parse(localStorage.getItem(key) || "[]")
            );
        } catch (error) {
            console.warn("No se pudo cargar el progreso:", error);
            return new Set();
        }
    }

    const known = loadSet("ingt-known");
    const difficult = loadSet("ingt-difficult");

    function save() {
        try {
            localStorage.setItem(
                "ingt-known",
                JSON.stringify([...known])
            );

            localStorage.setItem(
                "ingt-difficult",
                JSON.stringify([...difficult])
            );
        } catch (error) {
            console.error("No se pudo guardar el progreso:", error);
        }
    }

    // ==========================================
    // 4. NOTIFICACIONES
    // ==========================================

    function notify(message) {
        const toast = $("toast");

        toast.textContent = message;
        toast.classList.add("show");

        clearTimeout(notify.timer);

        notify.timer = setTimeout(() => {
            toast.classList.remove("show");
        }, 2200);
    }

    // ==========================================
    // 5. OBTENER TARJETAS SEGÚN EL FILTRO
    // ==========================================

    function getList() {
        if (activeFilter === "difficult") {
            return deck.filter(card => difficult.has(card.id));
        }

        if (activeFilter !== "all") {
            return deck.filter(
                card => card.category === activeFilter
            );
        }

        return deck;
    }

    // ==========================================
    // 6. ACTUALIZAR ESTADÍSTICAS
    // ==========================================

    function updateStats() {
        const knownCount = deck.filter(
            card => known.has(card.id)
        ).length;

        const difficultCount = deck.filter(
            card => difficult.has(card.id)
        ).length;

        $("totalCards").textContent = deck.length;
        $("allCount").textContent = deck.length;
        $("knownCount").textContent = knownCount;
        $("difficultCount").textContent = difficultCount;
        $("sideDifficult").textContent = difficultCount;
        $("topicTotal").textContent = topics.length;

        const percentage = deck.length
            ? Math.round(knownCount / deck.length * 100)
            : 0;

        $("progress").style.width = percentage + "%";
        $("progressText").textContent = percentage + "%";

        $("topicProgress").replaceChildren();

        topics.forEach(topic => {
            const subset = deck.filter(
                card => card.category === topic
            );

            const done = subset.filter(
                card => known.has(card.id)
            ).length;

            const value = subset.length
                ? Math.round(done / subset.length * 100)
                : 0;

            const item = document.createElement("div");
            item.className = "topic-progress-item";

            const head = document.createElement("div");
            head.className = "tp-head";

            const name = document.createElement("span");
            name.textContent = topic;

            const percent = document.createElement("b");
            percent.textContent = value + "%";

            const track = document.createElement("div");
            track.className = "mini-track";

            const fill = document.createElement("div");
            fill.className = "mini-fill";
            fill.style.width = value + "%";

            head.append(name, percent);
            track.append(fill);
            item.append(head, track);

            $("topicProgress").append(item);
        });
    }

    // ==========================================
    // 7. MOSTRAR TARJETA ACTUAL
    // ==========================================

    function render() {
        const list = getList();

        if (!list.length) {
            $("question").textContent =
                activeFilter === "difficult"
                    ? "¡No tienes tarjetas por reforzar!"
                    : "No hay tarjetas en esta categoría.";

            $("answer").textContent = "";
            $("answerPanel").hidden = true;
            $("ratingRow").hidden = true;
            $("showAnswer").hidden = true;
            $("counter").textContent = "0 / 0";

            updateStats();
            return;
        }

        currentIndex =
            (currentIndex + list.length) % list.length;

        const card = list[currentIndex];

        $("question").textContent = card.question;
        $("answer").textContent = card.answer;
        $("cardCategory").textContent = card.category;
        $("cardNumber").textContent =
            String(card.id).padStart(3, "0");

        $("counter").textContent =
            `${currentIndex + 1} / ${list.length}`;

        $("answerPanel").hidden = !revealed;
        $("ratingRow").hidden = !revealed;
        $("showAnswer").hidden = revealed;

        $("cardHint").textContent = revealed
            ? "Evalúa qué tan bien recordaste"
            : "Piensa tu respuesta antes de revelarla";

        updateStats();
    }

    // ==========================================
    // 8. CAMBIAR DE CATEGORÍA
    // ==========================================

    function setFilter(filter) {
        activeFilter = filter;
        currentIndex = 0;
        revealed = false;

        document.querySelectorAll("[data-filter]").forEach(button => {
            button.classList.toggle(
                "active",
                button.dataset.filter === filter
            );
        });

        render();
    }

    // ==========================================
    // 9. NAVEGAR ENTRE TARJETAS
    // ==========================================

    function move(delta) {
        const list = getList();

        if (!list.length) return;

        currentIndex =
            (currentIndex + delta + list.length) % list.length;

        revealed = false;

        render();
    }

    // ==========================================
    // 10. CREAR FILTROS DE TEMAS
    // ==========================================

    function buildFilters() {
        $("topicFilters").replaceChildren();

        topics.forEach(topic => {
            const count = deck.filter(
                card => card.category === topic
            ).length;

            const button = document.createElement("button");
            button.className = "filter";
            button.dataset.filter = topic;

            const symbol = document.createElement("span");
            symbol.textContent = "◇";

            const total = document.createElement("b");
            total.textContent = count;

            button.append(
                symbol,
                document.createTextNode(topic),
                total
            );

            button.addEventListener("click", () => {
                setFilter(topic);
            });

            $("topicFilters").append(button);
        });

        document.querySelectorAll(
            '[data-filter="all"], [data-filter="difficult"]'
        ).forEach(button => {
            button.addEventListener("click", () => {
                setFilter(button.dataset.filter);
            });
        });
    }

    // ==========================================
    // 11. CONSTRUIR RULETA
    // ==========================================

    function buildWheel() {
        const wheel = $("wheel");

        if (!topics.length) {
            wheel.style.background = "#eee";
            return;
        }

        const step = 360 / topics.length;

        const segments = topics.map((topic, index) => {
            const start = index * step;
            const end = (index + 1) * step;
            const color = colors[index % colors.length];

            return `${color} ${start}deg ${end}deg`;
        });

        wheel.style.background =
            `conic-gradient(${segments.join(", ")})`;

        wheel.style.transform = "rotate(0deg)";
        wheelRotation = 0;
    }

    // ==========================================
    // 12. REVELAR RESPUESTA
    // ==========================================

    $("showAnswer").addEventListener("click", () => {
        revealed = true;
        render();
    });

    // ==========================================
    // 13. BOTONES DE NAVEGACIÓN
    // ==========================================

    $("nextButton").addEventListener("click", () => {
        move(1);
    });

    $("previousButton").addEventListener("click", () => {
        move(-1);
    });

    // ==========================================
    // 14. MARCAR TARJETA COMO DOMINADA
    // ==========================================

    $("knownButton").addEventListener("click", () => {
        const card = getList()[currentIndex];

        if (!card) return;

        known.add(card.id);
        difficult.delete(card.id);

        save();
        notify("¡Tarjeta dominada!");

        move(1);
    });

    // ==========================================
    // 15. MARCAR TARJETA POR REFORZAR
    // ==========================================

    $("hardButton").addEventListener("click", () => {
        const card = getList()[currentIndex];

        if (!card) return;

        difficult.add(card.id);
        known.delete(card.id);

        save();
        notify("Tarjeta guardada para repasar");

        move(1);
    });

    // ==========================================
    // 16. MEZCLAR TARJETAS
    // ==========================================

    $("shuffleButton").addEventListener("click", () => {
        for (let i = deck.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));

            [deck[i], deck[j]] = [deck[j], deck[i]];
        }

        currentIndex = 0;
        revealed = false;

        render();
        notify("Tarjetas mezcladas");
    });

    // ==========================================
    // 17. TARJETA ALEATORIA
    // ==========================================

    $("randomButton").addEventListener("click", () => {
        const list = getList();

        if (!list.length) return;

        currentIndex = Math.floor(
            Math.random() * list.length
        );

        revealed = false;
        render();
    });

    // ==========================================
    // 18. RULETA DE TEMAS
    // ==========================================

    $("spinButton").addEventListener("click", () => {
        if (spinning || !topics.length) return;

        spinning = true;

        const button = $("spinButton");
        const wheel = $("wheel");

        button.disabled = true;
        button.textContent = "Girando...";

        const selected = Math.floor(
            Math.random() * topics.length
        );

        const step = 360 / topics.length;

        const target = (
            360 - (selected * step + step / 2) + 360
        ) % 360;

        const current = (
            (wheelRotation % 360) + 360
        ) % 360;

        const extra = (
            target - current + 360
        ) % 360;

        wheelRotation += 360 * 6 + extra;

        wheel.style.transform =
            `rotate(${wheelRotation}deg)`;

        let finished = false;

        function finish() {
            if (finished) return;

            finished = true;

            wheel.removeEventListener(
                "transitionend",
                finish
            );

            setFilter(topics[selected]);

            button.disabled = false;
            button.textContent = "🎡 Girar ruleta";

            spinning = false;

            notify("Tema seleccionado: " + topics[selected]);
        }

        wheel.addEventListener(
            "transitionend",
            finish,
            { once: true }
        );

        setTimeout(finish, 3500);
    });

    // ==========================================
    // 19. REINICIAR PROGRESO
    // ==========================================

    $("resetProgress").addEventListener("click", () => {
        if (!confirm("¿Quieres borrar todo tu progreso?")) {
            return;
        }

        known.clear();
        difficult.clear();

        save();
        render();

        notify("Progreso reiniciado");
    });

    // ==========================================
    // 20. ATAJOS DE TECLADO
    // ==========================================

    document.addEventListener("keydown", event => {
        if (
            event.target.matches(
                "input, textarea, button"
            )
        ) {
            return;
        }

        if (event.key === "ArrowRight") {
            move(1);
        }

        if (event.key === "ArrowLeft") {
            move(-1);
        }

        if (
            event.code === "Space" &&
            !revealed
        ) {
            event.preventDefault();

            revealed = true;
            render();
        }
    });

    // ==========================================
    // 21. INICIAR APLICACIÓN
    // ==========================================

    buildFilters();
    buildWheel();
    render();

    console.log(
        "inGT funcionando:",
        deck.length,
        "tarjetas cargadas."
    );

    console.log(
        "Categorías disponibles:",
        topics
    );

})();

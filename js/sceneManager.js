// ============================================
// BIRTHDAY SURPRISE — SCENE MANAGER (MOM'S EDITION)
// ============================================

const app = document.getElementById("app");


// ============================================
// SCENE TRANSITION
// ============================================

function switchScene(newScene) {
    const currentScene = document.querySelector(".scene.active");

    if (currentScene) {
        currentScene.classList.remove("active");
        setTimeout(() => {
            currentScene.remove();
        }, 800);
    }

    setTimeout(() => {
        newScene.classList.add("active");
    }, 100);
}


// ============================================
// 0. ROMANTIC INTRO SCENE (COVER SCREEN)
// ============================================

function createIntroScene() {
    const scene = document.createElement("section");
    scene.className = "scene intro-scene active";
    scene.id = "intro-scene";

    const introConfig = CONFIG.intro || {};

    scene.innerHTML = `
        <div class="intro-floating-decorations" aria-hidden="true">
            <span class="intro-floating-item intro-heart-1">💖</span>
            <span class="intro-floating-item intro-sparkle-1">✨</span>
            <span class="intro-floating-item intro-heart-2">🌸</span>
            <span class="intro-floating-item intro-sparkle-2">⭐</span>
            <span class="intro-floating-item intro-heart-3">💕</span>
            <span class="intro-floating-item intro-sparkle-3">✨</span>
            <span class="intro-floating-item intro-heart-4">🌷</span>
            <span class="intro-floating-item intro-plane">✈️</span>
        </div>

        <div class="intro-container">
            <div class="intro-badge">
                <span class="intro-badge-pulse"></span>
                <span>${introConfig.tag || "Made with love across the miles 💌"}</span>
            </div>

            <h1 class="intro-title">
                ${introConfig.title || "Happy Birthday"} <span class="intro-name-highlight">${introConfig.highlightName || "Viddya!"}</span>
            </h1>

            <div class="intro-cta-wrapper">
                <button
                    class="intro-button"
                    id="intro-start-btn"
                    aria-label="Open Birthday Surprise"
                >
                    ${introConfig.buttonText || "Click here babe 💕"}
                </button>
            </div>

            <div class="intro-footer-notes">
                <p class="intro-created-by">
                    ${introConfig.createdByHtml || `This website was created by <span class="highlight-text">Viddya</span>'s <span class="highlight-role">boyfiee</span>, <span class="highlight-name">Krish</span>. 🧸💖`}
                </p>
                <p class="intro-postdata">
                    ${introConfig.postdataHtml || `<span class="postdata-tag">Postdata:</span> I know <span class="highlight-distance">distance</span> is hard, but I hope this makes you feel a little closer to me. 💌✈️`}
                </p>
            </div>
        </div>
    `;

    app.appendChild(scene);

    const startBtn = document.getElementById("intro-start-btn");
    startBtn.addEventListener("click", () => {
        const timeCounterScene = createTimeCounterScene();
        switchScene(timeCounterScene);
    });

    return scene;
}


// ============================================
// 0.5. LDR LIVE COUNTER CLOCK SCENE
// ============================================

function createTimeCounterScene() {
    const scene = document.createElement("section");
    scene.className = "scene time-counter-scene";
    scene.id = "time-counter-scene";

    const tc = CONFIG.timeCounter || {};
    const delayClasses = ["sim-delay-2", "sim-delay-3", "sim-delay-4", "sim-delay-5"];
    const paragraphs = (tc.paragraphs || [])
        .map((p, idx) => `<p class="sim-item ${delayClasses[idx] || 'sim-delay-5'}">${p}</p>`)
        .join("");

    const proposalDateStr = tc.proposalDate || "2026-07-22T03:42:00";

    scene.innerHTML = `
        <div class="intro-floating-decorations" aria-hidden="true">
            <span class="intro-floating-item intro-heart-1">💖</span>
            <span class="intro-floating-item intro-sparkle-1">✨</span>
            <span class="intro-floating-item intro-heart-2">🌸</span>
            <span class="intro-floating-item intro-sparkle-2">⭐</span>
            <span class="intro-floating-item intro-heart-3">💕</span>
            <span class="intro-floating-item intro-sparkle-3">✨</span>
            <span class="intro-floating-item intro-plane">✈️</span>
        </div>

        <div class="counter-card">
            <h2 class="counter-salutation sim-item sim-delay-1">${tc.salutation || "Dear Tutu,"}</h2>

            <div class="counter-letter-body">
                ${paragraphs}
            </div>

            <div class="counter-clock-frame sim-scale-clock">
                <div class="counter-clock-pill" id="counter-clock-pill" aria-live="off">
                    <span class="clock-unit"><span class="clock-num" id="clock-days">0</span><span class="clock-lbl">d</span></span>
                    <span class="clock-sep">:</span>
                    <span class="clock-unit"><span class="clock-num" id="clock-hours">00</span><span class="clock-lbl">h</span></span>
                    <span class="clock-sep">:</span>
                    <span class="clock-unit"><span class="clock-num" id="clock-minutes">00</span><span class="clock-lbl">m</span></span>
                    <span class="clock-sep">:</span>
                    <span class="clock-unit"><span class="clock-num" id="clock-seconds">00</span><span class="clock-lbl">s</span></span>
                </div>
            </div>

            <div class="counter-actions-area sim-delay-actions" id="counter-actions-area">
                <button class="counter-stop-btn" id="counter-stop-btn" type="button">
                    ${tc.stopButtonText || "Stop ⏸️"}
                </button>
                <p class="counter-stop-hint">
                    ${tc.stopHint || "Babe, click the button 'stop' and see what happens ✨"}
                </p>
            </div>

            <div class="counter-reveal-card" id="counter-reveal-card" style="display: none;">
                <h3 class="counter-reveal-heading" id="reveal-heading"></h3>
                <div class="counter-reveal-lines">
                    ${(tc.reveal?.lines || []).map((line, idx) => `<p class="counter-reveal-line" id="reveal-line-${idx}">${line}</p>`).join("")}
                </div>
                <button class="counter-continue-btn" id="counter-continue-btn" type="button">
                    ${tc.reveal?.continueText || "Step into Your Birthday Celebration 🎂 →"}
                </button>
            </div>
        </div>
    `;

    app.appendChild(scene);

    // Live clock logic
    const daysEl = document.getElementById("clock-days");
    const hoursEl = document.getElementById("clock-hours");
    const minsEl = document.getElementById("clock-minutes");
    const secsEl = document.getElementById("clock-seconds");
    const clockPill = document.getElementById("counter-clock-pill");
    const stopBtn = document.getElementById("counter-stop-btn");
    const actionsArea = document.getElementById("counter-actions-area");
    const revealCard = document.getElementById("counter-reveal-card");
    const continueBtn = document.getElementById("counter-continue-btn");

    const startTime = new Date(proposalDateStr).getTime();

    function renderTime() {
        const now = new Date().getTime();
        let diff = Math.max(0, now - startTime);

        const days = Math.floor(diff / (1000 * 60 * 60 * 24));
        diff -= days * (1000 * 60 * 60 * 24);

        const hours = Math.floor(diff / (1000 * 60 * 60));
        diff -= hours * (1000 * 60 * 60);

        const minutes = Math.floor(diff / (1000 * 60));
        diff -= minutes * (1000 * 60);

        const seconds = Math.floor(diff / 1000);

        if (daysEl) daysEl.textContent = days;
        if (hoursEl) hoursEl.textContent = String(hours).padStart(2, "0");
        if (minsEl) minsEl.textContent = String(minutes).padStart(2, "0");
        if (secsEl) secsEl.textContent = String(seconds).padStart(2, "0");
    }

    renderTime();
    const clockInterval = setInterval(renderTime, 1000);

    // Stop interaction (Option 2)
    if (stopBtn) {
        stopBtn.addEventListener("click", (e) => {
            clearInterval(clockInterval);

            // 1. Trigger burst of romantic floating hearts & sparkles!
            if (typeof window.burstRomanticHearts === "function") {
                const rect = stopBtn.getBoundingClientRect();
                const originX = rect.left + rect.width / 2;
                const originY = rect.top + rect.height / 2;
                window.burstRomanticHearts(originX, originY, 45);
            }

            // 2. Firstly highlight that time stopped
            scene.classList.add("night-proposal-mode");

            if (clockPill) {
                clockPill.classList.add("clock-frozen");
            }

            // Smoothly remove top letter and salutation so ONLY the stopped clock and proposal reveal appear!
            const letterBody = scene.querySelector(".counter-letter-body");
            const salutation = scene.querySelector(".counter-salutation");
            if (letterBody) {
                letterBody.style.transition = "all 0.4s ease";
                letterBody.style.opacity = "0";
                letterBody.style.maxHeight = "0";
                letterBody.style.overflow = "hidden";
                letterBody.style.marginBottom = "0";
                setTimeout(() => { letterBody.style.display = "none"; }, 400);
            }
            if (salutation) {
                salutation.style.transition = "all 0.4s ease";
                salutation.style.opacity = "0";
                setTimeout(() => { salutation.style.display = "none"; }, 400);
            }

            // Hide the stop button area smoothly
            if (actionsArea) {
                actionsArea.style.opacity = "0";
                setTimeout(() => {
                    actionsArea.style.display = "none";
                }, 300);
            }

            // 3. Reveal container & animate the line "tutu time ruk gaya.....us din bhi aise hi ruka tha... 🤍"
            setTimeout(() => {
                if (revealCard) {
                    revealCard.style.display = "block";
                    revealCard.scrollIntoView({ behavior: "smooth", block: "nearest" });
                }

                const headingEl = document.getElementById("reveal-heading");
                const headingText = tc.reveal?.heading || "tutu time ruk gaya.....us din bhi aise hi ruka tha... 🤍";

                if (headingEl) {
                    headingEl.innerHTML = "";
                    headingEl.style.opacity = "1";

                    const chars = Array.from(headingText);
                    const spans = [];

                    // Create spans for all characters beforehand to stabilize layout (no line-jumping!)
                    chars.forEach((char) => {
                        const span = document.createElement("span");
                        span.className = "type-char";
                        span.textContent = char;
                        headingEl.appendChild(span);
                        spans.push(span);
                    });

                    const cursor = document.createElement("span");
                    cursor.className = "type-cursor";
                    cursor.textContent = "|";
                    headingEl.appendChild(cursor);

                    let charIdx = 0;
                    function typeNextChar() {
                        if (charIdx >= spans.length) {
                            setTimeout(() => {
                                cursor.remove();

                                // 4. Sequentially display each message line
                                const lines = document.querySelectorAll(".counter-reveal-line");
                                lines.forEach((line, index) => {
                                    setTimeout(() => {
                                        line.classList.add("line-visible");
                                    }, (index + 1) * 750);
                                });

                                // 5. Finally, reveal the continue button
                                setTimeout(() => {
                                    if (continueBtn) {
                                        continueBtn.classList.add("btn-visible");
                                    }
                                }, (lines.length + 1) * 750 + 200);
                            }, 400);
                            return;
                        }

                        spans[charIdx].classList.add("char-visible");
                        spans[charIdx].after(cursor);

                        const currentChar = chars[charIdx];
                        charIdx++;

                        // Ultra-fast and smooth typing speed
                        let delay = 7;
                        if (currentChar === "." || currentChar === ",") {
                            delay = 16;
                        } else if (currentChar === " ") {
                            delay = 9;
                        }

                        setTimeout(typeNextChar, delay);
                    }

                    typeNextChar();
                }
            }, 500);
        });
    }

    if (continueBtn) {
        continueBtn.addEventListener("click", () => {
            clearInterval(clockInterval);
            const welcomeScene = createWelcomeScene();
            switchScene(welcomeScene);
        });
    }

    return scene;
}


// ============================================
// 1. WELCOME SCENE
// ============================================

function createWelcomeScene() {
    const scene = document.createElement("section");
    scene.className = "scene welcome-scene";
    scene.id = "welcome-scene";

    scene.innerHTML = `
        <div class="welcome-card welcome-card-with-photo">
            <span class="welcome-tag-badge">
                ${CONFIG.welcome.tag || "A Special Gift For You"}
            </span>

            <h1 class="welcome-heading">
                ${CONFIG.welcome.heading || "The Most Special Person in My Life ❤️"}
            </h1>

            <div class="mom-photo-wrapper">
                <span class="mom-photo-sparkle sparkle-tl">🌸</span>
                <span class="mom-photo-sparkle sparkle-tr">✨</span>
                <span class="mom-photo-sparkle sparkle-bl">💖</span>
                <span class="mom-photo-sparkle sparkle-br">🌷</span>

                <div class="mom-photo-frame">
                    <img
                        src="${CONFIG.welcome.photo || 'images/mom-main.jpg'}"
                        alt="${CONFIG.welcome.photoAlt || 'My beautiful mom on her birthday'}"
                        class="mom-main-photo"
                    >
                </div>
            </div>

            <span class="welcome-name">
                ${CONFIG.welcome.subtitle}
            </span>

            <button
                class="welcome-continue"
                id="welcome-continue"
            >
                ${CONFIG.welcome.continueText} →
            </button>
        </div>
    `;

    app.appendChild(scene);

    const continueButton = document.getElementById("welcome-continue");
    continueButton.addEventListener("click", () => {
        const welcomeMessageScene = createWelcomeMessageScene();
        switchScene(welcomeMessageScene);
    });

    return scene;
}


// ============================================
// 2. EMOTIONAL WELCOME MESSAGE SCENE
// ============================================

function createWelcomeMessageScene() {
    const scene = document.createElement("section");
    scene.className = "scene welcome-message-scene";
    scene.id = "welcome-message-scene";

    const paragraphs = (CONFIG.welcomeMessage.text || [])
        .map((p, i) => `<p class="welcome-message-paragraph wm-stagger" data-index="${i}">${p}</p>`)
        .join("");

    scene.innerHTML = `
        <div class="welcome-card welcome-message-card wm-entrance">
            <span class="welcome-emoji wm-stagger" data-index="emoji">
                ${CONFIG.welcomeMessage.emoji}
            </span>

            <h1 class="welcome-title welcome-message-title wm-stagger" data-index="title">
                ${CONFIG.welcomeMessage.title}
            </h1>

            <div class="wm-divider wm-stagger" data-index="divider">
                <span class="wm-divider-line"></span>
                <span class="wm-divider-heart">♡</span>
                <span class="wm-divider-line"></span>
            </div>

            <span class="welcome-name welcome-message-subtitle wm-stagger" data-index="subtitle">
                ${CONFIG.welcomeMessage.subtitle}
            </span>

            <div class="welcome-message-body">
                ${paragraphs}
            </div>

            <div class="wm-signature wm-stagger" data-index="sig">
                — With all my love, Krish 💕
            </div>

            <button
                class="welcome-continue welcome-message-continue wm-stagger"
                data-index="btn"
                id="welcome-message-continue"
            >
                ${CONFIG.welcomeMessage.continueText} →
            </button>
        </div>
    `;

    app.appendChild(scene);

    // --- Staggered reveal animation ---
    const observer = new MutationObserver(() => {
        if (scene.classList.contains("active")) {
            observer.disconnect();
            animateWelcomeMessage(scene);
        }
    });
    observer.observe(scene, { attributes: true, attributeFilter: ["class"] });

    const continueButton = document.getElementById("welcome-message-continue");
    continueButton.addEventListener("click", () => {
        window.burstRomanticHearts && window.burstRomanticHearts(
            continueButton.getBoundingClientRect().left + continueButton.offsetWidth / 2,
            continueButton.getBoundingClientRect().top,
            25
        );
        const questionScene = createQuestionScene();
        switchScene(questionScene);
    });

    return scene;
}

function animateWelcomeMessage(scene) {
    const order = ["emoji", "title", "divider", "subtitle", "0", "1", "2", "3", "sig", "btn"];
    const delays = [200, 500, 800, 1100, 1600, 2300, 3000, 3700, 4400, 4900]; // ms

    order.forEach((key, i) => {
        const el = scene.querySelector(`.wm-stagger[data-index="${key}"]`);
        if (el) {
            setTimeout(() => {
                el.classList.add("wm-visible");
            }, delays[i]);
        }
    });
}


// ============================================
// 3. CUTE QUESTION SCENE
// ============================================

function createQuestionScene() {
    const scene = document.createElement("section");
    scene.className = "scene question-scene";
    scene.id = "question-scene";

    scene.innerHTML = `
        <div class="question-card">
            <span class="question-emoji">
                ${CONFIG.question.emoji}
            </span>

            <h1 class="question-title">
                ${CONFIG.question.title}
                <span>
                    ${CONFIG.question.subtitle}
                </span>
            </h1>

            <div class="question-buttons-area" id="question-buttons-area">
                <div class="question-buttons" id="question-buttons">
                    <div class="yes-button-anchor" id="yes-button-anchor">
                        <button
                            class="question-button yes-button"
                            id="yes-button"
                        >
                            ${CONFIG.question.yesText}
                        </button>
                    </div>

                    <div class="no-button-anchor" id="no-button-anchor">
                        <button
                            class="question-button no-button"
                            id="no-button"
                        >
                            ${CONFIG.question.noText}
                        </button>
                    </div>
                </div>

                <div class="no-teaser-message" id="no-teaser-message" aria-live="polite"></div>
            </div>
        </div>
    `;

    app.appendChild(scene);
    setupQuestionButtons();

    return scene;
}

function setupQuestionButtons() {
    const card = document.querySelector(".question-card");
    const container = document.getElementById("question-buttons");
    const yesButton = document.getElementById("yes-button");
    const noButton = document.getElementById("no-button");
    const noAnchor = document.getElementById("no-button-anchor");
    const teaserEl = document.getElementById("no-teaser-message");

    if (!yesButton || !noButton || !container) return;

    // 1. YES button: always clickable, always moves to the lights scene
    yesButton.addEventListener("click", () => {
        window.removeEventListener("pointermove", handlePointerMove);
        window.removeEventListener("resize", handleResize);
        if (noButton && noButton.parentNode === document.body) {
            noButton.remove();
        }
        const lightsScene = createLightsScene();
        switchScene(lightsScene);
    });

    // 2. Cute playful Hindi messages for Mom / Tutu
    const hindiMessages = (CONFIG && CONFIG.question && Array.isArray(CONFIG.question.teaserMessages)) ?
        CONFIG.question.teaserMessages :
        [
            "Aise kaise 'Not yet', Tutu! 😂",
            "No dabana strictly forbidden hai madam ji! 😜",
            "Pakad ke dikhao mujhe agar dum hai! 🏃‍♂️💨",
            "Seedhe Yes daba do na meri jaan! 🥹❤️",
            "Itne nakhre kyu, meri cute si Tutu? 😂💕",
            "No ka option toh maine code hi nahi kiya! 🙈💍",
            "Boyfiee ki mehnat hai, Yes toh dabana hi padega! 🥺💖"
        ];

    let messageIdx = 0;
    let messageTimer = null;
    let hasMoved = false;
    let isDodging = false;
    let lastDodgeTime = 0;

    function showTeaserMessage() {
        if (!teaserEl) return;
        const msg = hindiMessages[messageIdx % hindiMessages.length];
        messageIdx++;

        teaserEl.textContent = msg;
        teaserEl.classList.remove("visible");
        void teaserEl.offsetWidth; // trigger reflow for smooth pop
        teaserEl.classList.add("visible");

        if (messageTimer) clearTimeout(messageTimer);
        messageTimer = setTimeout(() => {
            if (teaserEl) teaserEl.classList.remove("visible");
        }, 3000);
    }

    // 3. Screen-wide runaway dodge: always moves FAR away from cursor
    function getSafePosition(cursorX, cursorY) {
        const btnW = noButton.offsetWidth || 125;
        const btnH = noButton.offsetHeight || 48;
        const pad = 24;
        const maxW = Math.max(pad, window.innerWidth - btnW - pad);
        const maxH = Math.max(pad, window.innerHeight - btnH - pad);

        const yesRect = yesButton.getBoundingClientRect();
        const yesBuffer = 45; // Safety distance around Yes button

        function overlapsYes(x, y) {
            return !(
                x + btnW < yesRect.left - yesBuffer ||
                x > yesRect.right + yesBuffer ||
                y + btnH < yesRect.top - yesBuffer ||
                y > yesRect.bottom + yesBuffer
            );
        }

        const curRect = noButton.getBoundingClientRect();
        const curCenterX = curRect.left + btnW / 2;
        const curCenterY = curRect.top + btnH / 2;

        const refX = (typeof cursorX === "number") ? cursorX : curCenterX;
        const refY = (typeof cursorY === "number") ? cursorY : curCenterY;

        // Candidate strategic spots across the entire screen
        const candidates = [
            // Four far corners
            { x: pad, y: pad },
            { x: maxW, y: pad },
            { x: pad, y: maxH },
            { x: maxW, y: maxH },
            // Edge centers
            { x: Math.round(maxW / 2), y: pad },
            { x: Math.round(maxW / 2), y: maxH },
            { x: pad, y: Math.round(maxH / 2) },
            { x: maxW, y: Math.round(maxH / 2) },
            // Floating side-zones
            { x: Math.max(pad, Math.min(maxW, window.innerWidth * 0.12)), y: Math.max(pad, Math.min(maxH, window.innerHeight * 0.2)) },
            { x: Math.max(pad, Math.min(maxW, window.innerWidth * 0.88)), y: Math.max(pad, Math.min(maxH, window.innerHeight * 0.2)) },
            { x: Math.max(pad, Math.min(maxW, window.innerWidth * 0.12)), y: Math.max(pad, Math.min(maxH, window.innerHeight * 0.8)) },
            { x: Math.max(pad, Math.min(maxW, window.innerWidth * 0.88)), y: Math.max(pad, Math.min(maxH, window.innerHeight * 0.8)) }
        ];

        // 20 random exploratory spots across the whole viewport
        for (let i = 0; i < 20; i++) {
            candidates.push({
                x: pad + Math.random() * (maxW - pad),
                y: pad + Math.random() * (maxH - pad)
            });
        }

        // Filter valid candidates (no overlap with Yes button)
        const valid = candidates.filter(pt => {
            const cx = Math.min(Math.max(pad, pt.x), maxW);
            const cy = Math.min(Math.max(pad, pt.y), maxH);
            return !overlapsYes(cx, cy);
        });

        // Dynamic minimum distance: at least 260px on desktop, or 160px on phone screens
        const screenDiag = Math.hypot(window.innerWidth, window.innerHeight);
        const minDistance = Math.min(320, Math.max(160, screenDiag * 0.35));

        const distant = valid.filter(pt => {
            const distFromCursor = Math.hypot(pt.x + btnW / 2 - refX, pt.y + btnH / 2 - refY);
            const distFromCurrent = Math.hypot(pt.x + btnW / 2 - curCenterX, pt.y + btnH / 2 - curCenterY);
            return distFromCursor >= minDistance && distFromCurrent >= 140;
        });

        const pool = distant.length > 0 ? distant : (valid.length > 0 ? valid : [{ x: pad, y: pad }]);

        // Sort descending by distance from cursor to pick the farthest locations
        pool.sort((a, b) => {
            const da = Math.hypot(a.x + btnW / 2 - refX, a.y + btnH / 2 - refY);
            const db = Math.hypot(b.x + btnW / 2 - refX, b.y + btnH / 2 - refY);
            return db - da;
        });

        // Pick randomly among top 4 farthest spots so it stays unpredictable
        const topPicks = pool.slice(0, Math.min(4, pool.length));
        const chosen = topPicks[Math.floor(Math.random() * topPicks.length)];

        return {
            x: Math.min(Math.max(pad, chosen.x), maxW),
            y: Math.min(Math.max(pad, chosen.y), maxH)
        };
    }

    function dodgeNoButton(event) {
        if (event) {
            event.preventDefault();
            event.stopPropagation();
        }

        const now = Date.now();
        if (now - lastDodgeTime < 130) return;
        lastDodgeTime = now;
        isDodging = true;

        if (!hasMoved) {
            // First dodge: lock anchor dimensions so YES button never shifts,
            // and move button to document.body so fixed positioning is never clipped by card/scene transforms
            const rect = noButton.getBoundingClientRect();

            if (noAnchor) {
                noAnchor.style.width = `${rect.width}px`;
                noAnchor.style.height = `${rect.height}px`;
                noAnchor.style.flexShrink = "0";
            }

            document.body.appendChild(noButton);
            noButton.style.position = "fixed";
            noButton.style.left = `${rect.left}px`;
            noButton.style.top = `${rect.top}px`;
            noButton.style.width = `${rect.width}px`;
            noButton.style.margin = "0";
            noButton.style.zIndex = "9999";
            void noButton.offsetWidth; // commit initial fixed coords before animating
            hasMoved = true;
        }

        const cursorX = event && typeof event.clientX === "number" ? event.clientX : undefined;
        const cursorY = event && typeof event.clientY === "number" ? event.clientY : undefined;
        const nextPos = getSafePosition(cursorX, cursorY);

        noButton.style.left = `${nextPos.x}px`;
        noButton.style.top = `${nextPos.y}px`;

        noButton.classList.remove("dodging");
        void noButton.offsetWidth; // trigger reflow for animation
        noButton.classList.add("dodging");

        showTeaserMessage();

        setTimeout(() => {
            isDodging = false;
        }, 220);
    }

    // 4. Register event listeners for desktop and mobile
    noButton.addEventListener("mouseenter", dodgeNoButton);
    noButton.addEventListener("pointerenter", dodgeNoButton);
    noButton.addEventListener("pointerdown", dodgeNoButton);
    noButton.addEventListener("touchstart", dodgeNoButton, { passive: false });
    noButton.addEventListener("click", dodgeNoButton);

    // Proximity approach detection across the full window
    function handlePointerMove(e) {
        if (isDodging) return;
        const rect = noButton.getBoundingClientRect();
        const buffer = 45; // Generous trigger zone so it dodges before she can click!
        if (
            e.clientX >= rect.left - buffer &&
            e.clientX <= rect.right + buffer &&
            e.clientY >= rect.top - buffer &&
            e.clientY <= rect.bottom + buffer
        ) {
            dodgeNoButton(e);
        }
    }

    window.addEventListener("pointermove", handlePointerMove);

    // Window resize safeguard: keep No button strictly clamped
    function handleResize() {
        if (hasMoved && noButton.style.position === "fixed") {
            const btnW = noButton.offsetWidth;
            const btnH = noButton.offsetHeight;
            const pad = 24;
            const maxW = Math.max(pad, window.innerWidth - btnW - pad);
            const maxH = Math.max(pad, window.innerHeight - btnH - pad);
            const curX = parseFloat(noButton.style.left) || pad;
            const curY = parseFloat(noButton.style.top) || pad;
            noButton.style.left = `${Math.min(Math.max(pad, curX), maxW)}px`;
            noButton.style.top = `${Math.min(Math.max(pad, curY), maxH)}px`;
        }
    }
    window.addEventListener("resize", handleResize);
}


// ============================================
// 4. HEARTBEAT SYNC / NIGHT-SKY SCENE
// ============================================

function createLightsScene() {
    const scene = document.createElement("section");
    scene.className = "scene lights-scene heartbeat-scene";
    scene.id = "lights-scene";

    const hb = CONFIG.heartbeat || {};
    const syncedLinesHtml = (hb.syncedLines || [])
        .map((line, idx) => `<p class="hb-sync-line" style="--line-idx: ${idx}">${line}</p>`)
        .join("");

    scene.innerHTML = `
        <div class="midnight-sky">
            <div class="stars">
                <span class="star star-1"></span>
                <span class="star star-2"></span>
                <span class="star star-3"></span>
                <span class="star star-4"></span>
                <span class="star star-5"></span>
                <span class="star star-6"></span>
                <span class="star star-7"></span>
                <span class="star star-8"></span>
                <span class="star star-9"></span>
                <span class="star star-10"></span>
                <span class="star star-11"></span>
                <span class="star star-12"></span>
            </div>

            <div class="moon">
                ${hb.moon || "🌙"}
            </div>

            <div class="heartbeat-container">
                <div class="heartbeat-card" id="heartbeat-card">
                    <div class="hb-badge">${hb.badge || "Across The Miles ✈️❤️"}</div>

                    <h2 class="hb-title">${hb.title || "One Rhythm Across The Miles"}</h2>

                    <p class="hb-salutation">${hb.salutation || ""}</p>

                    <div class="hb-lifeline-wrap" id="hb-lifeline-wrap">
                        <!-- Krish's pulse side -->
                        <div class="hb-side hb-side-krish">
                            <div class="hb-avatar">🧸</div>
                            <div class="hb-name">${hb.krishLabel || "Krish's Heart 🫀"}</div>
                            <div class="hb-bpm" id="krish-bpm">
                                <span class="bpm-num" id="krish-bpm-num">${hb.baseBpm || 74}</span>
                                <span class="bpm-unit">BPM</span>
                            </div>
                            <div class="hb-ecg hb-ecg-krish">
                                <svg viewBox="0 0 160 50" class="ecg-svg" preserveAspectRatio="none">
                                    <path class="ecg-path ecg-path-krish" d="M0,25 L40,25 L48,10 L56,40 L64,15 L72,32 L80,25 L160,25" />
                                </svg>
                            </div>
                        </div>

                        <!-- Center Touch Biometric Pad -->
                        <div class="hb-center-pad" id="hb-touch-pad" role="button" tabindex="0" aria-label="Hold to sync heartbeats">
                            <svg class="hb-progress-ring" viewBox="0 0 100 100">
                                <circle class="ring-bg" cx="50" cy="50" r="44" />
                                <circle class="ring-fill" id="hb-ring-fill" cx="50" cy="50" r="44" />
                            </svg>
                            <div class="hb-pad-core">
                                <span class="hb-pad-icon" id="hb-pad-icon">🤍</span>
                                <div class="hb-ripple-halo"></div>
                            </div>
                            <span class="hb-pad-instruction" id="hb-pad-instruction">Hold Thumb Here</span>
                        </div>

                        <!-- Tutu's pulse side -->
                        <div class="hb-side hb-side-tutu">
                            <div class="hb-avatar">🌸</div>
                            <div class="hb-name">${hb.tutuLabel || "Tutu's Heart 🤍"}</div>
                            <div class="hb-bpm" id="tutu-bpm">
                                <span class="bpm-num" id="tutu-bpm-num">72</span>
                                <span class="bpm-unit">BPM</span>
                            </div>
                            <div class="hb-ecg hb-ecg-tutu">
                                <svg viewBox="0 0 160 50" class="ecg-svg" preserveAspectRatio="none">
                                    <path class="ecg-path ecg-path-tutu" d="M0,25 L80,25 L88,18 L96,35 L104,10 L112,40 L120,25 L160,25" />
                                </svg>
                            </div>
                        </div>
                    </div>

                    <!-- Real-time whisper note -->
                    <div class="hb-whisper" id="hb-whisper"></div>

                    <!-- Synchronized Reveal Area -->
                    <div class="hb-sync-reveal" id="hb-sync-reveal">
                        <div class="hb-merged-heart">💖</div>
                        <h3 class="hb-sync-heading">${hb.syncedTitle || "Synchronized 🤍"}</h3>
                        <div class="hb-sync-lines">
                            ${syncedLinesHtml}
                        </div>
                        <button class="welcome-continue hb-continue-btn" id="hb-continue-btn">
                            ${hb.continueText || "Step Into Your Celebration 🎂✨"} →
                        </button>
                    </div>
                </div>
            </div>

            <div class="light-reveal" id="light-reveal"></div>
        </div>
    `;

    app.appendChild(scene);
    setupHeartbeatSync(scene);

    return scene;
}

function setupHeartbeatSync(scene) {
    const pad = document.getElementById("hb-touch-pad");
    const ringFill = document.getElementById("hb-ring-fill");
    const krishBpmNum = document.getElementById("krish-bpm-num");
    const whisperEl = document.getElementById("hb-whisper");
    const lifelineWrap = document.getElementById("hb-lifeline-wrap");
    const syncReveal = document.getElementById("hb-sync-reveal");
    const padInstruction = document.getElementById("hb-pad-instruction");
    const padIcon = document.getElementById("hb-pad-icon");
    const continueBtn = document.getElementById("hb-continue-btn");
    const lightReveal = document.getElementById("light-reveal");

    if (!pad) return;

    const hb = CONFIG.heartbeat || {};
    const baseBpm = hb.baseBpm || 74;
    const peakBpm = hb.peakBpm || 114;
    const flirtyMsg = hb.flirtyNote || "Dekho... my heart always beats faster the moment you touch me 🥺❤️";

    const circumference = 2 * Math.PI * 44; // ~276.46
    if (ringFill) {
        ringFill.style.strokeDasharray = `${circumference}`;
        ringFill.style.strokeDashoffset = `${circumference}`;
    }

    let isHolding = false;
    let holdStartTime = 0;
    const holdDuration = 1800; // 1.8s to fully sync
    let animFrame = null;
    let isSynced = false;

    function startHold(e) {
        if (isSynced) return;
        if (e && e.cancelable) {
            e.preventDefault();
        }
        isHolding = true;
        holdStartTime = performance.now();
        pad.classList.add("pad-holding");

        if (whisperEl) {
            whisperEl.textContent = "";
            whisperEl.classList.remove("whisper-visible");
        }

        function step(now) {
            if (!isHolding || isSynced) return;
            const elapsed = now - holdStartTime;
            const progress = Math.min(1, elapsed / holdDuration);

            // Update progress ring
            if (ringFill) {
                const offset = circumference * (1 - progress);
                ringFill.style.strokeDashoffset = `${offset}`;
            }

            // Ramp up Krish's BPM
            const currentBpm = Math.round(baseBpm + (peakBpm - baseBpm) * progress);
            if (krishBpmNum) {
                krishBpmNum.textContent = currentBpm;
                krishBpmNum.classList.add("bpm-surging");
            }

            // Show flirty message around 45% progress
            if (progress >= 0.45 && whisperEl && !whisperEl.classList.contains("whisper-visible")) {
                whisperEl.textContent = flirtyMsg;
                whisperEl.classList.add("whisper-visible");
            }

            if (progress >= 1) {
                completeSync();
                return;
            }

            animFrame = requestAnimationFrame(step);
        }

        animFrame = requestAnimationFrame(step);
    }

    function cancelHold() {
        if (isSynced || !isHolding) return;
        isHolding = false;
        if (animFrame) cancelAnimationFrame(animFrame);
        pad.classList.remove("pad-holding");

        // Animate ring back to 0
        if (ringFill) {
            ringFill.style.transition = "stroke-dashoffset 0.4s ease-out";
            ringFill.style.strokeDashoffset = `${circumference}`;
            setTimeout(() => {
                if (ringFill) ringFill.style.transition = "";
            }, 400);
        }

        // Return BPM to normal
        if (krishBpmNum) {
            krishBpmNum.textContent = baseBpm;
            krishBpmNum.classList.remove("bpm-surging");
        }

        if (whisperEl) {
            whisperEl.textContent = "Hold it a little longer, Tutu 🥺";
            whisperEl.classList.add("whisper-visible");
            setTimeout(() => {
                if (!isHolding && whisperEl && whisperEl.textContent === "Hold it a little longer, Tutu 🥺") {
                    whisperEl.classList.remove("whisper-visible");
                }
            }, 2500);
        }
    }

    function completeSync() {
        isSynced = true;
        isHolding = false;
        if (animFrame) cancelAnimationFrame(animFrame);

        pad.classList.remove("pad-holding");
        pad.classList.add("pad-completed");

        if (padIcon) padIcon.textContent = "💖";
        if (padInstruction) padInstruction.textContent = "Hearts Connected ✨";

        // Burst hearts
        const rect = pad.getBoundingClientRect();
        if (window.burstRomanticHearts) {
            window.burstRomanticHearts(rect.left + rect.width / 2, rect.top + rect.height / 2, 35);
        }

        // Ambient lighting turns on
        scene.classList.add("lights-on");
        if (lightReveal) lightReveal.classList.add("reveal-active");

        // Fade out lifeline wrap and show synchronized message
        setTimeout(() => {
            if (lifelineWrap) {
                lifelineWrap.style.opacity = "0.2";
                lifelineWrap.style.pointerEvents = "none";
                lifelineWrap.style.filter = "blur(1px)";
            }
            if (whisperEl) whisperEl.style.display = "none";

            if (syncReveal) {
                syncReveal.classList.add("sync-reveal-visible");
                // Reveal lines one by one
                const lines = syncReveal.querySelectorAll(".hb-sync-line");
                lines.forEach((line, i) => {
                    setTimeout(() => {
                        line.classList.add("line-visible");
                    }, (i + 1) * 600);
                });

                setTimeout(() => {
                    if (continueBtn) continueBtn.classList.add("btn-visible");
                }, (lines.length + 1) * 600 + 400);
            }
        }, 600);
    }

    // Touch & pointer events
    pad.addEventListener("pointerdown", startHold);
    pad.addEventListener("pointerup", cancelHold);
    pad.addEventListener("pointerleave", cancelHold);
    pad.addEventListener("pointercancel", cancelHold);

    // Fallback for mobile touch
    pad.addEventListener("touchstart", startHold, { passive: false });
    pad.addEventListener("touchend", cancelHold);
    pad.addEventListener("touchcancel", cancelHold);

    // Continue to celebration
    if (continueBtn) {
        continueBtn.addEventListener("click", () => {
            const rect = continueBtn.getBoundingClientRect();
            if (window.burstRomanticHearts) {
                window.burstRomanticHearts(rect.left + rect.width / 2, rect.top, 25);
            }

            // Smooth transition into celebration
            setTimeout(() => {
                showCelebrationSpace(scene);
            }, 400);
        });
    }
}


// ============================================
// 5. CELEBRATION & DECORATION SPACE
// ============================================

function showCelebrationSpace(lightsScene) {
    const celebration = document.createElement("div");
    celebration.className = "celebration-space";

    celebration.innerHTML = `
        <div class="ambient-glow"></div>

        <div class="fairy-lights">
            <span></span>
            <span></span>
            <span></span>
            <span></span>
            <span></span>
            <span></span>
            <span></span>
            <span></span>
            <span></span>
            <span></span>
        </div>

        <div class="celebration-sparkles">
            <span>✦</span>
            <span>✧</span>
            <span>✦</span>
            <span>✧</span>
            <span>✦</span>
        </div>

        <div class="celebration-content">
            <p class="celebration-message">
                ${CONFIG.celebration.afterLightsText}
            </p>

            <button
                class="decorate-button"
                id="decorate-button"
            >
                ${CONFIG.celebration.decorateText}
            </button>
        </div>
    `;

    lightsScene.appendChild(celebration);

    requestAnimationFrame(() => {
        celebration.classList.add("celebration-visible");
    });

    const decorateButton = document.getElementById("decorate-button");
    decorateButton.addEventListener("click", () => {
        startDecorationSequence(celebration);
    });
}

function startDecorationSequence(celebration) {
    const decorateButton = document.getElementById("decorate-button");
    decorateButton.disabled = true;
    decorateButton.style.pointerEvents = "none";

    const content = celebration.querySelector(".celebration-content");
    content.classList.add("decoration-started");

    setTimeout(() => {
        activateFairyLights(celebration);
    }, 400);

    setTimeout(() => {
        createFloatingDecorations(celebration);
    }, 1300);

    setTimeout(() => {
        createConfettiBurst(celebration);
    }, 2400);

    setTimeout(() => {
        showDecorationComplete(celebration);
    }, 3600);
}

function activateFairyLights(celebration) {
    const lights = celebration.querySelectorAll(".fairy-lights span");
    lights.forEach((light, index) => {
        setTimeout(() => {
            light.classList.add("light-active");
        }, index * 90);
    });
}

function createFloatingDecorations(celebration) {
    const container = document.createElement("div");
    container.className = "floating-decorations";

    const decorations = [
        "🌸", "💖", "✨", "🌷", "⭐", "💗", "✦", "🌹", "✨", "🌸"
    ];

    decorations.forEach((symbol, index) => {
        const element = document.createElement("span");
        element.className = "floating-decoration";
        element.textContent = symbol;
        element.style.left = `${8 + Math.random() * 84}%`;
        element.style.top = `${20 + Math.random() * 60}%`;
        element.style.animationDelay = `${index * 0.15}s`;
        container.appendChild(element);
    });

    celebration.appendChild(container);

    requestAnimationFrame(() => {
        container.classList.add("decorations-visible");
    });
}

function createConfettiBurst(celebration) {
    const container = document.createElement("div");
    container.className = "confetti-container";
    celebration.appendChild(container);

    const pieces = ["🌸", "✦", "💖", "✧", "•", "◆", "✨"];

    for (let i = 0; i < 48; i++) {
        const piece = document.createElement("span");
        piece.className = "confetti-piece";
        piece.textContent = pieces[Math.floor(Math.random() * pieces.length)];
        piece.style.left = `${Math.random() * 100}%`;
        piece.style.animationDelay = `${Math.random() * 0.8}s`;
        piece.style.animationDuration = `${2 + Math.random() * 2}s`;
        container.appendChild(piece);
    }

    setTimeout(() => {
        container.remove();
    }, 5000);
}

function showDecorationComplete(celebration) {
    const content = celebration.querySelector(".celebration-content");

    content.innerHTML = `
        <div class="decoration-complete">
            <div class="complete-sparkle">🌸 ✨ 🌸</div>

            <h2>
                ${CONFIG.decorations.completeMessage}
            </h2>

            <p>
                ${CONFIG.decorations.nextMessage}
            </p>

            <button
                class="balloon-button"
                id="balloon-button"
            >
                ${CONFIG.decorations.balloonButtonText}
            </button>
        </div>
    `;

    content.classList.remove("decoration-started");
    content.classList.add("decoration-complete-visible");

    const balloonButton = document.getElementById("balloon-button");
    balloonButton.addEventListener("click", () => {
        startBalloonScene(celebration);
    });
}

function startBalloonScene(celebration) {
    celebration.classList.add("balloon-transition");

    const bConfig = CONFIG.balloons || {};
    const notes = Array.isArray(bConfig.loveNotes) ? bConfig.loveNotes : [];

    setTimeout(() => {
        const heartSlotsHtml = notes
            .map((_, idx) => `<button type="button" class="love-heart-slot" data-index="${idx}" disabled aria-label="Love note ${idx + 1} locked">♡</button>`)
            .join("");

        celebration.innerHTML = `
            <div class="balloon-scene love-balloons-scene">
                <div class="fairy-lights love-fairy-lights">
                    <span class="light-active"></span>
                    <span class="light-active"></span>
                    <span class="light-active"></span>
                    <span class="light-active"></span>
                    <span class="light-active"></span>
                    <span class="light-active"></span>
                    <span class="light-active"></span>
                    <span class="light-active"></span>
                    <span class="light-active"></span>
                    <span class="light-active"></span>
                </div>

                <div class="love-sky-petals" aria-hidden="true">
                    <span>🌸</span><span>✨</span><span>🌷</span><span>💗</span><span>✦</span><span>🌸</span><span>✨</span><span>💖</span>
                </div>

                <div class="balloon-container" id="balloon-container"></div>

                <div class="love-balloons-ui" id="love-balloons-ui">
                    <div class="love-balloons-header">
                        <h2 class="love-balloons-title">${bConfig.promptTitle || "My Unsaid Wishes & Promises For You 🎈💌"}</h2>
                        <p class="love-balloons-sub">${bConfig.promptSubtitle || "Pop each balloon to read what's inside my heart, Tutu 🤍"}</p>
                        <div class="love-hearts-track" id="love-hearts-track" aria-label="Love notes progress">
                            ${heartSlotsHtml}
                        </div>
                    </div>

                    <div class="love-balloons-stage" id="love-balloons-stage"></div>

                    <div class="love-note-card" id="love-note-card" aria-live="polite">
                        <div class="love-note-seal">💌</div>
                        <span class="love-note-placeholder">Tap any floating balloon above to unlock my promises... 🎈✨</span>
                    </div>
                </div>

                <div class="birthday-final-text" id="birthday-final-text">
                    <div class="birthday-title">
                        ${bConfig.title || "🎉 HAPPY BIRTHDAY, LOVE! 🎉"}
                    </div>

                    <div class="birthday-subtitle">
                        ${bConfig.subtitle || "My whole heart belongs to you, today and every birthday to come. ❤️"}
                    </div>
                </div>
            </div>
        `;

        celebration.classList.remove("balloon-transition");
        celebration.classList.add("balloon-scene-active");

        setupInteractiveLoveBalloons(notes, bConfig);
    }, 700);
}

function setupInteractiveLoveBalloons(notes, bConfig) {
    const stage = document.getElementById("love-balloons-stage");
    const heartsTrack = document.getElementById("love-hearts-track");
    const noteCard = document.getElementById("love-note-card");
    const uiWrap = document.getElementById("love-balloons-ui");

    if (!stage || !notes.length) {
        revealGrandBirthdayBanner();
        return;
    }

    const palette = [
        "#ff6f91", "#ff8fab", "#c77dff",
        "#f78fb3", "#9d8cff", "#ffb4a2"
    ];

    // Organic staggered arc offsets, tilts, and scales
    const offsetsY = [-14, 10, -20, 6, -16, 12];
    const tilts = [-6, 4, -3, 5, -5, 6];
    const scales = [1.02, 0.96, 1.06, 0.98, 1.04, 0.97];

    let poppedCount = 0;

    function showNoteInCard(note, activeIdx, remainingCount) {
        if (!noteCard) return;

        // Highlight active heart slot
        if (heartsTrack) {
            heartsTrack.querySelectorAll(".love-heart-slot").forEach((slot) => {
                slot.classList.toggle("active-note", Number(slot.dataset.index) === activeIdx);
            });
        }

        const teaseHtml = remainingCount === 1
            ? `<div class="love-note-tease">Just 1 more left, Tutu... something golden is waiting for you 💛</div>`
            : "";

        noteCard.classList.remove("note-pop-in");
        void noteCard.offsetWidth;
        noteCard.innerHTML = `
            <div class="love-note-seal">💌</div>
            <span class="love-note-tag">${note.emoji || "💌"} ${note.tag || "For Tutu"}</span>
            <p class="love-note-text">${note.text}</p>
            ${teaseHtml}
        `;
        noteCard.classList.add("note-pop-in");
    }

    notes.forEach((note, index) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "love-balloon";
        btn.style.setProperty("--lb-color", palette[index % palette.length]);
        btn.style.setProperty("--lb-delay", `${(index * 0.42).toFixed(2)}s`);
        btn.style.setProperty("--lb-offset-y", `${offsetsY[index % offsetsY.length]}px`);
        btn.style.setProperty("--lb-tilt", `${tilts[index % tilts.length]}deg`);
        btn.style.setProperty("--lb-scale", `${scales[index % scales.length]}`);
        btn.setAttribute("aria-label", `Pop love balloon ${index + 1}`);

        btn.innerHTML = `
            <span class="love-balloon-body">
                <span class="love-balloon-emoji">${note.emoji || "💌"}</span>
                <span class="love-balloon-tap">Tap</span>
            </span>
            <svg class="love-balloon-string-svg" viewBox="0 0 18 44" aria-hidden="true">
                <path d="M9,0 Q15,11 9,22 T9,44" />
            </svg>
        `;

        btn.addEventListener("click", () => {
            if (btn.classList.contains("popped")) return;
            btn.classList.add("popped");
            btn.disabled = true;

            const rect = btn.getBoundingClientRect();
            if (window.burstRomanticHearts) {
                window.burstRomanticHearts(rect.left + rect.width / 2, rect.top + rect.height / 2, 24);
            }

            poppedCount++;

            // Light up corresponding heart slot and make it clickable to revisit
            if (heartsTrack) {
                const slot = heartsTrack.querySelector(`.love-heart-slot[data-index="${index}"]`);
                if (slot) {
                    slot.textContent = "💖";
                    slot.classList.add("lit");
                    slot.disabled = false;
                    slot.setAttribute("aria-label", `Re-read: ${note.tag || "Love note"}`);
                    slot.title = note.tag || "Re-read note";
                    slot.addEventListener("click", () => {
                        showNoteInCard(note, index, notes.length - poppedCount);
                    });
                }
            }

            const remaining = notes.length - poppedCount;
            showNoteInCard(note, index, remaining);

            if (poppedCount === notes.length) {
                setTimeout(() => {
                    spawnGoldenFinalBalloon(stage, bConfig, uiWrap);
                }, 950);
            }
        });

        stage.appendChild(btn);
    });
}

function spawnGoldenFinalBalloon(stage, bConfig, uiWrap) {
    if (!stage) return;

    const golden = document.createElement("button");
    golden.type = "button";
    golden.className = "love-balloon golden-balloon";
    golden.setAttribute("aria-label", "Pop the final golden balloon");

    golden.innerHTML = `
        <span class="love-balloon-body">
            <span class="love-balloon-emoji">💛</span>
            <span class="love-balloon-tap">${bConfig.goldenLabel || "Open Last 💛"}</span>
        </span>
        <svg class="love-balloon-string-svg" viewBox="0 0 18 44" aria-hidden="true">
            <path d="M9,0 Q15,11 9,22 T9,44" />
        </svg>
    `;

    stage.appendChild(golden);

    requestAnimationFrame(() => {
        golden.classList.add("golden-visible");
    });

    golden.addEventListener("click", () => {
        if (golden.classList.contains("popped")) return;
        golden.classList.add("popped");
        golden.disabled = true;

        const rect = golden.getBoundingClientRect();
        if (window.burstRomanticHearts) {
            window.burstRomanticHearts(rect.left + rect.width / 2, rect.top + rect.height / 2, 48);
        }

        if (uiWrap) {
            uiWrap.classList.add("ui-fade-out");
        }

        setTimeout(() => {
            if (uiWrap) uiWrap.remove();
            createBalloons();
            revealGrandBirthdayBanner();
        }, 650);
    });
}

function revealGrandBirthdayBanner() {
    const message = document.getElementById("birthday-final-text");
    if (message) {
        message.classList.add("birthday-text-visible");
    }
    createCelebrationConfetti();

    setTimeout(() => {
        showCakeButton();
    }, 2200);
}

function createBalloons() {
    const container = document.getElementById("balloon-container");
    if (!container) return;

    const balloonColors = [
        "#ff6f91", "#ff8fab", "#c77dff", "#9d8cff",
        "#ffb4a2", "#ffd166", "#fbcfe8", "#e9d5ff"
    ];

    const count = (CONFIG.balloons && CONFIG.balloons.count) || 26;

    for (let i = 0; i < count; i++) {
        const balloon = document.createElement("div");
        balloon.className = "balloon";
        balloon.style.left = `${Math.random() * 100}%`;

        const size = 44 + Math.random() * 24;
        balloon.style.width = `${size}px`;
        balloon.style.height = `${size * 1.22}px`;

        balloon.style.setProperty(
            "--balloon-color",
            balloonColors[Math.floor(Math.random() * balloonColors.length)]
        );

        const duration = 8.5 + Math.random() * 5.5;
        balloon.style.animationDuration = `${duration}s`;

        const delay = (i / count) * 6;
        balloon.style.animationDelay = `${delay.toFixed(2)}s`;

        balloon.style.setProperty(
            "--rotation",
            `${-8 + Math.random() * 16}deg`
        );

        balloon.innerHTML = `
            <div class="balloon-body"></div>
            <div class="balloon-string"></div>
        `;

        container.appendChild(balloon);
    }
}

function showCakeButton() {
    const birthdayText = document.getElementById("birthday-final-text");
    if (!birthdayText) return;

    const button = document.createElement("button");
    button.className = "cake-next-button";
    button.textContent = (CONFIG.balloons && CONFIG.balloons.cakeButtonText) || "🎂 Let's celebrate";

    birthdayText.appendChild(button);

    requestAnimationFrame(() => {
        button.classList.add("cake-button-visible");
    });

    button.addEventListener("click", () => {
        startCakeScene();
    });
}


// ============================================
// 6. CAKE SCENE
// ============================================

function startCakeScene() {
    const celebration = document.querySelector(".celebration-space");
    celebration.classList.add("cake-transition");

    setTimeout(() => {
        celebration.innerHTML = `
            <div class="cake-scene">
                <div class="cake-stars">
                    <span>✦</span>
                    <span>✧</span>
                    <span>✦</span>
                    <span>✧</span>
                    <span>✦</span>
                </div>

                <div class="cake-content">
                    <div class="cake-illustration" id="cake-illustration">
                        <div class="cake-glow"></div>

                        <div class="cake">
                            <div class="cake-top">
                                <div class="candle">
                                    <div class="flame"></div>
                                </div>
                                <div class="candle">
                                    <div class="flame"></div>
                                </div>
                                <div class="candle">
                                    <div class="flame"></div>
                                </div>
                            </div>

                            <div class="cake-middle">
                                <div class="cake-cream"></div>
                            </div>

                            <div class="cake-bottom">
                                <div class="cake-cream"></div>
                            </div>

                            <div class="cake-plate"></div>
                        </div>
                    </div>

                    <div class="cake-message" id="cake-message">
                        ${CONFIG.cake.title}
                    </div>

                    <button
                        class="cut-cake-button"
                        id="cut-cake-button"
                    >
                        ${CONFIG.cake.buttonText}
                    </button>
                </div>
            </div>
        `;

        celebration.classList.remove("cake-transition");
        celebration.classList.add("cake-scene-active");

        setupCakeScene();
    }, 700);
}

function setupCakeScene() {
    const cake = document.getElementById("cake-illustration");
    const candles = document.querySelectorAll(".candle");
    const cutButton = document.getElementById("cut-cake-button");

    setTimeout(() => {
        cake.classList.add("cake-visible");
    }, 300);

    candles.forEach((candle, index) => {
        setTimeout(() => {
            candle.classList.add("candle-lit");
        }, 1100 + index * 450);
    });

    cutButton.addEventListener("click", () => {
        cutCake();
    });
}

function cutCake() {
    const cake = document.getElementById("cake-illustration");
    const button = document.getElementById("cut-cake-button");

    button.disabled = true;
    button.classList.add("button-hidden");
    cake.classList.add("cake-cutting");

    setTimeout(() => {
        createCakeCelebration();
    }, 850);

    setTimeout(() => {
        showCakeComplete();
    }, 1800);
}

function createCakeCelebration() {
    const scene = document.querySelector(".cake-scene");
    if (!scene) return;

    const container = document.createElement("div");
    container.className = "falling-stars";
    scene.appendChild(container);

    const stars = ["✦", "✧", "⋆", "🌸", "✦", "💖"];

    for (let i = 0; i < 45; i++) {
        const star = document.createElement("span");
        star.className = "falling-star";
        star.textContent = stars[Math.floor(Math.random() * stars.length)];
        star.style.left = `${Math.random() * 100}%`;
        star.style.top = `${-10 - Math.random() * 30}%`;

        const size = 11 + Math.random() * 18;
        star.style.fontSize = `${size}px`;

        const duration = 2.5 + Math.random() * 3;
        star.style.animationDuration = `${duration}s`;
        star.style.animationDelay = `${Math.random() * 1.5}s`;

        const drift = -60 + Math.random() * 120;
        star.style.setProperty("--star-drift", `${drift}px`);

        const rotation = 180 + Math.random() * 360;
        star.style.setProperty("--star-rotation", `${rotation}deg`);

        container.appendChild(star);
    }
}

function showCakeComplete() {
    const message = document.getElementById("cake-message");
    if (!message) return;

    message.innerHTML = `
        <div class="cake-complete-icon">🎂 🌸</div>

        <div>
            ${CONFIG.cake.afterCutMessage}
        </div>

        <p>
            ${CONFIG.cake.nextMessage}
        </p>

        <button
            class="gift-next-button"
            id="gift-next-button"
        >
            ${CONFIG.cake.giftButtonText || "🎁 One More Surprise"}
        </button>
    `;

    message.classList.add("cake-complete-visible");

    const giftButton = document.getElementById("gift-next-button");
    giftButton.addEventListener("click", () => {
        startVideoScene();
    });
}


// ============================================
// 6.5. SPECIAL VIDEO SCENE
// ============================================

function startVideoScene() {
    const celebration = document.querySelector(".celebration-space");
    if (!celebration) return;

    celebration.classList.add("video-transition");
    const vConfig = (CONFIG && CONFIG.video) || {};

    setTimeout(() => {
        celebration.innerHTML = `
            <div class="video-scene">
                <div class="video-stars" aria-hidden="true">
                    <span>✦</span>
                    <span>✧</span>
                    <span>🌸</span>
                    <span>💖</span>
                    <span>✦</span>
                </div>

                <div class="video-card">
                    <span class="video-tag">${vConfig.tag || "Made Just For You 🎥❤️"}</span>
                    <h2 class="video-title">${vConfig.title || "A Little Video For My Birthday Girl 💕"}</h2>
                    <p class="video-subtitle">${vConfig.subtitle || "Watch this with all my heart, Tutu ✨"}</p>

                    <div class="video-frame">
                        <video
                            id="birthday-video-player"
                            class="video-player"
                            controls
                            playsinline
                            preload="auto"
                        >
                            <source src="${vConfig.src || "videos/tutu-surprise.mp4"}" type="video/mp4">
                            Your browser does not support the video tag.
                        </video>
                    </div>

                    <button class="video-continue-button" id="video-continue-button">
                        ${vConfig.continueText || "Open Your Special Gift 🎁"} →
                    </button>
                </div>
            </div>
        `;

        celebration.classList.remove("video-transition");
        celebration.classList.add("video-scene-active");

        const videoEl = document.getElementById("birthday-video-player");
        if (videoEl) {
            videoEl.play().catch(() => {});
        }

        const continueBtn = document.getElementById("video-continue-button");
        if (continueBtn) {
            continueBtn.addEventListener("click", () => {
                if (videoEl && !videoEl.paused) {
                    videoEl.pause();
                }
                startGiftScene();
            });
        }
    }, 700);
}


// ============================================
// 7. GIFT SCENE
// ============================================

function startGiftScene() {
    const celebration = document.querySelector(".celebration-space");
    celebration.classList.add("gift-transition");

    setTimeout(() => {
        celebration.innerHTML = `
            <div class="gift-scene">
                <div class="gift-stars">
                    <span>✦</span>
                    <span>✧</span>
                    <span>⋆</span>
                    <span>✦</span>
                    <span>✧</span>
                </div>

                <div class="gift-content">
                    <div class="gift-illustration" id="gift-illustration">
                        <div class="gift-glow"></div>

                        <div class="gift-box">
                            <div class="gift-lid">
                                <div class="gift-ribbon-horizontal"></div>
                            </div>

                            <div class="gift-body">
                                <div class="gift-inside-glow"></div>
                                <div class="gift-ribbon-vertical"></div>
                                <div class="gift-ribbon-horizontal"></div>
                            </div>
                        </div>
                    </div>

                    <div class="gift-message" id="gift-message">
                        <p class="gift-intro">
                            ${CONFIG.gift.intro}
                        </p>
                    </div>

                    <button
                        class="open-gift-button"
                        id="open-gift-button"
                    >
                        ${CONFIG.gift.buttonText}
                    </button>
                </div>
            </div>
        `;

        celebration.classList.remove("gift-transition");
        celebration.classList.add("gift-scene-active");

        setupGiftScene();
    }, 700);
}

function setupGiftScene() {
    const gift = document.getElementById("gift-illustration");
    const button = document.getElementById("open-gift-button");

    setTimeout(() => {
        gift.classList.add("gift-visible");
    }, 300);

    button.addEventListener("click", () => {
        openGift();
    });
}

function openGift() {
    const gift = document.getElementById("gift-illustration");
    const button = document.getElementById("open-gift-button");

    button.disabled = true;
    button.classList.add("gift-button-hidden");
    gift.classList.add("gift-shaking");

    setTimeout(() => {
        gift.classList.remove("gift-shaking");
        gift.classList.add("gift-opening");

        setTimeout(() => {
            createGiftStars();
        }, 300);

        setTimeout(() => {
            showGiftMessage();
        }, 3600);
    }, 900);
}

function createGiftStars() {
    const scene = document.querySelector(".gift-scene");
    if (!scene) return;

    const container = document.createElement("div");
    container.className = "gift-rising-stars";
    scene.appendChild(container);

    const symbols = ["✦", "✧", "⋆", "🌸", "💖"];

    for (let i = 0; i < 26; i++) {
        const star = document.createElement("span");
        star.className = "gift-rising-star";
        star.textContent = symbols[Math.floor(Math.random() * symbols.length)];

        star.style.left = `${44 + Math.random() * 12}%`;
        star.style.top = `${55 + Math.random() * 10}%`;

        const size = 9 + Math.random() * 14;
        star.style.fontSize = `${size}px`;

        const duration = 1.8 + Math.random() * 1.7;
        star.style.animationDuration = `${duration}s`;
        star.style.animationDelay = `${Math.random() * 1.2}s`;

        const drift = -70 + Math.random() * 140;
        star.style.setProperty("--gift-star-drift", `${drift}px`);

        const rotation = -180 + Math.random() * 360;
        star.style.setProperty("--gift-star-rotation", `${rotation}deg`);

        container.appendChild(star);
    }
}

function showGiftMessage() {
    const message = document.getElementById("gift-message");
    if (!message) return;

    message.innerHTML = `
        <p class="gift-final-message">
            ${CONFIG.gift.finalMessage}
        </p>

        <button
            class="gift-continue-button"
            id="gift-continue-button"
        >
            ${CONFIG.gift.continueText} →
        </button>
    `;

    message.classList.add("gift-message-visible");

    const continueButton = document.getElementById("gift-continue-button");
    continueButton.addEventListener("click", () => {
        startLetterScene();
    });
}


// ============================================
// 8. HEARTFELT LETTER SCENE (TYPEWRITER)
// ============================================

function startLetterScene() {
    const celebration = document.querySelector(".celebration-space");
    celebration.classList.add("letter-transition");

    setTimeout(() => {
        celebration.innerHTML = `
            <div class="letter-scene">
                <div class="letter-background-stars">
                    <span>✦</span>
                    <span>✧</span>
                    <span>⋆</span>
                    <span>🌸</span>
                    <span>✧</span>
                </div>

                <div class="letter-content">
                    <div class="letter-paper" id="letter-paper">
                        <div class="letter-paper-decoration">
                            🌸 ✦ 🌸
                        </div>

                        <div class="letter-text" id="letter-text"></div>

                        <div class="letter-cursor" id="letter-cursor">
                            |
                        </div>

                        <div class="letter-paper-decoration letter-decoration-bottom">
                            🌸 ✦ 🌸
                        </div>
                    </div>
                </div>
            </div>
        `;

        celebration.classList.remove("letter-transition");
        celebration.classList.add("letter-scene-active");

        setupLetterScene();
    }, 700);
}

function setupLetterScene() {
    const paper = document.getElementById("letter-paper");

    setTimeout(() => {
        paper.classList.add("letter-paper-visible");

        setTimeout(() => {
            typeBirthdayLetter();
        }, 800);
    }, 250);
}

async function typeBirthdayLetter() {
    const letterText = document.getElementById("letter-text");
    const cursor = document.getElementById("letter-cursor");
    const paper = document.getElementById("letter-paper");
    if (!letterText) return;

    letterText.innerHTML = "";

    const letterContent = (CONFIG && CONFIG.letter) ? CONFIG.letter : [];

    // Grapheme cluster segmenter ensures Hindi matras and conjuncts render cleanly during typing
    const getGraphemes = (text) => {
        if (typeof Intl !== "undefined" && Intl.Segmenter) {
            try {
                const segmenter = new Intl.Segmenter("hi", { granularity: "grapheme" });
                return Array.from(segmenter.segment(text), s => s.segment);
            } catch (e) {
                return [...text];
            }
        }
        return [...text];
    };

    for (const section of letterContent) {
        const element = document.createElement("div");
        element.className = `letter-${section.type}`;
        letterText.appendChild(element);

        const characters = getGraphemes(section.text);

        for (const character of characters) {
            element.textContent += character;
            if (paper) {
                paper.scrollTop = paper.scrollHeight;
            }
            await sleep(getTypingSpeed(character));
        }

        // Gentle pause between sections
        await sleep(section.type === "heading" ? 420 : 260);
    }

    if (cursor) {
        cursor.classList.add("letter-cursor-hidden");
    }

    showLetterContinue();
}

function sleep(milliseconds) {
    return new Promise(resolve => setTimeout(resolve, milliseconds));
}

function getTypingSpeed(character) {
    if (character === "." || character === "," || character === "!" || character === "?" || character === "।" || character === "—" || character === "…") {
        return 45;
    }
    if (character === "\n") {
        return 85;
    }
    return 15;
}

function showLetterContinue() {
    const letterText = document.getElementById("letter-text");
    const paper = document.getElementById("letter-paper");
    if (!letterText) return;

    const continueContainer = document.createElement("div");
    continueContainer.className = "letter-continue-container";

    const buttonLabel = (CONFIG && CONFIG.letterContinueText) ? CONFIG.letterContinueText : "Step Into Our Sweetest Memories 🌸 →";

    continueContainer.innerHTML = `
        <button
            class="letter-continue-button"
            id="letter-continue-button"
        >
            ${buttonLabel}
        </button>
    `;

    letterText.appendChild(continueContainer);

    setTimeout(() => {
        continueContainer.classList.add("letter-continue-visible");
        if (paper) {
            paper.scrollTo({ top: paper.scrollHeight, behavior: "smooth" });
        }
    }, 600);

    const button = document.getElementById("letter-continue-button");
    button.addEventListener("click", () => {
        startGalleryScene();
    });
}

function createCelebrationConfetti() {
    const balloonScene = document.querySelector(".balloon-scene");
    if (!balloonScene) return;

    const container = document.createElement("div");
    container.className = "celebration-confetti";
    balloonScene.appendChild(container);

    const symbols = ["✦", "✧", "◆", "●", "♥", "🌸", "💖"];

    for (let i = 0; i < 70; i++) {
        const piece = document.createElement("span");
        piece.textContent = symbols[Math.floor(Math.random() * symbols.length)];
        piece.style.left = `${Math.random() * 100}%`;
        piece.style.animationDelay = `${Math.random() * 2}s`;
        piece.style.animationDuration = `${2.5 + Math.random() * 2}s`;
        container.appendChild(piece);
    }
}


// ============================================
// PHOTO MEMORIES GALLERY SCENE (SECTION A)
// ============================================

let currentGalleryIndex = 0;
let galleryAutoplayInterval = null;

function startGalleryScene() {
    const celebration = document.querySelector(".celebration-space");
    celebration.classList.add("photo-transition");

    setTimeout(() => {
        const galleryConfig = (CONFIG && CONFIG.gallery) || {};
        const photos = galleryConfig.photos || [];
        currentGalleryIndex = 0;

        celebration.innerHTML = `
            <div class="gallery-scene">
                <div class="photo-background-stars">
                    <span>✦</span>
                    <span>✧</span>
                    <span>⋆</span>
                    <span>🌸</span>
                    <span>💖</span>
                </div>

                <div class="gallery-card">
                    <div class="gallery-header">
                        <span class="gallery-tag">
                            ${galleryConfig.tag || "🌸 A Walk Down Memory Lane"}
                        </span>
                        <h2 class="gallery-title">
                            ${galleryConfig.title || "Cherished Memories With You ❤️"}
                        </h2>
                        <span class="gallery-counter-badge" id="gallery-counter">
                            Photo 1 of ${photos.length}
                        </span>
                    </div>

                    <div class="gallery-photo-wrapper">
                        <span class="mom-photo-sparkle sparkle-tl">✨</span>
                        <span class="mom-photo-sparkle sparkle-tr">💖</span>
                        <span class="mom-photo-sparkle sparkle-bl">🌸</span>
                        <span class="mom-photo-sparkle sparkle-br">🌷</span>

                        <div class="gallery-photo-frame">
                            <img
                                id="gallery-photo"
                                class="gallery-photo fade-in"
                                src="${photos[0] ? photos[0].src : ''}"
                                alt="${photos[0] ? photos[0].alt : 'Mom memory photo'}"
                            >
                        </div>
                    </div>

                    <div class="gallery-caption-box">
                        <p id="gallery-caption" class="gallery-caption">
                            ${photos[0] ? photos[0].caption : ''}
                        </p>
                    </div>

                    <div class="gallery-controls">
                        <button class="gallery-nav-btn" id="gallery-prev" aria-label="Previous photo">
                            ← Previous
                        </button>
                        <button class="gallery-autoplay-btn" id="gallery-autoplay" aria-label="Toggle slideshow">
                            ▶ Play Slideshow
                        </button>
                        <button class="gallery-nav-btn" id="gallery-next" aria-label="Next photo">
                            Next →
                        </button>
                    </div>

                    <div class="gallery-dots" id="gallery-dots">
                        ${photos.map((_, i) => `<button class="gallery-dot ${i === 0 ? 'active' : ''}" data-index="${i}" aria-label="Go to photo ${i + 1}"></button>`).join('')}
                    </div>

                    <button class="gallery-continue-btn" id="gallery-continue">
                        ${galleryConfig.continueText || "Continue to Final Surprise ✨"} →
                    </button>
                </div>
            </div>
        `;

        celebration.classList.remove("photo-transition");
        celebration.classList.add("photo-scene-active");

        setupGalleryScene(photos);
    }, 700);
}

function setupGalleryScene(photos) {
    if (!photos || photos.length === 0) return;

    const photoImg = document.getElementById("gallery-photo");
    const captionEl = document.getElementById("gallery-caption");
    const counterEl = document.getElementById("gallery-counter");
    const prevBtn = document.getElementById("gallery-prev");
    const nextBtn = document.getElementById("gallery-next");
    const autoplayBtn = document.getElementById("gallery-autoplay");
    const continueBtn = document.getElementById("gallery-continue");
    const dotsContainer = document.getElementById("gallery-dots");

    function renderPhoto(index) {
        if (index < 0) index = photos.length - 1;
        if (index >= photos.length) index = 0;
        currentGalleryIndex = index;

        photoImg.classList.remove("fade-in");
        photoImg.classList.add("fade-out");
        captionEl.style.opacity = "0";

        setTimeout(() => {
            const currentItem = photos[currentGalleryIndex];
            photoImg.src = currentItem.src;
            photoImg.alt = currentItem.alt || "Mom memory photo";
            captionEl.textContent = currentItem.caption || "";
            counterEl.textContent = `Photo ${currentGalleryIndex + 1} of ${photos.length}`;

            // Update dots
            if (dotsContainer) {
                const dots = dotsContainer.querySelectorAll(".gallery-dot");
                dots.forEach((dot, idx) => {
                    dot.classList.toggle("active", idx === currentGalleryIndex);
                });
            }

            photoImg.classList.remove("fade-out");
            photoImg.classList.add("fade-in");
            captionEl.style.opacity = "1";
        }, 220);
    }

    prevBtn.addEventListener("click", () => {
        stopAutoplay();
        renderPhoto(currentGalleryIndex - 1);
    });

    nextBtn.addEventListener("click", () => {
        stopAutoplay();
        renderPhoto(currentGalleryIndex + 1);
    });

    // Dot navigation
    if (dotsContainer) {
        dotsContainer.addEventListener("click", (e) => {
            if (e.target.classList.contains("gallery-dot")) {
                stopAutoplay();
                const targetIdx = parseInt(e.target.getAttribute("data-index"), 10);
                renderPhoto(targetIdx);
            }
        });
    }

    // Slideshow autoplay
    let isPlaying = false;
    function startAutoplay() {
        isPlaying = true;
        autoplayBtn.textContent = "⏸ Pause";
        autoplayBtn.style.background = "rgba(255, 143, 171, 0.45)";
        galleryAutoplayInterval = setInterval(() => {
            renderPhoto(currentGalleryIndex + 1);
        }, 3800);
    }

    function stopAutoplay() {
        if (galleryAutoplayInterval) {
            clearInterval(galleryAutoplayInterval);
            galleryAutoplayInterval = null;
        }
        isPlaying = false;
        if (autoplayBtn) {
            autoplayBtn.textContent = "▶ Play Slideshow";
            autoplayBtn.style.background = "";
        }
    }

    autoplayBtn.addEventListener("click", () => {
        if (isPlaying) {
            stopAutoplay();
        } else {
            startAutoplay();
        }
    });

    continueBtn.addEventListener("click", () => {
        stopAutoplay();
        startFinalScene();
    });
}


// ============================================
// 9. FINAL BIRTHDAY PHOTO SCENE (SECTION B)
// ============================================

function startFinalScene() {
    const celebration = document.querySelector(".celebration-space");
    celebration.classList.add("final-transition");

    setTimeout(() => {
        const finalConfig = (CONFIG && CONFIG.final) || {};
        const messages = finalConfig.messages || [
            "Thank you for your love, care, and everything you do for me.",
            "I love you more than words can say."
        ];

        celebration.innerHTML = `
            <div class="final-scene">
                <div class="final-stars">
                    <span>✦</span>
                    <span>✧</span>
                    <span>⋆</span>
                    <span>🌸</span>
                    <span>💖</span>
                    <span>⋆</span>
                </div>

                <div class="final-card-with-photo" id="final-content">
                    <span class="welcome-tag-badge">
                        🌸 Forever Loved & Celebrated
                    </span>

                    <div class="final-photo-wrapper">
                        <span class="mom-photo-sparkle sparkle-tl">🌸</span>
                        <span class="mom-photo-sparkle sparkle-tr">✨</span>
                        <span class="mom-photo-sparkle sparkle-bl">💖</span>
                        <span class="mom-photo-sparkle sparkle-br">🌷</span>

                        <div class="final-photo-frame">
                            <img
                                src="${finalConfig.photo || 'images/mom-final.jpg'}"
                                alt="${finalConfig.photoAlt || 'Happy Birthday Mom'}"
                                class="final-mom-photo"
                            >
                        </div>
                    </div>

                    <h1 class="final-birthday-heading">
                        ${finalConfig.heading || "Happy Birthday, Mom ❤️"}
                    </h1>

                    <div class="final-messages-container">
                        ${messages.map(m => `<p class="final-message-line">${m}</p>`).join('')}
                    </div>

                    <div class="final-signature-text">
                        ${(finalConfig.signature || "With all my love,\nAbhishek Kumar ❤️").replace(/\n/g, '<br>')}
                    </div>

                    <button
                        class="final-replay-btn"
                        id="replay-button"
                    >
                        ${finalConfig.replayText || "↻ Replay the Surprise"}
                    </button>
                </div>
            </div>
        `;

        celebration.classList.remove("final-transition");
        celebration.classList.add("final-scene-active");

        setupFinalScene();
    }, 700);
}

function setupFinalScene() {
    const replay = document.getElementById("replay-button");

    if (replay) {
        replay.addEventListener("click", () => {
            // Clean, graceful reset from the beginning without broken state
            const app = document.getElementById("app");
            if (app) {
                app.innerHTML = "";
            }

            initializeScenes();
        });
    }
}


// ============================================
// INITIALIZE
// ============================================

function initializeScenes() {
    const params = new URLSearchParams(window.location.search);
    const sceneParam = (params.get("scene") || "").toLowerCase();

    if (sceneParam === "gallery") {
        const s = createLightsScene();
        s.classList.add("active", "lights-on");
        showCelebrationSpace(s);
        startGalleryScene();
        return;
    }
    if (sceneParam === "video") {
        const s = createLightsScene();
        s.classList.add("active", "lights-on");
        showCelebrationSpace(s);
        startVideoScene();
        return;
    }
    if (sceneParam === "cake") {
        const s = createLightsScene();
        s.classList.add("active", "lights-on");
        showCelebrationSpace(s);
        startCakeScene();
        return;
    }
    if (sceneParam === "heartbeat" || sceneParam === "lights" || sceneParam === "5") {
        const s = createLightsScene();
        s.classList.add("active");
        return;
    }
    if (sceneParam === "question" || sceneParam === "4") {
        const s = createQuestionScene();
        s.classList.add("active");
        return;
    }
    if (sceneParam === "message" || sceneParam === "3") {
        const s = createWelcomeMessageScene();
        s.classList.add("active");
        return;
    }
    if (sceneParam === "welcome" || sceneParam === "2") {
        const s = createWelcomeScene();
        s.classList.add("active");
        return;
    }

    createIntroScene();
}
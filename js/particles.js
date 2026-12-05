// ============================================
// BIRTHDAY SURPRISE — ROMANTIC PARTICLE ENGINE
// ============================================

(function () {
    let canvas, ctx;
    let particles = [];
    let sparkles = [];
    let animId;
    let width = window.innerWidth;
    let height = window.innerHeight;

    // Heart shapes and symbols
    const HEART_SYMBOLS = ["💖", "💕", "🌸", "✨", "🤍", "🌷", "⭐"];

    function initCanvas() {
        canvas = document.createElement("canvas");
        canvas.id = "ambient-particle-canvas";
        canvas.style.position = "fixed";
        canvas.style.inset = "0";
        canvas.style.width = "100%";
        canvas.style.height = "100%";
        canvas.style.pointerEvents = "none";
        canvas.style.zIndex = "0";
        document.body.appendChild(canvas);

        ctx = canvas.getContext("2d");
        resize();
        window.addEventListener("resize", resize, { passive: true });

        // Spawn ambient particles
        for (let i = 0; i < 22; i++) {
            particles.push(createAmbientParticle(true));
        }

        // Mouse/Touch romantic fairy trail
        let lastMove = 0;
        const handlePointer = (e) => {
            const now = Date.now();
            if (now - lastMove < 45) return; // throttle
            lastMove = now;

            const x = e.touches ? e.touches[0].clientX : e.clientX;
            const y = e.touches ? e.touches[0].clientY : e.clientY;

            for (let i = 0; i < 2; i++) {
                sparkles.push(createSparkle(x, y));
            }
        };

        window.addEventListener("mousemove", handlePointer, { passive: true });
        window.addEventListener("touchmove", handlePointer, { passive: true });

        animate();
    }

    function resize() {
        if (!canvas) return;
        width = window.innerWidth;
        height = window.innerHeight;
        canvas.width = width * (window.devicePixelRatio || 1);
        canvas.height = height * (window.devicePixelRatio || 1);
        ctx.scale(window.devicePixelRatio || 1, window.devicePixelRatio || 1);
    }

    function createAmbientParticle(randomY = false) {
        return {
            x: Math.random() * width,
            y: randomY ? Math.random() * height : height + 20,
            size: Math.random() * 14 + 10,
            speedY: Math.random() * 0.8 + 0.35,
            speedX: (Math.random() - 0.5) * 0.6,
            symbol: HEART_SYMBOLS[Math.floor(Math.random() * HEART_SYMBOLS.length)],
            opacity: Math.random() * 0.45 + 0.15,
            rotation: Math.random() * Math.PI * 2,
            rotSpeed: (Math.random() - 0.5) * 0.02,
            wobble: Math.random() * Math.PI * 2,
            wobbleSpeed: Math.random() * 0.03 + 0.01
        };
    }

    function createSparkle(x, y) {
        return {
            x: x + (Math.random() - 0.5) * 16,
            y: y + (Math.random() - 0.5) * 16,
            size: Math.random() * 12 + 8,
            vx: (Math.random() - 0.5) * 1.5,
            vy: (Math.random() - 0.5) * 1.5 - 0.8,
            symbol: Math.random() > 0.4 ? "✨" : (Math.random() > 0.5 ? "💕" : "💖"),
            opacity: 1,
            decay: Math.random() * 0.03 + 0.02
        };
    }

    // Global burst function for clicking "Stop" or celebrations!
    window.burstRomanticHearts = function (originX, originY, count = 35) {
        const x = originX !== undefined ? originX : width / 2;
        const y = originY !== undefined ? originY : height / 2;

        const burstSymbols = ["💖", "💕", "💍", "✨", "🌸", "🤍", "🥰", "💌"];

        for (let i = 0; i < count; i++) {
            const angle = Math.random() * Math.PI * 2;
            const velocity = Math.random() * 6 + 2.5;

            sparkles.push({
                x: x,
                y: y,
                size: Math.random() * 18 + 12,
                vx: Math.cos(angle) * velocity,
                vy: Math.sin(angle) * velocity - 2.5, // slight upward bias
                symbol: burstSymbols[Math.floor(Math.random() * burstSymbols.length)],
                opacity: 1,
                decay: Math.random() * 0.015 + 0.012,
                gravity: 0.09,
                rotation: Math.random() * Math.PI * 2,
                rotSpeed: (Math.random() - 0.5) * 0.1
            });
        }
    };

    function animate() {
        ctx.clearRect(0, 0, width, height);

        // Render ambient floating hearts
        for (let i = particles.length - 1; i >= 0; i--) {
            const p = particles[i];
            p.wobble += p.wobbleSpeed;
            p.x += p.speedX + Math.sin(p.wobble) * 0.4;
            p.y -= p.speedY;
            p.rotation += p.rotSpeed;

            ctx.save();
            ctx.globalAlpha = p.opacity;
            ctx.translate(p.x, p.y);
            ctx.rotate(p.rotation);
            ctx.font = `${p.size}px serif`;
            ctx.textAlign = "center";
            ctx.textBaseline = "middle";
            ctx.fillText(p.symbol, 0, 0);
            ctx.restore();

            if (p.y < -30) {
                particles[i] = createAmbientParticle(false);
            }
        }

        // Render dynamic bursts / touch sparkles
        for (let i = sparkles.length - 1; i >= 0; i--) {
            const s = sparkles[i];
            s.x += s.vx;
            s.y += s.vy;
            if (s.gravity) s.vy += s.gravity;
            s.opacity -= s.decay;

            if (s.opacity <= 0) {
                sparkles.splice(i, 1);
                continue;
            }

            ctx.save();
            ctx.globalAlpha = Math.max(0, s.opacity);
            ctx.translate(s.x, s.y);
            if (s.rotation !== undefined) {
                s.rotation += s.rotSpeed || 0;
                ctx.rotate(s.rotation);
            }
            ctx.font = `${s.size}px serif`;
            ctx.textAlign = "center";
            ctx.textBaseline = "middle";
            ctx.fillText(s.symbol, 0, 0);
            ctx.restore();
        }

        animId = requestAnimationFrame(animate);
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", initCanvas);
    } else {
        initCanvas();
    }
})();

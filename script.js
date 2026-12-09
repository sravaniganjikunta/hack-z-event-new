
const battlefield = document.getElementById("battlefield");
const firewall = document.getElementById("firewall");
const breachBtn = document.getElementById("breachBtn");
const startBtn = document.getElementById("startBtn");
const replayBtn = document.getElementById("replayBtn");
const missionStatus = document.getElementById("missionStatus");
const reveal = document.getElementById("reveal");

let running = false;
let timers = [];

function schedule(callback, delay) {
    const timer = setTimeout(callback, delay);
    timers.push(timer);
}

function clearSequence() {
    timers.forEach(clearTimeout);
    timers = [];
    running = false;
}

function createPacket() {
    const packet = document.createElement("div");

    packet.className = "cyber-packet";
    packet.textContent = ["10101", "01011", "11010"][
        Math.floor(Math.random() * 3)
    ];

    packet.style.left = "12%";
    packet.style.top = `${35 + Math.random() * 30}%`;

    battlefield.appendChild(packet);

    requestAnimationFrame(() => {
        packet.classList.add("fly");
    });

    schedule(() => packet.remove(), 1700);
}

function launchAttack() {
    if (running) return;

    clearSequence();
    running = true;

    reveal.classList.remove("show");
    battlefield.classList.remove("active", "destroyed");

    missionStatus.textContent = "INITIALIZING CYBER ATTACK...";
    breachBtn.disabled = true;
    breachBtn.textContent = "⚡ ATTACK IN PROGRESS";

    // Phase 1: Hacker activation
    schedule(() => {
        missionStatus.textContent =
            "HACKERS ACTIVATED // GENERATING POWER PACKETS";

        for (let i = 0; i < 12; i++) {
            schedule(createPacket, i * 170);
        }
    }, 500);

    // Phase 2: Firewall detected
    schedule(() => {
        missionStatus.textContent =
            "FIREWALL DETECTED // BREACH SEQUENCE INITIATED";

        battlefield.classList.add("active");
    }, 1800);

    // Phase 3: Firewall under attack
    schedule(() => {
        missionStatus.textContent =
            "WARNING! FIREWALL UNDER EXTREME PRESSURE";

        for (let i = 0; i < 8; i++) {
            schedule(createPacket, i * 120);
        }
    }, 3200);

    // Phase 4: Firewall destruction
    schedule(() => {
        missionStatus.textContent =
            "FIREWALL BREACHED // ACCESS GRANTED";

        battlefield.classList.add("destroyed");

        createExplosion();
    }, 5200);

    // Phase 5: Reveal HACK-Z
    schedule(() => {
        reveal.classList.add("show");

        missionStatus.textContent =
            "MISSION COMPLETE // HACK-Z UNLOCKED";

        breachBtn.disabled = false;
        breachBtn.textContent = "⚡ LAUNCH CYBER ATTACK";

        running = false;

        reveal.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });
    }, 6500);
}

function createExplosion() {
    const explosion = document.createElement("div");
    explosion.className = "explosion";

    for (let i = 0; i < 45; i++) {
        const particle = document.createElement("span");

        const angle = Math.random() * Math.PI * 2;
        const distance = 70 + Math.random() * 180;

        particle.style.setProperty("--x", `${Math.cos(angle) * distance}px`);
        particle.style.setProperty("--y", `${Math.sin(angle) * distance}px`);

        explosion.appendChild(particle);
    }

    battlefield.appendChild(explosion);

    schedule(() => explosion.remove(), 1600);
}

// Background floating particles
const canvas = document.getElementById("particles");
const ctx = canvas.getContext("2d");

let particles = [];

function resizeCanvas() {
    const ratio = Math.min(window.devicePixelRatio || 1, 2);

    canvas.width = window.innerWidth * ratio;
    canvas.height = window.innerHeight * ratio;

    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);

    particles = Array.from({ length: 75 }, () => ({
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        size: Math.random() * 2 + 0.5,
        speed: Math.random() * 0.45 + 0.1,
        alpha: Math.random() * 0.6 + 0.2
    }));
}

function animateParticles() {
    ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

    particles.forEach(p => {
        p.y -= p.speed;

        if (p.y < 0) {
            p.y = window.innerHeight;
            p.x = Math.random() * window.innerWidth;
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(0,245,255,${p.alpha})`;
        ctx.fill();
    });

    requestAnimationFrame(animateParticles);
}

window.addEventListener("resize", resizeCanvas);

resizeCanvas();
animateParticles();

// Buttons
breachBtn.addEventListener("click", launchAttack);

startBtn.addEventListener("click", () => {
    document.getElementById("mission").scrollIntoView({
        behavior: "smooth"
    });
});

replayBtn.addEventListener("click", () => {
    clearSequence();

    battlefield.classList.remove("active", "destroyed");
    reveal.classList.remove("show");

    missionStatus.textContent =
        "SYSTEM READY. WAITING FOR COMMAND...";

    breachBtn.disabled = false;
    breachBtn.textContent = "⚡ LAUNCH CYBER ATTACK";

    document.getElementById("mission").scrollIntoView({
        behavior: "smooth"
    });
});

// Add animation styles dynamically
const animationStyles = document.createElement("style");

animationStyles.textContent = `
.cyber-packet {
    position: absolute;
    z-index: 4;
    color: #00f5ff;
    font-family: monospace;
    font-size: 13px;
    font-weight: bold;
    text-shadow: 0 0 15px #00f5ff;
    pointer-events: none;
    transition: left 1.5s ease, top 1.5s ease, opacity .3s;
}

.cyber-packet.fly {
    left: 88% !important;
    top: 50% !important;
    opacity: 0;
}

.explosion {
    position: absolute;
    left: 50%;
    top: 50%;
    width: 1px;
    height: 1px;
    z-index: 5;
    pointer-events: none;
}

.explosion span {
    position: absolute;
    width: 7px;
    height: 7px;
    background: #00f5ff;
    border-radius: 50%;
    box-shadow: 0 0 18px #00f5ff;
    animation: explode 1.3s ease-out forwards;
}

@keyframes explode {
    to {
        transform: translate(var(--x), var(--y)) scale(0);
        opacity: 0;
    }
}

#breachBtn:disabled {
    opacity: .5;
    cursor: wait;
}
`;

document.head.appendChild(animationStyles);

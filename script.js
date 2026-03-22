// Current Year for Footer
const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();

// Hamburger Menu Logic
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');
const navItems = document.querySelectorAll('.nav-links li a');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navLinks.classList.toggle('active');
});

navItems.forEach(item => {
    item.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navLinks.classList.remove('active');
    });
});

// Navbar Scroll Effect
const navbar = document.querySelector('.navbar');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Reveal Elements on Scroll
const revealElements = document.querySelectorAll('.reveal');

const revealOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.15
};

const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
        }
    });
}, revealOptions);

revealElements.forEach(el => {
    revealObserver.observe(el);
});

// Simple Glitch Effect Simulation for Hero text on hover
const glitchText = document.querySelector('.glitch-text');
if (glitchText) {
    glitchText.addEventListener('mouseover', () => {
        glitchText.style.textShadow = `
            2px 0 var(--accent-neon-blue),
            -2px 0 var(--accent-neon-green)
        `;
        setTimeout(() => {
            glitchText.style.textShadow = '0 0 15px rgba(0, 240, 255, 0.3)';
        }, 300);
    });
}

// --- SECURE ENCRYPTION BACKGROUND ANIMATION ---
const canvas = document.getElementById('networkBackground');
if (canvas) {
    const ctx = canvas.getContext('2d');
    let width, height;
    let nodes = [];
    let lines = [];
    let packets = [];

    function resize() {
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
        initNetwork();
    }
    window.addEventListener('resize', resize);

    function initNetwork() {
        nodes = [];
        lines = [];
        packets = [];
        
        let nodeCount = Math.floor((width * height) / 20000); 

        for (let i = 0; i < nodeCount; i++) {
            nodes.push({
                x: Math.random() * width,
                y: Math.random() * height,
                radius: Math.random() * 1.5 + 0.5
            });
        }

        for (let i = 0; i < nodes.length; i++) {
            for (let j = i + 1; j < nodes.length; j++) {
                const dx = nodes[i].x - nodes[j].x;
                const dy = nodes[i].y - nodes[j].y;
                const dist = Math.sqrt(dx * dx + dy * dy);
                
                if (dist < 250 && dist > 50) { 
                    if (Math.random() < 0.25) {
                        lines.push({ n1: nodes[i], n2: nodes[j], dist: dist });
                    }
                }
            }
        }
        
        const packetCount = Math.floor(lines.length * 0.4);
        for (let i = 0; i < packetCount; i++) {
            packets.push(new Packet());
        }
    }

    class Packet {
        constructor() {
            this.reset();
            this.progress = Math.random();
        }
        reset() {
            if (lines.length === 0) return;
            this.line = lines[Math.floor(Math.random() * lines.length)];
            
            if (Math.random() > 0.5) {
                this.start = this.line.n1;
                this.end = this.line.n2;
            } else {
                this.start = this.line.n2;
                this.end = this.line.n1;
            }
            
            this.progress = 0;
            this.speed = (Math.random() * 0.003 + 0.001) * (100 / this.line.dist);
        }
        update() {
            if (lines.length === 0) return;
            this.progress += this.speed;
            
            if (this.progress >= 1) {
                this.reset();
            }
            
            this.x = this.start.x + (this.end.x - this.start.x) * this.progress;
            this.y = this.start.y + (this.end.y - this.start.y) * this.progress;
        }
        draw() {
            if (lines.length === 0) return;
            
            ctx.beginPath();
            ctx.arc(this.x, this.y, 8, 0, Math.PI * 2);
            ctx.fillStyle = 'rgba(10, 10, 15, 0.9)';
            ctx.fill();
            ctx.lineWidth = 1;
            ctx.strokeStyle = 'rgba(0, 255, 102, 0.5)';
            ctx.stroke();
            
            ctx.fillStyle = 'rgba(0, 255, 102, 0.8)';
            ctx.fillRect(this.x - 2.5, this.y - 1, 5, 4);
            
            ctx.beginPath();
            ctx.arc(this.x, this.y - 1, 1.5, Math.PI, 0);
            ctx.lineWidth = 1;
            ctx.strokeStyle = 'rgba(0, 255, 102, 0.8)';
            ctx.stroke();
        }
    }

    resize();

    function animate() {
        ctx.clearRect(0, 0, width, height);

        ctx.lineWidth = 0.5;
        for (let line of lines) {
            ctx.beginPath();
            ctx.moveTo(line.n1.x, line.n1.y);
            ctx.lineTo(line.n2.x, line.n2.y);
            ctx.strokeStyle = 'rgba(0, 240, 255, 0.05)';
            ctx.stroke();
        }

        for (let node of nodes) {
            ctx.beginPath();
            ctx.arc(node.x, node.y, node.radius, 0, Math.PI * 2);
            ctx.fillStyle = 'rgba(0, 240, 255, 0.15)';
            ctx.fill();
        }

        for (let packet of packets) {
            packet.update();
            packet.draw();
        }

        requestAnimationFrame(animate);
    }
    animate();
}

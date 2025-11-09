// ===== Navigation Click Handling =====
document.querySelectorAll('nav ul li a').forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        const targetSection = document.querySelector(targetId);

        if(targetSection) {
            // Hide body scrolling
            document.body.style.overflow = 'hidden';

            // Show scrolling only for target section
            document.querySelectorAll('.scroll-section').forEach(section => {
                if(section === targetSection) {
                    section.style.overflowY = 'auto';
                } else {
                    section.style.overflowY = 'hidden';
                }
            });

            // Scroll to the target section
            targetSection.scrollIntoView({ behavior: 'smooth' });
        }

        // Update active link
        document.querySelectorAll('nav ul li a').forEach(l => l.classList.remove('active'));
        this.classList.add('active');
    });
});

// ===== Disable body scrolling when on Home =====
window.addEventListener('DOMContentLoaded', () => {
    const homeSection = document.querySelector('#home');

    // Disable body scroll on home
    document.body.style.overflow = 'hidden';
    homeSection.style.overflow = 'hidden';

    // Make other sections initially not scrollable
    document.querySelectorAll('.scroll-section').forEach(section => {
        if(section.id !== 'home') section.style.overflowY = 'hidden';
    });
});
// Tilt Effect for Cards
document.querySelectorAll('.about-card').forEach(card => {
    card.addEventListener('mousemove', e => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const centerX = rect.width/2;
        const centerY = rect.height/2;

        const rotateX = ((y - centerY) / centerY) * 10;
        const rotateY = ((x - centerX) / centerX) * 10;

        card.style.transform = `rotateX(${ -rotateX }deg) rotateY(${ rotateY }deg) scale(1.05)`;
    });

    card.addEventListener('mouseleave', () => {
        card.style.transform = 'rotateX(0deg) rotateY(0deg) scale(1)';
    });
});

// Particle Background
const canvas = document.getElementById('about-particles');
const ctx = canvas.getContext('2d');
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let particlesArray = [];

class Particle {
    constructor(x, y, size, speedX, speedY){
        this.x = x;
        this.y = y;
        this.size = size;
        this.speedX = speedX;
        this.speedY = speedY;
    }
    draw(){
        ctx.fillStyle = 'rgba(255,102,0,0.2)';
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI*2);
        ctx.fill();
    }
    update(){
        this.x += this.speedX;
        this.y += this.speedY;

        if(this.x < 0 || this.x > canvas.width) this.speedX *= -1;
        if(this.y < 0 || this.y > canvas.height) this.speedY *= -1;

        this.draw();
    }
}

function initParticles(){
    particlesArray = [];
    for(let i=0; i<80; i++){
        let size = Math.random()*5 + 2;
        let x = Math.random()*canvas.width;
        let y = Math.random()*canvas.height;
        let speedX = (Math.random()-0.5)*0.5;
        let speedY = (Math.random()-0.5)*0.5;
        particlesArray.push(new Particle(x,y,size,speedX,speedY));
    }
}

function animateParticles(){
    ctx.clearRect(0,0,canvas.width,canvas.height);
    particlesArray.forEach(p => p.update());
    requestAnimationFrame(animateParticles);
}

initParticles();
animateParticles();

window.addEventListener('resize', ()=>{
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    initParticles();
});
document.getElementById('downloadCV').addEventListener('click', () => {
    // Google Docs ID from your published document
    const docId = '1iGjkF1FnPpkFna-62lcodC0pvANqA8Hj1TyVECjfaiY';

    // DOCX download link format
    const url = `https://docs.google.com/document/d/${docId}/export?format=docx`;

    const fileName = 'Vivek_Muni_Resume.docx'; // Name for the downloaded file

    // Create temporary link and trigger download
    const link = document.createElement('a');
    link.href = url;
    link.download = fileName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
});


// Initialize Animate On Scroll
AOS.init({
    once: true,
    offset: 50,
});

// Particles Animation Function
function initParticles(canvasId, particleCount, color) {
    const canvas = document.getElementById(canvasId);
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    let particles = [];
    
    function resize() {
        if(canvas.parentElement) {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        }
    }
    
    window.addEventListener('resize', resize);
    resize();
    
    class Particle {
        constructor() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height;
            this.size = Math.random() * 2.5 + 0.5;
            this.speedX = Math.random() * 1 - 0.5;
            this.speedY = Math.random() * -1 - 0.5;
            this.opacity = Math.random() * 0.5 + 0.1;
        }
        
        update() {
            this.x += this.speedX;
            this.y += this.speedY;
            
            if (this.y < 0) {
                this.y = canvas.height;
                this.x = Math.random() * canvas.width;
            }
            if (this.x < 0) this.x = canvas.width;
            if (this.x > canvas.width) this.x = 0;
            
            // Twinkle effect
            if(Math.random() > 0.98) {
                this.opacity = Math.random() * 0.8 + 0.2;
            }
        }
        
        draw() {
            ctx.fillStyle = `rgba(${color}, ${this.opacity})`;
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fill();
        }
    }
    
    function init() {
        particles = [];
        for (let i = 0; i < particleCount; i++) {
            particles.push(new Particle());
        }
    }
    
    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        for (let i = 0; i < particles.length; i++) {
            particles[i].update();
            particles[i].draw();
        }
        requestAnimationFrame(animate);
    }
    
    init();
    animate();
}

// Particle colors (Gold: 212, 175, 55 or lighter)
document.addEventListener('DOMContentLoaded', () => {
    // Opening screen particles (more dense)
    initParticles('particles-opening', 100, '252, 246, 186');
    // Main background particles (lighter, less dense)
    initParticles('particles-main', 60, '212, 175, 55');
});

// App State & Controls
const openingScreen = document.getElementById('openingScreen');
const mainContent = document.getElementById('mainContent');
const openBtn = document.getElementById('openBtn');
const bgMusic = document.getElementById('bgMusic');
const musicToggle = document.getElementById('musicToggle');
const musicIcon = musicToggle.querySelector('i');

// Open Invitation Logic
openBtn.addEventListener('click', () => {
    // Hide opening screen
    openingScreen.classList.add('fade-out');
    
    // Show main content and ensure scroll is top
    setTimeout(() => {
        openingScreen.style.display = 'none';
        mainContent.classList.remove('hidden');
        window.scrollTo(0, 0);
        
        // Refresh AOS to catch newly visible elements
        AOS.refresh();
        
        // Play music
        playMusic();
    }, 1500);
});

// Music Controls
let isMusicPlaying = false;

function playMusic() {
    bgMusic.play().then(() => {
        isMusicPlaying = true;
        musicToggle.classList.add('playing');
        musicIcon.classList.replace('fa-music', 'fa-pause');
    }).catch(err => {
        console.log("Audio autoplay was prevented:", err);
    });
}

function pauseMusic() {
    bgMusic.pause();
    isMusicPlaying = false;
    musicToggle.classList.remove('playing');
    musicIcon.classList.replace('fa-pause', 'fa-music');
}

musicToggle.addEventListener('click', () => {
    if (isMusicPlaying) {
        pauseMusic();
    } else {
        playMusic();
    }
});

// Countdown Timer Logic
// Set date for the wedding
const weddingDate = new Date("May 20, 2026 09:00:00").getTime();

const countdownInterval = setInterval(function() {
    const now = new Date().getTime();
    const distance = weddingDate - now;

    // Time calculations
    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    // Display
    document.getElementById("days").innerHTML = days.toString().padStart(2, '0');
    document.getElementById("hours").innerHTML = hours.toString().padStart(2, '0');
    document.getElementById("minutes").innerHTML = minutes.toString().padStart(2, '0');
    document.getElementById("seconds").innerHTML = seconds.toString().padStart(2, '0');

    // If countdown is finished
    if (distance < 0) {
        clearInterval(countdownInterval);
        document.getElementById("days").innerHTML = "00";
        document.getElementById("hours").innerHTML = "00";
        document.getElementById("minutes").innerHTML = "00";
        document.getElementById("seconds").innerHTML = "00";
    }
}, 1000);

// Lightbox Logic for Gallery
const galleryItems = document.querySelectorAll('.gallery-item');
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightboxImg');
const closeLightbox = document.querySelector('.close-lightbox');

galleryItems.forEach(item => {
    item.addEventListener('click', () => {
        const img = item.querySelector('img');
        if (img) {
            lightboxImg.src = img.src;
            lightbox.classList.add('active');
        }
    });
});

closeLightbox.addEventListener('click', () => {
    lightbox.classList.remove('active');
    setTimeout(() => { lightboxImg.src = ''; }, 300);
});

// Close lightbox on outside click
lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) {
        lightbox.classList.remove('active');
    }
});

// RSVP Form Handle
const rsvpForm = document.querySelector('.rsvp-form');
if (rsvpForm) {
    rsvpForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const btn = rsvpForm.querySelector('button');
        const originalText = btn.innerHTML;
        
        btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> جاري الإرسال...';
        btn.disabled = true;
        
        // Simulate API call
        setTimeout(() => {
            btn.innerHTML = '<i class="fas fa-check"></i> تم إرسال تأكيدك بنجاح';
            btn.style.background = '#28a745';
            btn.style.color = 'white';
            
            setTimeout(() => {
                btn.innerHTML = originalText;
                btn.disabled = false;
                btn.style.background = '';
                btn.style.color = '';
                rsvpForm.reset();
            }, 3000);
        }, 1500);
    });
}

// Copy to Clipboard Function
function copyToClipboard(elementId) {
    const textToCopy = document.getElementById(elementId).innerText;
    
    // Modern Clipboard API fallback text copy
    if (navigator.clipboard) {
        navigator.clipboard.writeText(textToCopy).then(() => {
            showToast("تم النسخ بنجاح");
        }).catch(err => {
            console.error('Failed to copy: ', err);
            fallbackCopyTextToClipboard(textToCopy);
        });
    } else {
        fallbackCopyTextToClipboard(textToCopy);
    }
}

function fallbackCopyTextToClipboard(text) {
    const textArea = document.createElement("textarea");
    textArea.value = text;
    document.body.appendChild(textArea);
    textArea.focus();
    textArea.select();
    try {
        document.execCommand('copy');
        showToast("تم النسخ بنجاح");
    } catch (err) {
        console.error('Fallback: Oops, unable to copy', err);
    }
    document.body.removeChild(textArea);
}

function showToast(message) {
    let toast = document.getElementById('customToast');
    if (!toast) {
        toast = document.createElement('div');
        toast.id = 'customToast';
        toast.style.position = 'fixed';
        toast.style.bottom = '80px'; // Above the music button
        toast.style.left = '50%';
        toast.style.transform = 'translateX(-50%)';
        toast.style.background = 'var(--gold-solid)';
        toast.style.color = '#fff';
        toast.style.padding = '10px 20px';
        toast.style.borderRadius = '30px';
        toast.style.fontFamily = "'Cairo', sans-serif";
        toast.style.fontWeight = 'bold';
        toast.style.opacity = '0';
        toast.style.transition = 'opacity 0.3s ease';
        toast.style.zIndex = '10000';
        toast.style.boxShadow = '0 4px 15px rgba(0,0,0,0.3)';
        document.body.appendChild(toast);
    }
    toast.innerText = message;
    toast.style.opacity = '1';
    
    setTimeout(() => {
        toast.style.opacity = '0';
    }, 2500);
}

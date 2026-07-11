/**
 * Advanced Layout Fluid Motion Engine (60 FPS Interactivity Matrix)
 */
document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Clear Screen Loader Mask Sequence
    window.addEventListener('load', () => {
        const loader = document.getElementById('loader');
        setTimeout(() => {
            loader.style.opacity = '0';
            setTimeout(() => loader.remove(), 600);
        }, 400);
    });

    // 2. Continuous Multi-Keyword Typewriter Stream
    const targetKeywords = ["Full Stack Developer", "Java Developer", "Problem Solver", "Generative AI Learner"];
    let phraseIdx = 0, letterIdx = 0, erasureMode = false;
    const terminalSpan = document.getElementById('typewriter');

    function executeTypewriterLoop() {
        const fullPhrase = targetKeywords[phraseIdx];
        if (erasureMode) {
            terminalSpan.textContent = fullPhrase.substring(0, letterIdx - 1);
            letterIdx--;
        } else {
            terminalSpan.textContent = fullPhrase.substring(0, letterIdx + 1);
            letterIdx++;
        }

        let dynamicSpeed = erasureMode ? 35 : 70;

        if (!erasureMode && letterIdx === fullPhrase.length) {
            dynamicSpeed = 2200; // Text freeze visibility lock
            erasureMode = true;
        } else if (erasureMode && letterIdx === 0) {
            erasureMode = false;
            phraseIdx = (phraseIdx + 1) % targetKeywords.length;
            dynamicSpeed = 350; // Breathing frame pause boundary
        }

        setTimeout(executeTypewriterLoop, dynamicSpeed);
    }
    if(terminalSpan) setTimeout(executeTypewriterLoop, 800);

    // 3. Section Reveal Intersection Array Handling
    const elementWatcher = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                
                // Cascade structural card lists step-by-step
                if (entry.target.classList.contains('animated-timeline') || entry.target.classList.contains('skills-grid') || entry.target.classList.contains('achievements-grid')) {
                    const children = entry.target.querySelectorAll('.stagger-card');
                    children.forEach((child, index) => {
                        setTimeout(() => {
                            child.classList.add('revealed');
                        }, index * 120);
                    });
                }
                
                // Active calculation targets
                if (entry.target.classList.contains('stat-card')) {
                    initializeValueScraper(entry.target.querySelector('.counter'));
                }
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1, rootMargin: "0px 0px -40px 0px" });

    // Multi-class elements distribution tracing map
    document.querySelectorAll('.fade-up-trigger, .animated-underline, .image-reveal-container, .animated-timeline, .skills-grid, .achievements-grid, .stat-card').forEach(item => {
        elementWatcher.observe(item);
    });

    // 4. Value Counter Acceleration Algorithm
    function initializeValueScraper(counterItem) {
        if(!counterItem) return;
        const totalCap = parseInt(counterItem.getAttribute('data-target'), 10);
        let absoluteSeed = 0;
        const speedInterval = Math.max(Math.floor(1500 / totalCap), 40);
        
        const counterClock = setInterval(() => {
            absoluteSeed += 1;
            counterItem.textContent = absoluteSeed;
            if(absoluteSeed >= totalCap) {
                counterItem.textContent = totalCap;
                clearInterval(counterClock);
            }
        }, speedInterval);
    }

    // 5. Native Micro-Tilt Hardware Acceleration Vectors
    const standardTilts = document.querySelectorAll('.tilt-card');
    standardTilts.forEach(card => {
        card.addEventListener('mousemove', (event) => {
            const viewportBound = card.getBoundingClientRect();
            const coordinateX = event.clientX - viewportBound.left;
            const coordinateY = event.clientY - viewportBound.top;
            
            const positionX = (coordinateX / viewportBound.width) - 0.5;
            const positionY = (coordinateY / viewportBound.height) - 0.5;
            
            // Limit tilt magnitude to preserve minimal elegance
            card.style.transform = `perspective(1000px) rotateX(${positionY * -6}deg) rotateY(${positionX * 6}deg) translateY(-4px)`;
        });
        
        card.addEventListener('mouseleave', () => {
            card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0px)';
        });
    });

    // 6. Magnetic Vector Controllers
    const activeMagnets = document.querySelectorAll('.magnetic');
    activeMagnets.forEach(anchor => {
        anchor.addEventListener('mousemove', (e) => {
            const boundBox = anchor.getBoundingClientRect();
            const pullX = e.clientX - boundBox.left - boundBox.width / 2;
            const pullY = e.clientY - boundBox.top - boundBox.height / 2;
            anchor.style.transform = `translate(${pullX * 0.28}px, ${pullY * 0.28}px)`;
        });
        anchor.addEventListener('mouseleave', () => {
            anchor.style.transform = 'translate(0px, 0px)';
        });
    });

    // 7. Ambient Particle Space Layer
    const canvasSpace = document.getElementById('particle-canvas');
    const spaceContext = canvasSpace.getContext('2d');
    let spaceMatrix = [];

    function syncSpaceDimensions() {
        canvasSpace.width = window.innerWidth;
        canvasSpace.height = window.innerHeight;
    }
    window.addEventListener('resize', syncSpaceDimensions);
    syncSpaceDimensions();

    class CosmicFloatNode {
        constructor() {
            this.x = Math.random() * canvasSpace.width;
            this.y = Math.random() * canvasSpace.height;
            this.mass = Math.random() * 1.2 + 0.4;
            this.driftX = Math.random() * 0.25 - 0.125;
            this.driftY = Math.random() * 0.25 - 0.125;
        }
        update() {
            this.x += this.driftX;
            this.y += this.driftY;
            if (this.x < 0 || this.x > canvasSpace.width) this.driftX *= -1;
            if (this.y < 0 || this.y > canvasSpace.height) this.driftY *= -1;
        }
        draw() {
            const darkState = document.documentElement.getAttribute('data-theme') === 'dark';
            spaceContext.fillStyle = darkState ? 'rgba(255, 255, 255, 0.12)' : 'rgba(0, 0, 0, 0.05)';
            spaceContext.beginPath();
            spaceContext.arc(this.x, this.y, this.mass, 0, Math.PI * 2);
            spaceContext.fill();
        }
    }

    for (let k = 0; k < 50; k++) {
        spaceMatrix.push(new CosmicFloatNode());
    }

    function liveExecutionLoop() {
        spaceContext.clearRect(0, 0, canvasSpace.width, canvasSpace.height);
        spaceMatrix.forEach(node => {
            node.update();
            node.draw();
        });
        requestAnimationFrame(liveExecutionLoop);
    }
    liveExecutionLoop();
});
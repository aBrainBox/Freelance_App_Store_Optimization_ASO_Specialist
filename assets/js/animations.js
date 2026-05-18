document.addEventListener('DOMContentLoaded', () => {
    // Floating Animation
    const floatElements = document.querySelectorAll('.floating');
    floatElements.forEach(el => {
        el.style.animation = `floating ${3 + Math.random() * 2}s ease-in-out infinite`;
    });

    // Counter Animation
    const counters = document.querySelectorAll('.metric-item h2, .counter');

    const animateCounters = () => {
        counters.forEach(counter => {
            const originalText = counter.innerText;
            const target = +originalText.replace(/[^\d]/g, '');
            if (isNaN(target) || target <= 0) return;

            const duration = 1200; // Smooth 1.2s animation duration
            let startTime = null;

            const updateCount = (timestamp) => {
                if (!startTime) startTime = timestamp;
                const progress = timestamp - startTime;
                const percentage = Math.min(progress / duration, 1);
                
                // Ease out quad: starts fast, slows down smoothly
                const easePercentage = percentage * (2 - percentage);
                const currentCount = Math.floor(easePercentage * target);

                let formattedText = currentCount;
                if (originalText.includes('%')) {
                    formattedText = currentCount + '%';
                } else if (originalText.includes('+')) {
                    if (originalText.includes('k+')) {
                        formattedText = currentCount + 'k+';
                    } else if (originalText.includes('M+')) {
                        formattedText = currentCount + 'M+';
                    } else {
                        formattedText = currentCount + '+';
                    }
                } else if (originalText.includes('#')) {
                    formattedText = '#' + currentCount;
                } else if (originalText.includes('$')) {
                    formattedText = '$' + currentCount;
                }

                counter.innerText = formattedText;

                if (percentage < 1) {
                    requestAnimationFrame(updateCount);
                } else {
                    counter.innerText = originalText;
                }
            };
            
            const observer = new IntersectionObserver((entries) => {
                if(entries[0].isIntersecting) {
                    requestAnimationFrame(updateCount);
                    observer.unobserve(counter);
                }
            }, { threshold: 0.1 });
            
            observer.observe(counter);
        });
    };

    animateCounters();

    // Typing Effect for Hero
    const typeTarget = document.querySelector('.typing-text');
    if (typeTarget) {
        const text = typeTarget.getAttribute('data-text');
        let i = 0;
        const type = () => {
            if (i < text.length) {
                typeTarget.innerHTML += text.charAt(i);
                i++;
                setTimeout(type, 100);
            }
        };
        type();
    }
});

// CSS Keyframes for floating
const style = document.createElement('style');
style.textContent = `
@keyframes floating {
    0% { transform: translateY(0px); }
    50% { transform: translateY(-15px); }
    100% { transform: translateY(0px); }
}

.reveal {
    opacity: 0;
    transform: translateY(30px);
    transition: all 0.8s ease-out;
}

.reveal.active {
    opacity: 1;
    transform: translateY(0);
}
`;
document.head.appendChild(style);

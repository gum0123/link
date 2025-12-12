document.addEventListener('DOMContentLoaded', () => {
    // 1. Initial Load Animations trigger
    // Adding a timeout ensures elements render before animation class is added
    setTimeout(() => {
        const animatedElements = document.querySelectorAll('.fade-in');
        
        animatedElements.forEach((el) => {
            el.classList.add('fade-in-active');
        });
    }, 100);

    // 2. 3D Tilt Effect for Cards
    const cards = document.querySelectorAll('.link-card[data-tilt]');

    cards.forEach(card => {
        card.addEventListener('mousemove', handleMouseMove);
        card.addEventListener('mouseleave', handleMouseLeave);
        // Reset on init to be safe
        card.style.transition = 'transform 0.1s ease-out';
    });

    function handleMouseMove(e) {
        const card = this;
        const cardRect = card.getBoundingClientRect();
        
        // Calculate mouse position relative to the card center
        const cardCenterX = cardRect.left + cardRect.width / 2;
        const cardCenterY = cardRect.top + cardRect.height / 2;
        
        const mouseX = e.clientX - cardCenterX;
        const mouseY = e.clientY - cardCenterY;
        
        // Calculate rotation (max rotation 7deg for subtlety)
        // Rotate Y depends on Mouse X (move right -> rotate Y)
        // Rotate X depends on Mouse Y (move down -> rotate X negative)
        const rotateX = -(mouseY / (cardRect.height / 2)) * 7;
        const rotateY = (mouseX / (cardRect.width / 2)) * 7;

        // Apply transform
        // We use a faster transition/none during movement for responsiveness
        card.style.transition = 'none';
        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
    }

    function handleMouseLeave() {
        // Smoothly return to center
        this.style.transition = 'transform 0.5s ease-out';
        this.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)`;
    }
});

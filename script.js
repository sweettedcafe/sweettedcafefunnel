// Wait for DOM to load
document.addEventListener("DOMContentLoaded", () => {
    
    // 1. Initial entrance of the logo
    gsap.from("#ted-logo", {
        duration: 1.5,
        y: 100,
        opacity: 0,
        ease: "back.out(1.7)"
    });

    // 2. The "Inviting" Loop: A subtle tilt and bounce
    gsap.to("#ted-logo", {
        rotation: 5,
        yoyo: true,
        repeat: -1,
        duration: 2,
        ease: "sine.inOut"
    });

    // 3. Show the speech bubble after a short delay
    gsap.to(".speech-bubble", {
        delay: 2,
        opacity: 1,
        y: -10,
        duration: 0.5,
        ease: "power2.out"
    });
});

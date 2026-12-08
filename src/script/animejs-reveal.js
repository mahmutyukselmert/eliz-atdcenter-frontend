document.querySelectorAll(".reveal-section").forEach((section) => {
    function show() {
        animate(section, {
            opacity: 1,
            translateY: 0,
            duration: 600,
            easing: "easeOutCubic",
        });
    }

    function hide() {
        animate(section, {
            opacity: 0,
            translateY: 40,
            duration: 500,
            easing: "easeInCubic",
        });
    }

    const observer = new IntersectionObserver(
        ([entry]) => {
            if (entry.isIntersecting) {
                show();
            } else {
                hide();
            }
        },
        {
            threshold: 0.2,
        },
    );

    observer.observe(section);
});

const clamp = (v, min = 0, max = 1) => Math.min(max, Math.max(min, v));

document.querySelectorAll(".reveal-3d").forEach((el) => {
    function update() {
        const rect = el.getBoundingClientRect();
        const vh = window.innerHeight;

        const startTrigger = vh;
        const endTrigger = vh * 0.3;

        const progress = clamp(
            (startTrigger - rect.top) / (startTrigger - endTrigger),
        );

        animate(el, {
            opacity: progress,
            scale: 0.8 + progress * 0.2,
            translateY: 100 * (1 - progress),
            translateZ: [-500 * (1 - progress), 0],
            rotateX: 15 * (1 - progress),
            duration: 0,
            easing: "linear",
        });
    }

    update();

    let ticking = false;
    window.addEventListener(
        "scroll",
        () => {
            if (!ticking) {
                requestAnimationFrame(() => {
                    update();
                    ticking = false;
                });
                ticking = true;
            }
        },
        { passive: true },
    );
});
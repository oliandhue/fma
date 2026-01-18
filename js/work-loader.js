document.addEventListener('DOMContentLoaded', function () {
    const gridContainer = document.getElementById('work-grid-container');

    // Define the projects manually as we cannot list directories in the browser
    const projects = [
        {
            folder: 'ayurvedic clinic',
            name: 'Ayurvedic Clinic',
            type: 'Healthcare',
            slug: 'ayurvedic-clinic',
            image: 'images/Work/ayurvedic clinic/exterior 1.png'
        },
        {
            folder: 'competition italy',
            name: 'Competition Italy',
            type: 'Concept Design',
            slug: 'competition-italy',
            image: 'images/Work/competition italy/1.png'
        },
        {
            folder: 'house in bangalore',
            name: 'House in Bangalore',
            type: 'Residential',
            slug: 'house-in-bangalore',
            image: 'images/Work/house in bangalore/1.png'
        },
        {
            folder: 'kodaikanal weekend home',
            name: 'Kodaikanal Weekend Home',
            type: 'Residential',
            slug: 'kodaikanal-weekend-home',
            image: 'images/Work/kodaikanal weekend home/Scene 1.png'
        },
        {
            folder: 'madurai masjid',
            name: 'Madurai Masjid',
            type: 'Spiritual',
            slug: 'madurai-masjid',
            image: 'images/Work/madurai masjid/Scene 1.png'
        },
        {
            folder: 'oasis competition',
            name: 'Oasis Competition',
            type: 'Competition',
            slug: 'oasis-competition',
            image: 'images/Work/oasis competition/1.jpg'
        },
        {
            folder: 'residential',
            name: 'Residential Projects',
            type: 'Architecture',
            slug: 'residential',
            image: 'images/Work/residential/house of saheer/1.png' // Using a representative image
        },
        {
            folder: 'wayanad farm',
            name: 'Wayanad Farm',
            type: 'Residential',
            slug: 'wayanad-farm',
            image: 'images/Work/wayanad farm/4.png'
        }
    ];

    // Create the grid element
    const grid = document.createElement('div');
    grid.className = 'work-grid';

    projects.forEach(project => {
        // Create card link
        const card = document.createElement('a');
        card.className = 'work-card';
        card.href = `detail_project.html?id=${project.slug}`;

        // Background Image
        const bgImg = document.createElement('img');
        bgImg.className = 'work-card-bg';
        bgImg.src = project.image;
        bgImg.alt = project.name;
        bgImg.loading = 'lazy';

        // Dark Gradient Overlay
        const overlay = document.createElement('div');
        overlay.className = 'work-card-overlay';

        // Content Container
        const content = document.createElement('div');
        content.className = 'work-card-content';

        // Title
        const title = document.createElement('h3');
        title.className = 'work-card-title';
        title.textContent = project.name;

        // Category
        const category = document.createElement('div');
        category.className = 'work-card-category';
        category.textContent = project.type;

        // Assemble
        content.appendChild(title);
        content.appendChild(category);

        card.appendChild(bgImg);
        card.appendChild(overlay);
        card.appendChild(content);

        // Parallax Effect (Mouse Move) - Optional subtle effect
        card.addEventListener('mousemove', function (e) {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            // Calculate percentage from center
            const xPct = (x / rect.width) - 0.5;
            const yPct = (y / rect.height) - 0.5;

            // Move image slightly opposite to mouse
            // bgImg.style.transform = `scale(1.05) translate(${-xPct * 10}px, ${-yPct * 10}px)`;
            // Actually, user requested "Scale 1.03 or gentle translate" on hover. 
            // The CSS hover handles the scale. Let's add a very specific subtle parallax on mousemove if active.

            // Keeping it simple and performant as requested "Interaction must feel calm".
            // The CSS hover scale is usually cleanest. I'll stick to CSS for the main effect.
        });

        grid.appendChild(card);
    });

    gridContainer.appendChild(grid);
});

// Hero Section Text Reveal Animation (Fix for scrolling speed)
document.addEventListener('DOMContentLoaded', () => {
    // Wait a brief moment to ensure GSAP is loaded and layout is settled
    setTimeout(() => {
        if (window.gsap && window.ScrollTrigger) {
            gsap.registerPlugin(ScrollTrigger);

            // Check if SplitText is available, otherwise fallback to simple opacity
            const hasSplitText = typeof SplitText !== 'undefined';

            const titleEl = document.querySelector("#hero-main-title");
            const paraEl = document.querySelector("#hero-paragraph");

            if (titleEl) {
                if (hasSplitText) {
                    const splitTitle = new SplitText(titleEl, { type: "chars, words" });
                    // Initial State
                    gsap.set(splitTitle.chars, { opacity: 0 });

                    // Animate
                    gsap.to(splitTitle.chars, {
                        opacity: 1,
                        stagger: 0.02,
                        duration: 1, // Fixed duration for reliability
                        ease: "power2.out",
                        scrollTrigger: {
                            trigger: "#About", // Trigger based on the section container
                            start: "top 75%",   // Start animating early
                            toggleActions: "play none none reverse" // Play on enter, reverse on leave back
                        }
                    });
                } else {
                    // Fallback
                    gsap.fromTo(titleEl,
                        { opacity: 0 },
                        {
                            opacity: 1,
                            duration: 1,
                            scrollTrigger: {
                                trigger: "#About",
                                start: "top 75%",
                                toggleActions: "play none none reverse"
                            }
                        }
                    );
                }
            }

            if (paraEl) {
                gsap.fromTo(paraEl,
                    { opacity: 0, y: 20 },
                    {
                        opacity: 1,
                        y: 0,
                        duration: 1.2,
                        delay: 0.2, // Slight delay after title
                        ease: "power2.out",
                        scrollTrigger: {
                            trigger: "#About",
                            start: "top 75%",
                            toggleActions: "play none none reverse"
                        }
                    }
                );
            }

            // Practice Text Animation (Scroll-linked, finishes early)
            const practiceTextEl = document.querySelector("#practice-text");
            if (practiceTextEl) {
                if (hasSplitText) {
                    const splitPractice = new SplitText(practiceTextEl, { type: "chars, words" });
                    gsap.fromTo(splitPractice.chars,
                        { opacity: 0.2 }, // Start visible but dimmed
                        {
                            opacity: 1,
                            stagger: 0.05,
                            ease: "none", // Linear scrub
                            scrollTrigger: {
                                trigger: "#practice-text",
                                start: "top 85%", // Start when entering view
                                end: "top 45%",   // Finish well before it leaves (approx 70-80% effective range)
                                scrub: 1
                            }
                        }
                    );
                } else {
                    gsap.fromTo(practiceTextEl,
                        { opacity: 0.2 },
                        {
                            opacity: 1,
                            ease: "none",
                            scrollTrigger: {
                                trigger: "#practice-text",
                                start: "top 85%",
                                end: "top 45%",
                                scrub: 1
                            }
                        }
                    );
                }
            }
        }
    }, 100);
});


/* =========================================
   FUTURETECH SOLUTIONS
   INTERACTIVE JAVASCRIPT
========================================= */

document.addEventListener("DOMContentLoaded", function () {

    "use strict";


    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    );


    const finePointer = window.matchMedia(
        "(hover: hover) and (pointer: fine)"
    );


    /* =========================================
       1. CONTACT FORM VALIDATION
    ========================================= */

    const contactForm = document.getElementById(
        "contactForm"
    );


    if (contactForm) {

        contactForm.addEventListener(
            "submit",
            function (event) {

                event.preventDefault();


                const name =
                    document.getElementById("fullName")
                    .value.trim();


                const email =
                    document.getElementById("email")
                    .value.trim();


                const subject =
                    document.getElementById("subject")
                    .value.trim();


                const message =
                    document.getElementById("message")
                    .value.trim();


                const formMessage =
                    document.getElementById("formMessage");


                if (
                    !name ||
                    !email ||
                    !subject ||
                    !message ||
                    !contactForm.checkValidity()
                ) {

                    formMessage.className =
                        "alert alert-danger mt-3";

                    formMessage.textContent =
                        "Please complete all fields correctly.";

                    return;

                }


                formMessage.className =
                    "alert alert-success mt-3";


                formMessage.textContent =

                    "Thank you, " + name +
                    "! Your form has been completed successfully. " +
                    "(Demo only: no email was sent.)";


                contactForm.reset();

            }
        );

    }


    /* =========================================
       2. GLOWING CARDS
    ========================================= */

    const cards = document.querySelectorAll(

        ".feature-card, " +
        ".info-card, " +
        ".value-card, " +
        ".service-card, " +
        ".process-card, " +
        ".contact-form-card"

    );


    cards.forEach(function (card) {

        card.classList.add("tech-glow");


        card.addEventListener(
            "pointermove",
            function (event) {

                if (event.pointerType === "touch") {

                    return;

                }


                const rect =
                    card.getBoundingClientRect();


                const x =
                    event.clientX - rect.left;


                const y =
                    event.clientY - rect.top;


                card.style.setProperty(
                    "--card-x",
                    x + "px"
                );


                card.style.setProperty(
                    "--card-y",
                    y + "px"
                );

            }
        );

    });


    /* =========================================
       3. MOUSE SPOTLIGHT EFFECT
    ========================================= */

    if (
        finePointer.matches &&
        !reducedMotion.matches
    ) {

        const spotlight =
            document.createElement("div");


        spotlight.className =
            "tech-spotlight";


        spotlight.setAttribute(
            "aria-hidden",
            "true"
        );


        document.body.appendChild(
            spotlight
        );


        window.addEventListener(
            "pointermove",
            function (event) {

                spotlight.style.setProperty(
                    "--mouse-x",
                    event.clientX + "px"
                );


                spotlight.style.setProperty(
                    "--mouse-y",
                    event.clientY + "px"
                );

            },
            { passive: true }
        );


        document.documentElement.addEventListener(
            "pointerleave",
            function () {

                spotlight.style.setProperty(
                    "--mouse-x",
                    "-500px"
                );

                spotlight.style.setProperty(
                    "--mouse-y",
                    "-500px"
                );

            }
        );

    }


    /* =========================================
       4. SCROLL REVEAL ANIMATION
    ========================================= */

    if (
        !reducedMotion.matches &&
        "IntersectionObserver" in window
    ) {

        const revealElements =
            document.querySelectorAll(

                ".section-label, " +

                ".section-title, " +

                ".section-description, " +

                ".feature-card, " +

                ".info-card, " +

                ".value-card, " +

                ".service-card, " +

                ".process-card, " +

                ".content-image, " +

                ".about-image-wrapper, " +

                ".contact-image-wrapper, " +

                ".contact-form-card, " +

                ".contact-item, " +

                ".section-padding .btn-primary-custom"

            );


        const revealObserver =
            new IntersectionObserver(

                function (entries) {

                    entries.forEach(function (entry) {

                        if (entry.isIntersecting) {

                            entry.target.classList.add(
                                "is-visible"
                            );


                            revealObserver.unobserve(
                                entry.target
                            );

                        }

                    });

                },

                {
                    threshold: 0.05
                }

            );


        revealElements.forEach(
            function (element, index) {

                element.classList.add(
                    "tech-reveal"
                );


                element.style.setProperty(

                    "--reveal-delay",

                    Math.min(
                        (index % 4) * 90,
                        270
                    ) + "ms"

                );


                revealObserver.observe(
                    element
                );

            }
        );

    }


    /* =========================================
       5. PARTICLE NETWORK EFFECT
    ========================================= */

    if (!reducedMotion.matches) {

        const particleSections =
            document.querySelectorAll(

                ".hero-section, " +

                ".page-header, " +

                ".cta-section"

            );


        particleSections.forEach(
            createParticleNetwork
        );

    }


    function createParticleNetwork(section) {


        /* CREATE CANVAS */

        const canvas =
            document.createElement("canvas");


        canvas.className =
            "tech-particles";


        canvas.setAttribute(
            "aria-hidden",
            "true"
        );


        const ctx =
            canvas.getContext("2d");


        if (!ctx) {

            return;

        }


        section.prepend(canvas);


        /* VARIABLES */

        let width = 0;

        let height = 0;

        let particles = [];

        let animationFrame = 0;

        let visible = false;


        const mouse = {

            x: -1000,

            y: -1000

        };


        /* RESIZE CANVAS */

        function resizeCanvas() {

            width =
                section.clientWidth;


            height =
                section.clientHeight;


            const dpr = Math.min(

                window.devicePixelRatio || 1,

                2

            );


            canvas.width =
                Math.round(width * dpr);


            canvas.height =
                Math.round(height * dpr);


            ctx.setTransform(

                dpr, 0, 0, dpr, 0, 0

            );


            const particleCount = Math.min(

                85,

                Math.max(

                    15,

                    Math.floor(
                        width * height / 12000
                    )

                )

            );


            particles = [];


            for (

                let i = 0;

                i < particleCount;

                i++

            ) {

                particles.push({

                    x:
                        Math.random() * width,

                    y:
                        Math.random() * height,

                    vx:
                        (Math.random() - 0.5) * 0.9,

                    vy:
                        (Math.random() - 0.5) * 0.9,

                    radius:
                        Math.random() * 1.5 + 1

                });

            }

        }


        /* TRACK MOUSE */

        section.addEventListener(
            "pointermove",
            function (event) {

                if (event.pointerType === "touch") {

                    return;

                }


                const rect =
                    section.getBoundingClientRect();


                mouse.x =
                    event.clientX - rect.left;


                mouse.y =
                    event.clientY - rect.top;

            }
        );


        section.addEventListener(
            "pointerleave",
            function () {

                mouse.x = -1000;

                mouse.y = -1000;

            }
        );


        /* DRAW CONNECTIONS */

        function connectParticles(

            first,

            second,

            distanceLimit,

            opacity

        ) {

            const distance = Math.hypot(

                first.x - second.x,

                first.y - second.y

            );


            if (distance < distanceLimit) {

                ctx.beginPath();


                ctx.moveTo(

                    first.x,

                    first.y

                );


                ctx.lineTo(

                    second.x,

                    second.y

                );


                ctx.strokeStyle =

                    "rgba(103, 232, 249, " +

                    (

                        opacity *

                        (1 - distance / distanceLimit)

                    ) +

                    ")";


                ctx.lineWidth = 1;


                ctx.stroke();

            }

        }


        /* ANIMATE PARTICLES */

        function animateParticles() {

            animationFrame = 0;


            if (

                !visible ||

                document.hidden ||

                reducedMotion.matches

            ) {

                return;

            }


            ctx.clearRect(

                0,

                0,

                width,

                height

            );


            particles.forEach(function (particle) {


                particle.x += particle.vx;

                particle.y += particle.vy;


                if (

                    particle.x < 0 ||

                    particle.x > width

                ) {

                    particle.vx *= -1;


                    particle.x = Math.max(

                        0,

                        Math.min(width, particle.x)

                    );

                }


                if (

                    particle.y < 0 ||

                    particle.y > height

                ) {

                    particle.vy *= -1;


                    particle.y = Math.max(

                        0,

                        Math.min(height, particle.y)

                    );

                }


                ctx.beginPath();


                ctx.arc(

                    particle.x,

                    particle.y,

                    particle.radius,

                    0,

                    Math.PI * 2

                );


                ctx.fillStyle =

                    "rgba(103, 232, 249, 0.75)";


                ctx.fill();

            });


            /* CONNECT EACH PARTICLE */

            for (

                let i = 0;

                i < particles.length;

                i++

            ) {

                for (

                    let j = i + 1;

                    j < particles.length;

                    j++

                ) {

                    connectParticles(

                        particles[i],

                        particles[j],

                        145,

                        0.38

                    );

                }


                /* CONNECT TO MOUSE */

                connectParticles(

                    particles[i],

                    mouse,

                    200,

                    0.8

                );

            }


            animationFrame =

                requestAnimationFrame(

                    animateParticles

                );

        }


        /* PERFORMANCE CONTROL */

        function syncAnimation() {

            if (

                visible &&

                !document.hidden &&

                !reducedMotion.matches

            ) {

                if (!animationFrame) {

                    animationFrame =

                        requestAnimationFrame(

                            animateParticles

                        );

                }

            } else {

                if (animationFrame) {

                    cancelAnimationFrame(

                        animationFrame

                    );


                    animationFrame = 0;

                }

            }

        }


        resizeCanvas();


        /* RESPONSIVE CANVAS */

        if ("ResizeObserver" in window) {

            const resizeObserver =

                new ResizeObserver(

                    resizeCanvas

                );


            resizeObserver.observe(section);

        } else {

            window.addEventListener(

                "resize",

                resizeCanvas

            );

        }


        /* ANIMATE VISIBLE SECTIONS ONLY */

        if ("IntersectionObserver" in window) {

            const observer =

                new IntersectionObserver(

                    function (entries) {

                        visible =

                            entries[0].isIntersecting;


                        syncAnimation();

                    }

                );


            observer.observe(section);

        } else {

            visible = true;

            syncAnimation();

        }


        document.addEventListener(

            "visibilitychange",

            syncAnimation

        );


        if (reducedMotion.addEventListener) {

            reducedMotion.addEventListener(

                "change",

                syncAnimation

            );

        }

    }


    /* =========================================
       6. WEBSITE LOADED MESSAGE
    ========================================= */

    console.log(

        "FutureTech Solutions Website Loaded Successfully!"

    );

});

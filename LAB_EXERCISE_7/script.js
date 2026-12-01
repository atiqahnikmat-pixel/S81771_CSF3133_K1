
// ============================================
// LAB EXERCISE 7
// PERSONAL PORTFOLIO WEBSITE
// JAVASCRIPT FUNCTIONALITY
// ============================================


// ============================================
// 1. AUTOMATIC SLIDESHOW
// ============================================

// Store slideshow images and captions

const slides = [

    {
        image: "images/slide1.jpeg",
        caption: "Beautiful Moments"
    },

    {
        image: "images/slide2.jpeg",
        caption: "Explore New Places"
    },

    {
        image: "images/slide3.jpeg",
        caption: "City Life and Adventure"
    }

];


// Current slide index

let currentSlide = 0;


// Display slideshow image

function displaySlide() {

    const slideImage =
        document.getElementById("slideImage");

    const slideCaption =
        document.getElementById("slideCaption");

    if (!slideImage || !slideCaption) {
        return;
    }

    slideImage.src = slides[currentSlide].image;

    slideCaption.innerHTML =
        slides[currentSlide].caption;

}


// Move to next slide

function nextSlide() {

    currentSlide++;

    if (currentSlide >= slides.length) {

        currentSlide = 0;

    }

    displaySlide();

}


// Move to previous slide

function previousSlide() {

    currentSlide--;

    if (currentSlide < 0) {

        currentSlide = slides.length - 1;

    }

    displaySlide();

}


// Start automatic slideshow

displaySlide();

setInterval(nextSlide, 3000);



// ============================================
// 2. LOGIN FORM
// ============================================

// Process login form submission

document.getElementById("loginForm")
    .addEventListener("submit", function(event) {

        // Prevent page refresh

        event.preventDefault();


        // Get username and password

        const username =
            document.getElementById("username").value.trim();

        const password =
            document.getElementById("password").value;


        const message =
            document.getElementById("loginMessage");


        // Validate input

        if (username === "" || password === "") {

            message.innerHTML =
                "Please fill in all fields.";

            message.style.color = "red";

            return;

        }


        // Display successful demo message

        message.innerHTML =
            "Welcome, " + username + "! Login successful.";

        message.style.color = "green";


        // Clear password field

        document.getElementById("password").value = "";

    });



// ============================================
// 3. COLLAPSIBLE SECTION
// ============================================

// Open and close FAQ answers

function toggleFAQ(index) {

    const faqAnswers =
        document.querySelectorAll(".faq-answer");

    const faqButtons =
        document.querySelectorAll(".faq-question");


    // Check whether selected answer is open

    const selectedAnswer = faqAnswers[index];

    if (!selectedAnswer) {
        return;
    }

    const isOpen =
        selectedAnswer.classList.contains("active");


    // Close all FAQ answers

    faqAnswers.forEach(function(answer) {

        answer.classList.remove("active");

    });


    // Reset all plus and minus symbols

    faqButtons.forEach(function(button) {

        button.querySelector("span").innerHTML = "+";

    });


    // Open selected answer if it was closed

    if (!isOpen) {

        selectedAnswer.classList.add("active");

        faqButtons[index]
            .querySelector("span")
            .innerHTML = "−";

    }

}



// ============================================
// 4. SMOOTH SCROLLING
// ============================================

// Smooth scrolling for navigation links

document.querySelectorAll('.sidebar a[href^="#"]')
    .forEach(function(link) {

        link.addEventListener("click", function(event) {

            const target = document.querySelector(
                this.getAttribute("href")
            );

            if (target) {

                event.preventDefault();

                target.scrollIntoView({
                    behavior: "smooth"
                });

            }

        });

    });



// ============================================
// 5. WELCOME MESSAGE
// ============================================

console.log("Personal Portfolio Website Loaded Successfully!");

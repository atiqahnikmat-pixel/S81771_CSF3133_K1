
/* =====================================
   ECOKAMPUS VOLUNTEER DAY
   EXTERNAL JAVASCRIPT
===================================== */


/* =====================================
   1. AUTOMATIC SLIDESHOW
===================================== */


let slideIndex = 0;

function showSlides() {

    const slides = document.querySelectorAll(".slide");

    // Hide all images
    slides.forEach(function(slide) {
        slide.style.display = "none";
    });

    // Move to next image
    slideIndex++;

    if (slideIndex > slides.length) {
        slideIndex = 1;
    }

    // Show one image only
    if (slides.length > 0) {
        slides[slideIndex - 1].style.display = "block";
    }

    // Change image every 3 seconds
    setTimeout(showSlides, 3000);
}

showSlides();



/* =====================================
   2. VOLUNTEER REGISTRATION PROGRESS
===================================== */

// Initial progress
let progress = 0;

// Get HTML elements
const joinButton = document.getElementById("join");

const resetButton = document.getElementById("reset");

const bar = document.getElementById("bar");

const progressText = document.getElementById("progressText");

const registrationMessage =
    document.getElementById("registrationMessage");


// Update progress display
function updateProgress() {

    // Update progress bar width
    bar.style.width = progress + "%";

    // Display percentage
    progressText.textContent =
        progress + "% Registered";

}


// Join button functionality
joinButton.addEventListener("click", function() {

    // Increase progress by 10%
    if (progress < 100) {

        progress += 10;

    }

    // Update progress bar
    updateProgress();


    // Check whether registration is full
    if (progress === 100) {

        registrationMessage.textContent =
            "Registration full!";

        // Disable Join button
        joinButton.disabled = true;

        joinButton.textContent =
            "Registration Full";

    }

});


// Reset button functionality
resetButton.addEventListener("click", function() {

    // Reset progress to zero
    progress = 0;

    // Update progress display
    updateProgress();

    // Clear registration message
    registrationMessage.textContent = "";

    // Enable Join button
    joinButton.disabled = false;

    joinButton.textContent =
        "Join as Volunteer";

});


/* =====================================
   3. FAQ COLLAPSIBLE SECTION
===================================== */

// Select all FAQ buttons
const faqButtons =
    document.querySelectorAll(".collapsible");


// Add click event to each FAQ button
faqButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        // Find the answer belonging to this button
        const panel = button.nextElementSibling;

        // Open or close this answer independently
        panel.classList.toggle("active");

        // Update accessibility status
        const isOpen = panel.classList.contains("active");

        button.setAttribute("aria-expanded", isOpen);

        // Change plus and minus symbols
        button.querySelector("span").textContent =
            isOpen ? "−" : "+";

    });

});

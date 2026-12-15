
// =========================================
// FUTURETECH SOLUTIONS
// JAVASCRIPT FUNCTIONALITY
// =========================================


// CONTACT FORM VALIDATION

const contactForm = document.getElementById("contactForm");

if (contactForm) {

    contactForm.addEventListener("submit", function(event) {

        // Prevent page refresh
        event.preventDefault();

        // Get form values
        const name = document.getElementById("fullName").value.trim();

        const email = document.getElementById("email").value.trim();

        const subject = document.getElementById("subject").value.trim();

        const message = document.getElementById("message").value.trim();

        const formMessage = document.getElementById("formMessage");


        // Check empty fields
        if (!name || !email || !subject || !message) {

            formMessage.textContent =
                "Please complete all fields.";

            formMessage.style.color = "red";

            return;
        }


        // Display success message
        formMessage.textContent =
            "Thank you, " + name +
            "! Your message has been submitted successfully.";

        formMessage.style.color = "green";


        // Clear form
        contactForm.reset();

    });

}


// WEBSITE LOADED MESSAGE

console.log("FutureTech Solutions Website Loaded Successfully!");

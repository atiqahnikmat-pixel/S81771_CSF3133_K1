
/* ==========================================
   PANTAI PERMAI RESORT
   CUSTOM JAVASCRIPT
========================================== */


/* ==========================================
   1. AUTOMATIC FOOTER YEAR
========================================== */

const currentYear = document.getElementById("currentYear");

if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
}


/* ==========================================
   2. BOOKING FORM VALIDATION
========================================== */

const bookingForm = document.getElementById("bookingForm");

const successAlert = document.getElementById("successAlert");


if (bookingForm) {

    // Prevent selecting a past check-in date
    const checkInDate = document.getElementById("checkIn");

    const today = new Date();

    const localDate =
        today.getFullYear() + "-" +
        String(today.getMonth() + 1).padStart(2, "0") + "-" +
        String(today.getDate()).padStart(2, "0");

    checkInDate.min = localDate;


    // Handle form submission
    bookingForm.addEventListener("submit", function(event) {

        event.preventDefault();

        event.stopPropagation();


        // Check form validity
        bookingForm.classList.add("was-validated");


        if (!bookingForm.checkValidity()) {

            successAlert.classList.add("d-none");

            return;

        }


        // Show success message
        successAlert.textContent =
            "Thank you, " +
            document.getElementById("fullName").value +
            "! Your booking enquiry has been submitted successfully.";

        successAlert.classList.remove("d-none");


        // Move to success message
        successAlert.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });


        // Reset form
        bookingForm.reset();

        bookingForm.classList.remove("was-validated");


        // Set minimum date again after reset
        checkInDate.min = localDate;

    });

}


/* ==========================================
   3. CLOSE MOBILE NAVIGATION AFTER CLICK
========================================== */

const navMenu = document.getElementById("mainNavbar");

const navLinks = document.querySelectorAll(
    "#mainNavbar .nav-link, #mainNavbar .btn"
);

if (navMenu) {

    navLinks.forEach(function(link) {

        link.addEventListener("click", function() {

            if (navMenu.classList.contains("show")) {

                const collapse =
                    bootstrap.Collapse.getOrCreateInstance(navMenu);

                collapse.hide();

            }

        });

    });

}


/* ==========================================
   4. SMOOTH SCROLLING
========================================== */

document.querySelectorAll('a[href^="#"]').forEach(function(link) {

    link.addEventListener("click", function(event) {

        const targetId = this.getAttribute("href");

        if (!targetId || targetId === "#") {
            return;
        }

        const targetElement = document.querySelector(targetId);

        if (targetElement) {

            event.preventDefault();

            targetElement.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });

        }

    });

});


/* ==========================================
   5. ACTIVE NAVIGATION HIGHLIGHT
========================================== */

const pageSections = document.querySelectorAll(
    "#home, #about, #rooms, #contact"
);

const mainNavLinks = document.querySelectorAll(
    ".navbar-nav .nav-link"
);


if ("IntersectionObserver" in window) {

    const sectionObserver = new IntersectionObserver(

        function(entries) {

            entries.forEach(function(entry) {

                if (entry.isIntersecting) {

                    const sectionId = entry.target.id;

                    mainNavLinks.forEach(function(link) {

                        link.classList.remove("active");

                        if (link.getAttribute("href") === "#" + sectionId) {

                            link.classList.add("active");

                        }

                    });

                }

            });

        },

        {
            rootMargin: "-25% 0px -65% 0px"
        }

    );


    pageSections.forEach(function(section) {

        sectionObserver.observe(section);

    });

}


/* ==========================================
   6. WEBSITE CONSOLE MESSAGE
========================================== */

console.log(
    "Pantai Permai Resort Website Loaded Successfully!"
);


/* =====================================
   KAMPUSFIT CLUB MEMBERSHIP PAGE
   EXTERNAL JAVASCRIPT
===================================== */


/* =====================================
   1. SELECT FORM ELEMENTS
===================================== */

// Get the registration form
const membershipForm =
    document.getElementById("membershipForm");

// Get all required input fields
const nameField =
    document.getElementById("name");

const emailField =
    document.getElementById("email");

const phoneField =
    document.getElementById("phone");

const activityField =
    document.getElementById("activity");

// Get progress bar elements
const progressBar =
    document.getElementById("progressBar");

const progressText =
    document.getElementById("progressText");

const progressMessage =
    document.getElementById("progressMessage");


/* =====================================
   2. PROGRESS BAR FUNCTION
===================================== */

// Store all four required fields
const formFields = [
    nameField,
    emailField,
    phoneField,
    activityField
];

// Function to calculate form progress
function updateProgress() {

    // Count completed fields
    let completedFields = 0;

    formFields.forEach(function(field) {

        if (field.value.trim() !== "") {
            completedFields++;
        }

    });

    // Each field represents 25%
    let percentage = completedFields * 25;

    // Update progress bar width
    progressBar.style.width = percentage + "%";

    // Display percentage
    progressText.textContent = percentage + "%";


    // Display message when all fields are completed
    if (percentage === 100) {

        progressMessage.textContent =
            "Ready to submit!";

    } else {

        progressMessage.textContent = "";

    }

}


/* =====================================
   3. DETECT FIELD CHANGES
===================================== */

// Update progress whenever a field is filled or cleared
formFields.forEach(function(field) {

    field.addEventListener("input", updateProgress);

    field.addEventListener("change", updateProgress);

});


/* =====================================
   4. FORM SUBMISSION
===================================== */

// Handle registration form submission
membershipForm.addEventListener("submit", function(event) {

    // Prevent page from refreshing
    event.preventDefault();

    // Check that all required fields are valid
    if (!membershipForm.checkValidity()) {

        membershipForm.reportValidity();

        return;

    }

    // Show successful demo message
    alert(
        "Thank you for joining KampusFit Club!"
    );

    // Reset form fields
    membershipForm.reset();

    // Reset progress bar
    updateProgress();

});

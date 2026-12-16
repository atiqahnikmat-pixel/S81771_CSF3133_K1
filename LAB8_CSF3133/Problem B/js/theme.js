
/* ==========================================
   TECHZONE GADGET STORE
   CUSTOM JAVASCRIPT
========================================== */


/* ==========================================
   1. SHOPPING CART VARIABLES
========================================== */

// Store all products added to cart
let cart = [];

// Get cart elements
const cartCount = document.getElementById("cartCount");

const cartItems = document.getElementById("cartItems");

const cartTotal = document.getElementById("cartTotal");

const clearCartButton = document.getElementById("clearCart");


/* ==========================================
   2. ADD TO CART FUNCTION
========================================== */

// Get all Add to Cart buttons
const addToCartButtons =
    document.querySelectorAll(".add-to-cart");


// Add click event to every product button
addToCartButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        // Get product information
        const productName = button.dataset.name;

        const productPrice = Number(button.dataset.price);


        // Check whether product already exists
        const existingProduct = cart.find(function(item) {

            return item.name === productName;

        });


        // Increase quantity if product exists
        if (existingProduct) {

            existingProduct.quantity++;

        } else {

            // Add new product to cart
            cart.push({

                name: productName,

                price: productPrice,

                quantity: 1

            });

        }


        // Update cart information
        updateCart();


        // Show toast notification
        showToast(productName);

    });

});


/* ==========================================
   3. UPDATE CART COUNTER
========================================== */

function updateCart() {

    // Calculate total quantity
    const totalQuantity = cart.reduce(function(total, item) {

        return total + item.quantity;

    }, 0);


    // Update navbar badge
    cartCount.textContent = totalQuantity;


    // Update modal content
    displayCart();

}


/* ==========================================
   4. DISPLAY SHOPPING CART
========================================== */

function displayCart() {

    // Clear previous cart content
    cartItems.replaceChildren();


    // Check whether cart is empty
    if (cart.length === 0) {

        const emptyMessage = document.createElement("p");

        emptyMessage.className = "text-muted text-center";

        emptyMessage.textContent = "Your cart is empty.";

        cartItems.appendChild(emptyMessage);

        cartTotal.textContent = "RM 0.00";

        return;

    }


    // Calculate total price
    let total = 0;


    // Display each product
    cart.forEach(function(item) {

        // Calculate product subtotal
        const subtotal = item.price * item.quantity;

        total += subtotal;


        // Create cart item container
        const itemContainer = document.createElement("div");

        itemContainer.className = "cart-item";


        // Product name and quantity
        const nameElement = document.createElement("span");

        nameElement.className = "cart-item-name";

        nameElement.textContent =
            item.name + " x " + item.quantity;


        // Product subtotal
        const priceElement = document.createElement("span");

        priceElement.className = "cart-item-price";

        priceElement.textContent =
            "RM " + subtotal.toFixed(2);


        // Add elements to container
        itemContainer.appendChild(nameElement);

        itemContainer.appendChild(priceElement);


        // Add container to cart
        cartItems.appendChild(itemContainer);

    });


    // Display total amount
    cartTotal.textContent =
        "RM " + total.toFixed(2);

}


/* ==========================================
   5. TOAST NOTIFICATION
========================================== */

// Get toast elements
const toastElement =
    document.getElementById("cartToast");

const toastMessage =
    document.getElementById("toastMessage");


// Create Bootstrap toast instance
const cartToast =
    bootstrap.Toast.getOrCreateInstance(toastElement, {

        delay: 2500

    });


// Function to show toast
function showToast(productName) {

    toastMessage.textContent =
        productName + " has been added to your cart!";

    cartToast.show();

}


/* ==========================================
   6. CLEAR SHOPPING CART
========================================== */

clearCartButton.addEventListener("click", function() {

    // Remove all products
    cart = [];


    // Update cart display
    updateCart();


});


/* ==========================================
   7. CONTACT FORM VALIDATION
========================================== */

// Get contact form
const contactForm =
    document.getElementById("contactForm");

const contactSuccess =
    document.getElementById("contactSuccess");


// Handle form submission
contactForm.addEventListener("submit", function(event) {

    // Prevent page refresh
    event.preventDefault();


    // Enable Bootstrap validation styles
    contactForm.classList.add("was-validated");


    // Check form validity
    if (!contactForm.checkValidity()) {

        contactSuccess.classList.add("d-none");

        return;

    }


    // Show success message
    contactSuccess.classList.remove("d-none");


    // Reset form
    contactForm.reset();

    contactForm.classList.remove("was-validated");

});


/* ==========================================
   8. WEBSITE LOADED MESSAGE
========================================== */

console.log(
    "TechZone Gadget Store Loaded Successfully!"
);

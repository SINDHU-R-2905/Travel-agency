

const button = document.getElementById("travelBtn");

// Get the message paragraph
const message = document.getElementById("message");

// Add click event
button.addEventListener("click", function() {

    message.textContent =
        "Thank you for choosing Explore World Travels! Your adventure starts here.";

});

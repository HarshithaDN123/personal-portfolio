// Display a greeting when the page loads
window.onload = function () {
    alert("Welcome to my Portfolio Website!");
};

// Add a click event for "About Me" section
function showAbout() {
    alert("I am a BCA student learning C++, Python, HTML, CSS, and JavaScript.");
}

// Simple Contact Form Validation
function validateForm() {
    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;

    if (name === "" || email === "") {
        alert("Please fill out all fields before submitting.");
        return false; // prevents form submission
    } else {
        alert("Thank you! Your message has been submitted.");
        return true;
    }
}

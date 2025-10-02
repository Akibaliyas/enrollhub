// Show button when scrolling down
window.onscroll = function() {
    const button = document.getElementById("returnToTopButton");
    if (document.body.scrollTop > 100 || document.documentElement.scrollTop > 100) {
        button.style.display = "block"; // Show button
    } else {
        button.style.display = "none"; // Hide button
    }
};

// Scroll to top when button is clicked
document.getElementById("returnToTopButton").onclick = function() {
    window.scrollTo({top: 0, behavior: 'smooth'}); // Smooth scroll to top
};
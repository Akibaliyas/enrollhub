let slideIndex = 1; // Initialize slide index
showSlides(slideIndex); // Show the first slide by default

// Auto slide interval (in milliseconds)
const autoSlideInterval = 3000; // Change slide every 3 seconds
let autoSlide;

// Function to change slides based on the button clicked
function plusSlides(n) {
    clearInterval(autoSlide); // Clear the auto slide when manual navigation occurs
    showSlides(slideIndex += n); // Increment or decrement slide index
    startAutoSlide(); // Restart auto slide
}

// Function to set the current slide based on dot click
function currentSlide(n) {
    clearInterval(autoSlide); // Clear the auto slide when manual navigation occurs
    showSlides(slideIndex = n); // Set slide index to the clicked dot
    startAutoSlide(); // Restart auto slide
}

// Function to show the slides
function showSlides(n) {
    let i;
    let slides = document.getElementsByClassName("mySlides"); // Get all slides
    let dots = document.getElementsByClassName("dot"); // Get all dots

    // Loop to wrap around the slides
    if (n > slides.length) { slideIndex = 1 } 
    if (n < 1) { slideIndex = slides.length }

    // Hide all slides
    for (i = 0; i < slides.length; i++) {
        slides[i].style.display = "none";  
    }

    // Remove "active" class from all dots
    for (i = 0; i < dots.length; i++) {
        dots[i].className = dots[i].className.replace(" active", "");
    }

    // Show the current slide and set the active dot
    slides[slideIndex - 1].style.display = "block";  
    dots[slideIndex - 1].className += " active";
}

// Function to start the auto slide feature
function startAutoSlide() {
    autoSlide = setInterval(() => {
        plusSlides(1); // Automatically go to the next slide
    }, autoSlideInterval);
}

// Start the auto slide feature when the page loads
startAutoSlide();
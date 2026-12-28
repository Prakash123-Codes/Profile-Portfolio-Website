//Select the hamburger button and the navigation links
const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");


// Listen for a click on the hamburger button
menuBtn.addEventListener("click", function() {

    console.log("Hello! Button clicked.");

    //add or remove the active class
    navLinks.classList.toggle("active");

});


// Select all the links inside the navigation
const alllinks = document.querySelectorAll(".nav_links a");
alllinks.forEach(function(link) {
    link.addEventListener("click", function() {
        navLinks.classList.remove("active");
    });
});
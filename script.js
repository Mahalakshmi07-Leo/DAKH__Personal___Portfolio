document.addEventListener("DOMContentLoaded", function () {
    console.log("Welcome to Mahalakshmi's Portfolio!");

    const navLinks = document.querySelectorAll("nav a");

    navLinks.forEach(function (link) {
        link.addEventListener("click", function () {
            console.log("You clicked: " + link.textContent);
        });
    });
});
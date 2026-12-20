document.addEventListener("DOMContentLoaded", function () {

    console.log("Welcome to Shreyas Rastogi's Portfolio!");

    const cards = document.querySelectorAll(".project, .card");

    cards.forEach(card => {
        card.addEventListener("mouseenter", function () {
            this.style.transition = "0.3s ease";
        });
    });

});

document.addEventListener("DOMContentLoaded", function () {

    // SEARCH COFFEE
    const searchInput = document.getElementById("coffeeSearch");
    const cards = document.querySelectorAll(".coffee-card");

    searchInput.addEventListener("input", function () {

        const searchValue = searchInput.value.toLowerCase().trim();

        cards.forEach(function (card) {

            const coffeeName = card.querySelector("h1").innerText.toLowerCase();

            if (coffeeName.includes(searchValue)) {
                card.style.display = "";
            } else {
                card.style.display = "none";
            }

        });

    });


    // ORDER BUTTON
    const orderButtons = document.querySelectorAll(".order-btn");

    orderButtons.forEach(function (button) {

        button.addEventListener("click", function () {

            const card = button.closest(".coffee-card");
            const coffeeName = card.querySelector("h1").innerText;

            alert("Thank you! You selected " + coffeeName);

        });

    });

});

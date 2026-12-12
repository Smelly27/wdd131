
const regionFilter = document.querySelector("#region-filter");
const cards = document.querySelectorAll(".drink-grid article");

function makeDrink(card) {
    return {
        element: card,
        region: card.dataset.region
    };
}

const drinks = Array.from(cards, makeDrink);

function filterDrinks() {
    const choice = regionFilter.value;

    drinks.forEach(function(drink) {
        if (choice === "all" || choice === drink.region) {
            drink.element.hidden = false;
        } else {
            drink.element.hidden = true;
        }
    });
}

regionFilter.addEventListener("change", filterDrinks);

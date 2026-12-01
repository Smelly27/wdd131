
const character = {
    name: "Snortleblat",
    class: "Swamp Beast Diplomat",
    level: 5,
    health: 100,
    image: "snortleblat.webp",

    attacked() {
        if (this.health > 0) {
            this.health = Math.max(0, this.health - 20);
            updateCard();

            if (this.health === 0) {
                alert("Character Died");
            }
        }
    },

    levelUp() {
        if (this.health > 0) {
            this.level += 1;
            updateCard();
        }
    }
};

// Update character information on the page
function updateCard() {
    document.querySelector("#characterName").textContent = character.name;
    document.querySelector("#characterClass").textContent = character.class;
    document.querySelector("#characterLevel").textContent = character.level;
    document.querySelector("#characterHealth").textContent = character.health;
    document.querySelector("#characterImage").src = character.image;

    document.querySelector("#attacked").disabled = character.health === 0;
    document.querySelector("#levelUp").disabled = character.health === 0;
}

// Button event listeners
document.querySelector("#attacked").addEventListener("click", function () {
    character.attacked();
});

document.querySelector("#levelUp").addEventListener("click", function () {
    character.levelUp();
});

// Display initial character information
updateCard();

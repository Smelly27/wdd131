// Sample hikes from the lesson. Only the fields used by the exercise are kept.
const hikes = [
  {
    name: "Bechler Falls",
    distance: "3 miles",
    tags: ["Caves", "Yellowstone", "Waterfall"],
    difficulty: 1,
    description: "Beautiful short hike in Yellowstone along the Bechler river to Bechler Falls"
  },
  {
    name: "Teton Canyon",
    distance: "3 miles",
    tags: ["Canyon", "Tetons"],
    difficulty: 1,
    description: "Beautiful short (or long) hike through Teton Canyon."
  },
  {
    name: "Denanda Falls",
    distance: "9 miles", // Approximate; the exact value is cropped in the recording.
    tags: ["Caves", "Yellowstone", "Waterfall"],
    difficulty: 3,
    description: "Beautiful hike through Bechler meadows to Denanda Falls"
  },
  {
    name: "Coffee Pot Rapids",
    distance: "2.2 miles",
    tags: ["Rafting"],
    difficulty: 1,
    description: "Beautiful hike along the Henry's Fork of the Snake River to a set of rapids."
  },
  {
    name: "Menan Butte",
    distance: "3.4 miles",
    tags: ["Volcanic", "View"],
    difficulty: 2,
    description: "A steep climb to one of the largest volcanic tuff cones in the world. 3.4 miles is the full loop around the crater, can be shortened."
  }
];

const hikeContainer = document.querySelector("#hike-container");
const searchInput = document.querySelector("#search");
const searchForm = document.querySelector("#hike-search");

// The video sorts by difficulty. The written exercise instead says distance.
const sortByDistance = new URLSearchParams(location.search).get("sort") === "distance";

searchForm.addEventListener("submit", function (event) {
  event.preventDefault();
  search();
});

function search() {
  const hikeQuery = searchInput.value.trim().toLowerCase();
  const filterHikes = hikes.filter(function (hike) {
    return (
      hike.name.toLowerCase().includes(hikeQuery) ||
      hike.description.toLowerCase().includes(hikeQuery) ||
      hike.tags.find((tag) => tag.toLowerCase().includes(hikeQuery))
    );
  });

  const sortedHikes = filterHikes.sort(compareHikes);
  hikeContainer.innerHTML = "";
  sortedHikes.forEach(renderHike);
}

function compareHikes(a, b) {
  if (sortByDistance) {
    return parseFloat(a.distance) - parseFloat(b.distance);
  }
  if (a.difficulty < b.difficulty) return -1;
  if (a.difficulty > b.difficulty) return 1;
  return 0;
}

function tagTemplate(tags) {
  return tags.map((tag) => `<button type="button">${tag}</button>`).join(" ");
}

function difficultyTemplate(rating) {
  let html = `<span class="rating" role="img" aria-label="Difficulty: ${rating} out of 5">Difficulty: `;
  for (let i = 1; i <= 5; i++) {
    html += i <= rating
      ? '<span aria-hidden="true" class="icon-boot">🥾</span>'
      : '<span aria-hidden="true" class="icon-empty">▫️</span>';
  }
  return html + "</span>";
}

function hikesTemplate(hike) {
  return `<div class="hike-card">
    <div class="hike-content">
      <h2>${hike.name}</h2>
      <div class="hike-tags">${tagTemplate(hike.tags)}</div>
      <p>${hike.description}</p>
      <p>${difficultyTemplate(hike.difficulty)}</p>
    </div>
  </div>`;
}

function renderHike(hike) {
  hikeContainer.insertAdjacentHTML("beforeend", hikesTemplate(hike));
}

function init() {
  const randomNum = Math.floor(Math.random() * hikes.length);
  renderHike(hikes[randomNum]);
}

init();

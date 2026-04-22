const quotes = [
  "Small steps still count as progress.",
  "Rest is part of growth.",
  "You do not have to solve everything today.",
  "Gentle routines can create lasting change.",
  "Checking in with yourself is a strength."
];

const moodProfiles = [
  {
    max: 20,
    label: "Low",
    response: "A grounding routine may help. Try something warm, familiar, and easy.",
    food: "Comforting khichdi and pakora",
    music: '<a href="https://www.youtube.com/watch?v=VY0K6vlrKXg" target="_blank" rel="noreferrer">Relaxing Indian classical music</a>',
    book: '<a href="https://www.amazon.in/Life-What-You-Make-Preeti/dp/8129119405" target="_blank" rel="noreferrer">Life Is What You Make It</a>',
    foodImage: "images/kichidi.jpg",
    musicImage: "images/classical-music.jpg",
    bookImage: "images/Life_Is_What_Make_It.jpg"
  },
  {
    max: 40,
    label: "Tender",
    response: "Choose soothing rituals and slower inputs for a little while.",
    food: "Hot chai with biscuits",
    music: '<a href="https://www.youtube.com/watch?v=1b2f9DRvaFs" target="_blank" rel="noreferrer">Jagjit Singh ghazals</a>',
    book: '<a href="https://www.amazon.in/Monk-Who-Sold-His-Ferrari/dp/817992162X" target="_blank" rel="noreferrer">The Monk Who Sold His Ferrari</a>',
    foodImage: "images/chai.jpg",
    musicImage: "images/ghazals.jpg",
    bookImage: "images/JH-580.jpg"
  },
  {
    max: 60,
    label: "Steady",
    response: "A balanced day calls for calm energy and simple focus.",
    food: "Fresh fruit salad with nuts",
    music: '<a href="https://www.youtube.com/watch?v=lTRiuFIWV54" target="_blank" rel="noreferrer">Calm lo-fi beats</a>',
    book: '<a href="https://www.amazon.in/Power-Now-Guide-Spiritual-Enlightenment/dp/8190105914" target="_blank" rel="noreferrer">The Power of Now</a>',
    foodImage: "images/salad.jpg",
    musicImage: "images/lofi.jpg",
    bookImage: "images/TPON_Cover_LG.jpg"
  },
  {
    max: 80,
    label: "Good",
    response: "The energy is trending upward. Lean into movement and momentum.",
    food: "Mango lassi and masala dosa",
    music: '<a href="https://www.youtube.com/watch?v=ZXID7h7TepU" target="_blank" rel="noreferrer">Bollywood party playlist</a>',
    book: '<a href="https://www.amazon.in/Atomic-Habits-James-Clear/dp/1847941834" target="_blank" rel="noreferrer">Atomic Habits</a>',
    foodImage: "images/Mango-Lassi-08589.jpg",
    musicImage: "images/bwood.jpg",
    bookImage: "images/atomic.jpeg"
  },
  {
    max: 100,
    label: "Bright",
    response: "Protect the positive momentum with something fun and restorative.",
    food: "Ice cream with chocolate toppings",
    music: '<a href="https://www.youtube.com/watch?v=ovFSE8iW0zE" target="_blank" rel="noreferrer">Punjabi dance tracks</a>',
    book: '<a href="https://www.amazon.in/Ikigai-Hector-Garcia/dp/178633089X" target="_blank" rel="noreferrer">Ikigai</a>',
    foodImage: "images/icecream.jpg",
    musicImage: "images/punjabi.jpg",
    bookImage: "images/ikigai.jpg"
  }
];

function generateMeme() {
  const totalMemes = 300;
  const randomIndex = Math.floor(Math.random() * totalMemes);
  document.getElementById("memeImage").src = `memes/${randomIndex}.jpg`;
}

function openChatBot() {
  window.location.href = "chatbot.html";
}

document.addEventListener("DOMContentLoaded", () => {
  const quoteText = document.getElementById("quote-text");
  const refreshBtn = document.getElementById("refresh-btn");
  const emoji = document.getElementById("emoji");
  const slider = document.getElementById("moodSlider");
  const foodContent = document.getElementById("food-content");
  const musicContent = document.getElementById("music-content");
  const bookContent = document.getElementById("book-content");
  const foodImage = document.getElementById("food-image");
  const musicImage = document.getElementById("music-image");
  const bookImage = document.getElementById("book-image");
  const detailedRecommendations = document.getElementById("detailed-recommendations");

  refreshBtn.addEventListener("click", () => {
    const randomIndex = Math.floor(Math.random() * quotes.length);
    quoteText.innerText = quotes[randomIndex];
  });

  const applyMoodProfile = () => {
    const moodValue = Number.parseInt(slider.value, 10);
    const profile = moodProfiles.find((item) => moodValue <= item.max) || moodProfiles[moodProfiles.length - 1];

    emoji.textContent = profile.label;
    detailedRecommendations.innerHTML = `<p>${profile.response}</p>`;
    foodContent.innerHTML = `<h4>Food suggestions</h4><p>${profile.food}</p>`;
    musicContent.innerHTML = `<h4>Music recommendations</h4><p>${profile.music}</p>`;
    bookContent.innerHTML = `<h4>Book recommendations</h4><p>${profile.book}</p>`;
    foodImage.src = profile.foodImage;
    musicImage.src = profile.musicImage;
    bookImage.src = profile.bookImage;
  };

  slider.addEventListener("input", applyMoodProfile);
  applyMoodProfile();
});

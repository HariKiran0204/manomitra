const questions = [
  { question: "How are you feeling today?", options: ["Good", "Bad", "Sad", "Depressed"] },
  { question: "What has been your primary stress relief method lately?", options: ["Meditation", "Yoga", "Talking to a friend", "Watching TV"] },
  { question: "How often do you exercise?", options: ["Daily", "Few times a week", "Rarely", "Never"] },
  { question: "Are you able to sleep peacefully at night?", options: ["Yes", "Sometimes", "Rarely", "Never"] },
  { question: "How often do you spend time outdoors?", options: ["Every day", "A few times a week", "Occasionally", "Never"] },
  { question: "Do you practice any mindfulness activities?", options: ["Yoga", "Meditation", "Deep breathing exercises", "None"] },
  { question: "How would you describe your social interactions lately?", options: ["Active and enjoyable", "Minimal but positive", "Rare and lonely", "Avoiding social interactions"] },
  { question: "How often do you engage in hobbies or activities you enjoy?", options: ["Daily", "Weekly", "Occasionally", "Rarely"] },
  { question: "Do you follow a healthy diet?", options: ["Balanced with fresh foods", "Mostly healthy", "Sometimes healthy", "Unhealthy"] },
  { question: "How would you rate your energy levels throughout the day?", options: ["Energized", "Average", "Tired but manageable", "Constantly drained"] }
];

let currentQuestion = 0;
const answers = Array(questions.length).fill(null);

function getAnswerScore(choice) {
  switch (choice) {
    case "Good":
    case "Daily":
    case "Yes":
    case "Active and enjoyable":
    case "Balanced with fresh foods":
    case "Energized":
      return 10;
    case "Few times a week":
    case "Sometimes":
    case "Mostly healthy":
    case "Average":
    case "A few times a week":
    case "Meditation":
    case "Yoga":
    case "Talking to a friend":
    case "Deep breathing exercises":
    case "Weekly":
      return 7;
    case "Occasionally":
    case "Rarely":
    case "Minimal but positive":
    case "Tired but manageable":
    case "Sometimes healthy":
      return 4;
    default:
      return 2;
  }
}

function loadQuestion() {
  const surveyContainer = document.getElementById("survey-container");
  const current = questions[currentQuestion];

  surveyContainer.innerHTML = `
    <div class="question">${current.question}</div>
    ${current.options
      .map(
        (option) => `
          <div class="option ${answers[currentQuestion] === option ? "selected" : ""}" onclick="selectOption(this, '${option}')">
            ${option}
          </div>`
      )
      .join("")}
  `;
}

function selectOption(element, choice) {
  document.querySelectorAll(".option").forEach((option) => option.classList.remove("selected"));
  element.classList.add("selected");
  answers[currentQuestion] = choice;
}

function nextQuestion() {
  if (answers[currentQuestion] === null) {
    alert("Please select an option before moving to the next question.");
    return;
  }

  if (currentQuestion < questions.length - 1) {
    currentQuestion += 1;
    loadQuestion();
  } else {
    submitSurvey();
  }
}

function prevQuestion() {
  if (currentQuestion > 0) {
    currentQuestion -= 1;
    loadQuestion();
  }
}

function submitSurvey() {
  if (answers.includes(null)) {
    alert("Please answer all questions before submitting.");
    return;
  }

  document.getElementById("survey-container").classList.add("hidden");
  document.getElementById("result-container").classList.remove("hidden");

  const totalScore = answers.reduce((sum, answer) => sum + getAnswerScore(answer), 0);
  const finalScore = Math.min(100, totalScore);

  document.getElementById("score").innerText = finalScore;
  localStorage.setItem("mentalScore", finalScore);

  const previousResults = JSON.parse(localStorage.getItem("surveyResults")) || [];
  previousResults.push({
    score: finalScore,
    date: new Date().toLocaleString()
  });
  localStorage.setItem("surveyResults", JSON.stringify(previousResults));

  renderMentalHealthGraph(finalScore);

  const recommendations = document.getElementById("recommendations");

  if (finalScore > 70) {
    recommendations.innerHTML = `
      <div class="recommendation-card great">
        <h3>You are in a strong place today.</h3>
        <ul>
          <li><b>Movement:</b> <a href="https://www.artofliving.org/in-en/yoga/surya-namaskar" target="_blank" rel="noreferrer">Surya Namaskar</a></li>
          <img src="https://i.imgur.com/3jqcGQu.jpg" alt="Surya Namaskar" class="recommendation-img">
          <li><b>Morning ritual:</b> Start with <a href="https://ayurvedicoils.com/herbal-oils/tulsi-tea" target="_blank" rel="noreferrer">Tulsi tea</a> or warm lemon water.</li>
          <li><b>Sound:</b> Listen to <a href="https://youtu.be/-fZxZ8BMBRU" target="_blank" rel="noreferrer">Raga Bhairavi</a> for a reset.</li>
        </ul>
      </div>`;
  } else if (finalScore > 50) {
    recommendations.innerHTML = `
      <div class="recommendation-card good">
        <h3>You are doing fairly well.</h3>
        <ul>
          <li><b>Breathing:</b> Practice <a href="https://www.yogajournal.com/poses/types/pranayama/nadi-shodhana/" target="_blank" rel="noreferrer">Nadi Shodhana</a>.</li>
          <img src="https://i.imgur.com/Z6rCgTZ.jpg" alt="Nadi Shodhana" class="recommendation-img">
          <li><b>Herbal support:</b> Try <a href="https://healthline.com/nutrition/ashwagandha-benefits" target="_blank" rel="noreferrer">Ashwagandha</a> for calm focus.</li>
          <li><b>Meditation:</b> Use <a href="https://youtu.be/WB2S4MmM4KE" target="_blank" rel="noreferrer">Om chanting</a> as a quiet reset.</li>
        </ul>
      </div>`;
  } else if (finalScore > 30) {
    recommendations.innerHTML = `
      <div class="recommendation-card average">
        <h3>You may need a little more recovery today.</h3>
        <ul>
          <li><b>Sleep support:</b> Explore <a href="https://www.artofliving.org/in-en/ayurveda/shirodhara" target="_blank" rel="noreferrer">Shirodhara</a> for deeper rest.</li>
          <img src="https://i.imgur.com/lP2UgRk.jpg" alt="Shirodhara Therapy" class="recommendation-img">
          <li><b>Food:</b> Add <a href="https://en.wikipedia.org/wiki/Sattvic_diet" target="_blank" rel="noreferrer">sattvic foods</a> such as ghee, milk, and fresh fruit.</li>
          <li><b>Support:</b> Spend time with someone safe and familiar.</li>
        </ul>
      </div>`;
  } else {
    recommendations.innerHTML = `
      <div class="recommendation-card low">
        <h3>Your well-being may need extra attention right now.</h3>
        <ul>
          <li><b>Calming movement:</b> Practice <a href="https://www.yogajournal.com/poses/corpse-pose" target="_blank" rel="noreferrer">Shavasana</a>.</li>
          <img src="https://i.imgur.com/PHqRi6x.jpg" alt="Shavasana" class="recommendation-img">
          <li><b>Herbs:</b> Learn about <a href="https://www.verywellhealth.com/brahmi-benefits-5192695" target="_blank" rel="noreferrer">Brahmi</a> and <a href="https://pharmeasy.in/blog/ayurveda-uses-benefits-and-side-effects-of-guduchi/" target="_blank" rel="noreferrer">Guduchi</a>.</li>
          <li><b>Human support:</b> Reach out to a trusted friend, family member, or professional.</li>
        </ul>
      </div>`;
  }
}

function renderMentalHealthGraph(finalScore) {
  const ctx = document.getElementById("mentalHealthGraph").getContext("2d");
  new Chart(ctx, {
    type: "doughnut",
    data: {
      labels: ["Good", "Average", "Poor"],
      datasets: [
        {
          data: [finalScore, 100 - finalScore, 0],
          backgroundColor: ["#4CAF50", "#FFC107", "#F44336"]
        }
      ]
    },
    options: {
      plugins: {
        legend: { display: true }
      }
    }
  });
}

window.onload = loadQuestion;

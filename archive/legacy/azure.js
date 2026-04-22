async function getAIResponse(userInput) {
  const apiKey = "YOUR_AZURE_OPENAI_API_KEY";
  const endpoint = "https://YOUR_RESOURCE_NAME.openai.azure.com";

  const url = `${endpoint}/openai/deployments/manomitra/chat/completions?api-version=2023-03-15-preview`;

  const headers = {
    "Content-Type": "application/json",
    "api-key": apiKey
  };

  const data = {
    messages: [
      { role: "system", content: "You are an AI mental health assistant for ManoMitra." },
      { role: "user", content: userInput }
    ],
    max_tokens: 150
  };

  try {
    const response = await axios.post(url, data, { headers });
    const reply = response.data.choices[0].message.content;
    displayRobotResponse(reply);
  } catch (error) {
    console.error("Error fetching AI response:", error);
    displayRobotResponse("Sorry, I'm unable to respond right now.");
  }
}

function displayRobotResponse(responseText) {
  const robotResponseElement = document.getElementById("robot-response");
  robotResponseElement.innerText = responseText;
}

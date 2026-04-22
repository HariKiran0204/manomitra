const responseRules = [
  {
    match: ["anxious", "panic", "overwhelmed", "stress"],
    reply:
      "That sounds heavy. Try a short reset: inhale for 4, hold for 4, exhale for 6, and name one thing that feels manageable in the next 10 minutes."
  },
  {
    match: ["sad", "lonely", "down", "cry"],
    reply:
      "I am sorry this feels hard right now. A gentle next step could be texting someone safe, drinking water, and giving yourself permission to keep today simple."
  },
  {
    match: ["tired", "burnout", "sleep", "exhausted"],
    reply:
      "It may be a rest signal, not a failure signal. If you can, reduce one obligation, dim your screens early, and choose one calming activity before bed."
  },
  {
    match: ["angry", "frustrated", "irritated"],
    reply:
      "Frustration usually needs space before it needs solutions. Step away briefly, loosen your shoulders, and write the exact trigger in one sentence."
  },
  {
    match: ["happy", "good", "better", "great"],
    reply:
      "That is good to hear. It can help to lock in the momentum by noticing what supported you today so you can repeat it later."
  }
];

function buildReply(message) {
  const normalized = message.toLowerCase();
  const match = responseRules.find((rule) =>
    rule.match.some((term) => normalized.includes(term))
  );

  if (match) {
    return match.reply;
  }

  return "Thank you for sharing that. A useful next step might be to pause, name the feeling as clearly as you can, and choose one kind action for yourself in the next hour.";
}

function appendMessage(text, className) {
  const chatbox = document.getElementById("chatbox");
  const bubble = document.createElement("div");
  bubble.className = className;
  bubble.textContent = text;
  chatbox.appendChild(bubble);
  chatbox.scrollTop = chatbox.scrollHeight;
}

function handleSendMessage() {
  const input = document.getElementById("user-input");
  const value = input.value.trim();

  if (!value) {
    return;
  }

  appendMessage(value, "user-message");
  input.value = "";

  window.setTimeout(() => {
    appendMessage(buildReply(value), "bot-message");
  }, 350);
}

document.addEventListener("DOMContentLoaded", () => {
  const button = document.getElementById("send-button");
  const input = document.getElementById("user-input");

  button.addEventListener("click", handleSendMessage);
  input.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
      handleSendMessage();
    }
  });
});

let chatBox = document.getElementById("chat");
let input = document.getElementById("prompt");
let button = document.getElementById("btn");

// 👇 apni API key yahan lagani hai
let Api_url = "https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=pinki";

async function sendMessage() {
  let userMessage = input.value.trim();
  if (!userMessage) return;

  // Show user message
  let userDiv = document.createElement("div");
  userDiv.className = "user";
  userDiv.innerText = userMessage;
  chatBox.appendChild(userDiv);

  input.value = "";

  // Loading text
  let botDiv = document.createElement("div");
  botDiv.className = "bot";
  botDiv.innerText = "Thinking...";
  chatBox.appendChild(botDiv);

  // API call
  try {
    let res = await fetch(Api_url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contents: [{ parts: [{ text: userMessage }] }]
      })
    });

    let data = await res.json();
    console.log("API Response:", data);

    let reply = data?.candidates?.[0]?.content?.parts?.[0]?.text || "⚠️ No response";
    botDiv.innerText = reply;
  } catch (err) {
    botDiv.innerText = "❌ Error: " + err.message;
  }

  chatBox.scrollTop = chatBox.scrollHeight;
}

button.addEventListener("click", sendMessage);

// enter key press
input.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    sendMessage();
  }
});

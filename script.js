// Button to change background color
const colorButton = document.getElementById("colorButton");
const box = document.querySelector(".interactive-box");

colorButton.addEventListener("click", () => {
    const colors = ["#ffccbc", "#ffe082", "#c5e1a5", "#b39ddb", "#80deea"];
    const randomColor = colors[Math.floor(Math.random() * colors.length)];
    box.style.backgroundColor = randomColor;
});

// Display user message
const showMessageButton = document.getElementById("showMessageButton");
const messageInput = document.getElementById("messageInput");
const displayMessage = document.getElementById("displayMessage");

showMessageButton.addEventListener("click", () => {
    const text = messageInput.value.trim();

    if (text === "") {
        displayMessage.textContent = "Please enter a message first!";
        displayMessage.style.color = "red";
    } else {
        displayMessage.textContent = text;
        displayMessage.style.color = "green";
    }
});

let messages = [
    "Are you sure?",
    "Think again 😢",
    "Pleaseee 🥺",
    "Don’t break my heart 💔",
    "Last chance 😭"
];

let messageIndex = 0;

function handleNoClick() {
    const message = document.getElementById("message");
    const yesButton = document.getElementById("yes-btn");
    const noButton = document.getElementById("no-btn");
    const card = document.querySelector(".card");

    // Change message
    message.textContent = messages[messageIndex];
    messageIndex = (messageIndex + 1) % messages.length;

    // Increase YES size
    let currentSize = parseFloat(
        window.getComputedStyle(yesButton).fontSize
    );
    yesButton.style.fontSize = (currentSize + 5) + "px";

    // Move NO button inside card
    const maxX = card.clientWidth - noButton.offsetWidth;
    const maxY = card.clientHeight - noButton.offsetHeight;

    const x = Math.random() * maxX;
    const y = Math.random() * maxY;

    noButton.style.left = x + "px";
    noButton.style.top = y + "px";
}

function handleYesClick() {
    document.body.innerHTML = `
        <div style="text-align:center; margin-top:100px;">
            <h1>💖 YAYYY 💖</h1>
            <p>You’re my Valentine now 😌</p>
            <p>Best decision ever ❤️</p>
        </div>
    `;
}

// Floating hearts generator
function createHeart() {
    const heart = document.createElement("div");
    heart.classList.add("heart");
    heart.innerHTML = "❤️";
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.fontSize = (Math.random() * 20 + 15) + "px";

    document.body.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 4000);
}

setInterval(createHeart, 600);
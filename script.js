// TYPING EFFECT
const text = "Youm-e-Paidaish ki pur-khuloos mubarak, Jahan-e-aara";
let i = 0;

function typing() {
    if (i < text.length) {
        document.querySelector(".typing").innerHTML += text.charAt(i);
        i++;
        setTimeout(typing, 100);
    }
}
typing();

// HEART BURST
function createHeart(e) {
    const heart = document.createElement("div");
    heart.classList.add("heart");
    heart.innerHTML = "🤍";

    heart.style.left = e.clientX + "px";
    heart.style.top = e.clientY + "px";

    document.body.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 1000);
}

// AUTO PLAY FIX (browser restriction workaround)
window.onload = () => {
    const music = document.getElementById("music");
    document.body.addEventListener("click", () => {
        music.play();
    });
};

const starsContainer = document.querySelector(".stars");

for (let i = 0; i < 150; i++) {
    const star = document.createElement("div");
    star.classList.add("star");

    // RANDOM POSITION
    star.style.top = Math.random() * 100 + "vh";
    star.style.left = Math.random() * 100 + "vw";

    // RANDOM SIZE
    const size = Math.random() * 3;
    star.style.width = size + "px";
    star.style.height = size + "px";

    // RANDOM ANIMATION TIME
    star.style.animationDuration = (Math.random() * 3 + 2) + "s";
    star.style.animationDelay = Math.random() * 5 + "s";

    starsContainer.appendChild(star);
}
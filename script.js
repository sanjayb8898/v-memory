const images = [
  "images/photo1.jpeg","images/photo1.jpeg",
  "images/photo2.jpeg","images/photo2.jpeg",
  "images/photo3.jpeg","images/photo3.jpeg",
  "images/photo4.jpeg","images/photo4.jpeg",
  "images/photo5.jpeg","images/photo5.jpeg",
  "images/photo6.jpeg","images/photo6.jpeg"
];

// Shuffle cards
images.sort(() => 0.5 - Math.random());

const game = document.getElementById("game");
const message = document.getElementById("message");

let firstCard = null;
let lock = false;
let matches = 0;

images.forEach(src => {
  const card = document.createElement("div");
  card.className = "card";

  const img = document.createElement("img");
  img.src = src;

  card.appendChild(img);
  game.appendChild(card);

  card.addEventListener("click", () => {
    if (lock || card.classList.contains("flipped")) return;

    card.classList.add("flipped");

    if (!firstCard) {
      firstCard = card;
    } else {
      lock = true;

      if (firstCard.innerHTML === card.innerHTML) {
        matches++;
        firstCard = null;
        lock = false;

        if (matches === images.length / 2) {
          message.style.display = "block";
        }
      } else {
        setTimeout(() => {
          firstCard.classList.remove("flipped");
          card.classList.remove("flipped");
          firstCard = null;
          lock = false;
        }, 900);
      }
    }
  });
});

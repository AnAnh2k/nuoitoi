function createMoney() {
  const container = document.getElementById("money-container");
  const items = ["💵", "🧧", "🍜", "☕", "✨", "💎"];

  const piece = document.createElement("div");
  piece.classList.add("money-piece");
  piece.innerText = items[Math.floor(Math.random() * items.length)];

  piece.style.left = Math.random() * 100 + "vw";
  piece.style.animationDuration = Math.random() * 2 + 3 + "s"; // Rơi trong 3-5s
  piece.style.fontSize = Math.random() * 20 + 20 + "px";
  piece.style.opacity = Math.random();

  container.appendChild(piece);

  setTimeout(() => {
    piece.remove();
  }, 5000);
}

// Khi nhấn nút Magic
function celebrate() {
  // Tạo 40 biểu tượng rơi cùng lúc
  for (let i = 0; i < 40; i++) {
    setTimeout(createMoney, i * 100);
  }
}

// Hiệu ứng rơi lác đác khi mới vào trang
setInterval(createMoney, 1000);

// Hiệu ứng Tilt (nghiêng thẻ) khi di chuyển chuột
const cards = document.querySelectorAll(".glass-card");
cards.forEach((card) => {
  card.addEventListener("mousemove", (e) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const xRotation = ((y - rect.height / 2) / rect.height) * 10;
    const yRotation = ((x - rect.width / 2) / rect.width) * 10;

    card.style.transform = `perspective(1000px) rotateX(${-xRotation}deg) rotateY(${yRotation}deg)`;
  });

  card.addEventListener("mouseleave", () => {
    card.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg)`;
  });
});

const words = ["Python Developer", "Cybersecurity Enthusiast", "Backend Engineer", "Secure Software Builder"];
const typingText = document.getElementById("typingText");
let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeLoop() {
  if (!typingText) return;
  const currentWord = words[wordIndex];
  typingText.textContent = currentWord.slice(0, charIndex);

  if (!isDeleting && charIndex < currentWord.length) {
    charIndex += 1;
  } else if (isDeleting && charIndex > 0) {
    charIndex -= 1;
  } else {
    isDeleting = !isDeleting;
    if (!isDeleting) {
      wordIndex = (wordIndex + 1) % words.length;
    }
  }

  const speed = isDeleting ? 70 : 110;
  setTimeout(typeLoop, speed);
}

typeLoop();

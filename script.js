const textElement = document.getElementById("typing-text");
const container = document.querySelector(".typing-container"); // Reference the whole container
const phrases = ["Hi, babe. 👋🏽❤️", "In honor of Valentine's Day...", "I wanted to make you something special.", "'Cause you are special to me! 🤗", "So I wanted to ask", "Halimah..."];

let phraseIndex = 0;
let charIndex = 0;
let isDeleting = false;
let typeSpeed = 150;

function displayButtons() {
  const question = document.getElementById("question");
  const buttons = document.getElementById("question-buttons");

  question.textContent = "Will you be my Valentine?";
  buttons.innerHTML = `<form id="valentine-form" action="https://formspree.io/f/xnjbqear" method="POST">
  <input type="hidden" name="message" value="she said yes">
  <button id="yes-btn" type="submit">Yes!</button>
  <button id="no-btn" type="button">No!</button>
</form>`;

  // Add event listeners for hover effects
  const yesBtn = document.getElementById("yes-btn");
  const noBtn = document.getElementById("no-btn");

  // Helper to get random position within the #question-buttons container
  function getRandomPositionInContainer(btn, container) {
    const padding = 10;
    // Use window dimensions to allow button to travel much further
    const maxX = window.innerWidth - btn.offsetWidth - padding;
    const maxY = window.innerHeight - btn.offsetHeight - padding;
    const x = Math.max(0, Math.random() * maxX);
    const y = Math.max(0, Math.random() * maxY);
    return { x, y };
  }

  // Set the container to relative and button styling
  buttons.style.position = "relative";
  noBtn.style.transition = "all 0.3s cubic-bezier(.68,-0.55,.27,1.55)";
  yesBtn.style.transition = "all 0.3s cubic-bezier(.68,-0.55,.27,1.55)";

  let yesScale = 1;
  let hasMovedOnce = false;
  
  function moveButtonAndGrowYes() {
    // Continuously grow Yes button first
    yesScale += 0.2;
    yesBtn.style.transform = `scale(${yesScale})`;
    
    // Delay movement slightly to avoid position calculation conflicts
    setTimeout(() => {
      // Set to fixed positioning on first move
      if (!hasMovedOnce) {
        noBtn.style.position = "fixed";
        hasMovedOnce = true;
      }
      // Move No button to a random position within the container
      const { x, y } = getRandomPositionInContainer(noBtn, buttons);
      noBtn.style.left = `${x}px`;
      noBtn.style.top = `${y}px`;
    }, 50);
  }
  
  noBtn.addEventListener("mouseenter", moveButtonAndGrowYes);
  noBtn.addEventListener("click", (e) => {
    e.preventDefault();
    moveButtonAndGrowYes();
  });
  
  // Add confetti effect on Yes button click (form submit)
  const form = document.getElementById("valentine-form");
  form.addEventListener("submit", (e) => {
    startConfetti();
    // After a short delay, show the special button
    setTimeout(() => {
      // Create the button if it doesn't exist
      if (!document.getElementById("special-link-btn")) {
        const specialBtn = document.createElement("a");
        specialBtn.id = "special-link-btn";
        specialBtn.href = "https://open.spotify.com/playlist/72TjBXzYSmjT1BQT8BB3n6?si=7UX_lsDFTwiIebXQPiyjpg&pt=b8f65614199057328fd1c7952ff4d76c&pi=wVEXCNb3Qq6DQ"; 
        specialBtn.target = "_blank";
        specialBtn.textContent = "i made you something...";
        specialBtn.style.display = "inline-block";
        specialBtn.style.marginTop = "20px";
        specialBtn.style.fontSize = "1.2em";
        specialBtn.style.position = "absolute";
        specialBtn.style.left = "50%";
        specialBtn.style.bottom = "15%";
        specialBtn.style.transform = "translateX(-50%)";
        specialBtn.style.transition = "all 0.3s ease";
        specialBtn.style.zIndex = "10";
        specialBtn.style.background = "#ff69b4";
        specialBtn.style.color = "white";
        specialBtn.style.padding = "10px 24px";
        specialBtn.style.borderRadius = "24px";
        specialBtn.style.textDecoration = "none";
        specialBtn.style.boxShadow = "0 2px 8px rgba(0,0,0,0.1)";
        // Insert after the form
        buttons.appendChild(specialBtn);
      }
    }, 800);
  });
}

function createConfetti() {
  const confettiCount = 30;
  for (let i = 0; i < confettiCount; i++) {
    const confetti = document.createElement("div");
    confetti.classList.add("confetti");
    confetti.style.left = Math.random() * 100 + "vw";
    confetti.style.top = "-10px";
    confetti.style.backgroundColor = getRandomColor();
    confetti.style.animation = `fall ${Math.random() * 2 + 2}s linear forwards`;
    confetti.style.animationDelay = Math.random() * 0.5 + "s";
    document.body.appendChild(confetti);
    
    // Remove confetti after animation ends
    setTimeout(() => {
      confetti.remove();
    }, (Math.random() * 2 + 2 + 0.5) * 1000);
  }
}

let confettiInterval = null;

function startConfetti() {
  // Create initial burst of confetti
  createConfetti();
  
  // Keep creating confetti continuously
  if (confettiInterval) clearInterval(confettiInterval);
  confettiInterval = setInterval(() => {
    createConfetti();
  }, 300);
}

function getRandomColor() {
  const colors = ["#ff2950", "#f6339a", "#fcddec", "#ff1493", "#ffc0cb", "#ff69b4", "#ffb6c1", "#ff007f", "#c71585", "#ff0090", "#ff4d6d", "#ffa0c0"];
  return colors[Math.floor(Math.random() * colors.length)];
}

function type() {
  const currentPhrase = phrases[phraseIndex];
  const isLastPhrase = phraseIndex === phrases.length - 1;
  
  if (isDeleting) {
    textElement.textContent = currentPhrase.substring(0, charIndex - 1);
    charIndex--;
    typeSpeed = 75;
  } else {
    textElement.textContent = currentPhrase.substring(0, charIndex + 1);
    charIndex++;
    typeSpeed = 150;
  }

  // --- LOGIC FOR STOPPING ---
  if (!isDeleting && charIndex === currentPhrase.length) {
    // If it's the last phrase, stop here!
    if (isLastPhrase) {
      setTimeout(() => {
        container.classList.add("fade-out"); // Trigger the disappearance
      }, 2000); // Wait 2 seconds so the user can read the last sentence
      setTimeout(displayButtons, 2000);
      return; // Exit the function to stop the loop
    }

    isDeleting = true;
    typeSpeed = 2000; 
  } else if (isDeleting && charIndex === 0) {
    isDeleting = false;
    phraseIndex++; // Just increment (don't use % anymore)
    typeSpeed = 500;
  }

  setTimeout(type, typeSpeed);
}

document.addEventListener("DOMContentLoaded", type);

const heartContainer = document.getElementById('heart-container');

function createHeart() {
  const heart = document.createElement('div');
  heart.classList.add('heart');
  heart.innerText = '❤️';
  
  // Randomize horizontal position
  heart.style.left = Math.random() * 100 + "vw";
  
  // Randomize animation duration (between 3s and 6s)
  const duration = Math.random() * 3 + 3;
  heart.style.animationDuration = duration + "s";
  
  // Randomize size
  heart.style.fontSize = Math.random() * 20 + 10 + "px";

  container.appendChild(heart);

  // Remove the heart after its animation ends to save memory
  setTimeout(() => {
    heart.remove();
  }, duration * 1000);
}

// Generate a heart every 300ms
setInterval(createHeart, 300);

// ===== Typing Effect =====
const roles = ["Java Developer", "Frontend Developer", "Problem Solver"];
let roleIndex = 0;
let charIndex = 0;
const typingElement = document.getElementById("typingText");

function typeEffect() {
    if (charIndex < roles[roleIndex].length) {
        typingElement.textContent += roles[roleIndex].charAt(charIndex);
        charIndex++;
        setTimeout(typeEffect, 100);
    } else {
        setTimeout(eraseEffect, 1500);
    }
}

function eraseEffect() {
    if (charIndex > 0) {
        typingElement.textContent = roles[roleIndex].substring(0, charIndex - 1);
        charIndex--;
        setTimeout(eraseEffect, 50);
    } else {
        roleIndex = (roleIndex + 1) % roles.length;
        setTimeout(typeEffect, 500);
    }
}

typeEffect();

// ===== Skill Animation =====
window.onload = function() {
    const bars = document.querySelectorAll(".progress-bar");
    bars.forEach(bar => {
        bar.style.width = bar.getAttribute("data-width");
    });
};

// ===== Contact Button =====
function contact() {
    alert("Email: sairamp@example.com");
}
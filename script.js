// ── 1. TYPING EFFECT ──────────────────────────────────────────
const name  = "Vikash Kumar Sharma";
const title = "BCA Student  |  Aspiring Software Developer";

let i = 0, j = 0;
let nameDiv  = document.getElementById("typed-name");
let titleDiv = document.getElementById("typed-title");

// First type the name, then the title
function typeName() {
  if (i < name.length) {
    nameDiv.textContent += name[i];
    i++;
    setTimeout(typeName, 80);
  } else {
    // Name done, start typing title after a short pause
    setTimeout(typeTitle, 400);
  }
}

function typeTitle() {
  if (j < title.length) {
    titleDiv.textContent += title[j];
    j++;
    setTimeout(typeTitle, 50);
  }
}

// Start typing when page loads
window.onload = function() {
  typeName();
};


// ── 2. DARK / LIGHT MODE TOGGLE ───────────────────────────────
function toggleTheme() {
  document.body.classList.toggle("light");
}


// ── 3. CONTACT FORM SUBMIT ────────────────────────────────────
function submitForm(event) {
  event.preventDefault(); // stops page from reloading
  alert("Thanks for your message! I'll get back to you soon. 😊");
  event.target.reset();   // clears the form
}
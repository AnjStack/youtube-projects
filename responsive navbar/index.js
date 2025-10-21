// Select elements
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
  // If menu is open → close with animation
  if (navLinks.classList.contains("active")) {
    navLinks.classList.remove("active");
    navLinks.classList.add("closing");
    menuToggle.classList.remove("active");

    // Wait for closing animation to finish
    setTimeout(() => {
      navLinks.classList.remove("closing");
    }, 600);
  } else {
    // Open with animation
    navLinks.classList.add("active");
    menuToggle.classList.add("active");
  }
});

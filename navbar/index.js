const menuBtn = document.getElementById("menuBtn");
const navLinks = document.querySelector(".nav-links");

menuBtn.addEventListener("click",()=>{
  navLinks.classList.toggle("active");

  //Change icon between hamburger and cross
  if(navLinks.classList.contains("active")) {
    menuBtn.innerHTML = "&#10006";
  }else{
    menuBtn.innerHTML ="&#9776";
  }
})
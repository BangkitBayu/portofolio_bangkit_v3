const cvBtn = document.getElementById("cvBtn");
const ctaBtn = document.getElementById("ctaBtn");
const yearNow = document.getElementById("yearNow");
const header = document.getElementById("header");
const openNav = document.getElementById("openNav");
const hamNav = document.getElementById("ham-nav");
const textsReveal = document.querySelectorAll("#text-section .scroll-reveal h2");

console.log(textsReveal);

openNav.addEventListener("change", () => {
  hamNav.classList.toggle("active");
});

cvBtn.addEventListener("click", () => {
  window.location.href = "./img/cv.jpg";
});

ctaBtn.addEventListener("click", () => {
  window.location.href = "#contact-section";
});

yearNow.textContent = new Date().getFullYear();

window.addEventListener("scroll", () => {
  let scrollVertical = window.scrollY;
  // console.log(scrollVertical);

  if (scrollVertical > 100) {
    header.style.backgroundColor = "#2d2d2dde";
  } else {
    header.style.backgroundColor = "";
  }
});

console.log("Observer here");

const observerOptions = {
  root: null,
  rootMargin: "0px",
  threshold: 1,
};

const observer = new IntersectionObserver((entries, observer) => {
  entries.forEach(entry => {
    if(entry.isIntersecting) {
      entry.target.classList.add("visible")
    }
    else {
      entry.target.classList.remove("visible")
    }
  })
},
observerOptions);

textsReveal.forEach(text => {
  observer.observe(text)
})
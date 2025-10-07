const cvBtn = document.getElementById("cvBtn");
const ctaBtn = document.getElementById("ctaBtn");
const yearNow = document.getElementById("yearNow");
const header = document.getElementById("header");

cvBtn.addEventListener("click", () => {
  window.location.href = "./img/cv.jpg";
});

ctaBtn.addEventListener("click", () => {
  window.location.href = "#contact-section";
});

yearNow.textContent = new Date().getFullYear();

window.addEventListener("scroll", () => {
  let scrollVertical = window.scrollY;
  console.log(scrollVertical);

  if (scrollVertical > 100) {
    header.style.backgroundColor = "#2d2d2dde";
  } else {
    header.style.backgroundColor = "";
  }
});

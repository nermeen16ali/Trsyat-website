document.addEventListener("DOMContentLoaded", () => {
  const favoriteButtons = document.querySelectorAll(".tender-actions > button");

  favoriteButtons.forEach((btn) => {
    btn.addEventListener("click", function () {
      const svg = this.querySelector("svg path");
      const isActive = this.classList.toggle("active");

      if (isActive) {
        // Heart filled (active state)
        svg.setAttribute("fill", "#ef4444");
        svg.setAttribute("stroke", "#ef4444");
      } else {
        // Heart outline (default state)
        svg.setAttribute("fill", "none");
        svg.setAttribute("stroke", "#292D32");
      }
    });
  });
  document.addEventListener("scroll", () => {
    const navbar = document.querySelector(".navbar");
    if (window.scrollY > 64) {
      navbar.style.padding = "12px 12px 10px";
    } else {
      navbar.style.padding = "24px 12px 10px";
    }
  });
  
  
});

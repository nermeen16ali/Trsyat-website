document.addEventListener("DOMContentLoaded", () => {
  document.addEventListener("scroll", () => {
    const navbar = document.querySelector(".navbar");
    const isMobile = window.innerWidth <= 768;

    if (window.scrollY > 64) {
      navbar.style.padding = "12px 12px 10px";
      navbar.style.background = "rgba(255, 255, 255, 0.91)";
      navbar.style.boxShadow = "0px 21px 19px 0px #5e6d8c08";
      navbar.style.backdropFilter = "blur(15px)";
      navbar.style.webkitBackdropFilter = "blur(15px)";
    } else {
      const topPadding = isMobile ? "24px" : "48px";
      navbar.style.padding = `${topPadding} 12px 10px`;
      navbar.style.background = "white";
      navbar.style.boxShadow = "none";
      navbar.style.backdropFilter = "none";
      navbar.style.webkitBackdropFilter = "none";
    }
  });
  document.addEventListener("scroll", function () {
    const backToTopButton = document.querySelector(".back_to_top");
    const scrollPosition = window.scrollY;
    const viewportHeight = window.innerHeight;

    if (scrollPosition > viewportHeight) {
      backToTopButton.classList.add("show");
    } else {
      backToTopButton.classList.remove("show");
    }
  });
  document.querySelector(".back_to_top").addEventListener("click", function () {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  });
});

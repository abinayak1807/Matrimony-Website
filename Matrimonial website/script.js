function toggleExplore() {
  const panel = document.getElementById("exploreOverlay");
  if (panel.classList.contains("show")) {
    panel.classList.remove("show");
  } else {
    panel.classList.add("show");
  }
}
// FAQ Dropdown toggle
const faqBtn = document.getElementById("faqBtn");
const faqDropdown = document.getElementById("faqDropdown");
const closeFaq = document.getElementById("closeFaq");

faqBtn.addEventListener("click", function(e) {
  e.preventDefault();
  faqDropdown.style.display = (faqDropdown.style.display === "block") ? "none" : "block";
});

closeFaq.onclick = () => {
  faqDropdown.style.display = "none";
};

// Accordion
const heads = document.querySelectorAll(".accordion-header");

heads.forEach(header => {
  header.addEventListener("click", () => {
    const body = header.nextElementSibling;
    const icon = header.querySelector(".icon");
    if (body.style.display === "block") {
      body.style.display = "none";
      icon.textContent = "+";
    } else {
      body.style.display = "block";
      icon.textContent = "-";
    }
  });
});
//contanct form
const contactBtn = document.getElementById("contactBtn");
const contactDropdown = document.getElementById("contactDropdown");

contactBtn.addEventListener("click", function(e) {
  e.preventDefault();
  contactDropdown.style.display =
    (contactDropdown.style.display === "block") ? "none" : "block";
});


 const slider = document.getElementById('marriedSlider');
    let isDown = false, startX, scrollLeft;

    // Mouse drag
    slider.addEventListener('mousedown', (e) => {
      isDown = true;
      startX = e.pageX - slider.offsetLeft;
      scrollLeft = slider.scrollLeft;
    });
    slider.addEventListener('mouseleave', () => { isDown = false; });
    slider.addEventListener('mouseup', () => { isDown = false; });
    slider.addEventListener('mousemove', (e) => {
      if (!isDown) return;
      e.preventDefault();
      const x = e.pageX - slider.offsetLeft;
      const walk = (x - startX) * 1.3;
      slider.scrollLeft = scrollLeft - walk;
     });

    // Touch drag
    slider.addEventListener('touchstart', (e) => {
      isDown = true;
      startX = e.touches[0].pageX - slider.offsetLeft;
      scrollLeft = slider.scrollLeft;
    });
    slider.addEventListener('touchend', () => { isDown = false; });
    slider.addEventListener('touchmove', (e) => {
      if (!isDown) return;
      const x = e.touches[0].pageX - slider.offsetLeft;
      const walk = (x - startX) * 1.5;
      slider.scrollLeft = scrollLeft - walk;
    });

// CONTACT FORM HANDLING
document.getElementById("contactForm")?.addEventListener("submit", function(e) {
    e.preventDefault();

    // Show success message
    document.getElementById("successMsg").style.display = "block";

    // Clear form
    this.reset();
});


// SCROLL ANIMATION (CUSTOM)
window.addEventListener("scroll", () => {
    document.querySelectorAll(".section").forEach(sec => {
        let position = sec.getBoundingClientRect().top;
        if (position < window.innerHeight - 100) {
            sec.style.opacity = 1;
            sec.style.transform = "translateY(0)";
        }
    });
});


// NAVBAR COLOR CHANGE ON SCROLL
window.addEventListener("scroll", () => {
    let nav = document.querySelector(".navbar");
    if (window.scrollY > 50) {
        nav.style.background = "#3e2723";
    } else {
        nav.style.background = "rgba(62,39,35,0.85)";
    }
});
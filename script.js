window.addEventListener("scroll", function() {
    document.querySelectorAll(".section").forEach(sec => {
        if (sec.getBoundingClientRect().top < window.innerHeight) {
            sec.style.opacity = 1;
        }
    });
});
const menuToggle = document.getElementById("menuToggle");
const nav = document.getElementById("nav");

// Mobile navigation
menuToggle.addEventListener("click",() => {
    const isOpen = nav.classList.toggle("active");
    
    menuToggle.setAttribute("aria-expanded", isOpen);
    menuToggle.textContent = isOpen ? "✖" : "≡";
});

// Close navigation after selecting a link
    document.querySelectorAll(".nav a").forEach(link =>{
        link.addEventListener("click",() => {
            nav.classList.remove("active");
            menuToggle.setAttribute("aria-expanded", "false");
            menuToggle.textContent = "≡";
        });
    });

    // Automatically update copyright year
    document.getElementById("year").textContent =
    new Date().getFullYear();
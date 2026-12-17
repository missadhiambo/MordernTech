//mobile navigation
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
menuToggle.addEventListener("click", function(){
    navLinks.classList.toggle("show");
    const isOpen = navLinks.classList.contains("show");
    menuToggle.setAttribute("aria-expanded", isOpen);
    menuToggle.setAttribute("aria-label",
        isOpen ? "Close navigation" : "Open navigation");
    menuToggle.textContent = isOpen ? "X" : "🏠";
});
//close menu after clicking a link
document.querySelectorAll(".nav-links a").forEach(function(link){
    link.addEventListener("click", function(){
        navLinks.classList.remove("show");
        menuToggle.setAttribute("aria-expanded","false");
        menuToggle.setAttribute("aria-label", "Open navigation");
        menuToggle.textContent = "🏠";
    });
});
//dark and light mode
const themeToggle = document.getElementById("themeToggle");
themeToggle.addEventListener("click", function(){
    document.body.classList.toggle("dark");
    if (document.body.classList.contains("dark")){
        themeToggle.textContent = "☀️";
        themeToggle.setAttribute("aria-label", "Switch to light mode");
    } else {
        themeToggle.textContent = "🌛";
        themeToggle.setAttribute("aria-label", "Switch to dark mode");
    }
});
//project filtering
const filterButtons = document.querySelectorAll(".filter-btn");
const projectCards = document.querySelectorAll(".project-card");
filterButtons.forEach(function(button){
    button.addEventListener("click", function(){
        const selectedFilter = button.dataset.filter;
        filterButtons.forEach(function(btn){
            btn.classList.remove("active");
        });
        button.classList.add("active");
        projectCards.forEach(function(card){
            const category = card.dataset.category;
            if (selectedFilter === "all" ||
                selectedFilter === category){
                    card.classList.remove("hide");
                } else {
                    card.classList.add("hide");
                }
        });
    });
});
//contact form
const contactForm = document.getElementById("contactForm");
const formMessage = document.getElementById("formMessage");
contactForm.addEventListener("submit", function(event){
    event.preventDefault();
    const name = document.getElementById("name").value.trim();
    if (name.length < 2){
        formMessage.textContent = "Please enter a valid name.";
        return;
    }
    formMessage.textContent = "Thank you, " + name + "! Your message has been received.";
    contactForm.reset();
});
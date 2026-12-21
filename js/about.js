const questions = document.querySelectorAll(".faq-question");

questions.forEach(function(question) {
    const answer = question.nextElementSibling;

    answer.hidden = true;
    question.setAttribute("aria-expanded", "false");

    question.addEventListener("click", function() {
        answer.hidden = !answer.hidden;
        question.setAttribute("aria-expanded", String(!answer.hidden));
    });
});
const backToTop = document.getElementById("back-to-top");

window.addEventListener("scroll", function() {
    if (window.scrollY > 300) {
        backToTop.style.display = "block";
    } else {
        backToTop.style.display = "none";
    }
});
backToTop.addEventListener("click", function() {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});
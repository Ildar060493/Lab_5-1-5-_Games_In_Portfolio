// Скролл к контактам при клике на кнопку в Hero
document.querySelector("#home button").addEventListener("click", function () {
    document.getElementById("contacts").scrollIntoView({ behavior: "smooth" });
});

// Анимация ролей в Hero-секции
const roles = ["Frontend разработчик", "UI дизайнер", "Студент"];
let roleIndex = 0;
const roleElement = document.querySelector(".roles");

function showRole() {
    roleElement.textContent = roles[roleIndex];
    roleIndex = (roleIndex + 1) % roles.length;
}

// Запуск анимации ролей каждые 2 секунды
setInterval(showRole, 2000);

// Подсветка активной ссылки навигации при скролле
const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll("nav a");

window.addEventListener("scroll", () => {
    let current = "";
    sections.forEach(section => {
        const sectionTop = section.offsetTop - 150;
        if (pageYOffset >= sectionTop) {
            current = section.getAttribute("id");
        }
    });

    navLinks.forEach(link => {
        link.classList.remove("active");
        if (link.getAttribute("href") === "#" + current) {
            link.classList.add("active");
        }
    });
});


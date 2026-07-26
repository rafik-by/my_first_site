"use strict";
const themeButton = document.getElementById('theme-btn');
const clickCountButton = document.getElementById('click-count');
let count = 0;
if (themeButton && clickCountButton) {
    themeButton.addEventListener('click', () => {
        count++;
        clickCountButton.textContent = count.toString();
        document.body.classList.toggle('dark-theme');
        if (document.body.classList.contains('dark-theme')) {
            themeButton.textContent = "Сделать светлым";
        }
        else {
            themeButton.textContent = "Сделать черным";
        }
    });
}
else {
    console.error("Не удалось найти интерактивные элементы.");
}

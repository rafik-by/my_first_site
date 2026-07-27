const themeButton = document.getElementById('theme-btn') as HTMLButtonElement | null;
const clickCountButton = document.getElementById('click-count') as HTMLSpanElement | null;

let count = 0;

if(themeButton && clickCountButton)
{
    themeButton.addEventListener('click' , ()=> {

        count++;
        clickCountButton.textContent = count.toString();

        document.body.classList.toggle('dark-theme')

        if(document.body.classList.contains('dark-theme'))
        {
            themeButton.textContent = "Сделать светлым";
        }
        else
        {
            themeButton.textContent = "Сделать черным"
        }
});

} else {console.error("Не удалось найти интерактивные элементы.");}

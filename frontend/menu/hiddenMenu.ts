const menuButton = document.getElementById('menu-trigger-button') as HTMLButtonElement | null;
const listMenu = document.getElementById('menu-container') as HTMLDivElement | null;

if (menuButton && listMenu)
{
    menuButton.addEventListener('click', (event) => {

        event.stopPropagation();

        listMenu.classList.toggle('menu-container-hide');
        listMenu.classList.toggle('menu-container-visible');
    });

    document.addEventListener('click', () => {
        if (listMenu.classList.contains('menu-container-visible')) {
            listMenu.classList.remove('menu-container-visible');
            listMenu.classList.add('menu-container-hide');
        }
    });

}
interface NewsItem {
    id: number;
    title: string;
    date: string;
    content: string;
}

const NewsData: NewsItem[] = [
    {
        id: 1,
        title: "Запуск моего первого сайта со стеком html+css+ts ",
        date: "26.07.2026",
        content:"Сегодня успешно запущен этот сайт я очень рад)",
    },
    {
        id: 2,
        title: "Now i release a first patch 1.0.1",
        date:"27.07.2026",
        content:"I repair any moments and update design and styles on any moments."
    },
    {
        id: 3,
        title:"patch 1.0.2",
        date:"30.07.2026",
        content:"add a normal line and create a future button to travel on register",

    },
    {
        id: 4,
        title:"patch 1.0.3",
        date:"31.07.2026",
        content:"add a special menu, in a future i create a different " +
            "pages for special functions of my site and project ",
    },

];

function readerNews(): void{
    const container = document.getElementById("news-section");

    if(!container) return;

    container.innerHTML = '';
    NewsData.forEach((news: NewsItem) => {
        const card = document.createElement('div');
        card.classList.add('news-card');

        card.innerHTML = `
            <div class = "news-date">${news.date}</div>
            <h3>${news.title}</h3>
            <p>${news.content}</p>        
    `;
        container.appendChild(card);
    })
}

readerNews();
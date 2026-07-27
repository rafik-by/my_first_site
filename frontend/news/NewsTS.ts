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
    }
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
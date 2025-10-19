export const siteConfig = {
    title: "Красивое портфолио (в будущем)",
    description: "Портфолио z1mo0x | Junior Frontend Developer",
    navItems: [
        {
            link: '/',
            label: 'Рецепты'
        },
        {
            link: '/ingredients',
            label: 'Ингредиенты'
        },
        {
            link: '/about',
            label: 'О нас'
        },
    ],
    pagesContent: {
        "/": {
            content: "Здесь будут рецепты...",
        },
        "/ingredients": {
            content: "Традиционные ингредиенты татарской кухни..."
        },
        "/about": {
            content: `
            <p>Татарская кухня лучшая на свете!</p>
<br/>
            <h2>Главный блюда татарской кухни</h2>
<br/>

            <ul>
                <li><strong>Эчпочмак</strong> - треугольный пирожки с начинкой из рубленного мяса!</li>
                <li><strong>Эчпочмак</strong> - треугольный пирожки с начинкой из рубленного мяса!</li>
                <li><strong>Эчпочмак</strong> - треугольный пирожки с начинкой из рубленного мяса!</li>
            </ul>
            `
        }
    }
}
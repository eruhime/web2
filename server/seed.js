const sequelize = require('./database');
const { Tea, TeaImage } = require('./models');

const data = [
    {
        name: "Sencha Premium",
        subtitle: "Императорский выбор",
        short_description: "Классический японский зеленый чай первого сбора.",
        description: "Классический японский зеленый чай первого сбора. Листья обрабатываются паром, что сохраняет их изумрудный цвет и дарит напитку освежающий травянистый вкус с нотками умами.",
        history: "История этого сорта уходит корнями в 1738 год, когда Нагатани Соэн изобрёл метод «Удзи» — особую технику обработки паром. В отличие от китайских мастеров, которые обжаривали листья в котлах, Соэн решил использовать силу водяного пара.",
        location_city: "Сидзуока",
        location_country: "Япония",
        type: "Зеленый (Пропаренный)",
        taste: "Травянистый, Сладкий",
        season: "Ранняя Весна",
        brew_amount: "3-4 г",
        brew_temperature: "70-80°C",
        brew_time: "60-90 сек",
        TeaImages: [
            { image_path: "https://images.unsplash.com/photo-1627435601361-ec25f5b1d0e5?q=80&w=1000&auto=format&fit=crop", image_role: "card_1" },
            { image_path: "https://images.unsplash.com/photo-1563822249548-9a72b6353cd1?q=80&w=1000&auto=format&fit=crop", image_role: "card_2" },
            { image_path: "https://images.unsplash.com/photo-1627435601361-ec25f5b1d0e5?q=80&w=2000&auto=format&fit=crop", image_role: "page" }
        ]
    },
    {
        name: "Ceremonial Matcha",
        subtitle: "Энергия Дзен",
        short_description: "Перетертый в пудру чай высшего сорта.",
        description: "Матча — это сердце японской чайной церемонии. Листья выращивают в тени, чтобы повысить содержание хлорофилла и аминокислот. Это дает напитку глубокий цвет и сладковатый вкус.",
        history: "Используется монахами для медитаций с XII века. Самураи пили его перед боем для концентрации.",
        location_city: "Удзи",
        location_country: "Киото",
        type: "Пудра (Матча)",
        taste: "Сливочный, Глубокий",
        season: "Весна (Тень)",
        brew_amount: "2 г",
        brew_temperature: "80°C",
        brew_time: "Взбивать венчиком",
        TeaImages: [
            { image_path: "https://images.unsplash.com/photo-1564890369478-c5235089f65b?q=80&w=1000&auto=format&fit=crop", image_role: "card_1" },
            { image_path: "https://images.unsplash.com/photo-1515816506163-49038e255b6e?q=80&w=1000&auto=format&fit=crop", image_role: "card_2" },
            { image_path: "https://images.unsplash.com/photo-1564890369478-c5235089f65b?q=80&w=1000&auto=format&fit=crop", image_role: "page" }
        ]
    },
    {
        name: "Gyokuro Imperial",
        subtitle: "Драгоценная роса",
        short_description: "Элитный затененный чай.",
        description: "Гёкуро считается одним из лучших японских чаев. Его кусты закрывают от солнца за 20 дней до сбора. Это увеличивает содержание теанина и снижает горечь.",
        history: "Метод затенения был открыт случайно в 1835 году, когда чай пытались защитить от заморозков соломой.",
        location_city: "Ямэ",
        location_country: "Фукуока",
        type: "Затененный",
        taste: "Сладкий, Насыщенный",
        season: "Весна",
        brew_amount: "5 г",
        brew_temperature: "50-60°C",
        brew_time: "120 сек",
        TeaImages: [
            { image_path: "https://images.unsplash.com/photo-1597481499750-3e6b22637e12?q=80&w=1000&auto=format&fit=crop", image_role: "card_1" },
            { image_path: "https://images.unsplash.com/photo-1594631252845-29fc4cc8cde9?q=80&w=1000&auto=format&fit=crop", image_role: "card_2" },
            { image_path: "https://images.unsplash.com/photo-1597481499750-3e6b22637e12?q=80&w=1000&auto=format&fit=crop", image_role: "page" }
        ]
    },
    {
        name: "Roasted Hojicha",
        subtitle: "Огонь и Глина",
        short_description: "Жареный японский чай с низким кофеином.",
        description: "Ходзича — это зеленый чай (обычно Банча), который обжаривают в фарфоровом горшке на древесных углях. Процесс удаляет горечь и большую часть кофеина.",
        history: "Впервые создан в Киото в 1920-х годах торговцем, который хотел спасти старый чай от порчи, обжарив его.",
        location_city: "Киото",
        location_country: "Япония",
        type: "Жареный",
        taste: "Ореховый, Дымный",
        season: "Осень",
        brew_amount: "4 г",
        brew_temperature: "90-100°C",
        brew_time: "30 сек",
        TeaImages: [
            { image_path: "https://images.unsplash.com/photo-1596710629179-4fdde5a44099?q=80&w=1000&auto=format&fit=crop", image_role: "card_1" },
            { image_path: "https://images.unsplash.com/photo-1576092768241-dec231844f66?q=80&w=1000&auto=format&fit=crop", image_role: "card_2" },
            { image_path: "https://images.unsplash.com/photo-1596710629179-4fdde5a44099?q=80&w=1000&auto=format&fit=crop", image_role: "page" }
        ]
    }
];

const seed = async () => {
    try {
        await sequelize.authenticate();
        // force: true — ОПАСНО! Это удаляет таблицы и создает заново.
        // Но для seed-файла это то, что нужно, чтобы сбросить базу.
        await sequelize.sync({ force: true }); 
        console.log('--- База данных очищена ---');

        for (const item of data) {
            await Tea.create(item, {
                include: [TeaImage]
            });
        }

        console.log('--- Данные успешно загружены (4 чая) ---');
        process.exit(0); // Завершаем процесс
    } catch (e) {
        console.error('Ошибка при наполнении:', e);
        process.exit(1);
    }
};

seed();
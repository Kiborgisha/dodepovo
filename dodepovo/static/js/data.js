const items = {
    trash: [
        { name: "Старая футболка", image: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=150" },
        { name: "Дырявые носки", image: "https://images.unsplash.com/photo-1586350977771-b3b0abd50c82?w=150" },
        { name: "Рваные джинсы", image: "https://images.unsplash.com/photo-1582142839970-2b9e04b60f65?w=150" },
        { name: "Старая кепка", image: "https://images.unsplash.com/photo-1588850561407-ed78c282e89b?w=150" },
        { name: "Потертые кроссовки", image: "https://images.unsplash.com/photo-1560769629-975ec94e6a86?w=150" },
        { name: "Выцветшая майка", image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=150" },
        { name: "Старый ремень", image: "https://images.unsplash.com/photo-1624222247344-550fb60583dc?w=150" },
        { name: "Поношенная куртка", image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=150" }
    ],
    normal: [
        { name: "Белая футболка", image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=150" },
        { name: "Синие джинсы", image: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=150" },
        { name: "Серое худи", image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=150" },
        { name: "Кеды Converse", image: "https://images.unsplash.com/photo-1607522370275-f14206abe5d3?w=150" },
        { name: "Бейсболка", image: "https://images.unsplash.com/photo-1588850561407-ed78c282e89b?w=150" }
    ],
    decent: [
        { name: "Adidas Originals", image: "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=150" },
        { name: "Levi's 501", image: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=150" },
    ]
};


const cases = [
    {
        id: 1,
        name: "БАЗОВЫЙ КЕЙС",
        image: "https://cdn-icons-png.flaticon.com/512/8939/8939573.png",
        price: 100,
        description: "Шанс крутого: 0.01%",
        items: [
            { rarity: "trash", chance: 24.9975, item: items.trash[0] },
            { rarity: "trash", chance: 24.9975, item: items.trash[1] },
            { rarity: "trash", chance: 24.9975, item: items.trash[2] },
            { rarity: "trash", chance: 24.9975, item: items.trash[3] },
            { rarity: "normal", chance: 0.0025, item: items.normal[0] },
            { rarity: "normal", chance: 0.0025, item: items.normal[1] },
            { rarity: "decent", chance: 0.0017, item: items.decent[0] },
            { rarity: "decent", chance: 0.0017, item: items.decent[1] },
            { rarity: "decent", chance: 0.0016, item: items.decent[2] }
        ]
    },
    {
        id: 2,
        name: "СТАНДАРТ КЕЙС",
        image: "https://cdn-icons-png.flaticon.com/512/8939/8939570.png",
        price: 250,
        description: "Шанс крутого: 0.02%",
        items: [
            { rarity: "trash", chance: 24.995, item: items.trash[4] },
            { rarity: "trash", chance: 24.995, item: items.trash[5] },
            { rarity: "trash", chance: 24.995, item: items.trash[6] },
            { rarity: "trash", chance: 24.995, item: items.trash[7] },
            { rarity: "normal", chance: 0.0025, item: items.normal[2] },
            { rarity: "normal", chance: 0.0025, item: items.normal[0] },
            { rarity: "decent", chance: 0.0067, item: items.decent[0] },
            { rarity: "decent", chance: 0.0067, item: items.decent[1] },
            { rarity: "decent", chance: 0.0066, item: items.decent[2] }
        ]
    },
    {
        id: 3,
        name: "ПРОФИ КЕЙС",
        image: "https://cdn-icons-png.flaticon.com/512/8939/8939568.png",
        price: 500,
        description: "Шанс крутого: 0.05%",
        items: [
            { rarity: "trash", chance: 24.9875, item: items.trash[0] },
            { rarity: "trash", chance: 24.9875, item: items.trash[2] },
            { rarity: "trash", chance: 24.9875, item: items.trash[4] },
            { rarity: "trash", chance: 24.9875, item: items.trash[6] },
            { rarity: "normal", chance: 0.0025, item: items.normal[0] },
            { rarity: "normal", chance: 0.0025, item: items.normal[1] },
            { rarity: "normal", chance: 0.0025, item: items.normal[2] },
            { rarity: "decent", chance: 0.0167, item: items.decent[0] },
            { rarity: "decent", chance: 0.0167, item: items.decent[1] },
            { rarity: "decent", chance: 0.0166, item: items.decent[2] }
        ]
    }
];
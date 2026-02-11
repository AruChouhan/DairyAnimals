const breeds = [
    // --- COWS (Indian Indigenous) ---
    {
        id: 101,
        type: "cow",
        name: "Gir",
        origin: "Gujarat (Saurashtra)",
        yield: "1200-3000 kg",
        lactationPeriod: "300-325 days",
        calvingInterval: "515-600 days",
        firstCalving: "45-54 months",
        fat: "4.5-5.0",
        desc: "World-renowned for its tolerance to stress conditions and resistance to tropical diseases. Distinctive heavy drooping ears and domed forehead.",
        image: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c3/Gir_cow_at_a_dairy_farm_in_India.jpg/800px-Gir_cow_at_a_dairy_farm_in_India.jpg",
        price: "₹60,000 - ₹1,50,000"
    },
    {
        id: 102,
        type: "cow",
        name: "Sahiwal",
        origin: "Punjab / Rajasthan",
        yield: "2725-3175 kg",
        lactationPeriod: "300 days",
        calvingInterval: "430-580 days",
        firstCalving: "30-42 months",
        fat: "4.8-5.5",
        desc: "The best dairy breed of the Indian subcontinent. Known for high milk yield and sweet milk. Loose skin earning it the name 'Lola'.",
        image: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6d/Sahiwal_cattle.jpg/640px-Sahiwal_cattle.jpg",
        price: "₹70,000 - ₹1,20,000"
    },
    {
        id: 103,
        type: "cow",
        name: "Red Sindhi",
        origin: "Originates from Sindh (Pak)",
        yield: "1700-3400 kg",
        lactationPeriod: "290 days",
        calvingInterval: "450-550 days",
        firstCalving: "39-50 months",
        fat: "5.0",
        desc: "Compact and hardy. Widely used in crossbreeding programs. Red color varies from dark to light with white stripes.",
        image: "https://upload.wikimedia.org/wikipedia/commons/8/82/Red_Sindhi_cattle.jpg",
        price: "₹40,000 - ₹80,000"
    },
    {
        id: 104,
        type: "cow",
        name: "Tharparkar",
        origin: "Rajasthan (Jodhpur/Jaisalmer)",
        yield: "1800-2600 kg",
        lactationPeriod: "280 days",
        calvingInterval: "430-460 days",
        firstCalving: "38-42 months",
        fat: "4.8",
        desc: "White Sindhi / Gray Sindhi. Excellent drought resistance. Thrives on desert fodder.",
        image: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9d/Tharparkar_cattle.jpg/640px-Tharparkar_cattle.jpg",
        price: "₹35,000 - ₹60,000"
    },
    {
        id: 105,
        type: "cow",
        name: "Kankrej",
        origin: "Gujarat (Rann of Kutch)",
        yield: "1300-1800 kg",
        lactationPeriod: "280-300 days",
        calvingInterval: "480-510 days",
        firstCalving: "46-56 months",
        fat: "4.8",
        desc: "One of the heaviest breeds. Famous for 'Sawai' gait. Powerful draught animals and moderate milkers.",
        image: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c5/Kankrej_cattle.jpg/640px-Kankrej_cattle.jpg",
        price: "₹40,000 - ₹75,000"
    },

    // --- BUFFALOES ---
    {
        id: 201,
        type: "buffalo",
        name: "Murrah",
        origin: "Haryana / Punjab / Delhi",
        yield: "1500-2500 kg",
        lactationPeriod: "280-310 days",
        calvingInterval: "450-500 days",
        firstCalving: "45-50 months",
        fat: "7.0-8.3",
        desc: "Jet black body, tightly curled horns. The most important commercial dairy breed in India.",
        image: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8c/Murrah_buffalo.jpg/640px-Murrah_buffalo.jpg",
        price: "₹1,00,000 - ₹2,50,000"
    },
    {
        id: 202,
        type: "buffalo",
        name: "Jaffarabadi",
        origin: "Gujarat (Gir Forest)",
        yield: "1800-2700 kg",
        lactationPeriod: "315 days",
        calvingInterval: "500-550 days",
        firstCalving: "50-56 months",
        fat: "7.5-9.0",
        desc: "Heaviest buffalo breed. Massive drooping horns. High butterfat content.",
        image: "https://upload.wikimedia.org/wikipedia/commons/9/90/Jafarabadi_buffalo.jpg",
        price: "₹80,000 - ₹1,50,000"
    },
    {
        id: 203,
        type: "buffalo",
        name: "Surti",
        origin: "Gujarat (Kaira/Baroda)",
        yield: "1500-1700 kg",
        lactationPeriod: "290-300 days",
        calvingInterval: "400-450 days",
        firstCalving: "40-48 months",
        fat: "8.0-10.0",
        desc: "Medium sized, sickle shaped horns. Very economical for small farmers. High fat.",
        image: "https://upload.wikimedia.org/wikipedia/commons/2/2c/Surti_Buffalo.jpg",
        price: "₹50,000 - ₹90,000"
    },

    // --- GOATS ---
    {
        id: 301,
        type: "goat",
        name: "Jamunapari",
        origin: "Uttar Pradesh (Etawah)",
        yield: "200-250 kg", // per lactation
        lactationPeriod: "150-200 days", // est
        calvingInterval: "N/A",
        firstCalving: "18-24 months",
        fat: "4.5",
        desc: "Largest and most elegant goat. Convex face (Roman nose) and long pendulous ears.",
        image: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a3/Jamunapari_goat.jpg/640px-Jamunapari_goat.jpg",
        price: "₹15,000 - ₹35,000"
    },
    {
        id: 302,
        type: "goat",
        name: "Beetal",
        origin: "Punjab (Gurdaspur)",
        yield: "150-190 kg",
        lactationPeriod: "150-180 days",
        calvingInterval: "N/A",
        firstCalving: "18-20 months",
        fat: "4.0",
        desc: "Similar to Jamunapari but smaller. Superior for stall feeding.",
        image: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b5/Beetal_goat.jpg/640px-Beetal_goat.jpg",
        price: "₹12,000 - ₹25,000"
    }
];

export default breeds;

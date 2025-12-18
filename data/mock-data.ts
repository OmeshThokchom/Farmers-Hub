export interface Category {
    id: string;
    icon: string;
    image: string;
    name: string;
    nameHi: string;
    color: string;
    hoverColor: string;
    subcategories?: string[];
}

export interface Product {
    id: string;
    categoryId: string;
    title: string;
    titleHi: string;
    variety?: string;
    varietyHi?: string;
    price: number;
    location: {
        village: string;
        villageHi: string;
        taluka: string;
        talukaHi: string;
        district: string;
        districtHi: string;
        state: string;
        stateHi: string;
    };
    seller: {
        name: string;
        phone: string;
        whatsapp: string;
    };
    images: string[];
    description?: string;
    descriptionHi?: string;
    postedDate: Date;
}

export interface Job {
    id: string;
    title: string;
    titleHi: string;
    type: 'farm' | 'office' | 'labor';
    salary: {
        min: number;
        max: number;
        period: 'day' | 'month';
    };
    location: string;
    locationHi: string;
    contact: {
        name: string;
        phone: string;
        whatsapp: string;
    };
    description: string;
    descriptionHi: string;
}

export const categories: Category[] = [
    {
        id: 'grains',
        icon: '🌾',
        image: 'https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=400&q=80',
        name: 'Grains & Pulses',
        nameHi: 'अनाज और दालें',
        color: 'bg-amber-50',
        hoverColor: 'hover:bg-amber-100',
    },
    {
        id: 'vegetables',
        icon: '🥬',
        image: 'https://images.unsplash.com/photo-1566385101042-1a0aa0c1268c?w=400&q=80',
        name: 'Vegetables',
        nameHi: 'सब्जियां',
        color: 'bg-emerald-50',
        hoverColor: 'hover:bg-emerald-100',
    },
    {
        id: 'fruits',
        icon: '🍎',
        image: 'https://images.unsplash.com/photo-1619546813926-a78fa6372cd2?w=400&q=80',
        name: 'Fruits',
        nameHi: 'फल',
        color: 'bg-rose-50',
        hoverColor: 'hover:bg-rose-100',
    },
    {
        id: 'dairy',
        icon: '🐄',
        image: 'https://images.unsplash.com/photo-1546445317-29f4545e9d53?w=400&q=80',
        name: 'Dairy & Animals',
        nameHi: 'डेयरी और पशु',
        color: 'bg-sky-50',
        hoverColor: 'hover:bg-sky-100',
    },
    {
        id: 'spices',
        icon: '🌶️',
        image: 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=400&q=80',
        name: 'Spices',
        nameHi: 'मसाले',
        color: 'bg-orange-50',
        hoverColor: 'hover:bg-orange-100',
    },
    {
        id: 'machinery',
        icon: '🚜',
        image: '/images/categories/machinery.png',
        name: 'Machinery',
        nameHi: 'मशीनरी',
        color: 'bg-slate-50',
        hoverColor: 'hover:bg-slate-100',
    },
    {
        id: 'seeds',
        icon: '🌱',
        image: '/images/categories/seeds.png',
        name: 'Seeds & Plants',
        nameHi: 'बीज और पौधे',
        color: 'bg-lime-50',
        hoverColor: 'hover:bg-lime-100',
    },
    {
        id: 'land',
        icon: '🏞️',
        image: '/images/categories/land.png',
        name: 'Land',
        nameHi: 'जमीन',
        color: 'bg-yellow-50',
        hoverColor: 'hover:bg-yellow-100',
    },
];

export const products: Product[] = [
    {
        id: '1',
        categoryId: 'fruits',
        title: 'Fresh Kinnow Mandarin',
        titleHi: 'ताज़ा किन्नू',
        variety: 'Kinnow',
        varietyHi: 'किन्नू',
        price: 3500,
        location: {
            village: 'Malpur',
            villageHi: 'मालपुर',
            taluka: 'Abohar',
            talukaHi: 'अबोहर',
            district: 'Fazilka',
            districtHi: 'फाजिल्का',
            state: 'Punjab',
            stateHi: 'पंजाब',
        },
        seller: {
            name: 'Rajinder Singh',
            phone: '98******18',
            whatsapp: '+919812345618',
        },
        images: [
            'https://images.unsplash.com/photo-1611080626919-7cf5a9dbab5b?w=800',
            'https://images.unsplash.com/photo-1587132117816-8f8b0b2a5c05?w=800',
        ],
        description: 'Fresh Kinnow mandarins, sweet and juicy. Available in bulk quantities.',
        descriptionHi: 'ताज़ा किन्नू, मीठे और रसीले। थोक मात्रा में उपलब्ध।',
        postedDate: new Date('2025-12-10'),
    },
    {
        id: '2',
        categoryId: 'fruits',
        title: 'Organic Apples',
        titleHi: 'जैविक सेब',
        variety: 'Shimla Apple',
        varietyHi: 'शिमला सेब',
        price: 8000,
        location: {
            village: 'Kotgarh',
            villageHi: 'कोटगढ़',
            taluka: 'Theog',
            talukaHi: 'थियोग',
            district: 'Shimla',
            districtHi: 'शिमला',
            state: 'Himachal Pradesh',
            stateHi: 'हिमाचल प्रदेश',
        },
        seller: {
            name: 'Mohan Thakur',
            phone: '94******45',
            whatsapp: '+919412345645',
        },
        images: [
            'https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?w=800',
            'https://images.unsplash.com/photo-1619546813926-a78fa6372cd2?w=800',
        ],
        description: 'Premium quality organic apples from Shimla region.',
        descriptionHi: 'शिमला क्षेत्र से प्रीमियम गुणवत्ता वाले जैविक सेब।',
        postedDate: new Date('2025-12-11'),
    },
    {
        id: '3',
        categoryId: 'vegetables',
        title: 'Fresh Tomatoes',
        titleHi: 'ताज़े टमाटर',
        variety: 'Hybrid',
        varietyHi: 'संकर',
        price: 2500,
        location: {
            village: 'Pipli',
            villageHi: 'पिपली',
            taluka: 'Kurukshetra',
            talukaHi: 'कुरुक्षेत्र',
            district: 'Kurukshetra',
            districtHi: 'कुरुक्षेत्र',
            state: 'Haryana',
            stateHi: 'हरियाणा',
        },
        seller: {
            name: 'Suresh Kumar',
            phone: '98******32',
            whatsapp: '+919823456732',
        },
        images: [
            'https://images.unsplash.com/photo-1592924357228-91a4daadcfea?w=800',
        ],
        description: 'Farm fresh tomatoes, ideal for wholesale buyers.',
        descriptionHi: 'खेत से ताज़े टमाटर, थोक खरीदारों के लिए आदर्श।',
        postedDate: new Date('2025-12-09'),
    },
    {
        id: '4',
        categoryId: 'grains',
        title: 'Basmati Rice',
        titleHi: 'बासमती चावल',
        variety: 'Pusa Basmati 1121',
        varietyHi: 'पूसा बासमती 1121',
        price: 6500,
        location: {
            village: 'Kaithal',
            villageHi: 'कैथल',
            taluka: 'Kaithal',
            talukaHi: 'कैथल',
            district: 'Kaithal',
            districtHi: 'कैथल',
            state: 'Haryana',
            stateHi: 'हरियाणा',
        },
        seller: {
            name: 'Amarjeet Singh',
            phone: '97******89',
            whatsapp: '+919712345689',
        },
        images: [
            'https://images.unsplash.com/photo-1586201375761-83865001e31c?w=800',
        ],
        description: 'Premium Basmati rice, aged for 2 years.',
        descriptionHi: 'प्रीमियम बासमती चावल, 2 साल पुराना।',
        postedDate: new Date('2025-12-08'),
    },
    {
        id: '5',
        categoryId: 'dairy',
        title: 'Murrah Buffalo',
        titleHi: 'मुर्रा भैंस',
        variety: 'Milking Buffalo',
        varietyHi: 'दुधारू भैंस',
        price: 125000,
        location: {
            village: 'Hisar',
            villageHi: 'हिसार',
            taluka: 'Hisar',
            talukaHi: 'हिसार',
            district: 'Hisar',
            districtHi: 'हिसार',
            state: 'Haryana',
            stateHi: 'हरियाणा',
        },
        seller: {
            name: 'Mahender Singh',
            phone: '98******55',
            whatsapp: '+919823456755',
        },
        images: [
            'https://images.unsplash.com/photo-1560493676-04071c5f467b?w=800',
        ],
        description: 'Healthy Murrah buffalo, giving 15 liters milk per day.',
        descriptionHi: 'स्वस्थ मुर्रा भैंस, प्रतिदिन 15 लीटर दूध देती है।',
        postedDate: new Date('2025-12-12'),
    },
    {
        id: '6',
        categoryId: 'machinery',
        title: 'Tractor - Swaraj 855',
        titleHi: 'ट्रैक्टर - स्वराज 855',
        variety: 'Used - Good Condition',
        varietyHi: 'पुराना - अच्छी हालत',
        price: 450000,
        location: {
            village: 'Moga',
            villageHi: 'मोगा',
            taluka: 'Moga',
            talukaHi: 'मोगा',
            district: 'Moga',
            districtHi: 'मोगा',
            state: 'Punjab',
            stateHi: 'पंजाब',
        },
        seller: {
            name: 'Balwinder Singh',
            phone: '98******99',
            whatsapp: '+919823456799',
        },
        images: [
            'https://images.unsplash.com/photo-1625245488600-f5424a42ce22?w=800',
        ],
        description: 'Swaraj 855 tractor in excellent working condition, 5 years old.',
        descriptionHi: 'स्वराज 855 ट्रैक्टर उत्कृष्ट स्थिति में, 5 साल पुराना।',
        postedDate: new Date('2025-12-07'),
    },
    {
        id: '7',
        categoryId: 'grains',
        title: 'Premium Sharbati Wheat',
        titleHi: 'प्रीमियम शरबती गेहूं',
        variety: 'Sharbati',
        varietyHi: 'शरबती',
        price: 3200,
        location: {
            village: 'Sehore',
            villageHi: 'सिहोर',
            taluka: 'Sehore',
            talukaHi: 'सिहोर',
            district: 'Sehore',
            districtHi: 'सिहोर',
            state: 'Madhya Pradesh',
            stateHi: 'मध्य प्रदेश',
        },
        seller: {
            name: 'Deepak Patel',
            phone: '94******12',
            whatsapp: '+919412345612',
        },
        images: [
            '/images/products/wheat.png',
        ],
        description: 'Quality Sharbati wheat, famous for its taste and soft rotis.',
        descriptionHi: 'गुणवत्तापूर्ण शरबती गेहूं, अपने स्वाद और नरम रोटियों के लिए प्रसिद्ध।',
        postedDate: new Date('2025-12-15'),
    },
    {
        id: '8',
        categoryId: 'spices',
        title: 'Guntur Red Chilli',
        titleHi: 'गुंटूर लाल मिर्च',
        variety: 'Teja S17',
        varietyHi: 'तेजा S17',
        price: 18000,
        location: {
            village: 'Guntur',
            villageHi: 'गुंटूर',
            taluka: 'Guntur',
            talukaHi: 'गुंटूर',
            district: 'Guntur',
            districtHi: 'गुंटूर',
            state: 'Andhra Pradesh',
            stateHi: 'आंध्र प्रदेश',
        },
        seller: {
            name: 'Venkata Rao',
            phone: '98******33',
            whatsapp: '+919812345633',
        },
        images: [
            '/images/products/chilies.png',
        ],
        description: 'High pungency Guntur Red Chilli, dried and sorted. Premium export quality.',
        descriptionHi: 'उच्च तीखापन वाली गुंटीर लाल मिर्च, सूखी और छंटी हुई। प्रीमियम निर्यात गुणवत्ता।',
        postedDate: new Date('2025-12-14'),
    },
];

export const jobs: Job[] = [
    {
        id: '1',
        title: 'Farm Labor Required',
        titleHi: 'खेत मजदूर चाहिए',
        type: 'farm',
        salary: {
            min: 500,
            max: 700,
            period: 'day',
        },
        location: 'Ludhiana, Punjab',
        locationHi: 'लुधियाना, पंजाब',
        contact: {
            name: 'Gurpreet Singh',
            phone: '98******44',
            whatsapp: '+919812345644',
        },
        description: 'Need experienced farm workers for wheat harvesting. Food provided.',
        descriptionHi: 'गेहूं की कटाई के लिए अनुभवी खेत मजदूरों की आवश्यकता। भोजन प्रदान किया जाएगा।',
    },
    {
        id: '2',
        title: 'Tractor Driver',
        titleHi: 'ट्रैक्टर चालक',
        type: 'farm',
        salary: {
            min: 15000,
            max: 20000,
            period: 'month',
        },
        location: 'Karnal, Haryana',
        locationHi: 'करनाल, हरियाणा',
        contact: {
            name: 'Rajesh Kumar',
            phone: '97******22',
            whatsapp: '+919712345622',
        },
        description: 'Experienced tractor driver needed for agricultural operations.',
        descriptionHi: 'कृषि कार्यों के लिए अनुभवी ट्रैक्टर चालक की आवश्यकता।',
    },
    {
        id: '3',
        title: 'Dairy Farm Assistant',
        titleHi: 'डेयरी फार्म सहायक',
        type: 'farm',
        salary: {
            min: 12000,
            max: 15000,
            period: 'month',
        },
        location: 'Meerut, UP',
        locationHi: 'मेरठ, यूपी',
        contact: {
            name: 'Vikas Sharma',
            phone: '98******77',
            whatsapp: '+919823456777',
        },
        description: 'Assistant needed for dairy farm management and animal care.',
        descriptionHi: 'डेयरी फार्म प्रबंधन और पशु देखभाल के लिए सहायक की आवश्यकता।',
    },
];

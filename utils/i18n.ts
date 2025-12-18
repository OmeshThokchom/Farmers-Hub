export type Language = 'english' | 'hindi';

export interface Translations {
    // Header
    title: string;
    subtitle: string;
    helpline: string;

    // Main Actions
    sell: string;
    buy: string;
    jobs: string;
    sellDesc: string;
    buyDesc: string;
    jobsDesc: string;

    // Categories
    categories: string;
    allCategories: string;

    // Product Listing
    price: string;
    location: string;
    contact: string;
    call: string;
    whatsapp: string;
    details: string;
    backToSearch: string;

    // Sell Page
    postAd: string;
    selectCategory: string;
    uploadPhotos: string;
    enterPrice: string;
    enterLocation: string;
    yourContact: string;
    submit: string;

    // Jobs Page
    findJobs: string;
    salary: string;
    perDay: string;
    perMonth: string;
    apply: string;

    // Features
    sellWithPhoto: string;
    sellWithPhotoDesc: string;
    chatOnWhatsApp: string;
    chatOnWhatsAppDesc: string;
    voiceSearch: string;
    voiceSearchDesc: string;

    // Footer
    freeService: string;
    freeServiceDesc: string;

    // Common
    loading: string;
    error: string;
    NoResults: string;
}

export const translations: Record<Language, Translations> = {
    english: {
        // Header
        title: 'Farmer Market',
        subtitle: 'Connect. Sell. Grow.',
        helpline: 'Help',

        // Main Actions
        sell: 'I Want to SELL',
        buy: 'I Want to BUY',
        jobs: 'Find JOBS',
        sellDesc: 'Upload photos & sell your products',
        buyDesc: 'Find products near you',
        jobsDesc: 'Work opportunities for you',

        // Categories
        categories: 'Choose What You Want',
        allCategories: 'All Categories',

        // Product Listing
        price: 'Price',
        location: 'Location',
        contact: 'Contact Seller',
        call: 'Call',
        whatsapp: 'WhatsApp',
        details: 'Details',
        backToSearch: 'Back to Search',

        // Sell Page
        postAd: 'Post Your Ad',
        selectCategory: 'Select Category',
        uploadPhotos: 'Upload Photos',
        enterPrice: 'Enter Price (₹)',
        enterLocation: 'Enter Location',
        yourContact: 'Your Contact Number',
        submit: 'Post Ad',

        // Jobs Page
        findJobs: 'Find Jobs',
        salary: 'Salary',
        perDay: 'per day',
        perMonth: 'per month',
        apply: 'Apply Now',

        // Features
        sellWithPhoto: 'Sell with Photo',
        sellWithPhotoDesc: 'Just click & sell',
        chatOnWhatsApp: 'Chat on WhatsApp',
        chatOnWhatsAppDesc: 'Direct contact with buyers',
        voiceSearch: 'Voice Search',
        voiceSearchDesc: 'Speak in your language',

        // Footer
        freeService: '100% Free Service',
        freeServiceDesc: 'Do not pay anyone. This website is completely free.',

        // Common
        loading: 'Loading...',
        error: 'Something went wrong',
        NoResults: 'No results found',
    },
    hindi: {
        // Header
        title: 'किसान बाज़ार',
        subtitle: 'जुड़ें. बेचें. बढ़ें.',
        helpline: 'मदद',

        // Main Actions
        sell: 'मैं बेचना चाहता हूं',
        buy: 'मैं खरीदना चाहता हूं',
        jobs: 'नौकरी खोजें',
        sellDesc: 'फोटो अपलोड करें और बेचें',
        buyDesc: 'अपने पास उत्पाद खोजें',
        jobsDesc: 'आपके लिए काम के अवसर',

        // Categories
        categories: 'चुनें क्या चाहिए',
        allCategories: 'सभी श्रेणियां',

        // Product Listing
        price: 'कीमत',
        location: 'स्थान',
        contact: 'विक्रेता से संपर्क करें',
        call: 'फोन करें',
        whatsapp: 'व्हाट्सएप',
        details: 'विवरण',
        backToSearch: 'वापस खोजें',

        // Sell Page
        postAd: 'विज्ञापन पोस्ट करें',
        selectCategory: 'श्रेणी चुनें',
        uploadPhotos: 'फोटो अपलोड करें',
        enterPrice: 'कीमत दर्ज करें (₹)',
        enterLocation: 'स्थान दर्ज करें',
        yourContact: 'आपका संपर्क नंबर',
        submit: 'विज्ञापन पोस्ट करें',

        // Jobs Page
        findJobs: 'नौकरी खोजें',
        salary: 'वेतन',
        perDay: 'प्रति दिन',
        perMonth: 'प्रति महीने',
        apply: 'अभी आवेदन करें',

        // Features
        sellWithPhoto: 'फोटो से बेचें',
        sellWithPhotoDesc: 'सिर्फ फोटो खींचें और बेचें',
        chatOnWhatsApp: 'व्हाट्सएप पर बात करें',
        chatOnWhatsAppDesc: 'सीधे खरीदारों से बात करें',
        voiceSearch: 'बोलकर खोजें',
        voiceSearchDesc: 'अपनी भाषा में बोलें',

        // Footer
        freeService: '100% मुफ्त सेवा',
        freeServiceDesc: 'किसी को भी पैसे न दें। यह वेबसाइट पूरी तरह से मुफ्त है।',

        // Common
        loading: 'लोड हो रहा है...',
        error: 'कुछ गलत हो गया',
        NoResults: 'कोई परिणाम नहीं मिला',
    },
};

export function getTranslations(language: Language): Translations {
    return translations[language];
}

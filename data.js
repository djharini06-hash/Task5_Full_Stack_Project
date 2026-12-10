// Optimized inline SVG product assets for zero-latency rendering
const ICONS = {
    laptop: `<svg viewBox="0 0 64 64" fill="none" stroke="#2563eb" stroke-width="3"><rect x="10" y="14" width="44" height="28" rx="3" fill="#eff6ff"/><path d="M4 46h56l-4 4H8l-4-4z" fill="#2563eb"/></svg>`,
    headphones: `<svg viewBox="0 0 64 64" fill="none" stroke="#2563eb" stroke-width="3"><path d="M14 34v-4a18 18 0 0 1 36 0v4"/><rect x="10" y="32" width="8" height="16" rx="3" fill="#eff6ff"/><rect x="46" y="32" width="8" height="16" rx="3" fill="#eff6ff"/></svg>`,
    watch: `<svg viewBox="0 0 64 64" fill="none" stroke="#2563eb" stroke-width="3"><rect x="20" y="18" width="24" height="28" rx="6" fill="#eff6ff"/><path d="M24 18V8h16v10M24 46v10h16V46"/><path d="M32 25v7l5 3"/></svg>`,
    camera: `<svg viewBox="0 0 64 64" fill="none" stroke="#2563eb" stroke-width="3"><rect x="8" y="20" width="48" height="30" rx="5" fill="#eff6ff"/><circle cx="32" cy="35" r="9" fill="#ffffff"/><path d="M22 20l4-6h12l4 6"/></svg>`,
    keyboard: `<svg viewBox="0 0 64 64" fill="none" stroke="#2563eb" stroke-width="3"><rect x="6" y="20" width="52" height="24" rx="4" fill="#eff6ff"/><path d="M14 28h4M24 28h4M34 28h4M44 28h4M18 36h28"/></svg>`,
    backpack: `<svg viewBox="0 0 64 64" fill="none" stroke="#2563eb" stroke-width="3"><path d="M18 24a14 14 0 0 1 28 0v26a4 4 0 0 1-4 4H22a4 4 0 0 1-4-4V24z" fill="#eff6ff"/><path d="M26 10a6 6 0 0 1 12 0"/><rect x="24" y="34" width="16" height="12" rx="2" fill="#ffffff"/></svg>`
};

export const PRODUCTS = [
    {
        id: "prod-101",
        name: "ProBook Ultrabook 15",
        category: "Electronics",
        price: 899,
        rating: 4.8,
        icon: ICONS.laptop,
        description: "Lightweight aluminum laptop with 16GB RAM, 512GB NVMe SSD, and all-day battery life for developers."
    },
    {
        id: "prod-102",
        name: "SonicWave ANC Headphones",
        category: "Audio",
        price: 199,
        rating: 4.7,
        icon: ICONS.headphones,
        description: "Active noise-canceling wireless over-ear headphones with 35-hour playback and studio-grade clarity."
    },
    {
        id: "prod-103",
        name: "ChronoFit Smart Watch",
        category: "Wearables",
        price: 149,
        rating: 4.6,
        icon: ICONS.watch,
        description: "AMOLED fitness smartwatch with heart-rate tracking, GPS, sleep analytics, and 10-day battery."
    },
    {
        id: "prod-104",
        name: "PixelLens Mirrorless 4K",
        category: "Photography",
        price: 649,
        rating: 4.9,
        icon: ICONS.camera,
        description: "Compact 24MP mirrorless camera capable of crisp 4K video recording and fast autofocus."
    },
    {
        id: "prod-105",
        name: "KeyCraft Mechanical 75%",
        category: "Accessories",
        price: 119,
        rating: 4.8,
        icon: ICONS.keyboard,
        description: "Hot-swappable tactile mechanical keyboard with RGB backlight and USB-C / Bluetooth connectivity."
    },
    {
        id: "prod-106",
        name: "Nomad Tech Commuter Pack",
        category: "Accessories",
        price: 79,
        rating: 4.5,
        icon: ICONS.backpack,
        description: "Water-resistant 22L everyday backpack with padded 16-inch laptop sleeve and hidden security pocket."
    }
];

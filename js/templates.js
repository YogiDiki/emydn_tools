// Template definitions
const templates = [
    { id: 'undangan-pernikahan', name: 'Undangan Pernikahan', category: 'undangan', icon: '💒' },
    { id: 'undangan-pernikahan-modern', name: 'Undangan Pernikahan Modern', category: 'undangan', icon: '💑' },
    { id: 'cv-modern', name: 'CV Modern', category: 'cv', icon: '📄' },
    { id: 'cv-kreatif', name: 'CV Kreatif', category: 'cv', icon: '💼' },
    { id: 'invoice-minimalis', name: 'Invoice Minimalis', category: 'invoice', icon: '🧾' },
    { id: 'invoice-modern', name: 'Invoice Modern', category: 'invoice', icon: '📋' },
    { id: 'poster-event', name: 'Poster Event', category: 'poster', icon: '🎉' },
    { id: 'poster-konser', name: 'Poster Konser', category: 'poster', icon: '🎵' },
    { id: 'banner-promosi', name: 'Banner Promosi', category: 'banner', icon: '📢' },
    { id: 'banner-sale', name: 'Banner Sale', category: 'banner', icon: '🏷️' },
    { id: 'sertifikat', name: 'Sertifikat', category: 'sertifikat', icon: '🏆' },
    { id: 'sertifikat-pelatihan', name: 'Sertifikat Pelatihan', category: 'sertifikat', icon: '📜' },
    { id: 'slide-presentasi', name: 'Slide Presentasi', category: 'slide', icon: '📊' },
    { id: 'slide-company-profile', name: 'Company Profile Slide', category: 'slide', icon: '🏢' },
    { id: 'produk-label', name: 'Label Produk', category: 'produk', icon: '🏷️' },
    { id: 'produk-katalog', name: 'Katalog Produk', category: 'produk', icon: '📦' },
    { id: 'feed-instagram', name: 'Feed Instagram', category: 'social', icon: '📱' },
    { id: 'story-instagram', name: 'Story Instagram', category: 'social', icon: '✨' },
    { id: 'brosur', name: 'Brosur', category: 'marketing', icon: '📄' },
    { id: 'flyer', name: 'Flyer', category: 'marketing', icon: '📰' },
    { id: 'thumbnail-youtube', name: 'Thumbnail YouTube', category: 'video', icon: '🎬' },
    { id: 'cover-ebook', name: 'Cover Ebook', category: 'buku', icon: '📚' },
    { id: 'kartu-nama', name: 'Kartu Nama', category: 'bisnis', icon: '💳' },
    { id: 'struk-toko', name: 'Struk Toko', category: 'retail', icon: '🧾' },
    { id: 'nota-jasa', name: 'Nota Jasa', category: 'jasa', icon: '📝' },
    { id: 'menu-makanan', name: 'Menu Makanan', category: 'restoran', icon: '🍽️' },
    { id: 'id-card', name: 'ID Card', category: 'bisnis', icon: '🪪' },
    { id: 'proposal-slide', name: 'Proposal Slide', category: 'slide', icon: '📑' },
    { id: 'undangan-acara', name: 'Undangan Acara', category: 'undangan', icon: '🎊' },
    { id: 'poster-workshop', name: 'Poster Workshop', category: 'poster', icon: '🎓' },
    { id: 'banner-web', name: 'Banner Web', category: 'banner', icon: '🌐' },
    { id: 'cv-minimalis', name: 'CV Minimalis', category: 'cv', icon: '📋' },
    { id: 'invoice-profesional', name: 'Invoice Profesional', category: 'invoice', icon: '💼' },
    { id: 'sertifikat-penghargaan', name: 'Sertifikat Penghargaan', category: 'sertifikat', icon: '🎖️' },
    { id: 'slide-portfolio', name: 'Slide Portfolio', category: 'slide', icon: '🎨' },
    { id: 'feed-facebook', name: 'Feed Facebook', category: 'social', icon: '👥' },
    { id: 'story-facebook', name: 'Story Facebook', category: 'social', icon: '📸' },
    { id: 'brosur-produk', name: 'Brosur Produk', category: 'marketing', icon: '🛍️' },
    { id: 'flyer-event', name: 'Flyer Event', category: 'marketing', icon: '🎪' },
    { id: 'thumbnail-tiktok', name: 'Thumbnail TikTok', category: 'video', icon: '🎵' },
    { id: 'cover-majalah', name: 'Cover Majalah', category: 'buku', icon: '📖' },
    { id: 'kartu-nama-modern', name: 'Kartu Nama Modern', category: 'bisnis', icon: '💼' },
    { id: 'struk-restoran', name: 'Struk Restoran', category: 'retail', icon: '🍴' },
    { id: 'nota-konsultasi', name: 'Nota Konsultasi', category: 'jasa', icon: '💡' },
    { id: 'menu-minuman', name: 'Menu Minuman', category: 'restoran', icon: '🥤' },
    { id: 'id-card-student', name: 'ID Card Student', category: 'bisnis', icon: '🎓' },
    { id: 'proposal-bisnis', name: 'Proposal Bisnis', category: 'slide', icon: '📊' },
    { id: 'undangan-wisuda', name: 'Undangan Wisuda', category: 'undangan', icon: '🎓' },
    { id: 'poster-seminar', name: 'Poster Seminar', category: 'poster', icon: '🎤' },
    { id: 'banner-landing', name: 'Banner Landing Page', category: 'banner', icon: '🚀' },
    { id: 'cv-profesional', name: 'CV Profesional', category: 'cv', icon: '👔' },
    { id: 'invoice-digital', name: 'Invoice Digital', category: 'invoice', icon: '💻' },
    { id: 'sertifikat-kompetensi', name: 'Sertifikat Kompetensi', category: 'sertifikat', icon: '⭐' }
];

export function getAllTemplates() {
    return templates;
}

export function getTemplateById(id) {
    return templates.find(t => t.id === id);
}

export function loadTemplates() {
    const grid = document.getElementById('templateGrid');
    if (!grid) return;

    grid.innerHTML = '';
    
    templates.forEach(template => {
        const card = document.createElement('div');
        card.className = 'bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition cursor-pointer';
        card.innerHTML = `
            <div class="p-6 text-center">
                <div class="text-6xl mb-4">${template.icon}</div>
                <h3 class="text-lg font-semibold text-gray-800 mb-2">${template.name}</h3>
                <span class="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded">${template.category}</span>
            </div>
        `;
        card.addEventListener('click', () => {
            window.location.href = `editor.html?template=${template.id}`;
        });
        grid.appendChild(card);
    });
}

export function searchTemplates(query) {
    const grid = document.getElementById('templateGrid');
    if (!grid) return;

    const filtered = templates.filter(t => 
        t.name.toLowerCase().includes(query.toLowerCase()) ||
        t.category.toLowerCase().includes(query.toLowerCase())
    );

    grid.innerHTML = '';
    
    filtered.forEach(template => {
        const card = document.createElement('div');
        card.className = 'bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition cursor-pointer';
        card.innerHTML = `
            <div class="p-6 text-center">
                <div class="text-6xl mb-4">${template.icon}</div>
                <h3 class="text-lg font-semibold text-gray-800 mb-2">${template.name}</h3>
                <span class="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded">${template.category}</span>
            </div>
        `;
        card.addEventListener('click', () => {
            window.location.href = `editor.html?template=${template.id}`;
        });
        grid.appendChild(card);
    });
}


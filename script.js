// Enhanced manga data with detailed information
const mangaData = [
    {
        id: 1,
        title: "Omniscient Reader's Viewpoint",
        emoji: "🐉",
        author: "Sing Shong",
        chapters: 156,
        published: 2020,
        rating: 9.2,
        genres: ["Fantasy", "Action", "Drama", "Supernatural"],
        synopsis: "Dokja was an average office worker whose sole interest was reading his favorite web novel 'Three Ways to Survive the Apocalypse.' But when the novel suddenly becomes reality, he is the only person who knows how the world ends. Now Dokja must face the harsh reality that has become his world with the help of his understanding of the novel.",
        chapterList: [
            { num: 156,  date: "2025-08-05" },
            { num: 155,  date: "2025-07-29" },
            { num: 154,  date: "2025-07-22" },
            { num: 153,  date: "2025-07-15" }
        ]
    },
    {
        id: 2,
        title: "Blink Master",
        emoji: "🌙",
        author: "Flash Kim",
        chapters: 67,
        published: 2023,
        rating: 8.1,
        genres: ["Action", "School", "Supernatural", "Comedy"],
        synopsis: "In a world where time manipulation abilities exist, high school student Jin discovers he can 'blink' through time in microsecond intervals. What seems like a useless power becomes the key to saving his school from mysterious time-distorting creatures.",
        chapterList: [
            { num: 67, date: "2025-08-04" },
            { num: 66, date: "2025-07-28" },
            { num: 65, date: "2025-07-21" },
            { num: 64, date: "2025-07-14" }
        ]
    },
    {
        id: 3,
        title: "Nano Machine",
        emoji: "🔥",
        author: "Hanjung Wolya",
        chapters: 143,
        published: 2021,
        rating: 9.0,
        genres: ["Action", "Martial Arts", "Sci-Fi", "Drama"],
        synopsis: "After being held in disdain and having his life put in danger, an orphan from the Demonic Cult, Cheon Yeo-Woon, has an unexpected visit from his descendant from the future who inserts a nano machine into Cheon Yeo-Woon's body, which drastically changes his life.",
        chapterList: [
            { num: 143,  date: "2025-08-06" },
            { num: 142,  date: "2025-07-30" },
            { num: 141,  date: "2025-07-23" },
            { num: 140,  date: "2025-07-16" }
        ]
    },
    {
        id: 4,
        title: "Cherry Blossom Lane",
        emoji: "🌸",
        author: "Sakura Yuki",
        chapters: 89,
        published: 2022,
        rating: 8.6,
        genres: ["Romance", "Slice of Life", "Drama", "Josei"],
        synopsis: "Mei moves to a small town and discovers the legendary Cherry Blossom Lane, where it's said that true love blooms. As she navigates her new life, she meets Hiroshi, a local artist who holds the secrets of the lane's romantic history.",
        chapterList: [
            { num: 89, date: "2025-08-06" },
            { num: 88, date: "2025-07-30" },
            { num: 87, date: "2025-07-23" },
            { num: 86,  date: "2025-07-16" }
        ]
    },
    {
        id: 5,
        title: "Shadow Hunter",
        emoji: "⚔️",
        author: "Dark Blade",
        chapters: 134,
        published: 2020,
        rating: 8.8,
        genres: ["Action", "Fantasy", "Adventure", "Supernatural"],
        synopsis: "In a world plagued by shadow creatures, elite hunters protect humanity from the darkness. Kael, a young hunter with a mysterious past, discovers he has the rare ability to control shadows, making him both humanity's greatest hope and its most feared weapon.",
        chapterList: [
            { num: 134, date: "2025-08-05" },
            { num: 133, date: "2025-07-29" },
            { num: 132, date: "2025-07-22" },
            { num: 131, date: "2025-07-15" }
        ]
    },
    {
        id: 6,
        title: "Starlight Chef",
        emoji: "👨‍🍳",
        author: "Cosmic Kitchen",
        chapters: 78,
        published: 2023,
        rating: 8.3,
        genres: ["Slice of Life", "Comedy", "Sci-Fi", "Adventure"],
        synopsis: "When Earth's top chef gets transported to an alien space station, he must cook his way through the galaxy using exotic ingredients and alien cooking techniques. His culinary skills become the key to intergalactic diplomacy and survival.",
        chapterList: [
            { num: 78, date: "2025-08-04" },
            { num: 77, date: "2025-07-28" },
            { num: 76, date: "2025-07-21" },
            { num: 75, date: "2025-07-14" }
        ]
    },
    {
        id: 7,
        title: "Solo Leveling",
        emoji: "⚔️",
        author: "Chugong",
        chapters: 179,
        published: 2018,
        rating: 9.4,
        genres: ["Action", "Fantasy", "Adventure", "Supernatural"],
        synopsis: "In a world where hunters battle dangerous monsters, Sung Jin-Woo is known as the weakest hunter. However, after a mysterious encounter in a dungeon, he gains the power to level up like a video game character, becoming humanity's strongest hunter.",
        chapterList: [
            { num: 179, date: "2025-08-03" },
            { num: 178, date: "2025-07-27" },
            { num: 177, date: "2025-07-20" },
            { num: 176, date: "2025-07-13" }
        ]
    },
    {
        id: 8,
        title: "Lookism",
        emoji: "🔥",
        author: "Park Taejun",
        chapters: 467,
        published: 2014,
        rating: 9.1,
        genres: ["School", "Drama", "Action", "Slice of Life"],
        synopsis: "Park Hyung-suk is an unpopular and bullied high school student who is looked down upon by his classmates for being overweight and unattractive. However, he receives a new body that is tall, muscular, and handsome. How will this change his life?",
        chapterList: [
            { num: 467, date: "2025-08-02" },
            { num: 466, date: "2025-07-26" },
            { num: 465, date: "2025-07-19" },
            { num: 464, date: "2025-07-12" }
        ]
    }
];

let favorites = [];
let currentView = 'home';
let currentMangaId = null;

// Initialize the page
function init() {
    displayManga(mangaData);
    updateFavoritesCount();
}

// Display manga cards
function displayManga(manga) {
    const grid = document.getElementById('manga-grid');
    grid.innerHTML = '';
    
    manga.forEach(item => {
        const card = createMangaCard(item);
        grid.appendChild(card);
    });
}

// Create a manga card element
function createMangaCard(manga) {
    const card = document.createElement('div');
    card.className = 'manga-card';
    
    const isFavorite = favorites.includes(manga.id);
    
    card.innerHTML = `
        <div class="manga-image">
            <span>${manga.emoji}</span>
            <button class="favorite-btn ${isFavorite ? 'active' : ''}" onclick="toggleFavorite(${manga.id})">
                ${isFavorite ? '❤️' : '🤍'}
            </button>
        </div>
        <div class="manga-info">
            <h3 class="manga-title">${manga.title}</h3>
            <button class="read-btn" onclick="showMangaDetail(${manga.id})">Read Now</button>
        </div>
    `;
    
    return card;
}

// Show manga detail page
function showMangaDetail(mangaId) {
    currentMangaId = mangaId;
    const manga = mangaData.find(m => m.id === mangaId);
    
    if (!manga) return;
    
    // Update detail page content
    document.getElementById('detail-title').textContent = manga.title;
    document.getElementById('detail-cover-emoji').textContent = manga.emoji;
    document.getElementById('detail-author').textContent = manga.author;
    document.getElementById('detail-chapters').textContent = `${manga.chapters} chapters`;
    document.getElementById('detail-published').textContent = manga.published;
    document.getElementById('detail-rating').textContent = manga.rating;
    document.getElementById('detail-rating-value').textContent = `${manga.rating}/10`;
    document.getElementById('detail-synopsis').textContent = manga.synopsis;
    
    // Update genres
    const genresContainer = document.getElementById('detail-genres');
    genresContainer.innerHTML = '';
    manga.genres.forEach(genre => {
        const genreTag = document.createElement('span');
        genreTag.className = 'genre-tag';
        genreTag.textContent = genre;
        genresContainer.appendChild(genreTag);
    });
    
    // Update chapters list
    const chaptersContainer = document.getElementById('chapters-list');
    chaptersContainer.innerHTML = '';
    manga.chapterList.forEach(chapter => {
        const chapterDiv = document.createElement('div');
        chapterDiv.className = 'chapter-item';
        chapterDiv.innerHTML = `
            <div class="chapter-info">
                <div class="chapter-title">Chapter ${chapter.num}</div>
                <div class="chapter-subtitle">${chapter.title}</div>
            </div>
            <div class="chapter-date">${chapter.date}</div>
        `;
        chaptersContainer.appendChild(chapterDiv);
    });
    
    // Update favorite button
    const detailFavBtn = document.getElementById('detail-favorite-btn');
    const isFavorited = favorites.includes(mangaId);
    detailFavBtn.textContent = isFavorited ? 'Favorited' : 'Add to Favorites';
    detailFavBtn.classList.toggle('favorited', isFavorited);
    
    // Show detail page
    document.getElementById('home-section').style.display = 'none';
    document.getElementById('favorites-section').style.display = 'none';
    document.getElementById('detail-page').style.display = 'block';
    document.querySelector('header').style.display = 'none';
    document.querySelector('.search-container').style.display = 'none';
}

// Toggle favorite in detail page
function toggleDetailFavorite() {
    if (currentMangaId) {
        toggleFavorite(currentMangaId);
        
        // Update the detail favorite button
        const detailFavBtn = document.getElementById('detail-favorite-btn');
        const isFavorited = favorites.includes(currentMangaId);
        detailFavBtn.textContent = isFavorited ? 'Favorited' : 'Add to Favorites';
        detailFavBtn.classList.toggle('favorited', isFavorited);
    }
}

// Start reading function
function startReading() {
    if (currentMangaId) {
        const manga = mangaData.find(m => m.id === currentMangaId);
        alert(`Starting to read "${manga.title}" Chapter 1...\n(This would navigate to the reading interface)`);
    }
}

// Toggle favorite status
function toggleFavorite(id) {
    const index = favorites.indexOf(id);
    if (index > -1) {
        favorites.splice(index, 1);
    } else {
        favorites.push(id);
    }
    
    updateFavoritesCount();
    
    if (currentView === 'home') {
        displayManga(mangaData);
    } else if (currentView === 'favorites') {
        showFavorites();
    }
}

// Update favorites count in navigation
function updateFavoritesCount() {
    document.getElementById('favorites-count').textContent = favorites.length;
}

// Search functionality
function searchManga() {
    const query = document.getElementById('searchInput').value.toLowerCase();
    const filtered = mangaData.filter(manga => 
        manga.title.toLowerCase().includes(query) || 
        manga.author.toLowerCase().includes(query) ||
        manga.genres.some(genre => genre.toLowerCase().includes(query))
    );
    
    if (query.trim() === '') {
        displayManga(mangaData);
    } else {
        displayManga(filtered);
    }
}

// Show home section
function showHome() {
    currentView = 'home';
    currentMangaId = null;
    document.getElementById('home-section').style.display = 'block';
    document.getElementById('favorites-section').style.display = 'none';
    document.getElementById('detail-page').style.display = 'none';
    document.querySelector('header').style.display = 'block';
    document.querySelector('.search-container').style.display = 'block';
    displayManga(mangaData);
}

// Show favorites section
function showFavorites() {
    currentView = 'favorites';
    currentMangaId = null;
    document.getElementById('home-section').style.display = 'none';
    document.getElementById('favorites-section').style.display = 'block';
    document.getElementById('detail-page').style.display = 'none';
    document.querySelector('header').style.display = 'block';
    document.querySelector('.search-container').style.display = 'block';
    
    const favoriteManga = mangaData.filter(manga => favorites.includes(manga.id));
    const favGrid = document.getElementById('favorites-grid');
    
    if (favoriteManga.length === 0) {
        favGrid.innerHTML = '<div class="empty-favorites">No favorites yet! Add some manga to your collection.</div>';
    } else {
        favGrid.innerHTML = '';
        favoriteManga.forEach(manga => {
            const card = createMangaCard(manga);
            favGrid.appendChild(card);
        });
    }
}

// Modal functions
function openSignIn() {
    document.getElementById('signin-modal').style.display = 'flex';
}

function openSignUp() {
    document.getElementById('signin-modal').style.display = 'none';
    document.getElementById('signup-modal').style.display = 'flex';
}

function closeModal() {
    document.getElementById('signin-modal').style.display = 'none';
    document.getElementById('signup-modal').style.display = 'none';
}

// Read manga function (legacy - now replaced by showMangaDetail)
function readManga(title) {
    const manga = mangaData.find(m => m.title === title);
    if (manga) {
        showMangaDetail(manga.id);
    }
}

// Form submissions
document.addEventListener('DOMContentLoaded', function() {
    // Sign in form
    const signinForm = document.getElementById('signin-form');
    if (signinForm) {
        signinForm.addEventListener('submit', function(e) {
            e.preventDefault();
            alert('Sign in successful! (This is a demo)');
            closeModal();
        });
    }

    // Sign up form
    const signupForm = document.getElementById('signup-form');
    if (signupForm) {
        signupForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const password = document.getElementById('signup-password').value;
            const confirm = document.getElementById('signup-confirm').value;
            
            if (password !== confirm) {
                alert('Passwords do not match!');
                return;
            }
            
            alert('Account created successfully! (This is a demo)');
            closeModal();
        });
    }

    // Search on Enter key
    const searchInput = document.getElementById('searchInput');
    if (searchInput) {
        searchInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                searchManga();
            }
        });
    }

    // Close modals when clicking outside
    window.addEventListener('click', function(e) {
        const signinModal = document.getElementById('signin-modal');
        const signupModal = document.getElementById('signup-modal');
        
        if (e.target === signinModal || e.target === signupModal) {
            closeModal();
        }
    });

    // Initialize the page when loaded
    init();
});

// Initialize immediately if DOM is already loaded
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}
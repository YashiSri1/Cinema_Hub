 const contentData = [
            {
                id: 1,
                title: "Inception",
                year: 2010,
                genre: ["action", "sci-fi"],
                rating: 8.8,
                runtime: "148 min",
                description: "A thief who steals corporate secrets through the use of dream-sharing technology is given the inverse task of planting an idea into the mind of a C.E.O.",
                image: "https://images.unsplash.com/photo-1489599809505-f2d4c3f17743?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
                type: "movie"
            },
            {
                id: 2,
                title: "Stranger Things",
                year: 2016,
                genre: ["drama", "sci-fi"],
                rating: 8.7,
                runtime: "51 min",
                description: "When a young boy disappears, his mother, a police chief and his friends must confront terrifying supernatural forces in order to get him back.",
                image: "https://images.unsplash.com/photo-1536440136628-849c177e76a1?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2050&q=80",
                type: "series"
            },
            {
                id: 3,
                title: "Attack on Titan",
                year: 2013,
                genre: ["anime", "action"],
                rating: 9.0,
                runtime: "24 min",
                description: "After his hometown is destroyed and his mother is killed, young Eren Jaeger vows to cleanse the earth of the giant humanoid Titans that have brought humanity to the brink of extinction.",
                image: "https://images.unsplash.com/photo-1635805737707-575885ab0820?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
                type: "anime"
            },
            {
                id: 4,
                title: "The Dark Knight",
                year: 2008,
                genre: ["action", "drama"],
                rating: 9.0,
                runtime: "152 min",
                description: "When the menace known as the Joker wreaks havoc and chaos on the people of Gotham, Batman must accept one of the greatest psychological and physical tests of his ability to fight injustice.",
                image: "https://images.unsplash.com/photo-1509347528160-9a9e33742cdb?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
                type: "movie"
            },
            {
                id: 5,
                title: "Breaking Bad",
                year: 2008,
                genre: ["drama"],
                rating: 9.5,
                runtime: "49 min",
                description: "A high school chemistry teacher diagnosed with inoperable lung cancer turns to manufacturing and selling methamphetamine in order to secure his family's future.",
                image: "https://images.unsplash.com/photo-1626814026160-2237a95fc5a0?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
                type: "series"
            },
            {
                id: 6,
                title: "My Hero Academia",
                year: 2016,
                genre: ["anime", "action"],
                rating: 8.4,
                runtime: "24 min",
                description: "A superhero-loving boy without any powers is determined to enroll in a prestigious hero academy and learn what it really means to be a hero.",
                image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
                type: "anime"
            },
            {
                id: 7,
                title: "The Office",
                year: 2005,
                genre: ["comedy"],
                rating: 8.9,
                runtime: "22 min",
                description: "A mockumentary on a group of typical office workers, where the workday consists of ego clashes, inappropriate behavior, and tedium.",
                image: "https://images.unsplash.com/photo-1565688534245-05d6b5be184a?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
                type: "series"
            },
            {
                id: 8,
                title: "Interstellar",
                year: 2014,
                genre: ["sci-fi", "drama"],
                rating: 8.6,
                runtime: "169 min",
                description: "A team of explorers travel through a wormhole in space in an attempt to ensure humanity's survival.",
                image: "https://images.unsplash.com/photo-1446776653964-20c1d3a81b06?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2071&q=80",
                type: "movie"
            },
            {
                id: 9,
                title: "Death Note",
                year: 2006,
                genre: ["anime", "drama"],
                rating: 9.0,
                runtime: "24 min",
                description: "An intelligent high school student goes on a secret crusade to eliminate criminals from the world after discovering a notebook capable of killing anyone whose name is written into it.",
                image: "https://images.unsplash.com/photo-1634141897766-47fcae1fd55c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
                type: "anime"
            },
            {
                id: 10,
                title: "Avengers: Endgame",
                year: 2019,
                genre: ["action", "sci-fi"],
                rating: 8.4,
                runtime: "181 min",
                description: "After the devastating events of Avengers: Infinity War, the universe is in ruins. With the help of remaining allies, the Avengers assemble once more in order to reverse Thanos' actions and restore balance to the universe.",
                image: "https://images.unsplash.com/photo-1635863138275-d9b33299680b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2080&q=80",
                type: "movie"
            },
            {
                id: 11,
                title: "Friends",
                year: 1994,
                genre: ["comedy"],
                rating: 8.9,
                runtime: "22 min",
                description: "Follows the personal and professional lives of six twenty to thirty-something-year-old friends living in Manhattan.",
                image: "https://images.unsplash.com/photo-1540573133985-87b6da6d54a9?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2076&q=80",
                type: "series"
            },
            {
                id: 12,
                title: "One Punch Man",
                year: 2015,
                genre: ["anime", "comedy"],
                rating: 8.7,
                runtime: "24 min",
                description: "The story of Saitama, a hero that does it just for fun & can defeat his enemies with a single punch.",
                image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
                type: "anime"
            }
        ];

        // DOM Elements
        const contentGrid = document.getElementById('content-grid');
        const pagination = document.getElementById('pagination');
        const modal = document.getElementById('content-modal');
        const modalClose = document.getElementById('modal-close');
        const modalImg = document.getElementById('modal-img');
        const modalTitle = document.getElementById('modal-title');
        const modalYear = document.getElementById('modal-year');
        const modalGenre = document.getElementById('modal-genre');
        const modalRuntime = document.getElementById('modal-runtime');
        const modalRating = document.getElementById('modal-rating');
        const modalDescription = document.getElementById('modal-description');
        const modalWatchlistBtn = document.getElementById('modal-watchlist-btn');
        const filterBtns = document.querySelectorAll('.filter-btn');
        const sortSelect = document.getElementById('sort-select');
        const loginBtn = document.getElementById('login-btn');
        const signupBtn = document.getElementById('signup-btn');
        const loginForm = document.getElementById('login-form');
        const signupForm = document.getElementById('signup-form');
        const loginClose = document.getElementById('login-close');
        const signupClose = document.getElementById('signup-close');
        const showSignup = document.getElementById('show-signup');
        const showLogin = document.getElementById('show-login');
        const loginFormElement = document.getElementById('login-form-element');
        const signupFormElement = document.getElementById('signup-form-element');
        const watchlistLink = document.getElementById('watchlist-link');

        // State variables
        let currentFilter = 'all';
        let currentSort = 'rating-desc';
        let currentPage = 1;
        const itemsPerPage = 6;
        let watchlist = JSON.parse(localStorage.getItem('watchlist')) || [];

        // Initialize the app
        function init() {
            renderContent();
            setupEventListeners();
        }

        // Set up event listeners
        function setupEventListeners() {
            // Filter buttons
            filterBtns.forEach(btn => {
                btn.addEventListener('click', () => {
                    filterBtns.forEach(b => b.classList.remove('active'));
                    btn.classList.add('active');
                    currentFilter = btn.dataset.filter;
                    currentPage = 1;
                    renderContent();
                });
            });

            // Sort select
            sortSelect.addEventListener('change', () => {
                currentSort = sortSelect.value;
                renderContent();
            });

            // Modal close
            modalClose.addEventListener('click', () => {
                modal.style.display = 'none';
            });

            // Close modal when clicking outside
            window.addEventListener('click', (e) => {
                if (e.target === modal) {
                    modal.style.display = 'none';
                }
                if (e.target === loginForm) {
                    loginForm.style.display = 'none';
                }
                if (e.target === signupForm) {
                    signupForm.style.display = 'none';
                }
            });

            // Login/Signup buttons
            loginBtn.addEventListener('click', () => {
                loginForm.style.display = 'block';
            });

            signupBtn.addEventListener('click', () => {
                signupForm.style.display = 'block';
            });

            // Form close buttons
            loginClose.addEventListener('click', () => {
                loginForm.style.display = 'none';
            });

            signupClose.addEventListener('click', () => {
                signupForm.style.display = 'none';
            });

            // Toggle between login and signup forms
            showSignup.addEventListener('click', (e) => {
                e.preventDefault();
                loginForm.style.display = 'none';
                signupForm.style.display = 'block';
            });

            showLogin.addEventListener('click', (e) => {
                e.preventDefault();
                signupForm.style.display = 'none';
                loginForm.style.display = 'block';
            });

            // Form submissions
            loginFormElement.addEventListener('submit', (e) => {
                e.preventDefault();
                alert('Login functionality would be implemented here!');
                loginForm.style.display = 'none';
            });

            signupFormElement.addEventListener('submit', (e) => {
                e.preventDefault();
                alert('Signup functionality would be implemented here!');
                signupForm.style.display = 'none';
            });

            // Watchlist link
            watchlistLink.addEventListener('click', (e) => {
                e.preventDefault();
                showWatchlistPage();
            });
        }

        // Render content based on current filter, sort, and page
        function renderContent() {
            // Filter content
            let filteredContent = contentData.filter(item => {
                if (currentFilter === 'all') return true;
                return item.genre.includes(currentFilter);
            });

            // Sort content
            filteredContent.sort((a, b) => {
                switch (currentSort) {
                    case 'rating-desc':
                        return b.rating - a.rating;
                    case 'rating-asc':
                        return a.rating - b.rating;
                    case 'year-desc':
                        return b.year - a.year;
                    case 'year-asc':
                        return a.year - b.year;
                    default:
                        return 0;
                }
            });

            // Calculate pagination
            const totalPages = Math.ceil(filteredContent.length / itemsPerPage);
            const startIndex = (currentPage - 1) * itemsPerPage;
            const endIndex = startIndex + itemsPerPage;
            const paginatedContent = filteredContent.slice(startIndex, endIndex);

            // Render content cards
            contentGrid.innerHTML = '';
            paginatedContent.forEach(item => {
                const isInWatchlist = watchlist.includes(item.id);
                const card = document.createElement('div');
                card.className = 'content-card';
                card.innerHTML = `
                    <img src="${item.image}" alt="${item.title}" class="card-img">
                    <div class="card-content">
                        <h3 class="card-title">${item.title}</h3>
                        <div class="card-info">
                            <span>${item.year}</span>
                            <span>${item.type}</span>
                            <span class="card-rating"><i class="fas fa-star"></i> ${item.rating}</span>
                        </div>
                        <div class="card-actions">
                            <button class="action-btn watchlist-btn ${isInWatchlist ? 'active' : ''}" data-id="${item.id}">
                                <i class="fas ${isInWatchlist ? 'fa-heart' : 'fa-heart-o'}"></i>
                            </button>
                            <button class="action-btn details-btn" data-id="${item.id}">
                                <i class="fas fa-info-circle"></i>
                            </button>
                        </div>
                    </div>
                `;
                contentGrid.appendChild(card);
            });

            // Add event listeners to the newly created buttons
            document.querySelectorAll('.watchlist-btn').forEach(btn => {
                btn.addEventListener('click', (e) => {
                    e.stopPropagation();
                    const id = parseInt(btn.dataset.id);
                    toggleWatchlist(id);
                    btn.classList.toggle('active');
                    btn.querySelector('i').classList.toggle('fa-heart');
                    btn.querySelector('i').classList.toggle('fa-heart-o');
                });
            });

            document.querySelectorAll('.details-btn').forEach(btn => {
                btn.addEventListener('click', (e) => {
                    e.stopPropagation();
                    const id = parseInt(btn.dataset.id);
                    showContentDetails(id);
                });
            });

            // Render pagination
            renderPagination(totalPages);
        }

        // Render pagination buttons
        function renderPagination(totalPages) {
            pagination.innerHTML = '';
            
            // Previous button
            const prevBtn = document.createElement('button');
            prevBtn.className = 'page-btn';
            prevBtn.innerHTML = '<i class="fas fa-chevron-left"></i>';
            prevBtn.disabled = currentPage === 1;
            prevBtn.addEventListener('click', () => {
                if (currentPage > 1) {
                    currentPage--;
                    renderContent();
                }
            });
            pagination.appendChild(prevBtn);
            
            // Page buttons
            for (let i = 1; i <= totalPages; i++) {
                const pageBtn = document.createElement('button');
                pageBtn.className = `page-btn ${i === currentPage ? 'active' : ''}`;
                pageBtn.textContent = i;
                pageBtn.addEventListener('click', () => {
                    currentPage = i;
                    renderContent();
                });
                pagination.appendChild(pageBtn);
            }
            
            // Next button
            const nextBtn = document.createElement('button');
            nextBtn.className = 'page-btn';
            nextBtn.innerHTML = '<i class="fas fa-chevron-right"></i>';
            nextBtn.disabled = currentPage === totalPages;
            nextBtn.addEventListener('click', () => {
                if (currentPage < totalPages) {
                    currentPage++;
                    renderContent();
                }
            });
            pagination.appendChild(nextBtn);
        }

        // Show content details in modal
        function showContentDetails(id) {
            const content = contentData.find(item => item.id === id);
            if (!content) return;
            
            const isInWatchlist = watchlist.includes(id);
            
            modalImg.src = content.image;
            modalTitle.textContent = content.title;
            modalYear.textContent = content.year;
            modalGenre.textContent = content.genre.join(', ');
            modalRuntime.textContent = content.runtime;
            modalRating.innerHTML = `<i class="fas fa-star"></i> ${content.rating}`;
            modalDescription.textContent = content.description;
            modalWatchlistBtn.textContent = isInWatchlist ? 'Remove from Watchlist' : 'Add to Watchlist';
            modalWatchlistBtn.onclick = () => {
                toggleWatchlist(id);
                modalWatchlistBtn.textContent = watchlist.includes(id) ? 'Remove from Watchlist' : 'Add to Watchlist';
            };
            
            modal.style.display = 'block';
        }

        // Toggle item in watchlist
        function toggleWatchlist(id) {
            const index = watchlist.indexOf(id);
            if (index === -1) {
                watchlist.push(id);
            } else {
                watchlist.splice(index, 1);
            }
            localStorage.setItem('watchlist', JSON.stringify(watchlist));
        }

        // Show watchlist page
        function showWatchlistPage() {
            // In a real app, this would navigate to a separate page
            // For this demo, we'll just filter to show watchlist items
            currentFilter = 'watchlist';
            filterBtns.forEach(btn => btn.classList.remove('active'));
            renderContent();
            
            // Update the content grid to show only watchlist items
            const watchlistContent = contentData.filter(item => watchlist.includes(item.id));
            
            if (watchlistContent.length === 0) {
                contentGrid.innerHTML = `
                    <div class="empty-watchlist">
                        <i class="fas fa-heart-broken"></i>
                        <h2>Your Watchlist is Empty</h2>
                        <p>Start adding movies, series, and anime to your watchlist!</p>
                    </div>
                `;
                pagination.innerHTML = '';
            } else {
                renderContent();
            }
        }

        // Initialize the app
        init();
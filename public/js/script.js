// Add some interactivity
document.addEventListener('DOMContentLoaded', function () {
    // Animate news items on scroll
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observe news items
    document.querySelectorAll('.news-item').forEach((item, index) => {
        item.style.opacity = '0';
        item.style.transform = 'translateY(20px)';
        item.style.transition = `opacity 0.6s ease ${index * 0.1}s, transform 0.6s ease ${index * 0.1}s`;
        observer.observe(item);
    });

    // Add click analytics (placeholder)
    document.querySelectorAll('.news-item, .featured-article').forEach(item => {
        item.addEventListener('click', function () {
            console.log('Article clicked:', this.querySelector('h5, h6')?.textContent);
        });
    });
});


document.addEventListener('DOMContentLoaded', function () {
    // Reading Progress Bar
    const progressBar = document.getElementById('reading-progress');

    window.addEventListener('scroll', function () {
        const article = document.querySelector('.article-content');
        const articleTop = article.offsetTop;
        const articleHeight = article.offsetHeight;
        const windowTop = window.pageYOffset;
        const windowHeight = window.innerHeight;

        const progress = Math.min(
            100,
            Math.max(
                0,
                ((windowTop - articleTop + windowHeight * 0.5) / articleHeight) * 100
            )
        );

        progressBar.style.width = progress + '%';
    });

    // Fade-in Animation on Scroll
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);

    document.querySelectorAll('.fade-in').forEach(element => {
        observer.observe(element);
    });

    // Smooth Scrolling for Anchor Links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Social Share Functionality
    document.querySelectorAll('.social-btn').forEach(btn => {
        btn.addEventListener('click', function (e) {
            e.preventDefault();
            const url = encodeURIComponent(window.location.href);
            const title = encodeURIComponent(document.title);

            let shareUrl = '';

            if (this.classList.contains('facebook')) {
                shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${url}`;
            } else if (this.classList.contains('twitter')) {
                shareUrl = `https://twitter.com/intent/tweet?url=${url}&text=${title}`;
            } else if (this.classList.contains('linkedin')) {
                shareUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${url}`;
            } else if (this.classList.contains('telegram')) {
                shareUrl = `https://t.me/share/url?url=${url}&text=${title}`;
            }

            if (shareUrl) {
                window.open(shareUrl, 'share', 'width=600,height=400');
            }
        });
    });

    // Comment Form Handling
    document.querySelector('.comment-form form').addEventListener('submit', function (e) {
        e.preventDefault();

        // Simulate comment submission
        const name = this.querySelector('input[type="text"]').value;
        const email = this.querySelector('input[type="email"]').value;
        const comment = this.querySelector('textarea').value;

        if (name && email && comment) {
            alert('Cảm ơn bạn đã để lại bình luận! Bình luận sẽ được duyệt và hiển thị trong thời gian sớm nhất.');
            this.reset();
        }
    });

    // Newsletter Signup
    document.querySelector('.sidebar .card-body form').addEventListener('submit', function (e) {
        e.preventDefault();

        const email = this.querySelector('input[type="email"]').value;

        if (email) {
            alert('Cảm ơn bạn đã đăng ký! Chúng tôi sẽ gửi tin tức mới nhất đến email của bạn.');
            this.reset();
        }
    });

    // Add click tracking for analytics
    document.querySelectorAll('.related-item, .trending-item').forEach(item => {
        item.addEventListener('click', function () {
            console.log('Related article clicked:', this.querySelector('h6, .trending-title')?.textContent);
        });
    });
});



let page = 1;
let loading = false;
let hasMore = true;

window.addEventListener("scroll", async () => {
    if (window.innerHeight + window.scrollY >= document.body.offsetHeight - 200 && !loading && hasMore) {
        loading = true;
        page++;
        const res = await fetch(`/news?page=${page}&limit=5`);
        const html = await res.text();

        if (!html.trim()) {
            hasMore = false;
            return;
        }

        const container = document.querySelector(".col-lg-6.mb-4");
        if (container) {
            container.insertAdjacentHTML("beforeend", html);
        }

        loading = false;
    }
});


// Search functionality with suggestions and keyboard navigation
class SearchHandler {
    constructor() {
        this.searchInput = document.getElementById('searchInput');
        this.suggestionsDropdown = document.getElementById('suggestionsDropdown');
        this.searchForm = document.getElementById('searchForm');
        this.debounceTimer = null;
        this.selectedIndex = -1;

        this.init();
    }

    init() {
        if (!this.searchInput) return;

        this.setupEventListeners();
        this.setupKeyboardNavigation();
    }

    setupEventListeners() {
        // Input change event with debounce
        this.searchInput.addEventListener('input', (e) => {
            const query = e.target.value.trim();
            this.handleSearchInput(query);
        });

        // Click outside to hide suggestions
        document.addEventListener('click', (e) => {
            if (!this.searchInput.contains(e.target) &&
                !this.suggestionsDropdown.contains(e.target)) {
                this.hideSuggestions();
            }
        });

        // Form submit
        if (this.searchForm) {
            this.searchForm.addEventListener('submit', (e) => {
                const query = this.searchInput.value.trim();
                if (!query) {
                    e.preventDefault();
                    this.searchInput.focus();
                }
            });
        }

        // Focus event
        this.searchInput.addEventListener('focus', () => {
            const query = this.searchInput.value.trim();
            if (query.length >= 2) {
                this.fetchSuggestions(query);
            }
        });
    }

    setupKeyboardNavigation() {
        this.searchInput.addEventListener('keydown', (e) => {
            const suggestions = this.suggestionsDropdown.querySelectorAll('.suggestion-item');

            switch (e.key) {
                case 'ArrowDown':
                    e.preventDefault();
                    this.navigateDown(suggestions);
                    break;

                case 'ArrowUp':
                    e.preventDefault();
                    this.navigateUp(suggestions);
                    break;

                case 'Enter':
                    if (this.selectedIndex >= 0) {
                        e.preventDefault();
                        suggestions[this.selectedIndex].click();
                    }
                    break;

                case 'Escape':
                    this.hideSuggestions();
                    this.searchInput.blur();
                    break;

                case 'Tab':
                    this.hideSuggestions();
                    break;
            }
        });
    }

    navigateDown(suggestions) {
        if (suggestions.length === 0) return;

        // Remove current active
        if (this.selectedIndex >= 0) {
            suggestions[this.selectedIndex].classList.remove('active');
        }

        // Move to next
        this.selectedIndex = (this.selectedIndex + 1) % suggestions.length;
        suggestions[this.selectedIndex].classList.add('active');

        // Scroll into view
        suggestions[this.selectedIndex].scrollIntoView({
            block: 'nearest',
            behavior: 'smooth'
        });
    }

    navigateUp(suggestions) {
        if (suggestions.length === 0) return;

        // Remove current active
        if (this.selectedIndex >= 0) {
            suggestions[this.selectedIndex].classList.remove('active');
        }

        // Move to previous
        this.selectedIndex = this.selectedIndex <= 0 ?
            suggestions.length - 1 : this.selectedIndex - 1;
        suggestions[this.selectedIndex].classList.add('active');

        // Scroll into view
        suggestions[this.selectedIndex].scrollIntoView({
            block: 'nearest',
            behavior: 'smooth'
        });
    }

    handleSearchInput(query) {
        clearTimeout(this.debounceTimer);

        if (query.length < 2) {
            this.hideSuggestions();
            return;
        }

        this.debounceTimer = setTimeout(() => {
            this.fetchSuggestions(query);
        }, 300);
    }

    async fetchSuggestions(query) {
        try {
            const response = await fetch(`/search/suggestions?q=${encodeURIComponent(query)}`);

            if (!response.ok) {
                throw new Error('Network response was not ok');
            }

            const suggestions = await response.json();
            this.displaySuggestions(suggestions, query);

        } catch (error) {
            console.error('Error fetching suggestions:', error);
            this.hideSuggestions();
        }
    }

    displaySuggestions(suggestions, query) {
        if (suggestions.length === 0) {
            this.hideSuggestions();
            return;
        }

        // Reset selection
        this.selectedIndex = -1;

        // Create suggestion items with highlighting
        this.suggestionsDropdown.innerHTML = suggestions.map(suggestion => {
            const highlightedTitle = this.highlightText(suggestion.title, query);
            return `<div class="suggestion-item" onclick="searchHandler.selectSuggestion('${this.escapeHtml(suggestion.title)}')">
                ${highlightedTitle}
            </div>`;
        }).join('');

        this.showSuggestions();
    }

    highlightText(text, query) {
        const words = query.split(' ').filter(word => word.length > 0);
        let highlightedText = text;

        words.forEach(word => {
            const regex = new RegExp(`(${this.escapeRegex(word)})`, 'gi');
            highlightedText = highlightedText.replace(regex, '<mark>$1</mark>');
        });

        return highlightedText;
    }

    escapeRegex(string) {
        return string.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    }

    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML.replace(/'/g, "\\'");
    }

    selectSuggestion(title) {
        this.searchInput.value = title;
        this.hideSuggestions();
        this.searchForm.submit();
    }

    showSuggestions() {
        this.suggestionsDropdown.style.display = 'block';
    }

    hideSuggestions() {
        this.suggestionsDropdown.style.display = 'none';
        this.suggestionsDropdown.innerHTML = '';
        this.selectedIndex = -1;
    }
}

// Search Results Enhancement
class SearchResultsHandler {
    constructor() {
        this.init();
    }

    init() {
        this.setupPaginationScrolling();
        this.setupResultsAnimation();
        this.setupLoadingStates();
    }

    setupPaginationScrolling() {
        document.querySelectorAll('.pagination a').forEach(link => {
            link.addEventListener('click', function (e) {
                if (this.getAttribute('href') !== '#') {
                    // Show loading state
                    const resultsContainer = document.querySelector('.search-results');
                    if (resultsContainer) {
                        resultsContainer.style.opacity = '0.7';
                    }

                    // Scroll to top smoothly after a short delay
                    setTimeout(() => {
                        window.scrollTo({
                            top: 0,
                            behavior: 'smooth'
                        });
                    }, 100);
                }
            });
        });
    }

    setupResultsAnimation() {
        // Animate results on load
        const results = document.querySelectorAll('.search-result-item');
        results.forEach((result, index) => {
            result.style.opacity = '0';
            result.style.transform = 'translateY(20px)';

            setTimeout(() => {
                result.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
                result.style.opacity = '1';
                result.style.transform = 'translateY(0)';
            }, index * 100);
        });
    }

    setupLoadingStates() {
        // Add loading state to search form
        const searchForms = document.querySelectorAll('form[action="/search"]');
        searchForms.forEach(form => {
            form.addEventListener('submit', function () {
                const submitBtn = form.querySelector('button[type="submit"]');
                if (submitBtn) {
                    const originalContent = submitBtn.innerHTML;
                    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i>';
                    submitBtn.disabled = true;

                    // Re-enable after 3 seconds (fallback)
                    setTimeout(() => {
                        submitBtn.innerHTML = originalContent;
                        submitBtn.disabled = false;
                    }, 3000);
                }
            });
        });
    }
}

// Popular Keywords Handler
class PopularKeywordsHandler {
    constructor() {
        this.init();
    }

    init() {
        this.setupKeywordTracking();
    }

    setupKeywordTracking() {
        document.querySelectorAll('.badge[href*="/search"]').forEach(badge => {
            badge.addEventListener('click', function () {
                // Track popular keyword clicks
                const keyword = this.textContent.trim();
                console.log(`Popular keyword clicked: ${keyword}`);

                // You can send this data to analytics
                // analytics.track('popular_keyword_click', { keyword });
            });
        });
    }
}

// Utility Functions
const SearchUtils = {
    // Format number with commas
    formatNumber(num) {
        return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
    },

    // Get relative time
    getRelativeTime(date) {
        const now = new Date();
        const diffInSeconds = Math.floor((now - new Date(date)) / 1000);

        const intervals = {
            năm: 31536000,
            tháng: 2592000,
            tuần: 604800,
            ngày: 86400,
            giờ: 3600,
            phút: 60
        };

        for (const [unit, seconds] of Object.entries(intervals)) {
            const interval = Math.floor(diffInSeconds / seconds);
            if (interval >= 1) {
                return `${interval} ${unit} trước`;
            }
        }

        return 'Vừa xong';
    },

    // Debounce function
    debounce(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    },

    // Throttle function
    throttle(func, limit) {
        let inThrottle;
        return function () {
            const args = arguments;
            const context = this;
            if (!inThrottle) {
                func.apply(context, args);
                inThrottle = true;
                setTimeout(() => inThrottle = false, limit);
            }
        };
    }
};

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', function () {
    // Initialize search functionality
    window.searchHandler = new SearchHandler();
    window.searchResultsHandler = new SearchResultsHandler();
    window.popularKeywordsHandler = new PopularKeywordsHandler();

    console.log('Search functionality initialized');
});

// Export for use in other scripts
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        SearchHandler,
        SearchResultsHandler,
        PopularKeywordsHandler,
        SearchUtils
    };
}


// Search functionality
document.addEventListener('DOMContentLoaded', function () {
    const searchForm = document.getElementById('searchForm');
    const mobileSearchForm = document.getElementById('mobileSearchForm');
    const searchInput = document.getElementById('searchInput');
    const mobileSearchInput = document.getElementById('mobileSearchInput');

    // Hàm highlight từ khóa
    function highlightKeyword(text, keyword) {
        if (!keyword || !keyword.trim()) return text;

        const regex = new RegExp(`(${escapeRegExp(keyword)})`, 'gi');
        return text.replace(regex, '<span class="highlight">$1</span>');
    }

    // Escape special regex characters
    function escapeRegExp(string) {
        return string.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    }

    // Sync search inputs
    if (searchInput && mobileSearchInput) {
        searchInput.addEventListener('input', function () {
            mobileSearchInput.value = this.value;
        });

        mobileSearchInput.addEventListener('input', function () {
            searchInput.value = this.value;
        });
    }

    // Handle form submissions
    if (searchForm) {
        searchForm.addEventListener('submit', function (e) {
            const query = searchInput.value.trim();
            if (!query) {
                e.preventDefault();
                alert('Vui lòng nhập từ khóa tìm kiếm');
            }
        });
    }

    if (mobileSearchForm) {
        mobileSearchForm.addEventListener('submit', function (e) {
            const query = mobileSearchInput.value.trim();
            if (!query) {
                e.preventDefault();
                alert('Vui lòng nhập từ khóa tìm kiếm');
            }
        });
    }

    // Highlight search results
    const urlParams = new URLSearchParams(window.location.search);
    const query = urlParams.get('q');

    if (query) {
        // Highlight keywords in search results
        const newsCards = document.querySelectorAll('.news-card');
        newsCards.forEach(card => {
            const title = card.querySelector('.news-title');
            const caption = card.querySelector('.news-caption');

            if (title) {
                title.innerHTML = highlightKeyword(title.textContent, query);
            }

            if (caption) {
                caption.innerHTML = highlightKeyword(caption.textContent, query);
            }
        });
    }

    // Auto-focus search input when page loads
    if (searchInput && !query) {
        searchInput.focus();
    }
});
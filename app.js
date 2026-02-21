import inequalitiesData from './data.js';

document.addEventListener('DOMContentLoaded', () => {
    const navContainer = document.getElementById('sidebar-nav');
    const contentDisplay = document.getElementById('content-display');
    const searchInput = document.getElementById('search-input');
    const themeToggleBtn = document.getElementById('theme-toggle-btn');
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const sidebar = document.querySelector('.sidebar');

    // Convert newlines in the raw Math into proper paragraphs preserving equations
    function formatMathText(text) {
        // Split by double newline to create paragraphs
        const paragraphs = text.split('\n\n');
        return paragraphs.map(p => {
            // Check if it's entirely a block equation (starts with $$ and ends with $$)
            const isBlockEquation = p.trim().startsWith('$$') && p.trim().endsWith('$$');
            if (isBlockEquation) {
                return `<div class="math-block">${p}</div>`;
            }
            return `<p>${p.replace(/\n/g, '<br>')}</p>`;
        }).join('');
    }

    // Initialize UI
    function init() {
        renderNavigation();

        // Handle initial routing based on hash
        const initialHash = window.location.hash.substring(1);
        if (initialHash) {
            renderContent(initialHash);
        } else {
            // Render all by default
            renderContent('all');
        }

        setupEventListeners();
        initTheme();
    }

    function renderNavigation(searchTerm = '') {
        navContainer.innerHTML = '';

        // Add "All" option
        const allLink = document.createElement('a');
        allLink.href = '#all';
        allLink.className = 'nav-item';
        allLink.textContent = 'View All';
        allLink.dataset.target = 'all';
        navContainer.appendChild(allLink);

        inequalitiesData.forEach(category => {
            // Filter items within category
            const filteredItems = category.items.filter(item =>
                item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                item.statement.toLowerCase().includes(searchTerm.toLowerCase()) // allows searching by terminology inside
            );

            if (filteredItems.length > 0) {
                const categoryGroup = document.createElement('div');
                categoryGroup.className = 'nav-category';

                const categoryTitle = document.createElement('div');
                categoryTitle.className = 'nav-category-title';
                categoryTitle.textContent = category.category;
                categoryGroup.appendChild(categoryTitle);

                filteredItems.forEach(item => {
                    const navItem = document.createElement('a');
                    navItem.href = `#${item.id}`;
                    navItem.className = 'nav-item';
                    navItem.textContent = item.name;
                    navItem.dataset.target = item.id;
                    navItem.dataset.categoryId = category.id;
                    categoryGroup.appendChild(navItem);
                });

                navContainer.appendChild(categoryGroup);
            }
        });

        updateActiveNav();
    }

    function renderContent(targetId) {
        contentDisplay.innerHTML = '';

        if (targetId === 'all') {
            inequalitiesData.forEach(category => {
                const section = createCategorySection(category, category.items);
                contentDisplay.appendChild(section);
            });
        } else {
            // Specific item or category
            let found = false;

            // Check if it's a category
            const categoryData = inequalitiesData.find(c => c.id === targetId);
            if (categoryData) {
                const section = createCategorySection(categoryData, categoryData.items);
                contentDisplay.appendChild(section);
                found = true;
            }

            // If not category, check if it's an item
            if (!found) {
                for (const category of inequalitiesData) {
                    const itemData = category.items.find(i => i.id === targetId);
                    if (itemData) {
                        const section = createCategorySection(category, [itemData]);
                        contentDisplay.appendChild(section);
                        break;
                    }
                }
            }
        }

        // Trigger MathJax typesetting
        if (window.MathJax) {
            window.MathJax.typesetPromise([contentDisplay]).then(() => {
                // Formatting completed
            });
        }

        // Only scroll to top if not already smooth scrolling there
        contentDisplay.parentElement.scrollTo(0, 0);

        // Close sidebar on mobile after clicking
        if (window.innerWidth <= 900) {
            sidebar.classList.remove('open');
        }
    }

    function createCategorySection(category, items) {
        const section = document.createElement('section');
        section.className = 'category-section fade-in';
        section.id = 'category-' + category.id;

        const header = document.createElement('h2');
        header.className = 'category-header';
        header.textContent = category.category;
        section.appendChild(header);

        items.forEach((item, index) => {
            const card = document.createElement('div');
            card.className = 'inequality-card';
            card.id = item.id;
            card.style.animationDelay = `${index * 0.1}s`;

            card.innerHTML = `
                <h3 class="inequality-title">${item.name}</h3>
                
                <div class="inequality-statement">
                    <span class="section-label">Statement</span>
                    <div class="math-content">${formatMathText(item.statement)}</div>
                </div>
                
                <div class="inequality-proof">
                    <span class="section-label">Proof / Derivation</span>
                    <div class="math-content">${formatMathText(item.proof)}</div>
                </div>
            `;

            section.appendChild(card);
        });

        return section;
    }

    function setupEventListeners() {
        // Handle hash changes (routing)
        window.addEventListener('hashchange', () => {
            const hash = window.location.hash.substring(1) || 'all';
            renderContent(hash);
            updateActiveNav();
        });

        // Handle Search
        searchInput.addEventListener('input', (e) => {
            renderNavigation(e.target.value);
        });

        // Mobile Menu Toggle
        mobileMenuBtn.addEventListener('click', () => {
            sidebar.classList.toggle('open');
        });

        // Theme Toggle
        themeToggleBtn.addEventListener('click', () => {
            const currentTheme = document.documentElement.getAttribute('data-theme');
            const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
            document.documentElement.setAttribute('data-theme', newTheme);
            localStorage.setItem('theme', newTheme);
            updateThemeIcon(newTheme);
        });
    }

    function updateActiveNav() {
        const hash = window.location.hash.substring(1) || 'all';
        document.querySelectorAll('.nav-item').forEach(link => {
            if (link.dataset.target === hash) {
                link.classList.add('active');
                // Ensure it's scrolled into view in sidebar
                link.scrollIntoView({ block: "nearest" });
            } else {
                link.classList.remove('active');
            }
        });
    }

    function initTheme() {
        const savedTheme = localStorage.getItem('theme');
        const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;

        const initialTheme = savedTheme || (prefersDark ? 'dark' : 'light');
        document.documentElement.setAttribute('data-theme', initialTheme);
        updateThemeIcon(initialTheme);
    }

    function updateThemeIcon(theme) {
        const sun = document.querySelector('.sun-icon');
        const moon = document.querySelector('.moon-icon');

        if (theme === 'dark') {
            sun.style.display = 'block';
            moon.style.display = 'none';
        } else {
            sun.style.display = 'none';
            moon.style.display = 'block';
        }
    }

    // Start
    init();
});

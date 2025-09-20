// ===== GLOBAL VARIABLES =====
let drugDatabase = {};
let addedDrugs = [];
let currentView = 'grid';
let currentFilters = {
    category: '',
    type: '',
    price: '',
    sort: 'name'
};
let currentPage = 1;
const drugsPerPage = 6;

// ===== INITIALIZATION =====
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
    loadDrugDatabase();
    setupEventListeners();
    animateStats();
});
// ===== APP INITIALIZATION =====
function initializeApp() {
    // --- Mobile menu toggle ---
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');

    // التأكد من وجود العناصر قبل إضافة الأحداث
    if (hamburger && navMenu) {
        // 1. فتح وإغلاق القائمة عند الضغط على الهامبرجر
        hamburger.addEventListener('click', (e) => {
            // منع انتشار الحدث إلى الـ document لإصلاح مشكلة الإغلاق الفوري
            e.stopPropagation(); 
            
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
            
            // منع تمرير الصفحة عند فتح القائمة
            document.body.classList.toggle('menu-open');
        });

        // 2. إغلاق القائمة عند الضغط على أي رابط داخلها
        const navLinks = document.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                if (hamburger.classList.contains('active')) {
                    hamburger.classList.remove('active');
                    navMenu.classList.remove('active');
                    document.body.classList.remove('menu-open');
                }
            });
        });

        // 3. إغلاق القائمة عند الضغط في أي مكان خارجها
        document.addEventListener('click', (e) => {
            // يتم الإغلاق فقط إذا كانت القائمة مفتوحة والضغط لم يكن على القائمة أو الهامبرجر
            if (navMenu.classList.contains('active') && !navMenu.contains(e.target) && !hamburger.contains(e.target)) {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
                document.body.classList.remove('menu-open');
            }
        });
    } else {
        console.error('عنصر الهامبرجر أو قائمة التنقل غير موجودين!');
    }

    // --- Smooth scrolling for anchor links ---
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            try {
                const targetElement = document.querySelector(targetId);
                if (targetElement) {
                    targetElement.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            } catch (error) {
                console.error(`العنصر المستهدف '${targetId}' غير موجود أو الرابط غير صالح.`);
            }
        });
    });

    // يمكنك استدعاء أي دوال أخرى هنا
    // initializeInteractiveElements();
}

// --- تشغيل الكود بعد تحميل محتوى الصفحة بالكامل ---
// نستخدم DOMContentLoaded فقط لأنه أسرع وينتظر تحميل الـ HTML والـ JS فقط
document.addEventListener('DOMContentLoaded', initializeApp);


    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            try {
                const targetElement = document.querySelector(targetId);
                if (targetElement) {
                    targetElement.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            } catch (error) {
                console.error(`العنصر المستهدف '${targetId}' غير موجود أو الرابط غير صالح.`);
            }
        });
    });





document.addEventListener('DOMContentLoaded', initializeApp);
// ===== INTERACTIVE ELEMENTS =====
function initializeInteractiveElements() {
    // Add hover effects to cards
    const cards = document.querySelectorAll('.feature-card, .drug-card, .category-card');
    cards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            card.style.transform = 'translateY(-10px)';
        });
        
        card.addEventListener('mouseleave', () => {
            card.style.transform = 'translateY(0)';
        });
    });
}

// ===== DRUG DATABASE =====
function loadDrugDatabase() {
    drugDatabase = {
        'بانادول': {
            name: 'بانادول',
            genericName: 'باراسيتامول 500 مجم',
            category: 'painkiller',
            type: 'tablet',
            price: 15,
            manufacturer: 'GSK',
            rating: 4.5,
            usage: 'مسكن للآلام وخافض للحرارة',
            dosage: '500-1000 مجم كل 4-6 ساعات، بحد أقصى 4 جرام يومياً',
            alternatives: ['أدول', 'سيتال', 'بيرال', 'تمبرا', 'فيفادول'],
            interactions: ['وارفارين', 'كحول', 'فينيتوين'],
            sideEffects: 'نادراً: طفح جلدي، غثيان خفيف، تلف الكبد عند الجرعات العالية',
            contraindications: ['حساسية للباراسيتامول', 'أمراض الكبد الشديدة'],
            storage: 'يحفظ في درجة حرارة الغرفة، بعيداً عن الرطوبة',
            warningsAr: 'لا تتجاوز الجرعة المحددة، استشر الطبيب في حالة الحمل'
        },
        'أموكسيسيلين': {
            name: 'أموكسيسيلين',
            genericName: 'أموكسيسيلين 500 مجم',
            category: 'antibiotic',
            type: 'capsule',
            price: 35,
            manufacturer: 'سبيماكو',
            rating: 4.7,
            usage: 'مضاد حيوي لعلاج الالتهابات البكتيرية',
            dosage: '250-500 مجم كل 8 ساعات لمدة 7-10 أيام',
            alternatives: ['أوجمنتين', 'كلافوكس', 'أمبيسيلين', 'إيموكس'],
            interactions: ['وارفارين', 'حبوب منع الحمل', 'الوبيورينول'],
            sideEffects: 'إسهال، غثيان، طفح جلدي، التهاب القولون المصاحب للمضادات الحيوية',
            contraindications: ['حساسية للبنسلين', 'كثرة الوحيدات العدوائية'],
            storage: 'يحفظ في درجة حرارة الغرفة، الشراب يحفظ في الثلاجة',
            warningsAr: 'أكمل الكورس العلاجي كاملاً، لا تتوقف عند الشعور بالتحسن'
        },
        'أومفيل': {
            name: 'أومفيل',
            genericName: 'أوميبرازول 20 مجم',
            category: 'antacid',
            type: 'tablet',
            price: 45,
            manufacturer: 'فاركو',
            rating: 4.6,
            usage: 'مثبط مضخة البروتون لعلاج حموضة المعدة وقرح الجهاز الهضمي',
            dosage: '20-40 مجم مرة واحدة يومياً قبل الإفطار',
            alternatives: ['كونترولوك', 'لوسيك', 'نكسيوم', 'لانزوبرازول'],
            interactions: ['كلوبيدوجريل', 'وارفارين', 'ديازيبام'],
            sideEffects: 'صداع، إسهال، آلام بطن، دوخة',
            contraindications: ['حساسية للأوميبرازول', 'استخدام مع نيلفينافير'],
            storage: 'يحفظ في درجة حرارة الغرفة، في مكان جاف',
            warningsAr: 'لا تتوقف فجأة، قلل الجرعة تدريجياً'
        },
        'فولتارين': {
            name: 'فولتارين',
            genericName: 'ديكلوفيناك 50 مجم',
            category: 'anti-inflammatory',
            type: 'tablet',
            price: 28,
            manufacturer: 'نوفارتيس',
            rating: 4.4,
            usage: 'مضاد التهاب لا ستيرويدي لعلاج الآلام والالتهابات',
            dosage: '50 مجم 2-3 مرات يومياً مع الطعام',
            alternatives: ['كاتافلام', 'ديكلوجين', 'فلدين', 'بروفين'],
            interactions: ['وارفارين', 'أسبرين', 'مدرات البول', 'مثبطات ACE'],
            sideEffects: 'آلام معدة، غثيان، دوخة، زيادة ضغط الدم',
            contraindications: ['قرحة المعدة النشطة', 'فشل القلب الشديد'],
            storage: 'يحفظ في درجة حرارة الغرفة، بعيداً عن الرطوبة',
            warningsAr: 'استخدم أقل جرعة ممكنة لأقصر مدة'
        },
        'كونجستال': {
            name: 'كونجستال',
            genericName: 'باراسيتامول + فينيل إفرين + كلورفينرامين',
            category: 'cold-flu',
            type: 'tablet',
            price: 22,
            manufacturer: 'إيفا فارما',
            rating: 4.3,
            usage: 'لعلاج أعراض البرد والإنفلونزا',
            dosage: 'قرص واحد كل 6 ساعات، بحد أقصى 4 أقراص يومياً',
            alternatives: ['123', 'فلو تاب', 'كومتركس', 'نوفالجين'],
            interactions: ['مضادات الاكتئاب', 'أدوية الضغط', 'الكحول'],
            sideEffects: 'نعاس، جفاف الفم، دوخة، عسر هضم',
            contraindications: ['الحمل والرضاعة', 'أمراض القلب الشديدة', 'ارتفاع ضغط العين'],
            storage: 'يحفظ في درجة حرارة الغرفة، بعيداً عن الضوء',
            warningsAr: 'قد يسبب النعاس، تجنب قيادة السيارة'
        },
        'انتينال': {
            name: 'انتينال',
            genericName: 'نيفوروكسازايد 200 مجم',
            category: 'antidiarrheal',
            type: 'capsule',
            price: 32,
            manufacturer: 'سانوفي',
            rating: 4.6,
            usage: 'مضاد للإسهال والالتهابات المعوية',
            dosage: 'كبسولة واحدة كل 6 ساعات لمدة 3-7 أيام',
            alternatives: ['ستربتوكين', 'كابكت', 'ديا - فورميل'],
            interactions: ['الكحول (تجنب تماماً)'],
            sideEffects: 'نادراً: غثيان، قيء، حساسية جلدية',
            contraindications: ['حساسية للنيتروفورانات', 'الأطفال أقل من شهرين'],
            storage: 'يحفظ في درجة حرارة الغرفة، في مكان جاف',
            warningsAr: 'تجنب الكحول نهائياً أثناء العلاج'
        }
    };
    renderDrugList();
    updateStats();
}

// ===== EVENT LISTENERS =====
function setupEventListeners() {
    // View toggle buttons
    const gridViewBtn = document.getElementById('grid-view-btn');
    const listViewBtn = document.getElementById('list-view-btn');
    
    if (gridViewBtn) {
        gridViewBtn.addEventListener('click', () => {
            currentView = 'grid';
            updateViewButtons();
            renderDrugList();
        });
    }

    if (listViewBtn) {
        listViewBtn.addEventListener('click', () => {
            currentView = 'list';
            updateViewButtons();
            renderDrugList();
        });
    }

    // Filter change events
    const categoryFilter = document.getElementById('category-filter');
    const typeFilter = document.getElementById('type-filter');
    const priceFilter = document.getElementById('price-filter');
    const sortFilter = document.getElementById('sort-filter');
    
    if (categoryFilter) {
        categoryFilter.addEventListener('change', (e) => {
            currentFilters.category = e.target.value;
            currentPage = 1;
            renderDrugList();
        });
    }
    
    if (typeFilter) {
        typeFilter.addEventListener('change', (e) => {
            currentFilters.type = e.target.value;
            currentPage = 1;
            renderDrugList();
        });
    }
    
    if (priceFilter) {
        priceFilter.addEventListener('change', (e) => {
            currentFilters.price = e.target.value;
            currentPage = 1;
            renderDrugList();
        });
    }
    
    if (sortFilter) {
        sortFilter.addEventListener('change', (e) => {
            currentFilters.sort = e.target.value;
            renderDrugList();
        });
    }

    // Search input event
    const searchInput = document.getElementById('search-input');
    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            const query = e.target.value.toLowerCase();
            const filteredDrugs = Object.values(drugDatabase).filter(drug => 
                drug.name.toLowerCase().includes(query) || 
                drug.genericName.toLowerCase().includes(query) ||
                drug.usage.toLowerCase().includes(query)
            );
            currentPage = 1;
            renderDrugList(filteredDrugs);
        });
    }

    

    // Add drug button event
    const addDrugBtn = document.getElementById('addDrugBtn');
    if (addDrugBtn) {
        addDrugBtn.addEventListener('click', () => {
            const drugName = prompt('أدخل اسم الدواء:');
            if (drugName && drugDatabase[drugName]) {
                if (!addedDrugs.includes(drugName)) {
                    addedDrugs.push(drugName);
                    showNotification(`${drugName} تم إضافته إلى قائمتك.`, 'success');
                    updateStats();
                    renderDrugList();
                } else {
                    showNotification('هذا الدواء موجود بالفعل في قائمتك.', 'warning');
                }
            } else {
                showNotification('الدواء غير موجود في قاعدة البيانات.', 'error');
            }
        });
    }

    // Reset filters button
    const resetBtn = document.querySelector('.reset-filters-btn');
    if (resetBtn) {
        resetBtn.addEventListener('click', () => {
            currentFilters = {
                category: '',
                type: '',
                price: '',
                sort: 'name'
            };
            currentPage = 1;
            resetFilterInputs();
            renderDrugList();
        });
    }
}

// ===== UTILITY FUNCTIONS =====
function updateViewButtons() {
    const gridBtn = document.getElementById('grid-view-btn');
    const listBtn = document.getElementById('list-view-btn');
    
    if (gridBtn && listBtn) {
        gridBtn.classList.toggle('active', currentView === 'grid');
        listBtn.classList.toggle('active', currentView === 'list');
    }
}

function resetFilterInputs() {
    const filters = ['category-filter', 'type-filter', 'price-filter', 'sort-filter'];
    filters.forEach(filterId => {
        const element = document.getElementById(filterId);
        if (element) {
            element.value = '';
        }
    });
}

function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    
    const style = {
        position: 'fixed',
        top: '20px',
        right: '20px',
        padding: '1rem 2rem',
        borderRadius: '8px',
        color: 'white',
        fontWeight: 'bold',
        zIndex: '10000',
        transition: 'all 0.3s ease',
        opacity: '0',
        transform: 'translateX(100px)'
    };
    
    const colors = {
        success: '#10b981',
        warning: '#f59e0b',
        error: '#ef4444',
        info: '#3b82f6'
    };
    
    Object.assign(notification.style, style);
    notification.style.backgroundColor = colors[type] || colors.info;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.opacity = '1';
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    setTimeout(() => {
        notification.style.opacity = '0';
        notification.style.transform = 'translateX(100px)';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 300);
    }, 3000);
}

// ===== RENDERING FUNCTIONS =====
function renderDrugList(customDrugs = null) {
    const container = document.querySelector('.drugs-grid');
    if (!container) return;

    let drugs = customDrugs || Object.values(drugDatabase);
    
    // Apply filters
    if (!customDrugs) {
        drugs = applyFilters(drugs);
    }
    
    // Apply sorting
    drugs = sortDrugs(drugs);
    
    // Pagination
    const startIndex = (currentPage - 1) * drugsPerPage;
    const endIndex = startIndex + drugsPerPage;
    const paginatedDrugs = drugs.slice(startIndex, endIndex);
    
    // Clear container
    container.innerHTML = '';
    
    // Render drugs
    if (paginatedDrugs.length === 0) {
        container.innerHTML = `
            <div class="no-results">
                <div class="no-results-icon">
                    <i class="fas fa-search"></i>
                </div>
                <h3>لا توجد نتائج</h3>
                <p>لم نجد أي أدوية تطابق البحث الحالي</p>
            </div>
        `;
        return;
    }
    
    paginatedDrugs.forEach(drug => {
        const drugCard = createDrugCard(drug);
        container.appendChild(drugCard);
    });
    
    // Update pagination
    renderPagination(drugs.length);
    
    // Update view class
    container.className = `drugs-grid drugs-${currentView}`;
}

function createDrugCard(drug) {
    const card = document.createElement('div');
    card.className = 'drug-card fade-in';
    
    const categoryIcons = {
        'painkiller': 'fas fa-pills',
        'antibiotic': 'fas fa-shield-virus',
        'antacid': 'fas fa-prescription-bottle',
        'anti-inflammatory': 'fas fa-fire',
        'cold-flu': 'fas fa-head-side-cough',
        'antidiarrheal': 'fas fa-capsules' , 
    };
    
    card.innerHTML = `
        <div class="drug-image">
            <i class="${categoryIcons[drug.category] || 'fas fa-pill'}"></i>
        </div>
        <h3 class="drug-name">${drug.name}</h3>
        <p class="drug-generic">${drug.genericName}</p>
        <div class="drug-category">${getCategoryNameAr(drug.category)}</div>
        <p class="drug-manufacturer">${drug.manufacturer}</p>
        <div class="drug-meta">
            <span class="drug-price">${drug.price} جنيه</span>
            <span class="drug-rating">
                <i class="fas fa-star"></i>
                ${drug.rating}
            </span>
        </div>
        <div class="drug-actions">
            <button class="view-details-btn" onclick="showDrugDetails('${drug.name}')">
                <i class="fas fa-info-circle"></i>
                عرض التفاصيل
            </button>
        </div>
    `;
    
    return card;
}

function applyFilters(drugs) {
    return drugs.filter(drug => {
        if (currentFilters.category && drug.category !== currentFilters.category) return false;
        if (currentFilters.type && drug.type !== currentFilters.type) return false;
        if (currentFilters.price) {
            const price = parseFloat(drug.price);
            switch (currentFilters.price) {
                case 'low': if (price > 25) return false; break;
                case 'medium': if (price <= 25 || price > 50) return false; break;
                case 'high': if (price <= 50) return false; break;
            }
        }
        return true;
    });
}

function sortDrugs(drugs) {
    return drugs.sort((a, b) => {
        switch (currentFilters.sort) {
            case 'name':
                return a.name.localeCompare(b.name, 'ar');
            case 'price-low':
                return a.price - b.price;
            case 'price-high':
                return b.price - a.price;
            case 'rating':
                return b.rating - a.rating;
            default:
                return 0;
        }
    });
}

function renderPagination(totalDrugs) {
    const paginationContainer = document.querySelector('.pagination');
    if (!paginationContainer) return;
    
    const totalPages = Math.ceil(totalDrugs / drugsPerPage);
    
    if (totalPages <= 1) {
        paginationContainer.style.display = 'none';
        return;
    }
    
    paginationContainer.style.display = 'flex';
    paginationContainer.innerHTML = `
        <button class="page-btn" ${currentPage === 1 ? 'disabled' : ''} onclick="changePage(${currentPage - 1})">
            <i class="fas fa-chevron-right"></i>
            السابق
        </button>
        <div class="page-numbers">
            ${generatePageNumbers(currentPage, totalPages)}
        </div>
        <button class="page-btn" ${currentPage === totalPages ? 'disabled' : ''} onclick="changePage(${currentPage + 1})">
            التالي
            <i class="fas fa-chevron-left"></i>
        </button>
    `;
}

function generatePageNumbers(current, total) {
    let pages = '';
    const start = Math.max(1, current - 2);
    const end = Math.min(total, current + 2);
    
    if (start > 1) {
        pages += `<span class="page-number" onclick="changePage(1)">1</span>`;
        if (start > 2) pages += `<span class="page-ellipsis">...</span>`;
    }
    
    for (let i = start; i <= end; i++) {
        pages += `<span class="page-number ${i === current ? 'active' : ''}" onclick="changePage(${i})">${i}</span>`;
    }
    
    if (end < total) {
        if (end < total - 1) pages += `<span class="page-ellipsis">...</span>`;
        pages += `<span class="page-number" onclick="changePage(${total})">${total}</span>`;
    }
    
    return pages;
}

function changePage(page) {
    currentPage = page;
    renderDrugList();
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ===== STATS & ANIMATION =====
function updateStats() {
    const totalDrugs = Object.keys(drugDatabase).length;
    const addedCount = addedDrugs.length;
    const categories = [...new Set(Object.values(drugDatabase).map(drug => drug.category))].length;
    
    updateStatElement('total-drugs', totalDrugs);
    updateStatElement('added-drugs', addedCount);
    updateStatElement('total-categories', categories);
    updateStatElement('avg-price', calculateAveragePrice());
}

function updateStatElement(id, value) {
    const element = document.getElementById(id);
    if (element) {
        element.textContent = typeof value === 'number' ? value.toLocaleString() : value;
    }
}

function calculateAveragePrice() {
    const prices = Object.values(drugDatabase).map(drug => drug.price);
    const average = prices.reduce((sum, price) => sum + price, 0) / prices.length;
    return Math.round(average) + ' جنيه';
}

function animateStats() {
    const statNumbers = document.querySelectorAll('.stat-number');
    statNumbers.forEach(stat => {
        const finalValue = parseInt(stat.textContent);
        if (isNaN(finalValue)) return;
        
        let currentValue = 0;
        const increment = Math.ceil(finalValue / 50);
        const timer = setInterval(() => {
            currentValue += increment;
            if (currentValue >= finalValue) {
                stat.textContent = finalValue.toLocaleString();
                clearInterval(timer);
            } else {
                stat.textContent = currentValue.toLocaleString();
            }
        }, 30);
    });
}

// ===== DRUG DETAILS =====
function showDrugDetails(drugName) {
    const drug = drugDatabase[drugName];
    if (!drug) return;
    
    // Create modal or navigate to details page
    // This would be implemented based on your page structure
    alert(`تفاصيل الدواء: ${drugName}\n\nالاستخدام: ${drug.usage}\n\nالجرعة: ${drug.dosage}`);
}

// ===== UTILITY FUNCTIONS =====
function getCategoryNameAr(category) {
    const categoryNames = {
        'painkiller': 'مسكن',
        'antibiotic': 'مضاد حيوي',
        'antacid': 'مضاد حموضة',
       'digestive': 'جهاز هضمي', // <-- هنا قمت بتعريف الترجمة
        'anti-inflammatory': 'مضاد التهاب',
        'cold-flu': 'أدوية البرد',
        'antidiarrheal': 'مضاد إسهال'
    };
    return categoryNames[category] || category;
}

// ===== SEARCH FUNCTIONALITY =====
function initializeSearch() {
    const searchInput = document.getElementById('search-input');
    if (!searchInput) return;
    
    let searchTimeout;
    searchInput.addEventListener('input', (e) => {
        clearTimeout(searchTimeout);
        searchTimeout = setTimeout(() => {
            performSearch(e.target.value);
        }, 300);
    });
}

function performSearch(query) {
    if (!query.trim()) {
        renderDrugList();
        return;
    }
    
    const results = Object.values(drugDatabase).filter(drug => 
        drug.name.toLowerCase().includes(query.toLowerCase()) ||
        drug.genericName.toLowerCase().includes(query.toLowerCase()) ||
        drug.usage.toLowerCase().includes(query.toLowerCase()) ||
        drug.manufacturer.toLowerCase().includes(query.toLowerCase())
    );
    
    currentPage = 1;
    renderDrugList(results);
}

// ===== DRUG ANALYSIS FUNCTIONALITY =====
function startDrugAnalysis() {
    const loadingElement = document.querySelector('.loading-overlay');
    const analysisStatus = document.querySelector('.analysis-status');
    
    if (loadingElement) {
        loadingElement.style.display = 'flex';
    }
    
    if (analysisStatus) {
        analysisStatus.textContent = 'جاري تحليل الدواء...';
    }
    
    // Simulate analysis process
    setTimeout(() => {
        if (analysisStatus) {
            analysisStatus.textContent = 'جاري فحص المكونات...';
        }
    }, 1000);
    
    setTimeout(() => {
        if (analysisStatus) {
            analysisStatus.textContent = 'جاري التحقق من التفاعلات...';
        }
    }, 2000);
    
    setTimeout(() => {
        if (loadingElement) {
            loadingElement.style.display = 'none';
        }
        showAnalysisResults();
    }, 3000);
}

function showAnalysisResults() {
    const resultsContainer = document.querySelector('.analysis-results');
    if (!resultsContainer) return;
    
    resultsContainer.innerHTML = `
        <div class="results-card">
            <div class="drug-info-header">
                <div class="drug-icon">
                    <i class="fas fa-pills"></i>
                </div>
                <h2>نتائج تحليل الدواء</h2>
            </div>
            <div class="analysis-data">
                <div class="info-section">
                    <h3><i class="fas fa-info-circle"></i> معلومات الدواء</h3>
                    <p>تم التعرف على الدواء بنجاح. يرجى مراجعة الطبيب للحصول على مشورة طبية مناسبة.</p>
                </div>
                <div class="info-section">
                    <h3><i class="fas fa-exclamation-triangle"></i> تحذيرات</h3>
                    <p>لا تتناول هذا الدواء بدون استشارة طبية. تأكد من قراءة النشرة الداخلية.</p>
                </div>
            </div>
        </div>
    `;
    resultsContainer.style.display = 'block';
}

// ===== INTERACTION CHECK FUNCTIONALITY =====
function startInteractionCheck() {
    const loadingElement = document.querySelector('.loading-overlay');
    const checkStatus = document.querySelector('.check-status');
    
    if (loadingElement) {
        loadingElement.style.display = 'flex';
    }
    
    if (checkStatus) {
        checkStatus.textContent = 'جاري فحص التداخلات...';
    }
    
    setTimeout(() => {
        if (checkStatus) {
            checkStatus.textContent = 'جاري تحليل التفاعلات الدوائية...';
        }
    }, 1000);
    
    setTimeout(() => {
        if (checkStatus) {
            checkStatus.textContent = 'جاري إعداد التقرير...';
        }
    }, 2000);
    
    setTimeout(() => {
        if (loadingElement) {
            loadingElement.style.display = 'none';
        }
        showInteractionResults();
    }, 3000);
}

function showInteractionResults() {
    const resultsContainer = document.querySelector('.interaction-results');
    if (!resultsContainer) return;
    
    const sampleInteractions = [
        {
            drugs: ['بانادول', 'وارفارين'],
            severity: 'moderate',
            description: 'قد يزيد الباراسيتامول من تأثير الوارفارين المضاد للتخثر',
            recommendation: 'يُنصح بمراقبة مستوى التخثر عند الاستخدام المتزامن'
        },
        {
            drugs: ['أموكسيسيلين', 'حبوب منع الحمل'],
            severity: 'mild',
            description: 'قد يقلل المضاد الحيوي من فعالية وسائل منع الحمل الهرمونية',
            recommendation: 'استخدم وسائل إضافية لمنع الحمل أثناء العلاج'
        }
    ];
    
    let resultsHTML = `
        <div class="results-header">
            <h2>نتائج فحص التداخلات الدوائية</h2>
            <p>تم العثور على ${sampleInteractions.length} تفاعل محتمل</p>
        </div>
        <div class="interactions-list">
    `;
    
    sampleInteractions.forEach(interaction => {
        resultsHTML += `
            <div class="interaction-card ${interaction.severity}">
                <div class="interaction-header">
                    <div class="drug-pair">
                        <span class="drug-name">${interaction.drugs[0]}</span>
                        <i class="fas fa-exchange-alt"></i>
                        <span class="drug-name">${interaction.drugs[1]}</span>
                    </div>
                    <span class="severity-badge ${interaction.severity}">
                        ${interaction.severity === 'moderate' ? 'متوسط' : 'خفيف'}
                    </span>
                </div>
                <p class="interaction-description">${interaction.description}</p>
                <p class="interaction-recommendation">
                    <i class="fas fa-lightbulb"></i>
                    ${interaction.recommendation}
                </p>
            </div>
        `;
    });
    
    resultsHTML += `
        </div>
        <div class="results-footer">
            <p><i class="fas fa-info-circle"></i> هذه النتائج للإرشاد فقط. استشر الطبيب أو الصيدلي للحصول على مشورة طبية دقيقة.</p>
        </div>
    `;
    
    resultsContainer.innerHTML = resultsHTML;
    resultsContainer.style.display = 'block';
}

// ===== DRUG IDENTIFICATION FUNCTIONALITY =====
function startDrugIdentification() {
    // Hide loading elements immediately
    const loadingElement = document.querySelector('.loading-overlay');
    const identificationStatus = document.querySelector('.identification-status');
    
    if (loadingElement) {
        loadingElement.style.display = 'none';
    }
    
    if (identificationStatus) {
        identificationStatus.style.display = 'none';
    }
    
    // Show results immediately
    showIdentificationResults();
}

function showIdentificationResults() {
    const resultsContainer = document.querySelector('.identification-results') || 
                           document.querySelector('.drug-identifier') || 
                           document.querySelector('main') || 
                           document.body;
    
    if (!resultsContainer) return;
    
    const possibleMatches = [
        {
            name: 'بانادول',
            confidence: 95,
            shape: 'مستطيل',
            color: 'أبيض',
            manufacturer: 'GSK',
            usage: 'مسكن للآلام وخافض للحرارة'
        },
        {
            name: 'أدول',
            confidence: 87,
            shape: 'مستطيل',
            color: 'أبيض',
            manufacturer: 'إيفا فارما',
            usage: 'مسكن للآلام وخافض للحرارة'
        }
    ];
    
    let resultsHTML = `
        <div class="identification-results" style="display: block; padding: 2rem;">
            <div class="results-header" style="text-align: center; margin-bottom: 2rem; background: rgba(255, 255, 255, 0.98); padding: 2rem; border-radius: 20px; border: 1px solid rgba(14, 165, 233, 0.1);">
                <div style="width: 80px; height: 80px; background: linear-gradient(135deg, #10b981, #059669); border-radius: 50%; margin: 0 auto 1rem; display: flex; align-items: center; justify-content: center; color: white; font-size: 2rem;">
                    <i class="fas fa-search"></i>
                </div>
                <h2 style="color: #1e40af; margin-bottom: 0.5rem;">نتائج تحديد الدواء</h2>
                <p style="color: #64748b;">تم العثور على ${possibleMatches.length} نتيجة محتملة</p>
            </div>
            <div class="matches-list">
    `;
    
    possibleMatches.forEach(match => {
        const confidenceColor = match.confidence > 90 ? '#10b981' : match.confidence > 80 ? '#f59e0b' : '#ef4444';
        const confidenceBg = match.confidence > 90 ? 'rgba(16, 185, 129, 0.1)' : match.confidence > 80 ? 'rgba(245, 158, 11, 0.1)' : 'rgba(239, 68, 68, 0.1)';
        
        resultsHTML += `
            <div class="match-card" style="background: rgba(255, 255, 255, 0.98); border-radius: 16px; padding: 2rem; margin-bottom: 1.5rem; border: 1px solid rgba(14, 165, 233, 0.1); box-shadow: 0 10px 25px rgba(14, 165, 233, 0.08);">
                <div class="match-header" style="display: flex; gap: 2rem; margin-bottom: 1.5rem;">
                    <div class="drug-image" style="width: 80px; height: 80px; background: linear-gradient(135deg, #0ea5e9, #0284c7); border-radius: 16px; display: flex; align-items: center; justify-content: center; color: white; font-size: 2rem; flex-shrink: 0;">
                        <i class="fas fa-pills"></i>
                    </div>
                    <div class="match-info" style="flex: 1;">
                        <h3 style="color: #1e40af; margin-bottom: 0.5rem; font-size: 1.3rem;">${match.name}</h3>
                        <p class="manufacturer" style="color: #64748b; margin-bottom: 0.5rem;">المصنع: ${match.manufacturer}</p>
                        <p style="color: #4a5568; font-size: 0.9rem; margin-bottom: 1rem;">${match.usage}</p>
                        <div class="confidence-bar" style="position: relative; background: #f1f5f9; height: 8px; border-radius: 4px; overflow: hidden;">
                            <div class="confidence-fill" style="width: ${match.confidence}%; height: 100%; background: ${confidenceColor}; transition: width 0.3s ease;"></div>
                        </div>
                        <span class="confidence-text" style="color: ${confidenceColor}; font-weight: 600; font-size: 0.9rem; margin-top: 0.5rem; display: inline-block;">${match.confidence}% تطابق</span>
                    </div>
                </div>
                <div class="drug-properties" style="display: flex; gap: 1rem; flex-wrap: wrap;">
                    <span class="property" style="background: rgba(14, 165, 233, 0.1); color: #0ea5e9; padding: 0.5rem 1rem; border-radius: 12px; font-size: 0.9rem; display: flex; align-items: center; gap: 0.3rem;"><i class="fas fa-palette"></i> ${match.color}</span>
                    <span class="property" style="background: rgba(14, 165, 233, 0.1); color: #0ea5e9; padding: 0.5rem 1rem; border-radius: 12px; font-size: 0.9rem; display: flex; align-items: center; gap: 0.3rem;"><i class="fas fa-shapes"></i> ${match.shape}</span>
                </div>
            </div>
        `;
    });
    
    resultsHTML += `
            </div>
            <div class="results-footer" style="background: rgba(239, 68, 68, 0.05); padding: 1.5rem; border-radius: 16px; text-align: center; border: 1px solid rgba(239, 68, 68, 0.1);">
                <p style="color: #dc2626; display: flex; align-items: center; justify-content: center; gap: 0.5rem; margin: 0;"><i class="fas fa-exclamation-triangle" style="color: #ef4444;"></i> تأكد من هوية الدواء مع الصيدلي قبل الاستخدام.</p>
            </div>
        </div>
    `;
    
    if (resultsContainer.classList.contains('identification-results')) {
        resultsContainer.innerHTML = resultsHTML;
    } else {
        resultsContainer.innerHTML = resultsHTML;
    }
}

// ===== AUTO START FUNCTIONS =====
function initializePageFunctions() {
    // Check which page we're on and start appropriate function
    const currentPath = window.location.pathname || window.location.hash;
    
    if (currentPath.includes('drug-checker') || document.querySelector('.analysis-status')) {
          setTimeout(startDrugAnalysis, 100);
    }
    
    if (currentPath.includes('interaction-checker') || document.querySelector('.check-status')) {
        setTimeout(startInteractionCheck, 100);
    }
    
    if (currentPath.includes('pill-identifier') || document.querySelector('.identification-status')) {
        setTimeout(startDrugIdentification, 100);
    }
}

// ===== UPDATE INITIALIZATION =====
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
    loadDrugDatabase();
    setupEventListeners();
    animateStats();
    initializePageFunctions(); // Add this line
});
// دالة البحث السريع - تم نقلها للمجال العام
function quickSearch(query) {
    if (!query || query.trim() === '') {
        alert('الرجاء إدخال اسم الدواء');
        return;
    }
    
    console.log('البحث عن:', query);
    
    // البحث في قاعدة البيانات الموجودة
    const results = Object.values(drugDatabase).filter(drug => 
        drug.name.toLowerCase().includes(query.toLowerCase()) ||
        drug.genericName.toLowerCase().includes(query.toLowerCase()) ||
        drug.usage.toLowerCase().includes(query.toLowerCase())
    );
    
    // إظهار النتائج
    displayQuickSearchResults(query, results);
}

// دالة عرض نتائج البحث السريع
function displayQuickSearchResults(query, results) {
    // إنشاء أو العثور على منطقة النتائج
    let resultsDiv = document.getElementById('quick-search-results');
    if (!resultsDiv) {
        resultsDiv = document.createElement('div');
        resultsDiv.id = 'quick-search-results';
        resultsDiv.className = 'quick-search-results';
        
        // إضافة الستايل
        resultsDiv.style.cssText = `
            position: fixed;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            width: 90%;
            max-width: 800px;
            max-height: 80vh;
            background: white;
            border-radius: 20px;
            box-shadow: 0 20px 60px rgba(0,0,0,0.3);
            z-index: 10000;
            overflow: hidden;
            font-family: 'Arial', sans-serif;
        `;
        
        document.body.appendChild(resultsDiv);
        
        // إضافة خلفية تعتيم
        const overlay = document.createElement('div');
        overlay.id = 'search-overlay';
        overlay.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0,0,0,0.5);
            z-index: 9999;
        `;
        overlay.onclick = () => closeQuickSearchResults();
        document.body.appendChild(overlay);
    }
    
    resultsDiv.style.display = 'block';
    
    // محتوى النتائج
    let content = `
        <div class="search-results-header" style="
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: white;
            padding: 2rem;
            text-align: center;
            position: relative;
        ">
            <button onclick="closeQuickSearchResults()" style="
                position: absolute;
                top: 1rem;
                right: 1rem;
                background: rgba(255,255,255,0.2);
                border: none;
                color: white;
                width: 40px;
                height: 40px;
                border-radius: 50%;
                cursor: pointer;
                font-size: 1.2rem;
            ">&times;</button>
            <h2 style="margin: 0 0 0.5rem 0;">نتائج البحث عن: "${query}"</h2>
            <p style="margin: 0; opacity: 0.9;">تم العثور على ${results.length} نتيجة</p>
        </div>
        <div class="search-results-content" style="
            padding: 2rem;
            max-height: 400px;
            overflow-y: auto;
        ">
    `;
    
    if (results.length === 0) {
        content += `
            <div style="text-align: center; color: #666; padding: 2rem;">
                <div style="font-size: 4rem; margin-bottom: 1rem;">🔍</div>
                <h3>لا توجد نتائج</h3>
                <p>لم نجد أي دواء يطابق كلمة البحث "${query}"</p>
                <p>جرب البحث بكلمة أخرى أو تحقق من الإملاء</p>
            </div>
        `;
    } else {
        results.forEach(drug => {
            content += `
                <div class="drug-result-card" style="
                    background: #f8f9fa;
                    border-radius: 15px;
                    padding: 1.5rem;
                    margin-bottom: 1rem;
                    border: 1px solid #e9ecef;
                    transition: transform 0.2s ease;
                " onmouseover="this.style.transform='translateY(-2px)'" onmouseout="this.style.transform='translateY(0)'">
                    <div style="display: flex; gap: 1rem; align-items: start;">
                        <div style="
                            background: linear-gradient(135deg, #667eea, #764ba2);
                            color: white;
                            width: 60px;
                            height: 60px;
                            border-radius: 12px;
                            display: flex;
                            align-items: center;
                            justify-content: center;
                            font-size: 1.5rem;
                            flex-shrink: 0;
                        ">
                            💊
                        </div>
                        <div style="flex: 1;">
                            <h3 style="margin: 0 0 0.5rem 0; color: #333; font-size: 1.2rem;">${drug.name}</h3>
                            <p style="margin: 0 0 0.5rem 0; color: #666; font-size: 0.9rem;">${drug.genericName}</p>
                            <p style="margin: 0 0 1rem 0; color: #555; line-height: 1.4;">${drug.usage}</p>
                            <div style="display: flex; gap: 1rem; flex-wrap: wrap; font-size: 0.9rem;">
                                <span style="background: #e3f2fd; color: #1976d2; padding: 0.25rem 0.75rem; border-radius: 20px;">
                                    ${getCategoryNameAr(drug.category)}
                                </span>
                                <span style="background: #f3e5f5; color: #7b1fa2; padding: 0.25rem 0.75rem; border-radius: 20px;">
                                    ${drug.price} جنيه
                                </span>
                                <span style="background: #fff3e0; color: #f57c00; padding: 0.25rem 0.75rem; border-radius: 20px;">
                                    ⭐ ${drug.rating}
                                </span>
                            </div>
                            <div style="margin-top: 1rem;">
                                <button onclick="showDrugFullDetails('${drug.name}')" style="
                                    background: linear-gradient(135deg, #667eea, #764ba2);
                                    color: white;
                                    border: none;
                                    padding: 0.5rem 1rem;
                                    border-radius: 8px;
                                    cursor: pointer;
                                    font-size: 0.9rem;
                                    transition: opacity 0.2s ease;
                                " onmouseover="this.style.opacity='0.9'" onmouseout="this.style.opacity='1'">
                                    عرض التفاصيل الكاملة
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            `;
        });
    }
    
    content += '</div>';
    resultsDiv.innerHTML = content;
}

// دالة إغلاق نتائج البحث
function closeQuickSearchResults() {
    const resultsDiv = document.getElementById('quick-search-results');
    const overlay = document.getElementById('search-overlay');
    
    if (resultsDiv) {
        resultsDiv.style.display = 'none';
    }
    
    if (overlay) {
        overlay.remove();
    }
}

// دالة عرض التفاصيل الكاملة للدواء
function showDrugFullDetails(drugName) {
    const drug = drugDatabase[drugName];
    if (!drug) return;
    
    closeQuickSearchResults();
    
    // إنشاء نافذة التفاصيل
    const detailsModal = document.createElement('div');
    detailsModal.id = 'drug-details-modal';
    detailsModal.style.cssText = `
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        width: 90%;
        max-width: 900px;
        max-height: 90vh;
        background: white;
        border-radius: 20px;
        box-shadow: 0 25px 80px rgba(0,0,0,0.4);
        z-index: 10001;
        overflow: hidden;
        font-family: 'Arial', sans-serif;
    `;
    
    detailsModal.innerHTML = `
        <div class="drug-details-header" style="
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: white;
            padding: 2rem;
            text-align: center;
            position: relative;
        ">
            <button onclick="closeDrugDetails()" style="
                position: absolute;
                top: 1rem;
                right: 1rem;
                background: rgba(255,255,255,0.2);
                border: none;
                color: white;
                width: 40px;
                height: 40px;
                border-radius: 50%;
                cursor: pointer;
                font-size: 1.2rem;
            ">&times;</button>
            <div style="font-size: 3rem; margin-bottom: 1rem;">💊</div>
            <h2 style="margin: 0 0 0.5rem 0;">${drug.name}</h2>
            <p style="margin: 0; opacity: 0.9;">${drug.genericName}</p>
        </div>
        <div class="drug-details-content" style="
            padding: 2rem;
            max-height: 500px;
            overflow-y: auto;
        ">
            <div class="info-grid" style="display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 1.5rem;">
                <div class="info-card" style="background: #f8f9fa; border-radius: 15px; padding: 1.5rem; border: 1px solid #e9ecef;">
                    <h3 style="color: #495057; margin-bottom: 1rem; display: flex; align-items: center; gap: 0.5rem;">
                        <span style="color: #28a745;">ℹ️</span> معلومات أساسية
                    </h3>
                    <p><strong>الاستخدام:</strong> ${drug.usage}</p>
                    <p><strong>الشركة المصنعة:</strong> ${drug.manufacturer}</p>
                    <p><strong>التقييم:</strong> ⭐ ${drug.rating}/5</p>
                    <p><strong>السعر:</strong> ${drug.price} جنيه</p>
                </div>
                
                <div class="info-card" style="background: #f8f9fa; border-radius: 15px; padding: 1.5rem; border: 1px solid #e9ecef;">
                    <h3 style="color: #495057; margin-bottom: 1rem; display: flex; align-items: center; gap: 0.5rem;">
                        <span style="color: #17a2b8;">⚕️</span> الجرعة
                    </h3>
                    <p>${drug.dosage}</p>
                </div>
                
                <div class="info-card" style="background: #f8f9fa; border-radius: 15px; padding: 1.5rem; border: 1px solid #e9ecef;">
                    <h3 style="color: #495057; margin-bottom: 1rem; display: flex; align-items: center; gap: 0.5rem;">
                        <span style="color: #ffc107;">⚠️</span> الآثار الجانبية
                    </h3>
                    <p>${drug.sideEffects}</p>
                </div>
                
                <div class="info-card" style="background: #f8f9fa; border-radius: 15px; padding: 1.5rem; border: 1px solid #e9ecef;">
                    <h3 style="color: #495057; margin-bottom: 1rem; display: flex; align-items: center; gap: 0.5rem;">
                        <span style="color: #dc3545;">🚫</span> موانع الاستعمال
                    </h3>
                    <p>${drug.contraindications.join('، ')}</p>
                </div>
                
                <div class="info-card" style="background: #f8f9fa; border-radius: 15px; padding: 1.5rem; border: 1px solid #e9ecef;">
                    <h3 style="color: #495057; margin-bottom: 1rem; display: flex; align-items: center; gap: 0.5rem;">
                        <span style="color: #6f42c1;">🔄</span> التفاعلات الدوائية
                    </h3>
                    <p>${drug.interactions.join('، ')}</p>
                </div>
                
                <div class="info-card" style="background: #f8f9fa; border-radius: 15px; padding: 1.5rem; border: 1px solid #e9ecef;">
                    <h3 style="color: #495057; margin-bottom: 1rem; display: flex; align-items: center; gap: 0.5rem;">
                        <span style="color: #20c997;">📦</span> الحفظ والتخزين
                    </h3>
                    <p>${drug.storage}</p>
                </div>
            </div>
            
            <div class="alternatives-section" style="margin-top: 2rem; background: #e3f2fd; border-radius: 15px; padding: 1.5rem;">
                <h3 style="color: #1976d2; margin-bottom: 1rem;">البدائل المتاحة:</h3>
                <div style="display: flex; gap: 0.5rem; flex-wrap: wrap;">
                    ${drug.alternatives.map(alt => `
                        <span style="background: white; color: #1976d2; padding: 0.5rem 1rem; border-radius: 20px; border: 1px solid #1976d2; font-size: 0.9rem;">
                            ${alt}
                        </span>
                    `).join('')}
                </div>
            </div>
            
            <div class="warning-section" style="margin-top: 1.5rem; background: #fff3cd; border-radius: 15px; padding: 1.5rem; border-left: 4px solid #ffc107;">
                <h3 style="color: #856404; margin-bottom: 0.5rem;">⚠️ تحذيرات مهمة</h3>
                <p style="color: #856404; margin: 0;">${drug.warningsAr}</p>
            </div>
        </div>
    `;
    
    // إضافة خلفية تعتيم
    const overlay = document.createElement('div');
    overlay.id = 'details-overlay';
    overlay.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0,0,0,0.6);
        z-index: 10000;
    `;
    overlay.onclick = () => closeDrugDetails();
    
    document.body.appendChild(overlay);
    document.body.appendChild(detailsModal);
}

// دالة إغلاق تفاصيل الدواء
function closeDrugDetails() {
    const modal = document.getElementById('drug-details-modal');
    const overlay = document.getElementById('details-overlay');
    
    if (modal) modal.remove();
    if (overlay) overlay.remove();
}


// متغيرات عامة لصفحة التداخلات
let addedDrugsForInteraction = [];

// دالة تهيئة صفحة التداخلات
function initializeInteractionChecker() {
    const drugInput = document.getElementById('drugInput');
    const addDrugBtn = document.getElementById('addDrugBtn');
    const checkBtn = document.getElementById('checkInteractionsBtn');
    const clearBtn = document.getElementById('clearAllBtn');

    if (drugInput && addDrugBtn) {
        // إضافة دواء بالضغط على Enter
        drugInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                addDrug();
            }
        });

        // إضافة دواء بالزر
        addDrugBtn.addEventListener('click', addDrug);
    }

    if (checkBtn) {
        checkBtn.addEventListener('click', checkInteractions);
    }

    if (clearBtn) {
        clearBtn.addEventListener('click', clearAllDrugs);
    }
}

// دالة إضافة دواء
function addDrug() {
    const drugInput = document.getElementById('drugInput');
    const drugName = drugInput.value.trim();

    if (!drugName) {
        alert('الرجاء إدخال اسم الدواء');
        return;
    }

    // التحقق من عدم تكرار الدواء
    if (addedDrugsForInteraction.includes(drugName)) {
        alert('هذا الدواء موجود بالفعل في القائمة');
        return;
    }

    // إضافة الدواء للقائمة
    addedDrugsForInteraction.push(drugName);
    drugInput.value = '';
    
    updateDrugsList();
    updateCheckButton();
}

// دالة تحديث قائمة الأدوية
function updateDrugsList() {
    const drugsList = document.getElementById('drugsList');
    
    if (addedDrugsForInteraction.length === 0) {
        drugsList.innerHTML = '<p class="empty-state">لم يتم إضافة أي أدوية بعد</p>';
    } else {
        drugsList.innerHTML = addedDrugsForInteraction.map(drug => 
            `<div class="drug-tag">
                <span>${drug}</span>
                <button class="remove-drug" onclick="removeDrug('${drug}')">&times;</button>
            </div>`
        ).join('');
    }
}

// دالة حذف دواء
function removeDrug(drugName) {
    const index = addedDrugsForInteraction.indexOf(drugName);
    if (index > -1) {
        addedDrugsForInteraction.splice(index, 1);
        updateDrugsList();
        updateCheckButton();
    }
}

// دالة مسح جميع الأدوية
function clearAllDrugs() {
    if (addedDrugsForInteraction.length === 0) {
        return;
    }
    
    if (confirm('هل أنت متأكد من حذف جميع الأدوية؟')) {
        addedDrugsForInteraction = [];
        updateDrugsList();
        updateCheckButton();
        hideInteractionResults();
    }
}

// دالة تحديث حالة زر الفحص
function updateCheckButton() {
    const checkBtn = document.getElementById('checkInteractionsBtn');
    if (checkBtn) {
        checkBtn.disabled = addedDrugsForInteraction.length < 2;
    }
}

// دالة فحص التداخلات
function checkInteractions() {
    if (addedDrugsForInteraction.length < 2) {
        alert('يجب إضافة دوائين على الأقل للفحص');
        return;
    }

    // إظهار التحميل
    showLoading('جاري فحص التداخلات...');
    
    // محاكاة عملية الفحص
    setTimeout(() => {
        hideLoading();
        displayInteractionResults();
    }, 2000);
}

// دالة عرض نتائج التداخلات
function displayInteractionResults() {
    const resultsSection = document.getElementById('interactionResults');
    const summaryElement = document.getElementById('resultsSummary');
    const containerElement = document.getElementById('interactionsContainer');

    if (!resultsSection || !summaryElement || !containerElement) return;

    // بيانات تجريبية للتداخلات
    const sampleInteractions = generateSampleInteractions();
    
    // تحديث الملخص
    summaryElement.textContent = `تم فحص ${addedDrugsForInteraction.length} أدوية ووجد ${sampleInteractions.length} تفاعل محتمل`;
    
    // تحديث النتائج
    containerElement.innerHTML = sampleInteractions.map(interaction => `
        <div class="interaction-card">
            <div class="interaction-header">
                <h3 class="interaction-title">${interaction.drug1} + ${interaction.drug2}</h3>
                <span class="severity-badge ${interaction.severity}">${getSeverityText(interaction.severity)}</span>
            </div>
            <p class="interaction-description">${interaction.description}</p>
            <div class="interaction-advice">
                <i class="fas ${getSeverityIcon(interaction.severity)}"></i>
                ${interaction.advice}
            </div>
        </div>
    `).join('');
    
    resultsSection.style.display = 'block';
    
    // التمرير للنتائج
    resultsSection.scrollIntoView({ behavior: 'smooth' });
}

// دالة إنتاج بيانات تجريبية للتداخلات
function generateSampleInteractions() {
    const interactions = [];
    const possibleInteractions = [
        {
            drugs: ['بانادول', 'وارفارين'],
            severity: 'moderate',
            description: 'قد يزيد الباراسيتامول من تأثير الوارفارين المضاد للتخثر',
            advice: 'يُنصح بمراقبة مستوى التخثر عند الاستخدام المتزامن'
        },
        {
            drugs: ['أموكسيسيلين', 'حبوب منع الحمل'],
            severity: 'mild',
            description: 'قد يقلل المضاد الحيوي من فعالية وسائل منع الحمل الهرمونية',
            advice: 'استخدم وسائل إضافية لمنع الحمل أثناء العلاج'
        },
        {
            drugs: ['فولتارين', 'أسبرين'],
            severity: 'severe',
            description: 'يزيد خطر النزيف والقرح المعدية بشكل كبير',
            advice: 'تجنب الاستخدام المتزامن واستشر الطبيب فوراً'
        }
    ];

    // البحث عن تفاعلات محتملة بين الأدوية المضافة
    for (let i = 0; i < addedDrugsForInteraction.length; i++) {
        for (let j = i + 1; j < addedDrugsForInteraction.length; j++) {
            const drug1 = addedDrugsForInteraction[i];
            const drug2 = addedDrugsForInteraction[j];
            
            // البحث عن تفاعل معروف
            const knownInteraction = possibleInteractions.find(interaction => 
                (interaction.drugs.includes(drug1) && interaction.drugs.includes(drug2))
            );
            
            if (knownInteraction) {
                interactions.push({
                    drug1,
                    drug2,
                    severity: knownInteraction.severity,
                    description: knownInteraction.description,
                    advice: knownInteraction.advice
                });
            } else {
                // إنتاج تفاعل عشوائي للعرض
                const randomSeverity = ['mild', 'moderate'][Math.floor(Math.random() * 2)];
                interactions.push({
                    drug1,
                    drug2,
                    severity: randomSeverity,
                    description: 'لم يتم العثور على تفاعلات مؤكدة، لكن يُنصح بالحذر',
                    advice: 'استشر الطبيب أو الصيدلي للتأكد من الأمان'
                });
            }
        }
    }

    return interactions;
}

// دوال مساعدة
function getSeverityText(severity) {
    const severityMap = {
        'mild': 'خفيف',
        'moderate': 'متوسط',
        'severe': 'خطير'
    };
    return severityMap[severity] || severity;
}

function getSeverityIcon(severity) {
    const iconMap = {
        'mild': 'fa-info-circle',
        'moderate': 'fa-exclamation-triangle',
        'severe': 'fa-times-circle'
    };
    return iconMap[severity] || 'fa-info-circle';
}

// دالة إخفاء نتائج التداخلات
function hideInteractionResults() {
    const resultsSection = document.getElementById('interactionResults');
    if (resultsSection) {
        resultsSection.style.display = 'none';
    }
}

// دالة إظهار التحميل
function showLoading(message = 'جاري التحميل...') {
    const loadingOverlay = document.getElementById('loadingOverlay');
    if (loadingOverlay) {
        const loadingText = loadingOverlay.querySelector('p');
        if (loadingText) {
            loadingText.textContent = message;
        }
        loadingOverlay.style.display = 'flex';
    }
}

// دالة إخفاء التحميل
function hideLoading() {
    const loadingOverlay = document.getElementById('loadingOverlay');
    if (loadingOverlay) {
        loadingOverlay.style.display = 'none';
    }
}

// تهيئة صفحة التداخلات عند تحميل الصفحة
document.addEventListener('DOMContentLoaded', function() {
    // التحقق من أننا في صفحة التداخلات
    if (window.location.pathname.includes('interaction-checker') || document.getElementById('drugInput')) {
        initializeInteractionChecker();
    }
});







// ===== EXPORT FUNCTIONS =====
window.changePage = changePage;
window.showDrugDetails = showDrugDetails;
window.startDrugAnalysis = startDrugAnalysis;
window.startInteractionCheck = startInteractionCheck;
window.startDrugIdentification = startDrugIdentification;
window.quickSearch = quickSearch;
window.closeQuickSearchResults = closeQuickSearchResults;
window.showDrugFullDetails = showDrugFullDetails;
window.closeDrugDetails = closeDrugDetails;
window.addDrug = addDrug;
window.removeDrug = removeDrug;
window.clearAllDrugs = clearAllDrugs;
window.checkInteractions = checkInteractions;
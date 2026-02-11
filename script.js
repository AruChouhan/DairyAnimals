import breeds from './data.js';

let compareList = JSON.parse(localStorage.getItem('compareList')) || [];

document.addEventListener('DOMContentLoaded', () => {

    // Navbar Scroll (Cleaner, White)
    window.addEventListener('scroll', () => {
        const nav = document.querySelector('.navbar');
        if (window.scrollY > 10) nav.style.boxShadow = "0 4px 20px rgba(0,0,0,0.08)";
        else nav.style.boxShadow = "0 2px 20px rgba(0,0,0,0.04)";
    });

    injectAds();
    updateCompareBar();

    const path = window.location.pathname;
    if (path.includes('index.html') || path === '/' || path.endsWith('/')) {
        renderHome();
    } else if (path.includes('breeds.html')) {
        renderBreedList();
    } else if (path.includes('details.html')) {
        renderDetails();
    } else if (path.includes('compare.html')) {
        renderComparison();
    }
});

function renderHome() {
    const container = document.getElementById('featured-breeds');
    if (!container) return;
    // Top 3 for Midwest cleaner look
    const featuredIds = [101, 201, 301];
    const featured = breeds.filter(b => featuredIds.includes(b.id));
    container.innerHTML = featured.map(b => createCard(b)).join('');
}

function renderBreedList() {
    const container = document.getElementById('breeds-container');
    const filterSelect = document.getElementById('type-filter');
    if (!container) return;

    const params = new URLSearchParams(window.location.search);
    const initialFilter = params.get('filter') || 'all';
    if (filterSelect) filterSelect.value = initialFilter;

    function display(items) {
        if (items.length === 0) {
            container.innerHTML = '<p style="grid-column:1/-1; text-align:center; padding:3rem; color:#888;">No breeds found.</p>';
            return;
        }
        container.innerHTML = items.map((breed, i) => {
            return createCard(breed);
        }).join('');
    }

    display(initialFilter === 'all' ? breeds : breeds.filter(b => b.type === initialFilter));

    if (filterSelect) {
        filterSelect.addEventListener('change', (e) => {
            const val = e.target.value;
            display(val === 'all' ? breeds : breeds.filter(b => b.type === val));
        });
    }
}

function createCard(breed) {
    return `
        <div class="card">
            <span class="card-tag">${breed.type}</span>
            <div class="card-img">
                <img src="${breed.image}" alt="${breed.name}">
            </div>
            <div class="card-body">
                <h3>${breed.name}</h3>
                <p style="color:#777; font-size:0.9rem;">Native to ${breed.origin}</p>
                
                <div class="stat-row">
                    <div class="stat">
                        <small>Yield</small>
                        <strong>${breed.yield} L</strong>
                    </div>
                    <div class="stat">
                        <small>Fat</small>
                        <strong>${breed.fat}%</strong>
                    </div>
                     <div class="stat">
                        <small>Est. Price</small>
                        <strong>${breed.price.split('-')[0]}</strong>
                    </div>
                </div>

                <div style="margin-top:1.5rem; display:flex; gap:10px;">
                    <a href="details.html?id=${breed.id}" class="btn" style="flex:1; text-align:center; padding:0.8rem 0; font-size:0.9rem; border-radius:10px; box-shadow:none;">View Details</a>
                    <button onclick="window.addToCompare(${breed.id})" class="btn btn-secondary" style="padding:0 1.2rem; border-radius:10px; font-size:1.2rem;">+</button>
                </div>
            </div>
        </div>
    `;
}

function renderDetails() {
    const params = new URLSearchParams(window.location.search);
    const id = parseInt(params.get('id'));
    const breed = breeds.find(b => b.id === id);
    if (!breed) return;

    document.title = `${breed.name} - DairyBreeds`;
    document.getElementById('bc-name').textContent = breed.name;

    document.getElementById('breed-name').textContent = breed.name;
    document.getElementById('breed-img').src = breed.image;
    document.getElementById('breed-desc').textContent = breed.desc;
    document.getElementById('stat-yield').textContent = breed.yield;
    document.getElementById('stat-fat').textContent = breed.fat;
    document.getElementById('stat-price').textContent = breed.price;
    document.getElementById('stat-origin').textContent = breed.origin;

    // Chart logic placeholder (keeping simple for this update)
}

function renderComparison() {
    // Keeping existing logic
    const container = document.getElementById('comparison-container');
    if (!container) return;

    if (compareList.length < 2) {
        container.innerHTML = `<div class="text-center" style="padding:4rem;"><h3>Start Comparing</h3><a href="breeds.html" class="btn" style="margin-top:1rem;">Browse Breeds</a></div>`;
        return;
    }

    const items = compareList.map(id => breeds.find(b => b.id === id));
    container.innerHTML = `
        <div style="overflow-x:auto; background:white; border-radius:12px; box-shadow:0 10px 40px rgba(0,0,0,0.05); padding:1rem;">
            <table>
                <thead>
                    <tr>
                        <th>Metric</th>
                        ${items.map(i => `<th>${i.name} <br><small style="font-weight:400; color:#888;">${i.type}</small></th>`).join('')}
                    </tr>
                </thead>
                <tbody>
                    <tr><td>Image</td>${items.map(i => `<td><img src="${i.image}" style="width:100px; height:80px; object-fit:cover; border-radius:8px;"></td>`).join('')}</tr>
                    <tr><td>Yield</td>${items.map(i => `<td><strong>${i.yield} L</strong></td>`).join('')}</tr>
                    <tr><td>Fat</td>${items.map(i => `<td>${i.fat}%</td>`).join('')}</tr>
                    <tr><td>Price</td>${items.map(i => `<td>${i.price}</td>`).join('')}</tr>
                </tbody>
            </table>
        </div>
    `;
}

function updateCompareBar() {
    let bar = document.getElementById('compare-bar');
    if (!bar && compareList.length > 0) {
        document.body.insertAdjacentHTML('beforeend', `
            <div id="compare-bar" style="position:fixed; bottom:30px; right:30px; background:white; padding:10px 20px; border-radius:50px; box-shadow:0 10px 30px rgba(0,0,0,0.15); z-index:2000; display:flex; gap:15px; align-items:center;">
                <span style="font-weight:700; color:#333;">${compareList.length} Selected</span>
                <a href="compare.html" class="btn" style="padding:0.5rem 1.2rem; font-size:0.85rem; box-shadow:none;">Compare</a>
                <button onclick="window.clearCompare()" style="background:none; border:none; color:#999; cursor:pointer; font-size:1.2rem;">&times;</button>
            </div>
        `);
    } else if (bar && compareList.length === 0) {
        bar.remove();
    } else if (bar) {
        bar.querySelector('span').textContent = `${compareList.length} Selected`;
    }
}

function injectAds() {
    // Placeholder logic
}

window.addToCompare = (id) => {
    if (!compareList.includes(id)) {
        if (compareList.length >= 3) { alert('Limit 3'); return; }
        compareList.push(id);
        localStorage.setItem('compareList', JSON.stringify(compareList));
        updateCompareBar();
    }
};

window.clearCompare = () => {
    compareList = [];
    localStorage.removeItem('compareList');
    updateCompareBar();
};

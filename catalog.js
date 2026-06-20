document.addEventListener('DOMContentLoaded', () => {
    // 1. Core Inventory Data Matrix Objects Array
    const productInventoryDataset = [
        { id: 1, title: "Pro Gaming Mouse", category: "electronics", price: 65.00, color: "#4f46e5" },
        { id: 2, title: "Leather Running Shoes", category: "apparel", price: 120.00, color: "#059669" },
        { id: 3, title: "Mechanical Keyboard", category: "electronics", price: 95.00, color: "#7c3aed" },
        { id: 4, title: "Waterproof Windbreaker", category: "apparel", price: 85.00, color: "#dc2626" },
        { id: 5, title: "Adjustable Dumbbell Set", category: "fitness", price: 240.00, color: "#ea580c" },
        { id: 6, title: "Yoga Mat Combo Pack", category: "fitness", price: 40.00, color: "#db2777" }
    ];

    // Global filtering trace states
    let activeFilterCategory = "all";
    let activeSearchString = "";

    // DOM layout element reference node tracking pointers
    const catalogGridTarget = document.getElementById('catalog-grid-target');
    const searchBox = document.getElementById('search-box');
    const filterGroup = document.getElementById('filter-group');
    const noProductsNotice = document.getElementById('no-products-notice');

    // 2. Primary Layout Generator Filter Engine
    const renderCatalogView = () => {
        // Remove pre-existing card node chains (excluding the embedded warning box)
        const activeCards = catalogGridTarget.querySelectorAll('.product-card');
        activeCards.forEach(card => card.remove());

        // Process conditional data matrices match filtering rules
        const filteredProductsList = productInventoryDataset.filter(product => {
            const matchesCategory = activeFilterCategory === "all" || product.category === activeFilterCategory;
            const matchesSearchQuery = product.title.toLowerCase().includes(activeSearchString.toLowerCase());
            return matchesCategory && matchesSearchQuery;
        });

        // 3. UI Assessment State Verification Block
        if (filteredProductsList.length === 0) {
            noProductsNotice.style.display = 'block';
            return;
        } else {
            noProductsNotice.style.display = 'none';
        }

        // 4. Component Builder Loop Execution
        filteredProductsList.forEach(product => {
            const itemCardWrapper = document.createElement('div');
            itemCardWrapper.classList.add('product-card');

            itemCardWrapper.innerHTML = `
                <div class="product-img-holder" style="background-color: ${product.color};">
                    ${product.category}
                </div>
                <div class="product-details">
                    <span class="product-category">${product.category}</span>
                    <h3 class="product-title">${product.title}</h3>
                    <div class="product-price">$${product.price.toFixed(2)}</div>
                </div>
            `;
            catalogGridTarget.appendChild(itemCardWrapper);
        });
    };

    // 5. Interactive Event Loop Input Interceptors
    searchBox.addEventListener('input', (e) => {
        activeSearchString = e.target.value;
        renderCatalogView();
    });

    filterGroup.addEventListener('click', (e) => {
        if (e.target.classList.contains('filter-btn')) {
            // Drop styling state markers from other buttons
            filterGroup.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active'));
            
            // Set clicked target as active element highlight
            e.target.classList.add('active');

            // Synchronize variables parameters and execute view reload
            activeFilterCategory = e.target.getAttribute('data-category');
            renderCatalogView();
        }
    });

    // Run structural initialization execution loop sequence mapping
    renderCatalogView();
});
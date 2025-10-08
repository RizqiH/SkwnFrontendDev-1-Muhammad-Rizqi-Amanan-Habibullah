$(document).ready(function() {
    let allProducts = [];
    let currentCategory = 'all';

    const urlParams = new URLSearchParams(window.location.search);
    const categoryParam = urlParams.get('category');
    if (categoryParam) {
        currentCategory = categoryParam;
    }

    function fetchFurniture() {
        $.ajax({
            url: 'https://dummyjson.com/products/category/furniture',
            method: 'GET',
            timeout: 10000,
            success: function(response) {
                allProducts = response.products;
                displayProducts(allProducts);
                updateFilterButtons();
            },
            error: function() {
                $('#furniture-grid').html('<p style="text-align: center; padding: 60px;">Failed to load products</p>');
            }
        });
    }

    function displayProducts(productsToShow) {
        const $grid = $('#furniture-grid');
        $grid.empty();

        productsToShow.forEach(product => {
            const $card = $('<div class="product-grid-card"></div>');
            $card.css('background-image', `url(${product.images[0] || product.thumbnail})`);
            
            const $info = $(`
                <div class="product-grid-info">
                    <div class="product-grid-price">$${Math.round(product.price)}</div>
                    <h3 class="product-grid-name">${product.title}</h3>
                    <p class="product-grid-brand">${product.brand}</p>
                </div>
            `);
            
            $card.append($info);
            $grid.append($card);
        });
    }

    function updateFilterButtons() {
        $(`.filter-btn[data-category="${currentCategory}"]`).addClass('active');
    }

    $('.filter-btn').on('click', function() {
        $('.filter-btn').removeClass('active');
        $(this).addClass('active');
        
        const category = $(this).data('category');
        currentCategory = category;
        
        if (category === 'all') {
            displayProducts(allProducts);
        } else {
            const filtered = allProducts.filter(p => 
                p.title.toLowerCase().includes(category) || 
                p.tags.some(tag => tag.toLowerCase().includes(category))
            );
            displayProducts(filtered.length > 0 ? filtered : allProducts);
        }
    });

    $('.btn-hamburger').on('click', function() {
        $('.mobile-menu').addClass('active');
        $('.mobile-menu-overlay').addClass('active');
        $('body').css('overflow', 'hidden');
    });

    $('.btn-close-menu, .mobile-menu-overlay').on('click', function() {
        $('.mobile-menu').removeClass('active');
        $('.mobile-menu-overlay').removeClass('active');
        $('body').css('overflow', '');
    });

    $('.mobile-nav a').on('click', function() {
        $('.mobile-menu').removeClass('active');
        $('.mobile-menu-overlay').removeClass('active');
        $('body').css('overflow', '');
    });

    fetchFurniture();
});


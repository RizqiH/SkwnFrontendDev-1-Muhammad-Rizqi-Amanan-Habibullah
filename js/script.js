$(document).ready(function() {
    let currentSlide = 0;
    let products = [];
    let isAutoPlaying = true;
    let autoPlayInterval;

    function fetchProducts() {
        $.ajax({
            url: 'https://dummyjson.com/products/category/furniture',
            method: 'GET',
            timeout: 10000,
            success: function(response) {
                products = response.products.map((item) => ({
                    id: item.id,
                    title: item.title,
                    description: item.description,
                    price: Math.round(item.price),
                    discount: item.discountPercentage,
                    rating: item.rating,
                    stock: item.stock,
                    brand: item.brand,
                    category: item.category,
                    image: item.images && item.images.length > 0 ? item.images[0] : item.thumbnail,
                    thumbnail: item.thumbnail,
                    images: item.images || []
                }));
                
                renderProducts();
                updateHeroImage();
                updateRecommendationImages('Living Room');
                showNotification(`${products.length} products loaded`, 'success');
            },
            error: function(xhr, status, error) {
                showNotification('Unable to load products. Please refresh.', 'error');
                $('.products-carousel').html('<p style="color: #E5F0B6; text-align: center; padding: 60px 20px;">Failed to load products. Please refresh.</p>');
            }
        });
    }

    function updateHeroImage() {
        if (products.length > 0 && products[0].image) {
            $('.hero-image img').attr('src', products[0].image);
            $('.hero-image .product-name').text(products[0].title);
            $('.hero-image .product-price').text(`$${products[0].price}`);
        }
    }

    function renderProducts() {
        if (products.length === 0) return;

        $('.product-card').each(function(index) {
            const productIndex = (currentSlide + index) % products.length;
            const product = products[productIndex];
            
            if (product && product.image) {
                $(this)
                    .attr('data-id', product.id)
                    .attr('data-brand', product.brand || '')
                    .css({
                        'background-image': `url(${product.image})`,
                        'background-size': 'cover',
                        'background-position': 'center'
                    });
                
                $(this).find('.product-name').text(product.title);
                $(this).find('.product-price').text(`$${product.price}`);
            }
        });
        
        updateActiveCard();
    }

    function updateActiveCard() {
        $('.product-card').removeClass('active');
        $('.product-card').eq(0).addClass('active');
    }

    function nextSlide() {
        currentSlide = (currentSlide + 1) % products.length;
        slideCarousel('next');
    }

    function prevSlide() {
        currentSlide = (currentSlide - 1 + products.length) % products.length;
        slideCarousel('prev');
    }

    function slideCarousel(direction) {
        const $wrapper = $('.products-wrapper');
        const isMobile = $(window).width() <= 768;
        const cardWidth = isMobile ? 179 : 336;
        
        if (direction === 'next') {
            $wrapper.css('transform', `translateX(-${cardWidth}px)`);
        } else {
            $wrapper.css('transform', `translateX(${cardWidth}px)`);
        }
        
        const transitionTime = isMobile ? 400 : 600;
        
        setTimeout(() => {
            $wrapper.css('transition', 'none');
            
            if (direction === 'next') {
                $wrapper.append($wrapper.find('.product-card').first());
            } else {
                $wrapper.prepend($wrapper.find('.product-card').last());
            }
            
            $wrapper.css('transform', 'translateX(0)');
            renderProducts();
            
            setTimeout(() => {
                const easing = isMobile ? 
                    'transform 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94)' :
                    'transform 0.6s cubic-bezier(0.34, 1.56, 0.64, 1)';
                $wrapper.css('transition', easing);
            }, 30);
        }, transitionTime);
    }

    function startAutoPlay() {
        autoPlayInterval = setInterval(() => {
            if (isAutoPlaying && products.length > 0) {
                nextSlide();
            }
        }, 3500);
    }

    function stopAutoPlay() {
        clearInterval(autoPlayInterval);
        isAutoPlaying = false;
    }

    $('.carousel-btn.next').on('click', function() {
        stopAutoPlay();
        nextSlide();
    });

    $('.carousel-btn.prev').on('click', function() {
        stopAutoPlay();
        prevSlide();
    });

    $('.products-carousel').on('mouseenter', function() {
        isAutoPlaying = false;
    }).on('mouseleave', function() {
        isAutoPlaying = true;
    });

    $('.accordion-item').on('click', function() {
        const isActive = $(this).hasClass('active');
        
        $('.accordion-item').removeClass('active');
        
        if (!isActive) {
            $(this).addClass('active');
        }
        
        updateRecommendationImages($(this).find('.accordion-header').text());
    });

    function updateRecommendationImages(category) {
        if (products.length === 0) return;
        
        $('.rec-image').each(function(index) {
            const product = products[index % products.length];
            if (product && product.images && product.images[index % product.images.length]) {
                $(this).css('background-image', `url(${product.images[index % product.images.length]})`);
            } else if (product && product.image) {
                $(this).css('background-image', `url(${product.image})`);
            }
        });
    }

    $('.newsletter-form').on('submit', function(e) {
        e.preventDefault();
        const email = $('.email-input').val();
        
        if (email && validateEmail(email)) {
            $.ajax({
                url: 'https://jsonplaceholder.typicode.com/posts',
                method: 'POST',
                contentType: 'application/json',
                data: JSON.stringify({
                    title: 'Newsletter Subscription',
                    body: email,
                    userId: 1,
                    email: email,
                    newsletter: true,
                    timestamp: new Date().toISOString()
                }),
                timeout: 10000,
                success: function(response) {
                    $('.email-input').val('');
                    showNotification('Thank you for subscribing!', 'success');
                },
                error: function(xhr, status, error) {
                    showNotification('Subscription failed. Please try again.', 'error');
                }
            });
        } else {
            showNotification('Please enter a valid email', 'error');
        }
    });

    function validateEmail(email) {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(email);
    }

    function showNotification(message, type) {
        const bgColor = type === 'success' ? '#E5F0B6' : '#ff6b6b';
        const notification = $('<div>')
            .css({
                position: 'fixed',
                top: '160px',
                right: '30px',
                padding: '20px 30px',
                background: bgColor,
                color: '#2F241F',
                borderRadius: '12px',
                fontSize: '16px',
                fontWeight: '500',
                boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)',
                zIndex: 10000,
                opacity: 0,
                transform: 'translateY(-20px)',
                transition: 'all 0.3s ease'
            })
            .text(message);
        
        $('body').append(notification);
        
        setTimeout(() => {
            notification.css({
                opacity: 1,
                transform: 'translateY(0)'
            });
        }, 10);
        
        setTimeout(() => {
            notification.css({
                opacity: 0,
                transform: 'translateY(-20px)'
            });
            setTimeout(() => notification.remove(), 300);
        }, 3000);
    }

    let lastScrollTop = 0;
    $(window).on('scroll', function() {
        const scrollTop = $(this).scrollTop();
        
        if (scrollTop > lastScrollTop && scrollTop > 140) {
            $('.page-header').css('transform', 'translateY(-100%)');
        } else {
            $('.page-header').css('transform', 'translateY(0)');
        }
        
        lastScrollTop = scrollTop;

        $('.hero-content, .feature, .partner-logo, .rec-image, .product-card').each(function() {
            const elementTop = $(this).offset().top;
            const windowBottom = scrollTop + $(window).height();
            
            if (windowBottom > elementTop + 100) {
                $(this).css({
                    opacity: 1,
                    transform: 'translateY(0)'
                });
            }
        });
    });

    $('.hero-content, .feature, .partner-logo, .rec-image').css({
        opacity: 0,
        transform: 'translateY(30px)',
        transition: 'all 0.6s ease'
    });

    $('.btn-primary, .btn-secondary, .btn-view-details, .carousel-btn').on('click', function() {
        $(this).css('transform', 'scale(0.95)');
        setTimeout(() => {
            $(this).css('transform', '');
        }, 150);
    });

    $('.btn-search-catalog, .btn-primary').on('click', function(e) {
        if ($(this).text().includes('SEARCH')) {
            e.preventDefault();
            $('html, body').animate({
                scrollTop: $('.best-seller').offset().top - 140
            }, 800);
        }
    });

    $('.btn-see-more').on('click', function() {
        showNotification('Loading more products...', 'success');
    });

    $('.product-card').on('mouseenter', function() {
        if (!$(this).hasClass('active')) {
            $(this).css('opacity', '0.7');
        }
    }).on('mouseleave', function() {
        if (!$(this).hasClass('active')) {
            $(this).css('opacity', '0.5');
        }
    });

    const recImageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                $(entry.target).css({
                    opacity: 1,
                    transform: 'translateY(0)'
                });
            }
        });
    }, { threshold: 0.1 });

    $('.rec-image').each(function() {
        recImageObserver.observe(this);
    });

    $('.rec-image').on('click', function() {
        const index = $(this).index();
        $(this).css('transform', 'scale(1.05)');
        setTimeout(() => {
            $(this).css('transform', '');
        }, 200);
    });

    $(document).on('click', '.product-card', function() {
        if (!$(this).hasClass('active')) {
            const clickedIndex = $(this).index();
            const activeIdx = $('.product-card.active').index();
            const diff = clickedIndex - activeIdx;
            
            stopAutoPlay();
            
            if (diff > 0) {
                for (let i = 0; i < diff; i++) {
                    setTimeout(() => nextSlide(), i * 650);
                }
            } else if (diff < 0) {
                for (let i = 0; i < Math.abs(diff); i++) {
                    setTimeout(() => prevSlide(), i * 650);
                }
            }
        }
    });

    const heroImage = new Image();
    heroImage.onload = function() {
        $('.hero-image img').css('opacity', '1');
    };
    heroImage.src = $('.hero-image img').attr('src');

    $(window).on('load', function() {
        $('body').addClass('loaded');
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

    fetchProducts();
    startAutoPlay();

    setTimeout(() => {
        $('.hero-content').css({
            opacity: 1,
            transform: 'translateY(0)'
        });
    }, 200);
});



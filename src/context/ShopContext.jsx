import React, { createContext, useContext, useMemo, useState, useEffect } from 'react';
import { assets, popularProducts, clientReviews, teamMembers, locationData, shopLocations, blogData, collectionProducts, heroSlides, swiperLogo, happyClientReview, reelData } from '../assets/assets';

const categoryMapping = {
    "14k": "14K, 58.3%",
    "18k": "18K, 75.0%",
    "22k": "22K, 91.7%",
    "24k": "24K, 99.9%",
    "Bengles": "BANGLES",
    "BestSeller": "BEST SELLER",
    "Brecelets": "BRACELETS",
    "Brooch": "BROOCH",
    "Chain": "CHAIN",
    "Diamond": "DIAMOND",
    "Diamonds": "DIAMONDS",
    "Earring": "EARRING",
    "Earrings": "EARRINGS",
    "Gold": "GOLD",
    "Jewelry": "JEWELRY",
    "Meenakari": "MEENAKARI",
    "Necklece": "NECKLACE",
    "Neckleces": "NECKLACES",
    "NewProduct": "NEW PRODUCT",
    "NosePins": "NOSE PINS",
    "Pendant": "PENDANT",
    "Pendants": "PENDANTS",
    "PlatinumRing": "PLATINUM RING",
    "RoseGold": "ROSE GOLD",
    "Rings": "RINGS",
    "TrendingProduct": "TRENDING PRODUCT"
};

// Create the context
const ShopContext = createContext();

// Custom hook to use the shop context
export const useShop = () => {
    const context = useContext(ShopContext);
    if (!context) {
        throw new Error('useShop must be used within a ShopProvider');
    }
    return context;
};

// Provider component
export const ShopProvider = ({ children }) => {
    const [wishlist, setWishlist] = useState(() => {
        const saved = localStorage.getItem('wishlist');
        return saved ? JSON.parse(saved) : [];
    });

    const [cartItems, setCartItems] = useState(() => {
        const saved = localStorage.getItem('cartItems');
        return saved ? JSON.parse(saved) : [];
    });

    const [isCartOpen, setIsCartOpen] = useState(false);
    const [toast, setToast] = useState({ show: false, message: '', type: 'success' });

    useEffect(() => {
        localStorage.setItem('wishlist', JSON.stringify(wishlist));
    }, [wishlist]);

    useEffect(() => {
        localStorage.setItem('cartItems', JSON.stringify(cartItems));
    }, [cartItems]);

    const showToast = (message, type = 'success') => {
        setToast({ show: true, message, type });
        setTimeout(() => setToast({ show: false, message: '', type: 'success' }), 3000);
    };

    const addToWishlist = (product) => {
        if (wishlist.some(item => item.title === product.title)) {
            showToast('Already added to wishlist', 'info');
            return;
        }
        setWishlist(prev => [...prev, product]);
        showToast('Added to wishlist');
    };

    const removeFromWishlist = (productTitle) => {
        setWishlist(prev => prev.filter(item => item.title !== productTitle));
        showToast('Removed from wishlist', 'error');
    };

    const isInWishlist = (productTitle) => {
        return wishlist.some(item => item.title === productTitle);
    };

    const addToCart = (product, quantity = 1, openCart = true) => {
        const color = product.selectedColor || product.selectedVariant || 'Default';

        // Calculate new cart state based on the CURRENT state (cartItems) which is available in closure scope
        let updatedCart;
        const existing = cartItems.find(item =>
            item.title === product.title &&
            (item.selectedColor === color)
        );

        if (existing) {
            updatedCart = cartItems.map(item =>
                (item.title === product.title && item.selectedColor === color)
                    ? { ...item, quantity: item.quantity + quantity }
                    : item
            );
            showToast(`Increased ${product.title} quantity`);
        } else {
            updatedCart = [...cartItems, { ...product, selectedColor: color, quantity }];
            showToast('Added to cart');
        }

        // Apply updates
        setCartItems(updatedCart);
        localStorage.setItem('cartItems', JSON.stringify(updatedCart));
        console.log('Synchronously saved cart to localStorage:', updatedCart);

        if (openCart) {
            setIsCartOpen(true);
        }
    };

    const buyNow = (product, quantity) => {
        addToCart(product, quantity, false);
    };

    const removeFromCart = (productTitle, color) => {
        setCartItems(prev => prev.filter(item =>
            !(item.title === productTitle && item.selectedColor === color)
        ));
        showToast('Removed from cart', 'error');
    };

    const updateQuantity = (productTitle, color, quantity) => {
        if (quantity < 1) return;
        setCartItems(prev => prev.map(item =>
            (item.title === productTitle && item.selectedColor === color)
                ? { ...item, quantity }
                : item
        ));
    };

    const cartSubtotal = useMemo(() => {
        return cartItems.reduce((total, item) => total + (item.price * item.quantity), 0);
    }, [cartItems]);

    const toggleCart = () => setIsCartOpen(!isCartOpen);

    const groupedCategories = useMemo(() => {
        if (!collectionProducts) return [];

        const groups = collectionProducts.reduce((acc, product) => {
            const cat = product.category;
            if (!acc[cat]) {
                acc[cat] = {
                    name: categoryMapping[cat] || cat.toUpperCase(),
                    count: 0,
                    image: product.images[0]
                };
            }
            acc[cat].count += 1;
            return acc;
        }, {});

        return Object.entries(groups).map(([key, value]) => ({
            id: key,
            ...value
        })).sort((a, b) => {
            const order = ["14k", "18k", "22k", "24k"];
            const indexA = order.indexOf(a.id);
            const indexB = order.indexOf(b.id);

            if (indexA !== -1 && indexB !== -1) return indexA - indexB;
            if (indexA !== -1) return -1;
            if (indexB !== -1) return 1;

            return a.name.localeCompare(b.name);
        });
    }, []);

    // Function to get a product by ID
    const getProductById = (productId) => {
        const allProducts = [...collectionProducts, ...popularProducts];
        return allProducts.find(p => p.id === parseInt(productId)) || null;
    };

    const value = {
        assets,
        popularProducts,
        clientReviews,
        teamMembers,
        locationData,
        shopLocations,
        blogData,
        collectionProducts,
        groupedCategories,
        heroSlides,
        swiperLogo,
        happyClientReview,
        reelData,
        getProductById,
        wishlist,
        addToWishlist,
        removeFromWishlist,
        isInWishlist,
        cartItems,
        addToCart,
        buyNow,
        removeFromCart,
        updateQuantity,
        cartSubtotal,
        isCartOpen,
        setIsCartOpen,
        toggleCart,
        toast,
        setToast,
        promobar_img1: assets.promobar_img1,
        promobar_img2: assets.promobar_img2,
        Home_section_video: assets.Home_section_video
    };

    return (
        <ShopContext.Provider value={value}>
            {children}
        </ShopContext.Provider>
    );
};

export default ShopContext;

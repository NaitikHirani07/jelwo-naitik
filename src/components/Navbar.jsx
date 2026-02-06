import React, { useState, useRef, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useShop } from '../context/ShopContext';

import { FiSearch, FiUser, FiHeart, FiShoppingBag, FiPhone, FiHome, FiChevronDown, FiArrowLeft, FiArrowRight, FiChevronRight, FiMenu, FiX, FiPlus, FiMinus } from 'react-icons/fi';

const SearchIcon = FiSearch;
const UserIcon = FiUser;
const HeartIcon = FiHeart;
const ShoppingBagIcon = FiShoppingBag;
const PhoneIcon = FiPhone;
const HomeIcon = FiHome;
const ChevronDownIcon = FiChevronDown;
const ArrowLeftIcon = FiArrowLeft;
const ArrowRightIcon = FiArrowRight;
const ChevronRightIcon = FiChevronRight;
const MenuIcon = FiMenu;
const CloseIcon = FiX;
const PlusIcon = FiPlus;
const MinusIcon = FiMinus;

const Navbar = () => {
    const navigate = useNavigate();
    const { assets, popularProducts, wishlist, cartItems, setIsCartOpen, collectionProducts } = useShop();
    const [searchQuery, setSearchQuery] = useState('');
    const [isSearchOpen, setIsSearchOpen] = useState(false);
    const [currentProductIndex, setCurrentProductIndex] = useState(0);
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);
    const [activeMenu, setActiveMenu] = useState(null);
    const [activeSubMenu, setActiveSubMenu] = useState(null);
    const headerRef = useRef(null);

    const cartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

    // Close search on click outside
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (headerRef.current && !headerRef.current.contains(event.target)) {
                setIsSearchOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    // Listen for mobile search event
    useEffect(() => {
        const handleMobileSearch = () => setIsSearchOpen(true);
        window.addEventListener('openMobileSearch', handleMobileSearch);
        return () => window.removeEventListener('openMobileSearch', handleMobileSearch);
    }, []);

    // Carousel Configuration
    const itemsToShow = 2;
    const maxIndex = Math.max(0, (popularProducts?.length || 0) - itemsToShow);

    // Auto-scroll logic
    React.useEffect(() => {
        const interval = setInterval(() => {
            setCurrentProductIndex(prev => {
                if (prev >= maxIndex) return 0; // Auto-forward to first
                return prev + 1;
            });
        }, 3000); // 3 seconds auto-scroll

        return () => clearInterval(interval);
    }, [maxIndex]);

    const handlePrev = (e) => {
        e.stopPropagation();
        if (currentProductIndex > 0) {
            setCurrentProductIndex(prev => prev - 1);
        }
    };

    const handleNext = (e) => {
        e.stopPropagation();
        if (currentProductIndex < maxIndex) {
            setCurrentProductIndex(prev => prev + 1);
        }
    };

    const toggleMenu = (menu) => {
        setActiveMenu(activeMenu === menu ? null : menu);
        setActiveSubMenu(null);
    };

    const toggleSubMenu = (e, submenu) => {
        e.stopPropagation();
        setActiveSubMenu(activeSubMenu === submenu ? null : submenu);
    };

    const submenuData = {
        Earrings: ['Blue heavy t-shirt', 'Brown sunglasses', 'Bucket shoes', 'Diamond rashmi ring', 'Floral gold bangle', 'Glitter diamond ring'],
        Necklace: ['Rose gold rings', 'Brown sunglasses', 'Bucket shoes', 'Color print sandal', 'Floral gold bangle', 'Simple Pearl earrings'],
        Rings: ['Blue heavy t-shirt', 'Brown sunglasses', 'Dark sunglasses', 'Half sleev tshirt', 'Formal shirt', 'Gold nose pin'],
        Bracelets: ['Blue heavy t-shirt', 'Brown sunglasses', 'Formal shoes', 'Formal shirt', 'Blue heavy t-shirt', 'Brown sunglasses'],
        'About us': ['About us', 'About us 2'],
        'Contact': ['Contact', 'Contact 2']
    };

    const renderNestedSubmenu = (parentId, items) => {
        return items.map((item, idx) => {
            const subId = `${parentId}-${item}`;
            const isOpen = activeSubMenu === subId;
            const itemLower = item.toLowerCase();
            const shopLink = `/shop/${itemLower}`;

            return (
                <div key={idx} className="border-t border-gray-50">
                    <div onClick={(e) => toggleSubMenu(e, subId)} className="p-4 pl-8 flex items-center justify-between text-gray-700 text-[14px] cursor-pointer hover:bg-gray-50">
                        <span className={isOpen ? 'text-[#a58063]' : ''}>{item}</span>
                        {isOpen ? <MinusIcon className="text-gray-400 text-xs" /> : <PlusIcon className="text-gray-400 text-xs" />}
                    </div>
                    <div className={`grid transition-all duration-300 ease-in-out ${isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}>
                        <div className="overflow-hidden bg-white">
                            {/* View All Collection Link */}
                            <Link
                                to={shopLink}
                                onClick={() => setIsSidebarOpen(false)}
                                className="p-4 pl-12 border-t border-gray-50 text-[#a58063] font-bold text-[13px] hover:bg-gray-50 cursor-pointer block"
                            >
                                VIEW ALL {item.toUpperCase()}
                            </Link>
                            {submenuData[item]?.map((subItem, sIdx) => (
                                <div key={sIdx} className="p-4 pl-12 border-t border-gray-50 text-gray-500 text-[13px] hover:bg-gray-50 cursor-pointer">
                                    {subItem}
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            );
        });
    };

    return (
        <header ref={headerRef} className="w-full font-sans relative">
            {/* Mobile/Tablet Sidebar Overlay */}
            <div
                className={`fixed inset-0 bg-black/50 z-[100] transition-opacity duration-300 ${isSidebarOpen ? 'opacity-100 visible' : 'opacity-0 invisible'}`}
                onClick={() => setIsSidebarOpen(false)}
            ></div>

            {/* Sidebar Container */}
            <div className={`fixed top-0 left-0 h-full w-[300px] bg-white z-[101] shadow-2xl transition-transform duration-300 transform ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}>
                {/* Sidebar Header */}
                <div className="bg-[#222] text-white p-5 flex items-center justify-between">
                    <span className="font-bold text-[14px] uppercase tracking-wider">MENU</span>
                    <button onClick={() => setIsSidebarOpen(false)} className="text-xl cursor-pointer hover:opacity-70 transition-opacity">
                        <CloseIcon />
                    </button>
                </div>

                {/* Sidebar Content */}
                <div className="flex flex-col h-[calc(100%-60px)] overflow-y-auto">
                    {/* Home Menu */}
                    <div className="border-b border-gray-100">
                        <div onClick={() => toggleMenu('home')} className="p-4 flex items-center justify-between text-gray-700 font-medium text-[15px] cursor-pointer hover:bg-gray-50 transition-colors">
                            <span className={activeMenu === 'home' ? 'text-[#a58063]' : ''}>Home</span>
                            {activeMenu === 'home' ? <MinusIcon className="text-gray-400 text-sm" /> : <PlusIcon className="text-gray-400 text-sm" />}
                        </div>
                        <div className={`grid transition-all duration-300 ease-in-out ${activeMenu === 'home' ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}>
                            <div className="overflow-hidden bg-white">
                                {['06 Classic jewelry', '01 Unique jewelry', '02 Modern jewelry', '03 Traditional jewelry', '04 Luxury jewelry', '05 Elegant jewelry'].map((item, idx) => (
                                    <div key={idx} className="p-4 pl-8 border-t border-gray-50 text-gray-500 text-[14px] hover:bg-gray-50 cursor-pointer">
                                        {item}
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Shop Menu */}
                    <div className="border-b border-gray-100">
                        <div onClick={() => toggleMenu('shop')} className="p-4 flex items-center justify-between text-gray-700 font-medium text-[15px] cursor-pointer hover:bg-gray-50 transition-colors">
                            <span className={activeMenu === 'shop' ? 'text-[#a58063]' : ''}>Shop</span>
                            {activeMenu === 'shop' ? <MinusIcon className="text-gray-400 text-sm" /> : <PlusIcon className="text-gray-400 text-sm" />}
                        </div>
                        <div className={`grid transition-all duration-300 ease-in-out ${activeMenu === 'shop' ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}>
                            <div className="overflow-hidden bg-white">
                                {renderNestedSubmenu('shop', ['Earrings', 'Necklace', 'Rings', 'Bracelets'])}
                            </div>
                        </div>
                    </div>

                    {/* Products Menu */}
                    <div className="border-b border-gray-100">
                        <div onClick={() => toggleMenu('products')} className="p-4 flex items-center justify-between text-gray-700 font-medium text-[15px] cursor-pointer hover:bg-gray-50 transition-colors">
                            <span className={activeMenu === 'products' ? 'text-[#a58063]' : ''}>Products</span>
                            {activeMenu === 'products' ? <MinusIcon className="text-gray-400 text-sm" /> : <PlusIcon className="text-gray-400 text-sm" />}
                        </div>
                        <div className={`grid transition-all duration-300 ease-in-out ${activeMenu === 'products' ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}>
                            <div className="overflow-hidden bg-white">
                                {renderNestedSubmenu('products', ['Earrings', 'Bracelets', 'Necklace', 'Rings'])}
                            </div>
                        </div>
                    </div>

                    {/* Blog Link */}
                    <div className="border-b border-gray-100">
                        <Link to="/blog" onClick={() => setIsSidebarOpen(false)} className="p-4 flex items-center justify-between text-gray-700 font-medium text-[15px] cursor-pointer hover:bg-gray-50 transition-colors">
                            <span>Blog</span>
                        </Link>
                    </div>

                    {/* Pages Menu */}
                    <div className="border-b border-gray-100">
                        <div onClick={() => toggleMenu('pages')} className="p-4 flex items-center justify-between text-gray-700 font-medium text-[15px] cursor-pointer hover:bg-gray-50 transition-colors">
                            <span className={activeMenu === 'pages' ? 'text-[#a58063]' : ''}>Pages</span>
                            {activeMenu === 'pages' ? <MinusIcon className="text-gray-400 text-sm" /> : <PlusIcon className="text-gray-400 text-sm" />}
                        </div>
                        <div className={`grid transition-all duration-300 ease-in-out ${activeMenu === 'pages' ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}>
                            <div className="overflow-hidden bg-white">
                                <Link to="/contact" className="border-t border-gray-50 p-4 pl-8 flex items-center justify-between text-gray-700 text-[14px] cursor-pointer hover:bg-gray-50">
                                    <span>Contact</span>
                                </Link>
                                <Link to="/about" className="border-t border-gray-50 p-4 pl-8 flex items-center justify-between text-gray-700 text-[14px] cursor-pointer hover:bg-gray-50">
                                    <span>About us</span>
                                </Link>
                                {[{ title: "Faq's", to: "/faqs" }, { title: 'Privacy policy', to: "/privacy-policy" }, { title: 'Refund policy', to: "/refund-policy" }, { title: 'Store location', to: "/store-location" }, { title: 'Shipping & return', to: "/shipping-return" }, { title: 'Terms & condition', to: "/terms-condition" }].map((item, idx) => (
                                    <div key={idx} className="border-t border-gray-50">
                                        {item.to ? (
                                            <Link to={item.to} onClick={() => setIsSidebarOpen(false)} className="p-4 pl-8 flex items-center justify-between text-gray-700 text-[14px] cursor-pointer hover:bg-gray-50 transition-colors">
                                                <span>{item.title}</span>
                                            </Link>
                                        ) : (
                                            <div className="p-4 pl-8 flex items-center justify-between text-gray-700 text-[14px] cursor-pointer hover:bg-gray-50 transition-colors">
                                                <span>{item.title}</span>
                                            </div>
                                        )}
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Currency Selector */}
                    <div className="mt-2">
                        <div onClick={() => toggleMenu('currency')} className="p-4 flex items-center justify-between text-gray-700 font-medium text-[15px] cursor-pointer bg-[#f9f7f6] border-b border-gray-100">
                            <span className={activeMenu === 'currency' ? 'text-[#a58063]' : ''}>INR ₹</span>
                            <ChevronDownIcon className={`text-gray-400 text-sm transition-transform duration-300 ${activeMenu === 'currency' ? 'rotate-180' : ''}`} />
                        </div>
                        <div className={`grid transition-all duration-300 ease-in-out ${activeMenu === 'currency' ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}>
                            <div className="overflow-hidden bg-white">
                                {[
                                    'DZD | Algeria',
                                    'CNY | China',
                                    'INR | India',
                                    'AED | United Arab Emirates',
                                    'GBP | United Kingdom',
                                    'USD | United States'
                                ].map((item, idx) => (
                                    <div key={idx} className="p-4 pl-8 border-t border-gray-50 text-gray-500 text-[14px] hover:bg-gray-50 cursor-pointer">
                                        {item}
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Top Bar */}
            <div className="bg-white border-b border-gray-100 py-3">
                <div className="max-w-[1400px] mx-auto px-5 flex items-center justify-between relative">
                    {/* Mobile/Tablet: Menu Button */}
                    <button
                        onClick={() => setIsSidebarOpen(true)}
                        className="lg:hidden text-gray-800 text-2xl cursor-pointer hover:opacity-70 transition-opacity"
                    >
                        <MenuIcon />
                    </button>

                    {/* Desktop Left: Logo & Delivery Info */}
                    <div className="hidden lg:flex items-center gap-5">
                        <Link to="/" className="cursor-pointer">
                            <img src={assets.webLogo} alt="JELWO" className="h-6 object-contain" />
                        </Link>
                        <span className="text-gray-500 text-[13px] font-normal hidden xl:inline">
                            Free UK standard delivery on all orders.
                        </span>
                    </div>

                    {/* Mobile/Tablet Center: Logo */}
                    <div className="lg:hidden absolute left-1/2 transform -translate-x-1/2">
                        <Link to="/" className="cursor-pointer">
                            <img src={assets.webLogo} alt="JELWO" className="h-6 object-contain" />
                        </Link>
                    </div>

                    {/* Desktop Center: Search Bar */}
                    <div className="hidden lg:flex items-center bg-gray-100 border border-gray-200 rounded-full overflow-hidden w-[280px] px-1 relative">
                        <input
                            type="text"
                            placeholder="Search product..."
                            value={searchQuery}
                            onChange={(e) => {
                                setSearchQuery(e.target.value);
                                setIsSearchOpen(e.target.value.length > 0);
                            }}
                            onFocus={() => searchQuery.length > 0 && setIsSearchOpen(true)}
                            className="flex-1 py-3 px-4 border-none bg-transparent text-sm text-gray-800 outline-none placeholder:text-gray-400"
                        />
                        <button className="p-2.5 bg-transparent border-none cursor-pointer flex items-center justify-center hover:opacity-70 transition-opacity">
                            <SearchIcon />
                        </button>
                    </div>

                    {/* Right Section - Icons */}
                    <div className="flex items-center gap-5">
                        {/* Tablet Search Icon */}
                        <div
                            onClick={() => setIsSearchOpen(true)}
                            className="hidden md:flex lg:hidden items-center text-gray-800 text-lg cursor-pointer hover:text-[#a58063] transition-colors"
                        >
                            <SearchIcon />
                        </div>

                        {/* User & Heart (Hidden on Mobile) */}
                        <Link to="/account" className="hidden md:flex items-center gap-1 cursor-pointer text-gray-800 text-lg hover:text-[#a58063] transition-colors">
                            <UserIcon />
                        </Link>
                        <Link to="/wishlist" className="hidden md:flex items-center gap-1 cursor-pointer text-gray-800 text-lg hover:text-[#a58063] transition-colors">
                            <HeartIcon />
                            <span className="text-xs text-gray-500 font-normal">({wishlist.length})</span>
                        </Link>

                        {/* Cart (Always Visible) */}
                        <div
                            onClick={() => setIsCartOpen(true)}
                            className="flex items-center gap-1 cursor-pointer text-gray-800 text-lg hover:text-[#a58063] transition-colors"
                        >
                            <ShoppingBagIcon />
                            <span className="text-xs text-gray-500 font-normal">({cartCount})</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Search Results Dropdown */}
            <div
                className={`absolute left-0 right-0 bg-white z-[90] shadow-2xl transition-all duration-500 ease-in-out border-b border-gray-100 overflow-hidden ${isSearchOpen ? 'max-h-[600px] opacity-100 visible' : 'max-h-0 opacity-0 invisible'}`}
            >
                <div className="max-w-[1400px] mx-auto px-5 md:px-10 py-6 md:py-10">
                    <div className="flex flex-col gap-6 md:gap-8">
                        {/* Search Input for Tablet/Mobile */}
                        <div className="flex items-center bg-gray-100 border border-gray-200 rounded-full overflow-hidden w-full max-w-[400px] mx-auto lg:hidden">
                            <input
                                type="text"
                                placeholder="Search product..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                autoFocus
                                className="flex-1 py-3 px-4 border-none bg-transparent text-sm text-gray-800 outline-none placeholder:text-gray-400"
                            />
                            <button
                                onClick={() => setIsSearchOpen(false)}
                                className="p-2.5 bg-transparent border-none cursor-pointer flex items-center justify-center hover:opacity-70 transition-opacity"
                            >
                                <CloseIcon />
                            </button>
                        </div>

                        {/* Suggestions */}
                        <div className="flex flex-wrap items-center gap-2 md:gap-4 text-[13px] justify-center lg:justify-start">
                            <span className="font-bold text-gray-800">Suggestions:</span>
                            <div className="flex gap-3">
                                {['gold earrings', 'Gold', 'Rose gold'].map((tag, idx) => (
                                    <button
                                        key={idx}
                                        onClick={() => {
                                            setSearchQuery(tag);
                                            setIsSearchOpen(true);
                                        }}
                                        className="text-gray-500 hover:text-[#a58063] transition-colors cursor-pointer"
                                    >
                                        {tag}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Results Grid */}
                        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 md:gap-6">
                            {(collectionProducts || [])
                                .filter(p => p.title.toLowerCase().includes(searchQuery.toLowerCase()))
                                .slice(0, 5)
                                .map((product) => (
                                    <div
                                        key={product.id}
                                        onClick={() => {
                                            navigate(`/product/${product.id}`);
                                            setIsSearchOpen(false);
                                            setSearchQuery('');
                                        }}
                                        className="group cursor-pointer"
                                    >
                                        <div className="bg-[#f8f8f8] aspect-[4/5] rounded-sm p-4 flex items-center justify-center relative overflow-hidden mb-4 border border-transparent hover:border-gray-100 transition-colors">
                                            <img
                                                src={product.images[0]}
                                                alt={product.title}
                                                className="max-w-full max-h-full object-contain mix-blend-multiply transition-transform duration-500 group-hover:scale-110"
                                            />
                                            {product.discount && (
                                                <span className="absolute top-4 left-4 bg-[#00d235] text-white text-[11px] font-bold px-2 py-0.5 rounded-sm">
                                                    {product.discount.replace('Sale ', '')}
                                                </span>
                                            )}
                                        </div>
                                        <div className="text-center space-y-1">
                                            <h4 className="text-[14px] font-bold text-gray-800 line-clamp-1 group-hover:text-[#a58063] transition-colors">{product.title}</h4>
                                            <p className="text-[13px] font-bold text-[#a58063]">
                                                {product.currency} {product.price.toFixed(2)}
                                                {product.originalPrice && (
                                                    <span className="ml-2 text-gray-400 line-through font-normal text-[11px]">
                                                        {product.currency} {product.originalPrice.toFixed(2)}
                                                    </span>
                                                )}
                                            </p>
                                        </div>
                                    </div>
                                ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* Bottom Bar - Navigation */}
            <div className="bg-white border-b border-gray-200 py-3 relative">
                <div className="max-w-[1400px] mx-auto px-5 flex items-center justify-between">
                    {/* Left Section - Phone */}
                    <div className={`flex items-center gap-2 text-gray-800 text-[13px] md:justify-start ${'w-full justify-center md:w-auto'}`}>
                        <PhoneIcon />
                        <span className="font-medium">(220) 123 456 7890</span>
                    </div>

                    {/* Center Section - Navigation Menu (Desktop Only) */}
                    <nav className="hidden lg:flex items-center gap-5 md:gap-7">
                        {/* HOME - With Mega Menu */}
                        <div className="group flex items-center cursor-pointer text-[13px] font-medium text-gray-800 uppercase tracking-wide hover:text-[#a58063] transition-colors">
                            <div className="relative flex items-center gap-1 py-3">
                                <span>HOME</span>
                                <span className="absolute bottom-1 left-1/2 w-0 h-[2px] bg-[#a58063] transition-all duration-300 group-hover:w-full group-hover:left-0"></span>
                                <ChevronDownIcon />
                            </div>

                            {/* Mega Menu */}
                            <div className="absolute top-full left-0 w-full bg-white border-t border-gray-100 shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 transform origin-top z-50">
                                <div className="max-w-[1400px] mx-auto px-5 py-8">
                                    <div className="grid grid-cols-6 gap-6">
                                        <div className="flex flex-col gap-3 group/item cursor-pointer">
                                            <div className="overflow-hidden rounded-sm relative aspect-[4/3]">
                                                <img src={assets.homeMenu6} alt="Classic Jewelry" className="w-full h-full object-cover transition-transform duration-500 group-hover/item:scale-105" />
                                                <span className="absolute top-2 left-0 bg-[#00d235] text-white text-[10px] font-bold px-2 py-0.5 transform -rotate-45 origin-bottom-right translate-x-[-15px] translate-y-[5px] w-[80px] text-center shadow-sm" style={{ transform: "rotate(-45deg) translate(-28%, -50%)" }}>New</span>
                                            </div>
                                            <span className="text-center text-gray-500 text-[13px]">06 Classic jewelry</span>
                                        </div>
                                        <div className="flex flex-col gap-3 group/item cursor-pointer">
                                            <div className="overflow-hidden rounded-sm aspect-[4/3]">
                                                <img src={assets.homeMenu1} alt="Unique Jewelry" className="w-full h-full object-cover transition-transform duration-500 group-hover/item:scale-105" />
                                            </div>
                                            <span className="text-center text-gray-500 text-[13px]">01 Unique jewelry</span>
                                        </div>
                                        <div className="flex flex-col gap-3 group/item cursor-pointer">
                                            <div className="overflow-hidden rounded-sm aspect-[4/3]">
                                                <img src={assets.homeMenu2} alt="Modern Jewelry" className="w-full h-full object-cover transition-transform duration-500 group-hover/item:scale-105" />
                                            </div>
                                            <span className="text-center text-gray-500 text-[13px]">02 Modern jewelry</span>
                                        </div>
                                        <div className="flex flex-col gap-3 group/item cursor-pointer">
                                            <div className="overflow-hidden rounded-sm aspect-[4/3]">
                                                <img src={assets.homeMenu3} alt="Traditional Jewelry" className="w-full h-full object-cover transition-transform duration-500 group-hover/item:scale-105" />
                                            </div>
                                            <span className="text-center text-gray-500 text-[13px]">03 Traditional jewelry</span>
                                        </div>
                                        <div className="flex flex-col gap-3 group/item cursor-pointer">
                                            <div className="overflow-hidden rounded-sm aspect-[4/3]">
                                                <img src={assets.homeMenu4} alt="Luxury Jewelry" className="w-full h-full object-cover transition-transform duration-500 group-hover/item:scale-105" />
                                            </div>
                                            <span className="text-center text-gray-500 text-[13px]">04 Luxury jewelry</span>
                                        </div>
                                        <div className="flex flex-col gap-3 group/item cursor-pointer">
                                            <div className="overflow-hidden rounded-sm aspect-[4/3]">
                                                <img src={assets.homeMenu5} alt="Elegant Jewelry" className="w-full h-full object-cover transition-transform duration-500 group-hover/item:scale-105" />
                                            </div>
                                            <span className="text-center text-gray-500 text-[13px]">05 Elegant jewelry</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="group flex items-center cursor-pointer text-[13px] font-medium text-gray-800 uppercase tracking-wide hover:text-[#a58063] transition-colors">
                            <Link to="/collection" className="relative flex items-center gap-1 py-3">
                                <span>SHOP</span>
                                <span className="absolute bottom-1 left-1/2 w-0 h-[2px] bg-[#a58063] transition-all duration-300 group-hover:w-full group-hover:left-0"></span>
                                <ChevronDownIcon />
                            </Link>

                            {/* Shop Mega Menu */}
                            <div className="absolute top-full left-0 w-full bg-white border-t border-gray-100 shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 transform origin-top z-50">
                                <div className="max-w-[1400px] mx-auto px-5 py-8">
                                    <div className="flex justify-between">
                                        <div className="flex-1 border-r border-gray-100 pr-8">
                                            <Link to="/shop/earrings" onClick={() => setActiveMenu(null)} className="font-bold text-gray-900 mb-4 text-[14px] hover:text-[#a58063] block uppercase tracking-wider">Earrings</Link>
                                            <ul className="space-y-3 text-[13px] text-gray-600">
                                                <li className="hover:text-[#a58063] cursor-pointer transition-colors">Blue heavy t-shirt</li>
                                                <li className="hover:text-[#a58063] cursor-pointer transition-colors">Brown sunglasses</li>
                                                <li className="hover:text-[#a58063] cursor-pointer transition-colors">Bucket shoes</li>
                                                <li className="hover:text-[#a58063] cursor-pointer transition-colors">lamond rashmi ring</li>
                                                <li className="hover:text-[#a58063] cursor-pointer transition-colors">Floral gold bangle</li>
                                                <li className="hover:text-[#a58063] cursor-pointer transition-colors">Glitter diamond ring</li>
                                            </ul>
                                        </div>

                                        <div className="flex-1 border-r border-gray-100 px-8">
                                            <Link to="/shop/necklace" onClick={() => setActiveMenu(null)} className="font-bold text-gray-900 mb-4 text-[14px] hover:text-[#a58063] block uppercase tracking-wider">Necklace</Link>
                                            <ul className="space-y-3 text-[13px] text-gray-600">
                                                <li className="hover:text-[#a58063] cursor-pointer transition-colors">Rose gold rings</li>
                                                <li className="hover:text-[#a58063] cursor-pointer transition-colors">Brown sunglasses</li>
                                                <li className="hover:text-[#a58063] cursor-pointer transition-colors">Bucket shoes</li>
                                                <li className="hover:text-[#a58063] cursor-pointer transition-colors">Color print sandal</li>
                                                <li className="hover:text-[#a58063] cursor-pointer transition-colors">Floral gold bangle</li>
                                                <li className="hover:text-[#a58063] cursor-pointer transition-colors">Simple Pearl earrings</li>
                                            </ul>
                                        </div>

                                        <div className="flex-1 border-r border-gray-100 px-8">
                                            <Link to="/shop/rings" onClick={() => setActiveMenu(null)} className="font-bold text-gray-900 mb-4 text-[14px] hover:text-[#a58063] block uppercase tracking-wider">Rings</Link>
                                            <ul className="space-y-3 text-[13px] text-gray-600">
                                                <li className="hover:text-[#a58063] cursor-pointer transition-colors">Blue heavy t-shirt</li>
                                                <li className="hover:text-[#a58063] cursor-pointer transition-colors">Brown sunglasses</li>
                                                <li className="hover:text-[#a58063] cursor-pointer transition-colors">Dark sunglasses</li>
                                                <li className="hover:text-[#a58063] cursor-pointer transition-colors">Half sleev tshirt</li>
                                                <li className="hover:text-[#a58063] cursor-pointer transition-colors">Formal shirt</li>
                                                <li className="hover:text-[#a58063] cursor-pointer transition-colors">Gold nose pin</li>
                                            </ul>
                                        </div>

                                        <div className="flex-1 px-8">
                                            <Link to="/shop/bracelets" onClick={() => setActiveMenu(null)} className="font-bold text-gray-900 mb-4 text-[14px] hover:text-[#a58063] block uppercase tracking-wider">Bracelets</Link>
                                            <ul className="space-y-3 text-[13px] text-gray-600">
                                                <li className="hover:text-[#a58063] cursor-pointer transition-colors">Blue heavy t-shirt</li>
                                                <li className="hover:text-[#a58063] cursor-pointer transition-colors">Brown sunglasses</li>
                                                <li className="hover:text-[#a58063] cursor-pointer transition-colors">Formal shoes</li>
                                                <li className="hover:text-[#a58063] cursor-pointer transition-colors">Formal shirt</li>
                                                <li className="hover:text-[#a58063] cursor-pointer transition-colors">Blue heavy t-shirt</li>
                                                <li className="hover:text-[#a58063] cursor-pointer transition-colors">Brown sunglasses</li>
                                            </ul>
                                        </div>

                                        {/* Column 5 - Image */}
                                        <div className="w-[280px] pl-8">
                                            <div className="relative h-full w-full overflow-hidden">
                                                <img src={assets.shopMenuImg} alt="Special Offer" className="w-full h-full object-cover" />
                                                {/* Vertical text overlay */}
                                                <div className="absolute top-0 left-8 h-full bg-[#a58063]/90 flex items-center justify-center w-10">
                                                    <span className="text-white font-bold text-lg tracking-widest whitespace-nowrap transform -rotate-90">FLAT 30% OFF</span>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* PRODUCTS - With Swiper (Mega Menu) */}
                        <div className="group flex items-center cursor-pointer text-[13px] font-medium text-gray-800 uppercase tracking-wide hover:text-[#a58063] transition-colors">
                            <div className="relative flex items-center gap-1 py-3">
                                <span>PRODUCTS</span>
                                <span className="absolute bottom-1 left-1/2 w-0 h-[2px] bg-[#a58063] transition-all duration-300 group-hover:w-full group-hover:left-0"></span>
                                <ChevronDownIcon />
                            </div>

                            {/* Products Mega Menu */}
                            <div className="absolute top-full left-0 w-full bg-white border-t border-gray-100 shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 transform origin-top z-50">
                                <div className="max-w-[1400px] mx-auto px-5 py-8">
                                    <div className="flex">
                                        {/* Columns 1-4: Text Links */}
                                        <div className="flex flex-1 justify-between pr-8 border-r border-gray-100">
                                            <div className="w-[23%]">
                                                <Link to="/shop/earrings" onClick={() => setActiveMenu(null)} className="font-bold text-gray-900 mb-4 text-[14px] hover:text-[#a58063] block uppercase tracking-wider">Earrings</Link>
                                                <ul className="space-y-3 text-[13px] text-gray-600">
                                                    <li className="hover:text-[#a58063] cursor-pointer transition-colors">Blue heavy t-shirt</li>
                                                    <li className="hover:text-[#a58063] cursor-pointer transition-colors">Brown sunglasses</li>
                                                    <li className="hover:text-[#a58063] cursor-pointer transition-colors">Bucket shoes</li>
                                                    <li className="hover:text-[#a58063] cursor-pointer transition-colors">lamond rashmi ring</li>
                                                    <li className="hover:text-[#a58063] cursor-pointer transition-colors">Floral gold bangle</li>
                                                    <li className="hover:text-[#a58063] cursor-pointer transition-colors">Glitter diamond ring</li>
                                                </ul>
                                            </div>
                                            <div className="w-[23%]">
                                                <Link to="/shop/bracelets" onClick={() => setActiveMenu(null)} className="font-bold text-gray-900 mb-4 text-[14px] hover:text-[#a58063] block uppercase tracking-wider">Bracelets</Link>
                                                <ul className="space-y-3 text-[13px] text-gray-600">
                                                    <li className="hover:text-[#a58063] cursor-pointer transition-colors">Blue heavy t-shirt</li>
                                                    <li className="hover:text-[#a58063] cursor-pointer transition-colors">Brown sunglasses</li>
                                                    <li className="hover:text-[#a58063] cursor-pointer transition-colors">Formal shoes</li>
                                                    <li className="hover:text-[#a58063] cursor-pointer transition-colors">Formal shirt</li>
                                                    <li className="hover:text-[#a58063] cursor-pointer transition-colors">Blue heavy t-shirt</li>
                                                    <li className="hover:text-[#a58063] cursor-pointer transition-colors">Brown sunglasses</li>
                                                </ul>
                                            </div>
                                            <div className="w-[23%]">
                                                <Link to="/shop/necklace" onClick={() => setActiveMenu(null)} className="font-bold text-gray-900 mb-4 text-[14px] hover:text-[#a58063] block uppercase tracking-wider">Necklace</Link>
                                                <ul className="space-y-3 text-[13px] text-gray-600">
                                                    <li className="hover:text-[#a58063] cursor-pointer transition-colors">Rose gold rings</li>
                                                    <li className="hover:text-[#a58063] cursor-pointer transition-colors">Brown sunglasses</li>
                                                    <li className="hover:text-[#a58063] cursor-pointer transition-colors">Bucket shoes</li>
                                                    <li className="hover:text-[#a58063] cursor-pointer transition-colors">Color print sandal</li>
                                                    <li className="hover:text-[#a58063] cursor-pointer transition-colors">Floral gold bangle</li>
                                                    <li className="hover:text-[#a58063] cursor-pointer transition-colors">Simple Pearl earrings</li>
                                                </ul>
                                            </div>
                                            <div className="w-[23%]">
                                                <Link to="/shop/rings" onClick={() => setActiveMenu(null)} className="font-bold text-gray-900 mb-4 text-[14px] hover:text-[#a58063] block uppercase tracking-wider">Rings</Link>
                                                <ul className="space-y-3 text-[13px] text-gray-600">
                                                    <li className="hover:text-[#a58063] cursor-pointer transition-colors">Blue heavy t-shirt</li>
                                                    <li className="hover:text-[#a58063] cursor-pointer transition-colors">Brown sunglasses</li>
                                                    <li className="hover:text-[#a58063] cursor-pointer transition-colors">Dark sunglasses</li>
                                                    <li className="hover:text-[#a58063] cursor-pointer transition-colors">Half sleev tshirt</li>
                                                    <li className="hover:text-[#a58063] cursor-pointer transition-colors">Formal shirt</li>
                                                    <li className="hover:text-[#a58063] cursor-pointer transition-colors">Gold nose pin</li>
                                                </ul>
                                            </div>
                                        </div>

                                        {/* Column 5 - Popular Collection Swiper */}
                                        <div className="w-[400px] pl-8">
                                            <div className="flex items-center justify-between mb-4">
                                                <h3 className="font-bold text-gray-900 text-[14px]">Popular collection</h3>
                                                <div className="flex gap-2">
                                                    <button
                                                        onClick={handlePrev}
                                                        disabled={currentProductIndex === 0}
                                                        className={`p-1 rounded-full border transition-colors ${currentProductIndex === 0 ? 'border-gray-200 text-gray-300 cursor-not-allowed' : 'border-gray-300 text-gray-600 hover:border-gray-800 hover:text-gray-800 cursor-pointer'}`}
                                                    >
                                                        <ArrowLeftIcon />
                                                    </button>
                                                    <button
                                                        onClick={handleNext}
                                                        disabled={currentProductIndex >= maxIndex}
                                                        className={`p-1 rounded-full border transition-colors ${currentProductIndex >= maxIndex ? 'border-gray-200 text-gray-300 cursor-not-allowed' : 'border-gray-300 text-gray-600 hover:border-gray-800 hover:text-gray-800 cursor-pointer'}`}
                                                    >
                                                        <ArrowRightIcon />
                                                    </button>
                                                </div>
                                            </div>

                                            {/* Products Carousel */}
                                            <div className="overflow-hidden">
                                                <div
                                                    className="flex transition-transform duration-500 ease-in-out"
                                                    style={{ transform: `translateX(-${currentProductIndex * 50}%)` }}
                                                >
                                                    {popularProducts.map(product => (
                                                        <div key={product.id} className="min-w-[50%] px-2">
                                                            <div
                                                                onClick={() => navigate(`/product/${product.id}`)}
                                                                className="p-2 border border-gray-100 rounded-sm hover:shadow-lg transition-shadow h-full cursor-pointer"
                                                            >
                                                                <div className="relative aspect-square mb-2 overflow-hidden bg-gray-50">
                                                                    <img src={product.images[0]} alt={product.title} className="w-full h-full object-contain mix-blend-multiply" />
                                                                    {product.discount && (
                                                                        <span className="absolute top-2 left-2 bg-[#00d235] text-white text-[10px] font-bold px-1.5 py-0.5 rounded-xs">
                                                                            {product.discount.replace('Sale ', '-')}
                                                                        </span>
                                                                    )}
                                                                </div>
                                                                <div className="text-center">
                                                                    <div className="text-[13px] font-medium text-gray-600 mt-2 whitespace-nowrap">
                                                                        {product.originalPrice ? (
                                                                            <span className="flex items-center justify-center gap-2">
                                                                                <span className="text-gray-900">{product.currency} {product.price.toFixed(2)}</span>
                                                                                <span className="line-through text-gray-400 text-[11px]">{product.currency} {product.originalPrice.toFixed(2)}</span>
                                                                            </span>
                                                                        ) : (
                                                                            <span className="text-gray-900">{product.currency} {product.price.toFixed(2)}</span>
                                                                        )}
                                                                    </div>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    ))}
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <Link to="/blog" className="relative group flex items-center gap-1 cursor-pointer text-[13px] font-medium text-gray-800 uppercase tracking-wide hover:text-[#a58063] transition-colors">
                            <span>BLOG</span>
                            <span className="absolute bottom-[-4px] left-1/2 w-0 h-[2px] bg-[#a58063] transition-all duration-300 group-hover:w-full group-hover:left-0"></span>
                        </Link>
                        <div className="relative group flex items-center gap-1 cursor-pointer text-[13px] font-medium text-gray-800 uppercase tracking-wide hover:text-[#a58063] transition-colors">
                            <span>PAGES</span>
                            <span className="absolute bottom-[-4px] left-1/2 w-0 h-[2px] bg-[#a58063] transition-all duration-300 group-hover:w-full group-hover:left-0"></span>
                            <ChevronDownIcon />

                            {/* Pages Dropdown */}
                            <div className="absolute top-full left-0 mt-0 w-52 bg-white shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 z-50 text-left py-2 border-t border-gray-100">
                                <ul>
                                    {/* About us with nested sub-menu */}
                                    <li className="relative group/about px-5 py-2 hover:text-[#a58063] text-gray-600 transition-colors flex items-center justify-between text-[13px] cursor-pointer">
                                        <span>About us</span>
                                        <ChevronRightIcon className="text-gray-400 text-[12px]" />

                                        {/* Nested Dropdown */}
                                        <div className="absolute left-full top-0 w-48 bg-white shadow-xl opacity-0 invisible group-hover/about:opacity-100 group-hover/about:visible transition-all duration-300 z-[60] py-2 border-l border-gray-50 text-left">
                                            {['About us', 'About us 2'].map((item, idx) => (
                                                <Link
                                                    key={idx}
                                                    to={item === 'About us' ? "/about" : "#"}
                                                    className="block px-5 py-2 hover:bg-gray-50 hover:text-[#a58063] text-gray-600 text-[13px] transition-colors"
                                                >
                                                    {item}
                                                </Link>
                                            ))}
                                        </div>
                                    </li>

                                    {/* Contact with nested sub-menu */}
                                    <li className="relative group/contact px-5 py-2 text-[#a58063] transition-colors flex items-center justify-between text-[13px] cursor-pointer">
                                        <span>Contact</span>
                                        <ChevronRightIcon className="text-[#a58063] text-[12px]" />

                                        {/* Nested Dropdown */}
                                        <div className="absolute left-full top-0 w-48 bg-white shadow-xl opacity-0 invisible group-hover/contact:opacity-100 group-hover/contact:visible transition-all duration-300 z-[60] py-2 border-l border-gray-50 text-left">
                                            {['Contact', 'Contact 2'].map((item, idx) => (
                                                <Link
                                                    key={idx}
                                                    to={item === 'Contact' ? "/contact" : "#"}
                                                    className="block px-5 py-2 hover:bg-gray-50 hover:text-[#a58063] text-gray-600 text-[13px] transition-colors"
                                                >
                                                    {item}
                                                </Link>
                                            ))}
                                        </div>
                                    </li>

                                    <Link to="/faqs" className="block px-5 py-2 hover:text-[#a58063] text-gray-600 transition-colors text-[13px] cursor-pointer">Faq's</Link>
                                    <Link to="/privacy-policy" className="block px-5 py-2 hover:text-[#a58063] text-gray-600 transition-colors text-[13px] cursor-pointer">Privacy policy</Link>
                                    <Link to="/refund-policy" className="block px-5 py-2 hover:text-[#a58063] text-gray-600 transition-colors text-[13px] cursor-pointer">Refund policy</Link>
                                    <Link to="/store-location" className="block px-5 py-2 hover:text-[#a58063] text-gray-600 transition-colors text-[13px] cursor-pointer">Store location</Link>
                                    <Link to="/shipping-return" className="block px-5 py-2 hover:text-[#a58063] text-gray-600 transition-colors text-[13px] cursor-pointer">Shipping & return</Link>
                                    <Link to="/terms-condition" className="block px-5 py-2 hover:text-[#a58063] text-gray-600 transition-colors text-[13px] cursor-pointer">Terms & condition</Link>
                                </ul>
                            </div>
                        </div>
                    </nav>

                    {/* Right Section - Free Try at Home */}
                    <div className="hidden md:flex items-center gap-2 text-amber-600 text-[13px] font-semibold uppercase tracking-wide">
                        <HomeIcon />
                        <span>FREE TRY AT HOME</span>
                    </div>
                </div>
            </div>
        </header>
    );
};

export default Navbar;

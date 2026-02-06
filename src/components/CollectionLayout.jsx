import React, { useMemo, useState, useEffect } from 'react';
import { IoGridOutline, IoListOutline, IoFilterOutline, IoCloseOutline } from "react-icons/io5";
import { useShop } from '../context/ShopContext';
import FilterSidebar from './FilterSidebar';
import ProductCard from './ProductCard';
import sameImg from '../assets/pages_same_img.png';

const CollectionLayout = ({ categoryId, categoryName }) => {
    const { collectionProducts } = useShop();
    const [sortOption, setSortOption] = useState('featured');
    const [viewMode, setViewMode] = useState('grid');
    const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);

    // Dynamic Filter States
    const [selectedCategories, setSelectedCategories] = useState([categoryId]);
    const [selectedColors, setSelectedColors] = useState([]);
    const [availability, setAvailability] = useState(null);
    const [priceRange, setPriceRange] = useState({ min: 0, max: 0 });

    // Sync categories if prop changes
    useEffect(() => {
        setSelectedCategories([categoryId]);
    }, [categoryId]);

    // Sidebar Products for counts and calculations
    const sidebarProducts = useMemo(() => {
        if (!collectionProducts) return [];
        const activeCats = selectedCategories.length > 0 ? selectedCategories : [categoryId];

        return collectionProducts.filter(p =>
            activeCats.some(cat => {
                const c = cat.toLowerCase();
                const pc = p.category.toLowerCase();
                if (pc === c || pc === c.replace(/s$/, '')) return true;
                if ((c === 'bracelets' || c === 'brecelets') && (pc === 'bracelets' || pc === 'brecelets')) return true;
                if ((c === 'bengles' || c === 'bangles' || c === 'bangles') && (pc === 'bengles' || pc === 'bangles' || pc === 'bangles')) return true;
                if ((c === 'necklace' || c === 'necklece' || c === 'neckleces') && (pc === 'necklace' || pc === 'necklece' || pc === 'neckleces')) return true;
                return false;
            })
        );
    }, [collectionProducts, selectedCategories, categoryId]);

    // Update price range when products change
    useEffect(() => {
        if (sidebarProducts.length > 0) {
            const max = Math.max(...sidebarProducts.map(p => p.price || 0));
            setPriceRange(prev => ({
                min: prev.min,
                max: max
            }));
        }
    }, [sidebarProducts]);

    // Filtering Logic
    const filteredProducts = useMemo(() => {
        let items = [...sidebarProducts];

        if (selectedCategories.length > 0) {
            items = items.filter(p =>
                selectedCategories.some(cat => {
                    const c = cat.toLowerCase();
                    const pc = p.category.toLowerCase();
                    if (pc === c || pc === c.replace(/s$/, '')) return true;
                    if ((c === 'bracelets' || c === 'brecelets') && (pc === 'bracelets' || pc === 'brecelets')) return true;
                    if ((c === 'bengles' || c === 'bangles' || c === 'bangles') && (pc === 'bengles' || pc === 'bangles' || pc === 'bangles')) return true;
                    if ((c === 'necklace' || c === 'necklece' || c === 'neckleces') && (pc === 'necklace' || pc === 'necklece' || pc === 'neckleces')) return true;
                    return false;
                })
            );
        }

        if (selectedColors.length > 0) {
            items = items.filter(p =>
                (p.colors || []).some(color => selectedColors.includes(color.toLowerCase()))
            );
        }

        if (availability === 'inStock') {
            items = items.filter(p => p.stock > 0);
        } else if (availability === 'outOfStock') {
            items = items.filter(p => p.stock === 0);
        }

        items = items.filter(p => p.price >= priceRange.min && p.price <= priceRange.max);

        return items;
    }, [sidebarProducts, selectedCategories, selectedColors, availability, priceRange]);

    // Sorting logic
    const sortedProducts = useMemo(() => {
        let items = [...filteredProducts];
        switch (sortOption) {
            case 'price-low':
                items.sort((a, b) => a.price - b.price);
                break;
            case 'price-high':
                items.sort((a, b) => b.price - a.price);
                break;
            case 'alphabet-az':
                items.sort((a, b) => a.title.localeCompare(b.title));
                break;
            case 'alphabet-za':
                items.sort((a, b) => b.title.localeCompare(a.title));
                break;
            case 'best-selling':
                items.sort((a, b) => b.id - a.id);
                break;
            case 'date-new-old':
                items.sort((a, b) => b.id - a.id);
                break;
            default:
                break;
        }
        return items;
    }, [filteredProducts, sortOption]);

    const resetAllFilters = () => {
        setSelectedCategories([categoryId]);
        setSelectedColors([]);
        setAvailability(null);
        if (sidebarProducts.length > 0) {
            const max = Math.max(...sidebarProducts.map(p => p.price || 0));
            setPriceRange({ min: 0, max });
        }
    };

    const filterProps = {
        products: sidebarProducts,
        selectedCategories,
        setSelectedCategories,
        selectedColors,
        setSelectedColors,
        availability,
        setAvailability,
        priceRange,
        setPriceRange,
        resetAllFilters
    };

    return (
        <div className="max-w-[1440px] mx-auto px-4 md:px-10 py-10 relative">
            {/* Mobile Filter Drawer */}
            <div className={`fixed inset-0 bg-black/50 z-[100] transition-opacity duration-300 lg:hidden ${isMobileFilterOpen ? 'opacity-100 visible' : 'opacity-0 invisible'}`} onClick={() => setIsMobileFilterOpen(false)}>
                <div
                    className={`absolute left-0 top-0 h-full w-[280px] bg-white p-6 overflow-y-auto transition-transform duration-300 ${isMobileFilterOpen ? 'translate-x-0' : '-translate-x-full'}`}
                    onClick={(e) => e.stopPropagation()}
                >
                    <div className="flex items-center justify-between mb-8 border-b border-gray-100 pb-4">
                        <h2 className="text-lg font-bold text-gray-800 uppercase tracking-tight">FILTERS</h2>
                        <button onClick={() => setIsMobileFilterOpen(false)} className="text-gray-500 cursor-pointer"><IoCloseOutline size={24} /></button>
                    </div>
                    <FilterSidebar {...filterProps} isMobile />
                </div>
            </div>

            <div className="flex flex-col lg:flex-row gap-10">
                {/* Sidebar Column (Desktop) */}
                <div className="hidden lg:block w-[300px] shrink-0">
                    <FilterSidebar {...filterProps} />
                </div>

                {/* Main Content Column */}
                <div className="flex-1 flex flex-col gap-6">
                    {/* Header Section */}
                    <div className="flex flex-col gap-4">
                        <h1 className="text-xl md:text-2xl font-bold text-gray-800 uppercase tracking-tight">{categoryName}</h1>
                        <div className="rounded overflow-hidden shadow-sm">
                            <img
                                src={sameImg}
                                alt="Shop Banner"
                                className="w-full h-auto object-cover max-h-[400px]"
                            />
                        </div>
                        <p className="text-[13px] text-gray-500 leading-relaxed max-w-3xl">
                            Care for fiber: 10% more recycled polyester. We label garments manufactured using environmentally friendly technologies and raw materials with the Join Life label.
                        </p>
                    </div>

                    {/* Toolbar Section */}
                    <div className="flex flex-col sm:flex-row items-center justify-between border-y border-gray-100 py-3 mt-4 gap-4">
                        <div className="flex items-center w-full sm:w-auto justify-between sm:justify-start gap-4">
                            <button
                                onClick={() => setIsMobileFilterOpen(true)}
                                className="lg:hidden flex items-center gap-2 px-4 py-2 bg-gray-50 text-[13px] font-bold text-gray-800 rounded border border-gray-200 cursor-pointer"
                            >
                                <IoFilterOutline size={18} />
                                FILTER
                            </button>
                            <div className="flex items-center gap-4">
                                <div className="hidden sm:flex items-center gap-2">
                                    <button
                                        onClick={() => setViewMode('grid')}
                                        className={`p-1.5 hover:bg-gray-50 transition-colors cursor-pointer ${viewMode === 'grid' ? 'text-gray-800' : 'text-gray-400'}`}
                                    >
                                        <IoGridOutline size={22} />
                                    </button>
                                    <button
                                        onClick={() => setViewMode('list')}
                                        className={`p-1.5 hover:bg-gray-50 transition-colors cursor-pointer ${viewMode === 'list' ? 'text-gray-800' : 'text-gray-400'}`}
                                    >
                                        <IoListOutline size={22} />
                                    </button>
                                </div>
                                <span className="text-[13px] text-gray-500 font-medium tracking-tight">
                                    {sortedProducts.length} products
                                </span>
                            </div>
                        </div>
                        <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
                            <label className="text-[13px] font-bold text-gray-800 shrink-0">Sort by:</label>
                            <select
                                value={sortOption}
                                onChange={(e) => setSortOption(e.target.value)}
                                className="text-[13px] text-gray-500 border-none outline-none focus:ring-0 cursor-pointer bg-transparent py-1 pr-8"
                            >
                                <option value="featured">Featured</option>
                                <option value="best-selling">Best selling</option>
                                <option value="alphabet-az">Alphabetically, A-Z</option>
                                <option value="alphabet-za">Alphabetically, Z-A</option>
                                <option value="price-low">Price, low to high</option>
                                <option value="price-high">Price, high to low</option>
                            </select>
                        </div>
                    </div>

                    {/* Product Grid */}
                    <div className={viewMode === 'grid'
                        ? "grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-6 md:gap-8 mt-4"
                        : "flex flex-col gap-6 mt-4"}>
                        {sortedProducts.length > 0 ? (
                            sortedProducts.map((product) => (
                                <ProductCard key={product.id} product={product} viewMode={viewMode} />
                            ))
                        ) : (
                            <div className="col-span-full py-20 text-center text-gray-400">
                                No products found. <button onClick={resetAllFilters} className="text-[#a58063] underline font-medium ml-2 cursor-pointer">Clear all filters</button>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CollectionLayout;

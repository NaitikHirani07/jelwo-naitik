import React, { useMemo, useState } from 'react';
import { useShop } from '../context/ShopContext';
import { IoIosArrowUp, IoIosArrowDown } from "react-icons/io";
import { Link } from 'react-router-dom';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay } from 'swiper/modules';
import 'swiper/css';
import filterBanner from '../assets/filter_sidebar_img.png';

const colorMap = {
    gold: "#D4AF37",
    silver: "#C0C0C0",
    white: "#FDFDFD",
    yellow: "#ECE38B",
    bronze: "#CD7F32",
    rose: "#FF007F",
    red: "#A52A2A",
    beige: "#F5F5DC",
    rosegold: "#B76E79",
    platinum: "#E5E4E2",
    grey: "#808080",
    mixed: "#linear-gradient(to right, gold, silver)",
    black: "#000000"
};

const FilterSidebar = ({
    products,
    selectedCategories,
    setSelectedCategories,
    selectedColors,
    setSelectedColors,
    availability,
    setAvailability,
    priceRange,
    setPriceRange,
    resetAllFilters,
    isMobile
}) => {
    const { collectionProducts, groupedCategories } = useShop();

    // Determine the source of products for counts
    const activeProducts = products || collectionProducts;

    // 1. Dynamic Categories (All)
    const allCategories = useMemo(() => {
        return groupedCategories || [];
    }, [groupedCategories]);

    // 2. Dynamic Availability
    const availabilityCounts = useMemo(() => {
        if (!activeProducts) return { inStock: 0, outOfStock: 0 };
        return activeProducts.reduce((acc, product) => {
            if (product.stock > 0) acc.inStock += 1;
            else acc.outOfStock += 1;
            return acc;
        }, { inStock: 0, outOfStock: 0 });
    }, [activeProducts]);

    // 3. Dynamic Price Range
    const maxProductPrice = useMemo(() => {
        if (!activeProducts) return 0;
        return Math.max(...activeProducts.map(p => p.price || 0));
    }, [activeProducts]);

    // 4. Dynamic Colors
    const colorCounts = useMemo(() => {
        if (!activeProducts) return [];
        const counts = {};
        activeProducts.forEach(product => {
            (product.colors || []).forEach(color => {
                const c = color.toLowerCase();
                counts[c] = (counts[c] || 0) + 1;
            });
        });
        return Object.entries(counts).map(([name, count]) => ({
            name: name.charAt(0).toUpperCase() + name.slice(1),
            count,
            hex: colorMap[name.toLowerCase()] || "#ccc"
        })).sort((a, b) => b.count - a.count);
    }, [activeProducts]);

    // 5. Special Products (Featured) - increased and paired for swiper
    const specialProducts = useMemo(() => {
        if (!activeProducts || activeProducts.length < 2) return [];
        return activeProducts.slice(0, 10);
    }, [activeProducts]);

    const pairedSpecialProducts = useMemo(() => {
        const pairs = [];
        for (let i = 0; i < specialProducts.length; i += 2) {
            if (specialProducts[i]) {
                pairs.push(specialProducts.slice(i, i + 2));
            }
        }
        return pairs;
    }, [specialProducts]);

    // Toggle Handlers
    const toggleCategory = (catId) => {
        setSelectedCategories(prev =>
            prev.includes(catId) ? prev.filter(c => c !== catId) : [...prev, catId]
        );
    };

    const toggleColor = (colorName) => {
        const c = colorName.toLowerCase();
        setSelectedColors(prev =>
            prev.includes(c) ? prev.filter(item => item !== c) : [...prev, c]
        );
    };

    const handleMinChange = (value) => {
        const val = Math.min(Number(value), priceRange.max - 1);
        setPriceRange(prev => ({ ...prev, min: val }));
    };

    const handleMaxChange = (value) => {
        const val = Math.max(Number(value), priceRange.min + 1);
        setPriceRange(prev => ({ ...prev, max: val }));
    };

    return (
        <aside className={`w-full ${isMobile ? '' : 'lg:w-[300px] pr-0 lg:pr-6 border-r border-gray-100'} flex flex-col gap-8 h-fit`}>
            {/* Categories Section */}
            <div className="flex flex-col gap-4">
                <div className="flex items-center justify-between group cursor-pointer">
                    <h2 className="text-[15px] font-bold text-gray-800 uppercase tracking-tight">Categories</h2>
                    <IoIosArrowUp className="w-4 h-4 text-gray-400 group-hover:text-gray-600 transition-colors" />
                </div>
                <div className="flex flex-col gap-3 max-h-[250px] overflow-y-auto pr-2 custom-scrollbar">
                    {allCategories.map((cat) => (
                        <div key={cat.id} className="flex items-center justify-between text-[13px]">
                            <label className="flex items-center gap-3 cursor-pointer group">
                                <input
                                    type="checkbox"
                                    checked={selectedCategories.includes(cat.id)}
                                    onChange={() => toggleCategory(cat.id)}
                                    className="w-[14px] h-[14px] border-gray-300 rounded text-[#a58063] focus:ring-0 cursor-pointer"
                                />
                                <Link to={`/collection/${cat.id.toLowerCase()}`} className={`transition-colors font-medium ${selectedCategories.includes(cat.id) ? 'text-gray-900 font-bold' : 'text-gray-600 group-hover:text-gray-900'}`}>{cat.name}</Link>
                            </label>
                            <span className="text-gray-400 font-medium">({cat.count})</span>
                        </div>
                    ))}
                </div>
            </div>

            <hr className="border-gray-100" />

            {/* Availability Section */}
            <div className="flex flex-col gap-4">
                <div className="flex items-center justify-between group cursor-pointer">
                    <h3 className="text-[14px] font-bold text-gray-800 uppercase tracking-tight">Availability</h3>
                    <button onClick={() => setAvailability(null)} className="text-[14px] text-gray-400 hover:text-gray-900 underline underline-offset-4 decoration-gray-300 font-medium pb-0.5 cursor-pointer">Reset</button>
                </div>
                <div className="text-[12px] text-gray-400 mb-2">{availability ? '1 selected' : '0 selected'}</div>
                <div className="flex flex-col gap-3">
                    <div className="flex items-center justify-between text-[13px]">
                        <label className="flex items-center gap-3 cursor-pointer group">
                            <input
                                type="checkbox"
                                checked={availability === 'inStock'}
                                onChange={() => setAvailability(availability === 'inStock' ? null : 'inStock')}
                                className="w-[14px] h-[14px] border-gray-300 rounded text-[#a58063] focus:ring-0 cursor-pointer"
                            />
                            <span className="text-gray-600 group-hover:text-gray-900 transition-colors font-medium">In stock</span>
                        </label>
                        <span className="text-gray-400 font-medium">({availabilityCounts.inStock})</span>
                    </div>
                    <div className="flex items-center justify-between text-[13px]">
                        <label className="flex items-center gap-3 cursor-pointer group">
                            <input
                                type="checkbox"
                                checked={availability === 'outOfStock'}
                                onChange={() => setAvailability(availability === 'outOfStock' ? null : 'outOfStock')}
                                className="w-[14px] h-[14px] border-gray-300 rounded text-[#a58063] focus:ring-0 cursor-pointer"
                            />
                            <span className="text-gray-600 group-hover:text-gray-900 transition-colors font-medium">Out of stock</span>
                        </label>
                        <span className="text-gray-400 font-medium">({availabilityCounts.outOfStock})</span>
                    </div>
                </div>
            </div>

            <hr className="border-gray-100" />

            {/* Price Section */}
            <div className="flex flex-col gap-1">
                <div className="flex items-center justify-between">
                    <h3 className="text-[14px] font-bold text-gray-800 uppercase tracking-tight">Price</h3>
                    <button onClick={() => setPriceRange({ min: 0, max: maxProductPrice })} className="text-[14px] text-gray-400 hover:text-gray-900 underline underline-offset-4 decoration-gray-300 font-medium pb-0.5 cursor-pointer">Reset</button>
                </div>
                <div className="text-[15px] text-gray-400 font-normal">The highest price is Rs. {maxProductPrice.toFixed(2)}</div>

                <div className="relative pt-2 pb-2 px-1">
                    {/* Range Slider Track (Background) */}
                    <div className="absolute top-[16%] left-0 w-full h-[3px] bg-gray-100 -translate-y-1/2 rounded-full"></div>

                    {/* Active Track (Black) */}
                    <div
                        className="absolute top-[16%] h-[3px] bg-black -translate-y-1/2 rounded-full z-0"
                        style={{
                            left: `${(priceRange.min / maxProductPrice) * 100}%`,
                            width: `${((priceRange.max - priceRange.min) / maxProductPrice) * 100}%`
                        }}
                    ></div>

                    {/* Range Handles */}
                    <div
                        className="absolute top-[16%] left-0 w-5 h-5 bg-white border-[3px] border-black rounded-full -translate-y-1/2 -ml-1 shadow-sm cursor-pointer z-10 transition-transform active:scale-110"
                        style={{ left: `${(priceRange.min / maxProductPrice) * 100}%` }}
                    ></div>
                    <div
                        className="absolute top-[16%] right-0 w-5 h-5 bg-white border-[3px] border-black rounded-full -translate-y-1/2 -mr-1 shadow-sm cursor-pointer z-10 transition-transform active:scale-110"
                        style={{ right: `${100 - (priceRange.max / maxProductPrice) * 100}%` }}
                    ></div>

                    {/* Hidden Dual Inputs */}
                    <input
                        type="range"
                        min="0"
                        max={maxProductPrice}
                        value={priceRange.min}
                        onChange={(e) => handleMinChange(e.target.value)}
                        className="absolute inset-x-0 -top-2 w-full h-8 opacity-0 cursor-pointer pointer-events-auto"
                        style={{ zIndex: priceRange.min > (maxProductPrice / 2) ? 31 : 29 }}
                    />
                    <input
                        type="range"
                        min="0"
                        max={maxProductPrice}
                        value={priceRange.max}
                        onChange={(e) => handleMaxChange(e.target.value)}
                        className="absolute inset-x-0 -top-2 w-full h-8 opacity-0 cursor-pointer pointer-events-auto"
                        style={{ zIndex: priceRange.min > (maxProductPrice / 2) ? 28 : 32 }}
                    />

                    <div className="flex items-center justify-between mt-8 gap-3">
                        <div className="flex-1">
                            <span className="text-[13px] text-gray-400 block mb-1">From</span>
                            <div className="flex items-center border border-gray-100 px-3 py-2 h-10 w-full">
                                <span className="text-gray-400 text-[13px] mr-2">₹</span>
                                <input
                                    type="number"
                                    value={priceRange.min}
                                    onChange={(e) => handleMinChange(e.target.value)}
                                    className="w-full text-[13px] text-gray-800 outline-none border-none p-0 focus:ring-0 font-medium text-right"
                                />
                            </div>
                        </div>
                        <span className="text-gray-300 self-end mb-3 font-light mx-1">-</span>
                        <div className="flex-1">
                            <span className="text-[13px] text-gray-400 block mb-1">To</span>
                            <div className="flex items-center border border-gray-100 px-3 py-2 h-10 w-full">
                                <span className="text-gray-400 text-[13px] mr-2">₹</span>
                                <input
                                    type="number"
                                    value={priceRange.max}
                                    onChange={(e) => handleMaxChange(e.target.value)}
                                    className="w-full text-[13px] text-gray-800 outline-none border-none p-0 focus:ring-0 font-medium text-right"
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <hr className="border-gray-100" />

            {/* Color Section */}
            <div className="flex flex-col gap-4">
                <div className="flex items-center justify-between">
                    <h3 className="text-[14px] font-bold text-gray-800 uppercase tracking-tight">Color</h3>
                    <button onClick={() => setSelectedColors([])} className="text-[14px] text-gray-400 hover:text-gray-900 underline underline-offset-4 decoration-gray-300 font-medium pb-0.5 cursor-pointer">Reset</button>
                </div>
                <div className="text-[12px] text-gray-400 mb-2">{selectedColors.length} selected</div>
                <div className="flex flex-col gap-3 max-h-[200px] overflow-y-auto pr-2 custom-scrollbar">
                    {colorCounts.map((color, idx) => (
                        <div key={idx} className="flex items-center justify-between text-[13px]">
                            <label className="flex items-center gap-3 cursor-pointer group">
                                <input
                                    type="checkbox"
                                    checked={selectedColors.includes(color.name.toLowerCase())}
                                    onChange={() => toggleColor(color.name)}
                                    className="hidden"
                                />
                                <div
                                    className={`w-4 h-4 rounded-full border shadow-sm transition-all ${selectedColors.includes(color.name.toLowerCase()) ? 'ring-2 ring-black ring-offset-2' : 'border-gray-100'}`}
                                    style={{ background: color.hex }}
                                    onClick={() => toggleColor(color.name)}
                                ></div>
                                <span className={`transition-colors font-medium ${selectedColors.includes(color.name.toLowerCase()) ? 'text-gray-900 font-bold' : 'text-gray-600 group-hover:text-gray-900'}`}>{color.name}</span>
                            </label>
                            <span className="text-gray-400 font-medium">({color.count})</span>
                        </div>
                    ))}
                </div>
            </div>

            <hr className="border-gray-100" />

            {/* Special Product Section */}
            {
                !isMobile && (
                    <>
                        <div className="flex flex-col gap-5">
                            <h3 className="text-[14px] font-bold text-gray-800 uppercase tracking-tight">Special product</h3>
                            <div className="w-full">
                                <Swiper
                                    direction={'horizontal'}
                                    slidesPerView={1}
                                    spaceBetween={20}
                                    loop={true}
                                    autoplay={{
                                        delay: 2500,
                                        disableOnInteraction: false,
                                    }}
                                    modules={[Autoplay]}
                                    className="w-full"
                                >
                                    {pairedSpecialProducts.map((pair, idx) => (
                                        <SwiperSlide key={idx}>
                                            <div className="flex flex-col gap-6">
                                                {pair.map((product) => (
                                                    <div key={product.id} className="flex gap-4 group cursor-pointer">
                                                        <div className="w-[70px] h-[70px] bg-[#f8f8f8] p-2 flex items-center justify-center overflow-hidden shrink-0">
                                                            <img src={product.images[0]} alt={product.title} className="max-w-full max-h-full object-contain transition-transform group-hover:scale-110" />
                                                        </div>
                                                        <div className="flex flex-col justify-center gap-1">
                                                            <h4 className="text-[13px] font-medium text-gray-800 line-clamp-1 group-hover:text-[#a58063] transition-colors">{product.title}</h4>
                                                            <span className="text-[13px] font-semibold text-gray-900">Rs. {product.price.toFixed(2)}</span>
                                                        </div>
                                                    </div>
                                                ))}
                                            </div>
                                        </SwiperSlide>
                                    ))}
                                </Swiper>
                            </div>
                        </div>

                        <div className="mt-4 rounded shadow-sm overflow-hidden cursor-pointer group">
                            <img
                                src={filterBanner}
                                alt="Gold for every event"
                                className="w-full h-auto transition-transform duration-700 group-hover:scale-105"
                            />
                        </div>
                    </>
                )
            }
        </aside >
    );
};

export default FilterSidebar;

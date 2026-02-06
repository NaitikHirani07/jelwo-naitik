import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { IoHeartOutline, IoHeart, IoBagAddOutline, IoEyeOutline } from "react-icons/io5";
import { useWishlist } from '../hooks/useWishlist';
import { useCart } from '../hooks/useCart';
import QuickViewModal from './QuickViewModal';

const ProductCard = ({ product, viewMode = 'grid' }) => {
    const navigate = useNavigate();
    const { isInWishlist, toggleWishlist } = useWishlist();
    const { addToCart } = useCart();
    const [quantity, setQuantity] = useState(1);
    const [selectedColor, setSelectedColor] = useState('Brown');
    const [quickViewOpen, setQuickViewOpen] = useState(false);

    const {
        id,
        title,
        price,
        originalPrice,
        discount,
        images,
        rating = 0,
        reviewCount = 0,
        timer = { days: 1672, hours: 11, minutes: 24, seconds: 15 },
        colors = [],
        category = "JEWELRY",
        description = "Product Specifications Care for fiber: 30% more recycled polyester. We label garments manufactured using environmentally friendly technologies and raw materials with the Join Life label."
    } = product;

    // Get first image or placeholder
    const mainImage = images && images.length > 0 ? images[0] : '';
    const hoverImage = images && images.length > 1 ? images[1] : mainImage;

    // Format timer display for normal state
    const TimerBox = () => (
        <div className="absolute bottom-4 left-4 right-4 bg-white py-3 px-1 flex items-center justify-around shadow-sm rounded-sm z-10 transition-opacity duration-300 group-hover:opacity-0">
            <div className="text-center px-1">
                <p className="text-[14px] font-bold text-gray-800 leading-tight tracking-tight">{timer.days || 0}</p>
                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-tighter">Day</p>
            </div>
            <div className="h-6 w-[1px] bg-gray-100"></div>
            <div className="text-center px-1">
                <p className="text-[14px] font-bold text-gray-800 leading-tight tracking-tight">{timer.hours || 0}</p>
                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-tighter">Hrs</p>
            </div>
            <div className="h-6 w-[1px] bg-gray-100"></div>
            <div className="text-center px-1">
                <p className="text-[14px] font-bold text-gray-800 leading-tight tracking-tight">{timer.minutes || 0}</p>
                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-tighter">Min</p>
            </div>
            <div className="h-6 w-[1px] bg-gray-100"></div>
            <div className="text-center px-1">
                <p className="text-[14px] font-bold text-gray-800 leading-tight tracking-tight">{timer.seconds || 0}</p>
                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-tighter">Sec</p>
            </div>
        </div>
    );

    if (viewMode === 'list') {
        return (
            <>
                <div className="flex flex-col md:flex-row gap-6 p-4 border border-gray-100 rounded group hover:shadow-md transition-all">
                    {/* Image Container */}
                    <div className="w-full md:w-[280px] shrink-0 relative bg-[#f8f8f8] aspect-square overflow-hidden rounded">
                        {discount && (
                            <div className="absolute top-3 left-3 z-10 bg-emerald-500 text-white text-[10px] font-bold px-2 py-1 rounded">
                                {discount}
                            </div>
                        )}
                        <Link to={`/product/${id}`} className="block w-full h-full p-4">
                            <img
                                src={mainImage}
                                alt={title}
                                className="w-full h-full object-contain mix-blend-multiply transition-transform duration-500 group-hover:scale-110"
                            />
                        </Link>
                    </div>

                    {/* Content Container */}
                    <div className="flex-1 flex flex-col gap-3 py-2">
                        <span className="text-[11px] font-bold text-gray-400 uppercase tracking-widest">{category}</span>
                        <h3 onClick={() => navigate(`/product/${id}`)} className="text-[16px] font-bold text-gray-800 hover:text-[#a58063] transition-colors cursor-pointer">{title}</h3>

                        <div className="flex items-center gap-3">
                            <span className="text-[16px] font-bold text-[#a58063]">From Rs. {price.toFixed(2)}</span>
                            {originalPrice && (
                                <span className="text-[14px] text-gray-400 line-through">Rs. {originalPrice.toFixed(2)}</span>
                            )}
                        </div>

                        <p className="text-[13px] text-gray-500 leading-relaxed line-clamp-3">
                            {description}
                        </p>

                        <div className="flex items-center gap-3 mt-2">
                            <button
                                onClick={(e) => { e.stopPropagation(); e.preventDefault(); toggleWishlist(product); }}
                                className={`w-10 h-10 flex items-center justify-center rounded-full border transition-all duration-300 cursor-pointer ${isInWishlist(title) ? 'bg-[#a58063] border-[#a58063] text-white' : 'border-gray-100 text-gray-500 hover:bg-[#a58063] hover:text-white'}`}
                            >
                                {isInWishlist(title) ? <IoHeart size={20} /> : <IoHeartOutline size={20} />}
                            </button>
                            <button
                                onClick={(e) => { e.stopPropagation(); e.preventDefault(); addToCart(product, quantity); }}
                                className="w-10 h-10 flex items-center justify-center rounded-full border border-gray-100 text-gray-500 hover:bg-[#a58063] hover:text-white transition-all duration-300 cursor-pointer"
                            >
                                <IoBagAddOutline size={20} />
                            </button>
                            <button
                                onClick={(e) => { e.stopPropagation(); e.preventDefault(); setQuickViewOpen(true); }}
                                className="w-10 h-10 flex items-center justify-center rounded-full border border-gray-100 text-gray-500 hover:bg-[#a58063] hover:text-white transition-all duration-300 cursor-pointer"
                            >
                                <IoEyeOutline size={20} />
                            </button>
                        </div>
                    </div>
                </div>
                <QuickViewModal
                    product={product}
                    isOpen={quickViewOpen}
                    onClose={() => setQuickViewOpen(false)}
                />
            </>
        );
    }

    return (
        <>
            <div
                onClick={() => navigate(`/product/${id}`)}
                className="group relative bg-[#f8f8f8] border border-gray-100 rounded-sm overflow-hidden transition-all duration-300 cursor-pointer"
            >

                {/* Image & Overlay Section */}
                <div className="relative aspect-square overflow-hidden bg-[#f8f8f8]">
                    {/* Discount Badge */}
                    {discount && (
                        <div className="absolute top-3 left-3 z-20 bg-[#3eb489] text-white text-[11px] font-bold px-2 py-1 rounded-sm">
                            {discount}
                        </div>
                    )}

                    {/* Main Product Image */}
                    <div className="block w-full h-full p-8">
                        <img
                            src={mainImage}
                            alt={title}
                            className="w-full h-full object-contain mix-blend-multiply"
                        />
                    </div>

                    {/* Normal State: Timer */}
                    <TimerBox />

                    {/* Hover State: Overlay & Actions */}
                    <div className="absolute inset-0 bg-[#a58063]/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4 z-20 pointer-events-none group-hover:pointer-events-auto">
                        <button
                            onClick={(e) => { e.stopPropagation(); e.preventDefault(); toggleWishlist(product); }}
                            className={`w-12 h-12 flex items-center justify-center rounded-full border-2 border-white transition-all duration-300 cursor-pointer ${isInWishlist(title) ? 'bg-white text-[#a58063]' : 'text-white hover:bg-white hover:text-[#a58063]'}`}
                        >
                            {isInWishlist(title) ? <IoHeart size={24} /> : <IoHeartOutline size={24} />}
                        </button>
                        <button
                            onClick={(e) => { e.stopPropagation(); e.preventDefault(); setQuickViewOpen(true); }}
                            className="w-12 h-12 flex items-center justify-center rounded-full border-2 border-white text-white hover:bg-white hover:text-[#a58063] transition-all duration-300 cursor-pointer"
                        >
                            <IoEyeOutline size={24} />
                        </button>
                    </div>
                </div>

                {/* Product Info Section */}
                <div className="bg-white p-6 flex flex-col items-center text-center gap-2 group-hover:bg-[#f8f8f8] transition-colors duration-300 border-t border-gray-100 h-[160px] justify-center relative z-20 pointer-events-none group-hover:pointer-events-auto">
                    <div className="transition-all duration-300 group-hover:hidden flex flex-col items-center gap-2 w-full">
                        <span className="text-[11px] font-bold text-gray-400 uppercase tracking-widest leading-none">{category}</span>
                        <h3 className="text-[16px] font-bold text-[#002B49] line-clamp-1 hover:text-[#a58063] transition-colors w-full px-2">{title}</h3>
                        <div className="flex items-center gap-2 mt-1">
                            <span className="text-[16px] font-semibold text-[#a37e58]">From Rs. {price.toFixed(2)}</span>
                            {originalPrice && (
                                <span className="text-[14px] text-gray-400 line-through">Rs. {originalPrice.toFixed(2)}</span>
                            )}
                        </div>
                    </div>

                    {/* Hover Info: Variants & Cart */}
                    <style dangerouslySetInnerHTML={{
                        __html: `
                    @keyframes fadeIn {
                        from { opacity: 0; transform: translateY(10px); }
                        to { opacity: 1; transform: translateY(0); }
                    }
                    .animate-fadeIn {
                        animation: fadeIn 0.4s ease-out forwards;
                    }
                `}} />
                    <div className="hidden group-hover:flex flex-col items-center gap-5 w-full animate-fadeIn" onClick={(e) => e.stopPropagation()}>
                        <div className="flex gap-2 w-full">
                            <div className="flex-1 relative">
                                <select
                                    className="w-full h-10 px-3 bg-white border border-gray-200 text-[13px] text-gray-500 outline-none appearance-none cursor-pointer rounded-sm"
                                    value={selectedColor}
                                    onChange={(e) => setSelectedColor(e.target.value)}
                                >
                                    <option>Brown</option>
                                    <option>Gold</option>
                                    <option>Silver</option>
                                </select>
                                <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none scale-75 text-gray-400">▼</div>
                            </div>
                            <div className="flex items-center h-10 border border-gray-200 bg-white rounded-sm">
                                <button
                                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                                    className="w-8 h-full flex items-center justify-center text-gray-400 hover:text-black transition-colors"
                                >–</button>
                                <span className="w-8 text-center text-[13px] text-gray-600 font-medium">{quantity}</span>
                                <button
                                    onClick={() => setQuantity(quantity + 1)}
                                    className="w-8 h-full flex items-center justify-center text-gray-400 hover:text-black transition-colors"
                                >+</button>
                            </div>
                        </div>
                        <button
                            onClick={(e) => { e.stopPropagation(); e.preventDefault(); addToCart({ ...product, selectedColor }, quantity); }}
                            className="text-[14px] font-bold text-[#a58063] uppercase tracking-widest border-b-2 border-[#a58063] pb-0.5 hover:text-gray-800 hover:border-gray-800 transition-all duration-300 cursor-pointer"
                        >
                            ADD TO CART
                        </button>
                    </div>
                </div>
            </div>
            <QuickViewModal
                product={product}
                isOpen={quickViewOpen}
                onClose={() => setQuickViewOpen(false)}
            />
        </>
    );
};

export default ProductCard;

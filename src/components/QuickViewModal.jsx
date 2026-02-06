import React, { useState, useEffect } from 'react';
import { IoCloseOutline, IoStar, IoStarHalf, IoStarOutline, IoAdd, IoRemove } from "react-icons/io5";
import { useCart } from '../hooks/useCart';
import { useNavigate } from 'react-router-dom';

const QuickViewModal = ({ product, isOpen, onClose }) => {
    const navigate = useNavigate();
    const { addToCart, buyNow } = useCart();

    // Local state
    const [selectedSize, setSelectedSize] = useState('28');
    const [selectedColor, setSelectedColor] = useState('Yellow');
    const [quantity, setQuantity] = useState(1);
    const [activeImageIndex, setActiveImageIndex] = useState(0);

    // Reset state when product changes or modal opens
    useEffect(() => {
        if (isOpen && product) {
            setSelectedSize('28');
            setSelectedColor(product.colors?.[0] || 'Yellow');
            setQuantity(1);
            setActiveImageIndex(0);

            // Lock body scroll
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'auto';
        }

        return () => {
            document.body.style.overflow = 'auto';
        };
    }, [isOpen, product]);

    if (!isOpen || !product) return null;

    const {
        id,
        title,
        price,
        originalPrice,
        discount,
        images = [],
        description = "Care for fiber: 30% more recycled polyester. We label garments manufactured using environmentally friendly technologies and raw materials with the Join Life label.",
        stock = 16,
        rating = 4.5
    } = product;

    // Use placeholder images if none provided
    const displayImages = images.length > 0 ? images : [product.image];

    // Helper to render stars
    const renderStars = (rating) => {
        const stars = [];
        for (let i = 1; i <= 5; i++) {
            if (i <= rating) {
                stars.push(<IoStar key={i} className="text-yellow-400 text-sm" />);
            } else if (i - 0.5 === rating) {
                stars.push(<IoStarHalf key={i} className="text-yellow-400 text-sm" />);
            } else {
                stars.push(<IoStarOutline key={i} className="text-gray-300 text-sm" />);
            }
        }
        return stars;
    };

    const handleAddToCart = () => {
        addToCart({ ...product, selectedColor, selectedSize }, quantity);
        onClose();
    };

    const handleBuyNow = () => {
        // Direct Buy Logic: Pass item via router state, skip storage/cart
        const directItem = { ...product, selectedColor, selectedSize, quantity };
        onClose();
        navigate('/checkout', { state: { buyNowItem: directItem } });
    };

    const sizes = ['28', '29', '30'];
    const colors = [
        { name: 'Yellow', hex: '#FFD700' },
        { name: 'Gold', hex: '#D4AF37' },
        { name: 'Silver', hex: '#C0C0C0' }
    ];

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <div
                className="absolute inset-0 bg-black/50 backdrop-blur-sm transition-opacity"
                onClick={onClose}
            ></div>

            {/* Modal Content */}
            <div className="relative w-full max-w-4xl bg-white rounded shadow-2xl overflow-hidden animate-fadeIn flex flex-col md:flex-row max-h-[90vh] md:max-h-[85vh] overflow-y-auto md:overflow-hidden">
                {/* Close Button */}
                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 z-20 p-2 hover:bg-gray-100 rounded-full transition-colors cursor-pointer"
                >
                    <IoCloseOutline size={24} className="text-gray-500" />
                </button>

                {/* Left Side: Images */}
                <div className="w-full md:w-1/2 p-6 md:p-8 flex flex-col gap-4">
                    {/* Main Image */}
                    <div className="relative aspect-square bg-[#f8f8f8] rounded-lg overflow-hidden flex items-center justify-center">
                        <img
                            src={displayImages[activeImageIndex]}
                            alt={title}
                            className="w-full h-full object-contain mix-blend-multiply"
                        />
                    </div>

                    {/* Thumbnails */}
                    <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-hide">
                        {displayImages.map((img, idx) => (
                            <button
                                key={idx}
                                onClick={() => setActiveImageIndex(idx)}
                                className={`w-16 h-16 shrink-0 rounded border-2 p-1 bg-[#f8f8f8] transition-all cursor-pointer
                                    ${activeImageIndex === idx ? 'border-[#a58063]' : 'border-transparent hover:border-gray-200'}`}
                            >
                                <img
                                    src={img}
                                    alt={`View ${idx + 1}`}
                                    className="w-full h-full object-contain mix-blend-multiply"
                                />
                            </button>
                        ))}
                    </div>
                </div>

                {/* Right Side: Product Details */}
                <div className="w-full md:w-1/2 p-6 md:p-8 md:pl-0 flex flex-col justify-center overflow-y-auto">
                    <h2 className="text-2xl font-bold text-gray-900 mb-2">{title}</h2>

                    {/* Rating */}
                    <div className="flex items-center gap-1 mb-4">
                        {renderStars(rating)}
                    </div>

                    {/* Price */}
                    <div className="flex items-center gap-3 mb-2">
                        <span className="text-2xl font-semibold text-[#a58063]">Rs. {price.toFixed(2)}</span>
                        {originalPrice && (
                            <span className="text-lg text-gray-400 line-through decoration-1">Rs. {originalPrice.toFixed(2)}</span>
                        )}
                        {discount && (
                            <span className="bg-[#3eb489] text-white text-xs font-bold px-2 py-1 rounded">
                                {discount}
                            </span>
                        )}
                    </div>

                    <p className="text-xs text-gray-500 mb-4">Tax included. Shipping calculated at checkout.</p>

                    {/* Stock Status */}
                    <div className="flex items-center gap-2 mb-6">
                        <div className="w-2 h-2 rounded-full bg-[#3eb489]"></div>
                        <span className="text-sm text-gray-600 font-medium">{stock} in stock</span>
                    </div>

                    {/* Description */}
                    <p className="text-[13px] text-gray-600 leading-relaxed mb-6">
                        {description}
                    </p>

                    {/* Size Selector */}
                    <div className="mb-4">
                        <p className="text-sm font-bold text-gray-900 mb-2">Size: <span className="font-normal text-gray-600">{selectedSize}</span></p>
                        <div className="flex gap-2">
                            {sizes.map(size => (
                                <button
                                    key={size}
                                    onClick={() => setSelectedSize(size)}
                                    className={`w-10 h-10 rounded-full border text-sm font-medium transition-all cursor-pointer
                                        ${selectedSize === size
                                            ? 'border-gray-900 text-gray-900'
                                            : 'border-gray-200 text-gray-500 hover:border-gray-400'}`}
                                >
                                    {size}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Color Selector */}
                    <div className="mb-6">
                        <p className="text-sm font-bold text-gray-900 mb-2">Color: <span className="font-normal text-gray-600">{selectedColor}</span></p>
                        <div className="flex gap-2">
                            {colors.map(color => (
                                <button
                                    key={color.name}
                                    onClick={() => setSelectedColor(color.name)}
                                    className={`w-8 h-8 rounded-full border-2 flex items-center justify-center transition-all cursor-pointer
                                        ${selectedColor === color.name ? 'border-gray-900' : 'border-transparent'}`}
                                >
                                    <div
                                        className="w-6 h-6 rounded-full border border-gray-100 shadow-sm"
                                        style={{ backgroundColor: color.hex }}
                                    ></div>
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Quantity & Add to Cart */}
                    <div className="flex flex-col gap-3">
                        <div className="flex items-center gap-3">
                            <div className="flex items-center h-12 border border-gray-200 rounded px-2 w-32">
                                <button
                                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                                    className="w-8 h-full flex items-center justify-center text-gray-400 hover:text-black transition-colors cursor-pointer"
                                >
                                    <IoRemove size={16} />
                                </button>
                                <input
                                    type="text"
                                    value={quantity}
                                    readOnly
                                    className="w-full text-center text-gray-900 font-medium outline-none"
                                />
                                <button
                                    onClick={() => setQuantity(quantity + 1)}
                                    className="w-8 h-full flex items-center justify-center text-gray-400 hover:text-black transition-colors cursor-pointer"
                                >
                                    <IoAdd size={16} />
                                </button>
                            </div>

                            <button
                                onClick={handleAddToCart}
                                className="flex-1 h-12 bg-white border border-gray-900 text-gray-900 font-bold text-sm tracking-widest uppercase rounded hover:bg-gray-50 transition-colors cursor-pointer"
                            >
                                Add to Cart
                            </button>
                        </div>

                        <button
                            onClick={handleBuyNow}
                            className="w-full h-12 bg-[#1a1a1a] text-white font-bold text-sm tracking-widest uppercase rounded hover:bg-black transition-colors cursor-pointer"
                        >
                            Buy It Now
                        </button>
                    </div>
                </div>
            </div>

            <style>{`
                @keyframes fadeIn {
                    from { opacity: 0; transform: scale(0.95); }
                    to { opacity: 1; transform: scale(1); }
                }
                .animate-fadeIn {
                    animation: fadeIn 0.2s ease-out forwards;
                }
                .scrollbar-hide::-webkit-scrollbar {
                    display: none;
                }
                .scrollbar-hide {
                    -ms-overflow-style: none;
                    scrollbar-width: none;
                }
            `}</style>
        </div>
    );
};

export default QuickViewModal;

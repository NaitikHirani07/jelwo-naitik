import React, { useEffect, useState, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useShop } from '../context/ShopContext';
import { useCart } from '../hooks/useCart';
import {
    IoCloseOutline,
    IoBagHandleOutline,
    IoChevronBackOutline,
    IoChevronForwardOutline,
    IoTrashOutline,
    IoChevronDownOutline,
    IoChevronUpOutline
} from "react-icons/io5";
import { FaTruck } from 'react-icons/fa';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Navigation } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';

const CartDrawer = () => {
    const navigate = useNavigate();
    const swiperRef = useRef(null);
    const { isCartOpen, setIsCartOpen, popularProducts } = useShop();
    const {
        cartItems,
        removeFromCart,
        updateQuantity,
        cartSubtotal,
        cartCount
    } = useCart();

    const [showInstructions, setShowInstructions] = useState(false);
    const shippingThreshold = 100;

    const remainingForShipping = Math.max(0, shippingThreshold - cartSubtotal);
    const shippingProgress = Math.min(100, (cartSubtotal / shippingThreshold) * 100);

    // Lock scroll when drawer is open
    useEffect(() => {
        if (isCartOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }
        return () => {
            document.body.style.overflow = 'unset';
        };
    }, [isCartOpen]);

    if (!isCartOpen) return null;

    return (
        <div className="fixed inset-0 z-[2000] flex justify-end">
            {/* Backdrop */}
            <div
                className="absolute inset-0 bg-black/40 backdrop-blur-sm transition-opacity duration-300"
                onClick={() => setIsCartOpen(false)}
            ></div>

            {/* Drawer Content */}
            <div className={`relative w-full max-w-[480px] h-full bg-white shadow-2xl flex flex-col transform transition-transform duration-500 ease-in-out ${isCartOpen ? 'translate-x-0' : 'translate-x-full'}`}>

                {/* Header */}
                <div className="flex items-center justify-between p-6 border-b border-gray-100">
                    <h2 className="text-xl font-bold text-gray-800">My shopping cart</h2>
                    <button
                        onClick={() => setIsCartOpen(false)}
                        className="text-gray-500 hover:text-gray-800 transition-colors cursor-pointer"
                    >
                        <IoCloseOutline size={30} />
                    </button>
                </div>

                {/* Announcement Bar */}
                <div className="bg-[#fcf5f8] py-3 text-center border-b border-[#f3e5f0]">
                    <p className="text-[13px] font-medium text-gray-800">
                        New customers save 10% with code <span className="font-bold">WELCOME10</span>
                    </p>
                </div>

                {/* Shipping Progress Bar (Only when items in cart) */}
                {cartItems.length > 0 && (
                    <div className="px-6 py-6 border-b border-gray-100 bg-white">
                        <p className="text-[14px] text-gray-600 mb-4 text-center">
                            {remainingForShipping > 0 ? (
                                <>Spend <span className="font-bold text-gray-800">Rs. {remainingForShipping.toFixed(2)}</span> more and get free shipping!</>
                            ) : (
                                <span className="text-emerald-500 font-bold">Congratulations! You've unlocked free shipping!</span>
                            )}
                        </p>
                        <div className="relative h-2 bg-gray-100 rounded-full">
                            <div
                                className="absolute top-0 left-0 h-full bg-[#a58063] rounded-full transition-all duration-700 ease-out"
                                style={{ width: `${shippingProgress}%` }}
                            >
                                <div className="absolute right-0 top-1/2 -translate-y-1/2 w-8 h-8 bg-white border-2 border-[#a58063] rounded-full flex items-center justify-center transform translate-x-1/2 shadow-md">
                                    <FaTruck className="text-[#a58063] text-xs" />
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {/* Scrollable Content Area */}
                <div className="flex-1 overflow-y-auto overflow-x-hidden p-6 custom-scrollbar">
                    {cartItems.length === 0 ? (
                        <div className="flex flex-col items-center justify-center py-20 text-center">
                            <IoBagHandleOutline size={60} className="text-gray-400 mb-6" />
                            <h3 className="text-xl font-bold text-gray-800 mb-6">Your cart is empty</h3>
                            <button
                                onClick={() => setIsCartOpen(false)}
                                className="bg-[#a58063] text-white px-10 py-4 rounded-full text-sm font-bold uppercase tracking-widest hover:bg-[#8a6a52] transition-colors cursor-pointer shadow-lg shadow-[#a58063]/20"
                            >
                                CONTINUE SHOPPING
                            </button>
                        </div>
                    ) : (
                        <div className="space-y-8">
                            {cartItems.map((item) => (
                                <div key={item.id} className="flex gap-6 pb-6 border-b border-gray-50 last:border-0 relative">
                                    {/* Item Image */}
                                    <div className="w-24 h-24 bg-[#f8f8f8] rounded p-2 flex items-center justify-center shrink-0">
                                        <img
                                            src={item.images?.[0] || item.image}
                                            alt={item.title}
                                            className="max-w-full max-h-full object-contain mix-blend-multiply"
                                        />
                                    </div>

                                    {/* Item Info */}
                                    <div className="flex-1 flex flex-col gap-1">
                                        <h3 className="text-[15px] font-bold text-gray-800 pr-10">{item.title}</h3>
                                        <div className="flex items-center gap-3 mt-1">
                                            <span className="text-[14px] font-bold text-[#a58063]">Rs. {item.price.toFixed(2)}</span>
                                            {item.originalPrice && (
                                                <span className="text-[13px] text-gray-400 line-through">Rs. {item.originalPrice.toFixed(2)}</span>
                                            )}
                                        </div>
                                        <p className="text-[13px] text-gray-500 mb-3">Color: <span className="text-gray-400 capitalize">{item.selectedColor}</span></p>

                                        {/* Quantity & Remove Row */}
                                        <div className="flex items-center gap-6">
                                            <div className="flex items-center h-10 border border-gray-200 bg-white rounded-sm overflow-hidden">
                                                <button
                                                    onClick={() => updateQuantity(item.title, item.selectedColor, Math.max(1, item.quantity - 1))}
                                                    className="w-8 h-full flex items-center justify-center text-gray-400 hover:text-[#a58063] transition-colors cursor-pointer"
                                                >–</button>
                                                <span className="w-8 text-center text-[13px] text-gray-800 font-bold">{item.quantity}</span>
                                                <button
                                                    onClick={() => updateQuantity(item.title, item.selectedColor, item.quantity + 1)}
                                                    className="w-8 h-full flex items-center justify-center text-gray-400 hover:text-[#a58063] transition-colors cursor-pointer"
                                                >+</button>
                                            </div>
                                            <button
                                                onClick={() => removeFromCart(item.title, item.selectedColor)}
                                                className="text-gray-400 hover:text-rose-500 transition-colors cursor-pointer"
                                            >
                                                <IoTrashOutline size={18} />
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}

                    {/* Recommendations Section */}
                    <div className="mt-12 mb-6">
                        <div className="flex items-center justify-between mb-8 border-t border-gray-100 pt-12">
                            <h3 className="text-xl font-bold text-gray-800">You might also like</h3>
                            <div className="flex gap-2">
                                <button
                                    onClick={() => swiperRef.current?.slidePrev()}
                                    className="w-9 h-9 rounded-full border border-gray-100 flex items-center justify-center text-gray-400 hover:bg-[#a58063] hover:text-white transition-all cursor-pointer"
                                >
                                    <IoChevronBackOutline size={20} />
                                </button>
                                <button
                                    onClick={() => swiperRef.current?.slideNext()}
                                    className="w-9 h-9 rounded-full border border-gray-100 flex items-center justify-center text-gray-400 hover:bg-[#a58063] hover:text-white transition-all cursor-pointer"
                                >
                                    <IoChevronForwardOutline size={20} />
                                </button>
                            </div>
                        </div>

                        <div className="px-2">
                            <Swiper
                                modules={[Autoplay, Navigation]}
                                spaceBetween={20}
                                slidesPerView={1}
                                loop={true}
                                autoplay={{
                                    delay: 3000,
                                    disableOnInteraction: false,
                                }}
                                onBeforeInit={(swiper) => {
                                    swiperRef.current = swiper;
                                }}
                                className="recommendations-swiper"
                            >
                                {popularProducts.map((item) => (
                                    <SwiperSlide key={item.id}>
                                        <div
                                            onClick={() => { navigate(`/product/${item.id}`); setIsCartOpen(false); }}
                                            className="flex gap-6 group cursor-pointer hover:bg-gray-50/50 p-3 rounded-lg transition-colors border border-transparent hover:border-gray-100"
                                        >
                                            <div className="w-28 h-28 bg-[#f8f8f8] rounded-md p-2 flex items-center justify-center shrink-0 overflow-hidden">
                                                <img
                                                    src={item.images[0]}
                                                    alt={item.title}
                                                    className="max-w-full max-h-full object-contain mix-blend-multiply transition-transform duration-500 group-hover:scale-110"
                                                />
                                            </div>
                                            <div className="flex flex-col justify-center gap-2">
                                                <h4 className="text-[15px] font-bold text-gray-800 group-hover:text-[#a58063] transition-colors line-clamp-2">
                                                    {item.title}
                                                </h4>
                                                <div className="flex items-center gap-2">
                                                    <p className="text-[15px] font-bold text-[#a58063]">Rs. {item.price.toFixed(2)}</p>
                                                    {item.originalPrice && (
                                                        <span className="text-[13px] text-gray-400 line-through">Rs. {item.originalPrice.toFixed(2)}</span>
                                                    )}
                                                </div>
                                            </div>
                                        </div>
                                    </SwiperSlide>
                                ))}
                            </Swiper>
                        </div>
                    </div>
                </div>

                {/* Cart Footer */}
                {cartItems.length > 0 && (
                    <div className="p-6 border-t border-gray-100 bg-[#fefefe] shadow-[0_-10px_30px_rgba(0,0,0,0.03)]">
                        {/* Special Instructions */}
                        <div className="mb-6">
                            <button
                                onClick={() => setShowInstructions(!showInstructions)}
                                className="flex items-center justify-between w-full py-2 group cursor-pointer"
                            >
                                <span className="text-[14px] font-bold text-gray-700 group-hover:text-[#a58063] transition-colors uppercase tracking-widest">Order special instructions</span>
                                {showInstructions ? <IoChevronUpOutline className="text-gray-400" /> : <IoChevronDownOutline className="text-gray-400" />}
                            </button>
                            {showInstructions && (
                                <textarea
                                    className="w-full mt-2 p-4 border border-gray-100 rounded text-sm focus:border-[#a58063] outline-none transition-colors h-24 resize-none"
                                    placeholder="Write your special instructions here..."
                                ></textarea>
                            )}
                        </div>

                        {/* Subtotal Selection */}
                        <div className="flex items-center justify-between mb-2">
                            <span className="text-[18px] font-bold text-gray-800">Subtotal</span>
                            <span className="text-[18px] font-bold text-gray-800">Rs. {cartSubtotal.toFixed(2)}</span>
                        </div>
                        <p className="text-[13px] text-gray-400 mb-6">Taxes, discounts and shipping calculated at checkout.</p>

                        {/* Actions */}
                        <div className="grid grid-cols-2 gap-4">
                            <button
                                onClick={() => { navigate('/cart'); setIsCartOpen(false); }}
                                className="py-4 bg-[#a58063] text-white text-[12px] font-bold uppercase tracking-widest rounded hover:bg-[#8a6a52] transition-colors shadow-lg shadow-[#a58063]/20 cursor-pointer"
                            >
                                VIEW CART
                            </button>
                            <button
                                onClick={() => { navigate('/checkout'); setIsCartOpen(false); }}
                                className="py-4 bg-[#111] text-white text-[12px] font-bold uppercase tracking-widest rounded hover:bg-black transition-colors shadow-lg cursor-pointer"
                            >
                                CHECKOUT
                            </button>
                        </div>
                    </div>
                )}
            </div>

            <style dangerouslySetInnerHTML={{
                __html: `
                .custom-scrollbar::-webkit-scrollbar {
                    width: 4px;
                }
                .custom-scrollbar::-webkit-scrollbar-track {
                    background: transparent;
                }
                .custom-scrollbar::-webkit-scrollbar-thumb {
                    background: #eee;
                    border-radius: 10px;
                }
                .custom-scrollbar::-webkit-scrollbar-thumb:hover {
                    background: #ddd;
                }
                .recommendations-swiper {
                    padding-bottom: 10px !important;
                }
            `}} />
        </div>
    );
};

export default CartDrawer;

import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../hooks/useCart';
import PageHeader from '../components/PageHeader';
import {
    IoTrashOutline,
    IoGiftOutline,
    IoArrowForwardOutline,
    IoBagHandleOutline
} from "react-icons/io5";
import { FaTruck } from 'react-icons/fa';

const Cart = () => {
    const navigate = useNavigate();
    const {
        cartItems,
        removeFromCart,
        updateQuantity,
        cartSubtotal
    } = useCart();

    const [showInstructions, setShowInstructions] = useState(true);
    const [couponCode, setCouponCode] = useState('');
    const [discount, setDiscount] = useState(0);
    const [couponError, setCouponError] = useState('');

    const shippingThreshold = 100;
    const remainingForShipping = Math.max(0, shippingThreshold - cartSubtotal);
    const shippingProgress = Math.min(100, (cartSubtotal / shippingThreshold) * 100);

    const handleApplyCoupon = () => {
        if (couponCode.toUpperCase() === 'WELCOME10') {
            setDiscount(cartSubtotal * 0.1);
            setCouponError('');
        } else {
            setCouponError('Invalid discount code');
            setDiscount(0);
        }
    };

    const finalTotal = cartSubtotal - discount;

    return (
        <div className="cart-page pb-20 bg-white">
            <PageHeader title="Your Shopping Cart" breadcrumb={
                <div className="flex items-center gap-2">
                    <Link to="/" className="hover:text-gray-300 transition-colors uppercase">HOME</Link>
                    <span>-</span>
                    <span className="uppercase">YOUR SHOPPING CART</span>
                </div>
            } />

            <div className="max-w-[1400px] mx-auto px-4 md:px-10 pt-16">
                {cartItems.length === 0 ? (
                    <div className="flex flex-col items-center justify-center py-20 text-center">
                        <IoBagHandleOutline size={80} className="text-gray-200 mb-6" />
                        <h2 className="text-3xl font-bold text-gray-800 mb-4">Your cart is empty</h2>
                        <p className="text-gray-500 mb-10 max-w-md">You haven't added any items to your cart yet. Browse our collection to find something you love!</p>
                        <Link
                            to="/collection"
                            className="bg-[#a58063] text-white px-10 py-4 rounded-full text-sm font-bold uppercase tracking-widest hover:bg-[#8a6a52] transition-colors shadow-lg shadow-[#a58063]/20"
                        >
                            RETURN TO SHOP
                        </Link>
                    </div>
                ) : (
                    <div className="flex flex-col lg:flex-row gap-12">
                        {/* Main Cart Content */}
                        <div className="flex-1">
                            {/* Shipping Progress Bar */}
                            <div className="mb-12">
                                <div className="text-center mb-4 px-4">
                                    <h3 className="text-[13px] md:text-sm font-bold text-gray-800 uppercase tracking-widest">
                                        {remainingForShipping > 0 ? (
                                            <>SPEND RS. {remainingForShipping.toFixed(2)} MORE AND GET FREE SHIPPING!</>
                                        ) : (
                                            <span className="text-emerald-500">YOU'VE UNLOCKED FREE SHIPPING!</span>
                                        )}
                                    </h3>
                                </div>
                                <div className="relative h-2 bg-gray-100 rounded-full max-w-2xl mx-auto mx-4 sm:mx-auto">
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

                            {/* Cart Items List (Replacing Table for Responsiveness) */}
                            <div className="w-full">
                                {/* Header - Hidden on mobile */}
                                <div className="hidden md:grid grid-cols-[1fr_200px_100px] border-b border-gray-100 pb-6 mb-2">
                                    <div className="text-[14px] font-bold text-gray-800 uppercase tracking-wider">Product</div>
                                    <div className="text-[14px] font-bold text-gray-800 uppercase tracking-wider text-center">Quantity</div>
                                    <div className="text-[14px] font-bold text-gray-800 uppercase tracking-wider text-right">Total</div>
                                </div>

                                {/* Items */}
                                <div className="divide-y divide-gray-50">
                                    {cartItems.map((item) => (
                                        <div key={item.id} className="py-8 grid grid-cols-1 md:grid-cols-[1fr_200px_100px] gap-6 md:gap-4 group items-center">
                                            {/* Product Info Column */}
                                            <div className="flex items-center gap-4 md:gap-6">
                                                <div className="w-24 h-24 sm:w-28 sm:h-28 bg-[#f8f8f8] rounded-lg p-2 flex items-center justify-center shrink-0">
                                                    <img src={item.images?.[0] || item.image} alt={item.title} className="max-w-full max-h-full object-contain mix-blend-multiply transition-transform group-hover:scale-105" />
                                                </div>
                                                <div className="flex flex-col gap-1 flex-1">
                                                    <h4 className="text-[15px] sm:text-[16px] font-bold text-gray-800 hover:text-[#a58063] transition-colors">{item.title}</h4>
                                                    <div className="flex flex-wrap items-center gap-2 mt-1">
                                                        <span className="text-[14px] font-bold text-[#a58063]">Rs. {item.price.toFixed(2)}</span>
                                                        {item.originalPrice && (
                                                            <span className="text-[13px] text-gray-300 line-through">Rs. {item.originalPrice.toFixed(2)}</span>
                                                        )}
                                                    </div>
                                                    <p className="text-[13px] text-gray-400">Color: <span className="text-gray-500 font-medium capitalize">{item.selectedColor}</span></p>

                                                    {/* Total showing on mobile only here */}
                                                    <div className="md:hidden mt-3 font-bold text-gray-800 text-[14px]">
                                                        Subtotal: <span className="text-[#a58063]">Rs. {(item.price * item.quantity).toFixed(2)}</span>
                                                    </div>
                                                </div>
                                            </div>

                                            {/* Quantity Column */}
                                            <div className="flex items-center justify-between md:justify-center gap-4">
                                                <span className="md:hidden text-[14px] font-bold text-gray-800 uppercase tracking-widest">Quantity</span>
                                                <div className="flex items-center gap-4">
                                                    <div className="flex items-center h-10 border border-gray-100 bg-white rounded overflow-hidden">
                                                        <button
                                                            onClick={() => updateQuantity(item.title, item.selectedColor, Math.max(1, item.quantity - 1))}
                                                            className="w-10 h-full flex items-center justify-center text-gray-400 hover:text-[#a58063] transition-colors cursor-pointer"
                                                        >–</button>
                                                        <input
                                                            type="text"
                                                            value={item.quantity}
                                                            readOnly
                                                            className="w-8 sm:w-10 text-center text-sm font-bold text-gray-800 outline-none select-none"
                                                        />
                                                        <button
                                                            onClick={() => updateQuantity(item.title, item.selectedColor, item.quantity + 1)}
                                                            className="w-10 h-full flex items-center justify-center text-gray-400 hover:text-[#a58063] transition-colors cursor-pointer"
                                                        >+</button>
                                                    </div>
                                                    <button
                                                        onClick={() => removeFromCart(item.title, item.selectedColor)}
                                                        className="text-gray-300 hover:text-rose-500 transition-colors cursor-pointer"
                                                        title="Remove item"
                                                    >
                                                        <IoTrashOutline size={22} />
                                                    </button>
                                                </div>
                                            </div>

                                            {/* Total Column (Desktop) */}
                                            <div className="hidden md:block text-right">
                                                <span className="text-[15px] font-bold text-gray-800">Rs. {(item.price * item.quantity).toFixed(2)}</span>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Cart Tools */}
                            <div className="flex flex-col lg:flex-row items-center lg:items-start justify-between mt-12 gap-10">
                                <div className="w-full max-w-md">
                                    <div className={`flex items-center gap-2 border ${couponError ? 'border-rose-300' : 'border-gray-100'} rounded-sm p-1.5 shadow-sm transition-colors`}>
                                        <div className="flex-1 flex items-center gap-3 px-3">
                                            <IoGiftOutline className={`${couponError ? 'text-rose-400' : 'text-gray-400'}`} />
                                            <input
                                                type="text"
                                                placeholder="Discount code"
                                                value={couponCode}
                                                onChange={(e) => setCouponCode(e.target.value)}
                                                onKeyPress={(e) => e.key === 'Enter' && handleApplyCoupon()}
                                                className="w-full text-[14px] outline-none bg-transparent py-3"
                                            />
                                        </div>
                                        <button
                                            onClick={handleApplyCoupon}
                                            className="bg-[#a58063] text-white px-5 py-3 rounded transition-all hover:bg-gray-800 active:scale-95 shadow-lg shadow-[#a58063]/20 cursor-pointer"
                                        >
                                            <IoArrowForwardOutline size={20} />
                                        </button>
                                    </div>
                                    {couponError && <p className="text-rose-500 text-[12px] mt-2 ml-1 font-medium">{couponError}</p>}
                                    {discount > 0 && <p className="text-emerald-500 text-[12px] mt-2 ml-1 font-medium">Code WELCOME10 applied! You saved Rs. {discount.toFixed(2)}</p>}

                                    {/* Order Instructions */}
                                    <div className="mt-8">
                                        <h4 className="text-[14px] font-bold text-gray-800 mb-4 uppercase tracking-widest">Order special instructions</h4>
                                        <div className="border border-gray-100 rounded-sm shadow-sm overflow-hidden">
                                            <textarea
                                                className="w-full p-5 h-36 text-sm text-gray-500 outline-none resize-none focus:ring-1 focus:ring-[#a58063]/20 transition-all"
                                                placeholder="Write your requests here..."
                                            ></textarea>
                                        </div>
                                    </div>
                                </div>

                                <div className="flex flex-col gap-4 w-full md:w-auto">
                                    <Link
                                        to="/collection"
                                        className="bg-[#a58063] text-white px-12 py-4 rounded-full text-[11px] font-bold uppercase tracking-widest hover:bg-gray-800 transition-all shadow-md text-center hover:shadow-xl active:scale-95"
                                    >
                                        RETURN TO STORE
                                    </Link>
                                </div>
                            </div>
                        </div>

                        {/* Summary Sidebar */}
                        <div className="lg:w-[400px]">
                            <div className="bg-[#fcf8f5] p-8 md:p-10 rounded-2xl sticky top-32 border border-[#f3e9e2] shadow-xl shadow-[#f3e9e2]/30">
                                <div className="space-y-4 mb-6">
                                    <div className="flex items-center justify-between">
                                        <span className="text-[16px] font-medium text-gray-500">Subtotal</span>
                                        <span className="text-[16px] font-bold text-gray-800">Rs. {cartSubtotal.toFixed(2)}</span>
                                    </div>
                                    {discount > 0 && (
                                        <div className="flex items-center justify-between text-emerald-600">
                                            <span className="text-[15px] font-medium">Discount (10%)</span>
                                            <span className="text-[15px] font-bold">- Rs. {discount.toFixed(2)}</span>
                                        </div>
                                    )}
                                    <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                                        <span className="text-[18px] md:text-[20px] font-bold text-gray-800">Total</span>
                                        <span className="text-[18px] md:text-[20px] font-bold text-[#a58063]">Rs. {finalTotal.toFixed(2)}</span>
                                    </div>
                                    <p className="text-[13px] text-gray-400 leading-relaxed mb-10">Taxes, discounts and shipping calculated at checkout.</p>

                                    <div className="pt-6 border-t border-gray-100 flex flex-col gap-4">
                                        <div className="flex items-center gap-3 text-gray-600 text-[13px]">
                                            <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0"></div>
                                            <span>Items are available and ready to ship</span>
                                        </div>
                                        <div className="flex items-center gap-3 text-gray-600 text-[13px]">
                                            <div className="w-1.5 h-1.5 rounded-full bg-[#a58063] shrink-0"></div>
                                            <span>Secure payments guaranteed</span>
                                        </div>
                                    </div>
                                </div>

                                <button
                                    onClick={() => navigate('/checkout')}
                                    className="w-full bg-[#a58063] text-white py-4 md:py-5 rounded-full text-xs font-bold uppercase tracking-widest hover:bg-gray-800 transition-all shadow-lg shadow-[#a58063]/30 active:scale-[0.98] cursor-pointer">
                                    SECURE CHECKOUT
                                </button>

                                <div className="mt-8 pt-8 border-t border-gray-100 flex justify-center gap-6">
                                    {/* Placeholder for payment icons if needed, or social proof */}
                                    <img src="https://upload.wikimedia.org/wikipedia/commons/5/5e/Visa_Inc._logo.svg" alt="Visa" className="h-4 opacity-50 grayscale hover:grayscale-0 transition-all" />
                                    <img src="https://upload.wikimedia.org/wikipedia/commons/2/2a/Mastercard-logo.svg" alt="Mastercard" className="h-6 opacity-50 grayscale hover:grayscale-0 transition-all" />
                                    <img src="https://upload.wikimedia.org/wikipedia/commons/b/b5/PayPal.svg" alt="Paypal" className="h-5 opacity-50 grayscale hover:grayscale-0 transition-all" />
                                </div>
                            </div>

                            {/* Loyalty / Promotion */}
                            <div className="mt-8 p-6 bg-gray-50/50 border border-dashed border-gray-200 rounded-xl text-center">
                                <p className="text-[13px] text-gray-500 font-medium leading-relaxed">
                                    Use code <span className="text-gray-800 font-bold tracking-wider underline">WELCOME10</span> at checkout for <span className="text-[#a58063] font-bold">10% off</span> your first order!
                                </p>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Cart;

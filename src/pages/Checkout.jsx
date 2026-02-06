import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useCart } from '../hooks/useCart';
import {
    IoChevronForwardOutline,
    IoInformationCircleOutline,
    IoCartOutline
} from "react-icons/io5";

const Checkout = () => {
    const navigate = useNavigate();
    const { cartItems, cartSubtotal } = useCart();

    // Form states
    const [email, setEmail] = useState('');
    const [emailMe, setEmailMe] = useState(false);
    const [deliveryMethod, setDeliveryMethod] = useState('ship');
    const [country, setCountry] = useState('India');
    const [firstName, setFirstName] = useState('');
    const [lastName, setLastName] = useState('');
    const [address, setAddress] = useState('');
    const [apartment, setApartment] = useState('');
    const [city, setCity] = useState('');
    const [state, setState] = useState('Gujarat');
    const [pinCode, setPinCode] = useState('');
    const [saveInfo, setSaveInfo] = useState(false);
    const [paymentMethod, setPaymentMethod] = useState('credit-card');
    const [useShippingAsBilling, setUseShippingAsBilling] = useState(true);

    // Fallback: If context is empty (due to fast navigation), check localStorage directly
    const [localCartItems, setLocalCartItems] = useState([]);

    useEffect(() => {
        if (cartItems.length === 0) {
            const stored = localStorage.getItem('cartItems');
            if (stored) {
                try {
                    const parsed = JSON.parse(stored);
                    if (parsed.length > 0) {
                        setLocalCartItems(parsed);
                    }
                } catch (e) {
                    console.error("Error parsing cart items", e);
                }
            }
        }
    }, [cartItems]);

    const location = useLocation();
    const buyNowItem = location.state?.buyNowItem;

    // Use context items if available, otherwise local items
    // Priority: 1. Buy Now Item (Direct) 2. Cart Context 3. LocalStorage Fallback
    const displayItems = buyNowItem
        ? [buyNowItem]
        : (cartItems.length > 0 ? cartItems : localCartItems);

    // Recalculate totals if using local items or direct buy item
    const displaySubtotal = (cartItems.length > 0 && !buyNowItem)
        ? cartSubtotal
        : displayItems.reduce((total, item) => total + (item.price * item.quantity), 0);

    const displayTaxes = displaySubtotal * 0.18;
    const displayTotal = displaySubtotal + displayTaxes;

    if (displayItems.length === 0) {
        return (
            <div className="min-h-screen flex flex-col items-center justify-center p-4">
                <h2 className="text-2xl font-bold mb-4">Your cart is empty</h2>
                <Link to="/collection" className="text-[#005bd3] hover:underline">Continue shopping</Link>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-white text-[#333] font-sans">
            {/* Checkout Header */}
            <div className="border-t-[4px] border-[#5a31f4]">
                <div className="max-w-[1100px] mx-auto px-6 py-4 flex justify-between items-center border-b border-gray-100">
                    <Link to="/" className="text-lg font-medium">Jelwo ( password: 1 )</Link>
                    <Link to="/cart" className="text-[#005bd3] hover:opacity-80 transition-opacity">
                        <IoCartOutline size={26} strokeWidth={1.5} />
                    </Link>
                </div>
            </div>

            <div className="max-w-[1100px] mx-auto flex flex-col lg:flex-row">

                {/* Left Column: Form */}
                <div className="flex-1 p-6 md:p-[2.5rem_4rem] lg:border-r border-gray-200">

                    {/* Contact Section */}
                    <section className="mb-10">
                        <div className="flex justify-between items-center mb-4">
                            <h2 className="text-xl font-medium">Contact</h2>
                            <button className="text-[#005bd3] text-sm hover:underline cursor-pointer">Sign in</button>
                        </div>
                        <input
                            type="text"
                            placeholder="Email or mobile phone number"
                            className="w-full p-3 border border-gray-300 rounded-md outline-none focus:ring-2 focus:ring-[#005bd3] transition-all"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                        />
                        <label className="flex items-center gap-2 mt-3 cursor-pointer group">
                            <input
                                type="checkbox"
                                className="w-4 h-4 rounded border-gray-300 text-[#005bd3] focus:ring-[#005bd3]"
                                checked={emailMe}
                                onChange={(e) => setEmailMe(e.target.checked)}
                            />
                            <span className="text-sm text-gray-600 group-hover:text-gray-900">Email me with news and offers</span>
                        </label>
                    </section>

                    {/* Delivery Section */}
                    <section className="mb-10">
                        <h2 className="text-xl font-medium mb-4">Delivery</h2>

                        <div className="border border-gray-300 rounded-md overflow-hidden mb-4">
                            <label className={`flex items-center justify-between p-4 cursor-pointer transition-colors ${deliveryMethod === 'ship' ? 'bg-[#f0f5ff] border-[#005bd3]' : 'hover:bg-gray-50'}`}>
                                <div className="flex items-center gap-3">
                                    <input
                                        type="radio"
                                        name="delivery"
                                        className="w-4 h-4 text-[#005bd3]"
                                        checked={deliveryMethod === 'ship'}
                                        onChange={() => setDeliveryMethod('ship')}
                                    />
                                    <span className="font-medium">Ship</span>
                                </div>
                                <svg className="w-5 h-5 opacity-60" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4" /></svg>
                            </label>
                            <div className="h-[1px] bg-gray-200"></div>
                            <label className={`flex items-center justify-between p-4 cursor-pointer transition-colors ${deliveryMethod === 'pickup' ? 'bg-[#f0f5ff] border-[#005bd3]' : 'hover:bg-gray-50'}`}>
                                <div className="flex items-center gap-3">
                                    <input
                                        type="radio"
                                        name="delivery"
                                        className="w-4 h-4 text-[#005bd3]"
                                        checked={deliveryMethod === 'pickup'}
                                        onChange={() => setDeliveryMethod('pickup')}
                                    />
                                    <span className="font-medium">Pick up</span>
                                </div>
                                <svg className="w-5 h-5 opacity-60" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" /></svg>
                            </label>
                        </div>

                        <div className="space-y-4">
                            <div>
                                <label className="block text-xs text-gray-500 mb-1 ml-1">Country/Region</label>
                                <select
                                    className="w-full p-3 border border-gray-300 rounded-md outline-none bg-white"
                                    value={country}
                                    onChange={(e) => setCountry(e.target.value)}
                                >
                                    <option>India</option>
                                    <option>United States</option>
                                    <option>United Kingdom</option>
                                </select>
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <input
                                    type="text"
                                    placeholder="First name (optional)"
                                    className="p-3 border border-gray-300 rounded-md outline-none focus:ring-1 focus:ring-[#005bd3]"
                                    value={firstName}
                                    onChange={(e) => setFirstName(e.target.value)}
                                />
                                <input
                                    type="text"
                                    placeholder="Last name"
                                    className="p-3 border border-gray-300 rounded-md outline-none focus:ring-1 focus:ring-[#005bd3]"
                                    value={lastName}
                                    onChange={(e) => setLastName(e.target.value)}
                                />
                            </div>

                            <div className="relative">
                                <input
                                    type="text"
                                    placeholder="Address"
                                    className="w-full p-3 border border-gray-300 rounded-md outline-none focus:ring-1 focus:ring-[#005bd3]"
                                    value={address}
                                    onChange={(e) => setAddress(e.target.value)}
                                />
                                <div className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400">
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
                                </div>
                            </div>

                            <input
                                type="text"
                                placeholder="Apartment, suite, etc. (optional)"
                                className="w-full p-3 border border-gray-300 rounded-md outline-none focus:ring-1 focus:ring-[#005bd3]"
                                value={apartment}
                                onChange={(e) => setApartment(e.target.value)}
                            />

                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                <input
                                    type="text"
                                    placeholder="City"
                                    className="p-3 border border-gray-300 rounded-md outline-none focus:ring-1 focus:ring-[#005bd3]"
                                    value={city}
                                    onChange={(e) => setCity(e.target.value)}
                                />
                                <select
                                    className="p-3 border border-gray-300 rounded-md outline-none bg-white font-medium"
                                    value={state}
                                    onChange={(e) => setState(e.target.value)}
                                >
                                    <option>Andhra Pradesh</option>
                                    <option>Delhi</option>
                                    <option>Gujarat</option>
                                    <option>Maharashtra</option>
                                    <option>Karnataka</option>
                                </select>
                                <input
                                    type="text"
                                    placeholder="PIN code"
                                    className="p-3 border border-gray-300 rounded-md outline-none focus:ring-1 focus:ring-[#005bd3]"
                                    value={pinCode}
                                    onChange={(e) => setPinCode(e.target.value)}
                                />
                            </div>

                            <label className="flex items-center gap-2 mt-3 cursor-pointer group">
                                <input
                                    type="checkbox"
                                    className="w-4 h-4 rounded border-gray-300 text-[#005bd3] focus:ring-[#005bd3]"
                                    checked={saveInfo}
                                    onChange={(e) => setSaveInfo(e.target.checked)}
                                />
                                <span className="text-sm text-gray-600 group-hover:text-gray-900">Save this information for next time</span>
                            </label>
                        </div>
                    </section>

                    {/* Shipping Method Section */}
                    <section className="mb-10">
                        <h2 className="text-xl font-medium mb-4">Shipping method</h2>
                        <div className="bg-[#f5f5f5] p-6 rounded-md text-center">
                            <p className="text-sm text-gray-500">Enter your shipping address to view available shipping methods.</p>
                        </div>
                    </section>

                    {/* Payment Section */}
                    <section className="mb-10">
                        <h2 className="text-xl font-medium mb-1">Payment</h2>
                        <p className="text-sm text-gray-500 mb-4">All transactions are secure and encrypted.</p>

                        <div className="border border-gray-300 rounded-md overflow-hidden">
                            <div className={`p-4 bg-[#f0f5ff] border-b border-gray-200 flex justify-between items-center`}>
                                <div className="flex items-center gap-3">
                                    <input
                                        type="radio"
                                        checked={paymentMethod === 'credit-card'}
                                        onChange={() => setPaymentMethod('credit-card')}
                                        className="w-4 h-4 text-[#005bd3]"
                                    />
                                    <span className="font-medium">Credit card</span>
                                </div>
                                <div className="flex gap-1 shrink-0">
                                    <div className="w-8 h-5 bg-orange-400 rounded flex items-center justify-center text-[10px] text-white font-bold italic">B</div>
                                    {/* Add more tiny icons if needed */}
                                </div>
                            </div>

                            <div className="p-6 bg-[#f9f9f9]">
                                <div className="space-y-4">
                                    <div className="relative">
                                        <input
                                            type="text"
                                            placeholder="Card number"
                                            className="w-full p-3 border border-gray-300 rounded-md outline-none bg-white"
                                        />
                                        <div className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400">
                                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" /></svg>
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-2 gap-4">
                                        <input
                                            type="text"
                                            placeholder="Expiration date (MM / YY)"
                                            className="p-3 border border-gray-300 rounded-md outline-none bg-white"
                                        />
                                        <div className="relative">
                                            <input
                                                type="text"
                                                placeholder="Security code"
                                                className="w-full p-3 border border-gray-300 rounded-md outline-none bg-white"
                                            />
                                            <div className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400">
                                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                                            </div>
                                        </div>
                                    </div>

                                    <input
                                        type="text"
                                        placeholder="Name on card"
                                        className="w-full p-3 border border-gray-300 rounded-md outline-none bg-white"
                                    />
                                </div>

                                <label className="flex items-center gap-2 mt-6 cursor-pointer group">
                                    <input
                                        type="checkbox"
                                        className="w-4 h-4 rounded border-gray-300 text-[#005bd3] focus:ring-[#005bd3]"
                                        checked={useShippingAsBilling}
                                        onChange={(e) => setUseShippingAsBilling(e.target.checked)}
                                    />
                                    <span className="text-sm text-gray-600 group-hover:text-gray-900">Use shipping address as billing address</span>
                                </label>
                            </div>
                        </div>
                    </section>

                    <button
                        className="w-full bg-[#005bd3] text-white py-5 rounded-md font-bold text-lg hover:bg-[#004bb1] transition-colors shadow-lg active:scale-[0.99] mb-12 cursor-pointer"
                    >
                        Pay now
                    </button>

                    <footer className="pt-6 border-t border-gray-100 flex gap-4">
                        <Link to="/privacy-policy" className="text-xs text-[#005bd3] hover:underline">Privacy policy</Link>
                    </footer>
                </div>

                {/* Right Column: Order Summary */}
                <div className="lg:w-[420px] bg-[#f5f5f5] p-6 md:p-10 sticky top-0 h-fit lg:min-h-screen">
                    {/* Cart Items */}
                    <div className="space-y-6 mb-8 max-h-[400px] overflow-y-auto pt-2 pr-2 custom-scrollbar">
                        {displayItems.map((item, index) => (
                            <div key={index} className="flex items-center gap-4">
                                <div className="relative w-16 h-16 bg-white border border-gray-200 rounded-md p-1 flex items-center justify-center shrink-0">
                                    <img src={item.images?.[0] || item.image} alt={item.title} className="max-w-full max-h-full object-contain" />
                                    <span className="absolute -top-2 -right-2 w-5 h-5 bg-gray-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center border-2 border-[#f5f5f5]">
                                        {item.quantity}
                                    </span>
                                </div>
                                <div className="flex-1">
                                    <h4 className="text-sm font-medium line-clamp-2">{item.title}</h4>
                                    <p className="text-xs text-gray-500 capitalize">{item.selectedColor}</p>
                                </div>
                                <div className="text-sm font-medium whitespace-nowrap">
                                    ₹ {(item.price * item.quantity).toFixed(2)}
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Summary Totals */}
                    <div className="space-y-3 pt-6 border-t border-gray-200">
                        <div className="flex justify-between items-center text-sm font-medium">
                            <span className="text-gray-600">Subtotal</span>
                            <span>₹ {displaySubtotal.toFixed(2)}</span>
                        </div>
                        <div className="flex justify-between items-center text-sm font-medium">
                            <span className="text-gray-600">Shipping</span>
                            <span className="text-xs text-gray-500">Enter shipping address</span>
                        </div>
                        <div className="flex justify-between items-center text-sm font-medium">
                            <div className="flex items-center gap-1">
                                <span className="text-gray-600">Estimated taxes</span>
                                <IoInformationCircleOutline className="text-gray-400 cursor-help" />
                            </div>
                            <span>₹ {displayTaxes.toFixed(2)}</span>
                        </div>

                        <div className="flex justify-between items-center pt-4 border-t border-gray-200">
                            <div className="flex flex-col">
                                <span className="text-xl font-bold">Total</span>
                            </div>
                            <div className="flex items-baseline gap-2">
                                <span className="text-xs text-gray-500">INR</span>
                                <span className="text-xl font-bold">₹ {displayTotal.toFixed(2)}</span>
                            </div>
                        </div>
                    </div>
                </div>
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
                    background: #ddd;
                    border-radius: 10px;
                }
                .custom-scrollbar::-webkit-scrollbar-thumb:hover {
                    background: #ccc;
                }
            `}} />
        </div>
    );
};

export default Checkout;

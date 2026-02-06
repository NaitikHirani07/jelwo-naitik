import React from 'react';
import { Link } from 'react-router-dom';
import { useShop } from '../context/ShopContext';
import { FiFacebook, FiInstagram, FiYoutube } from 'react-icons/fi';
import { FaXTwitter, FaPinterest } from 'react-icons/fa6';
import { HiOutlineLocationMarker, HiOutlinePhone, HiOutlineMail } from 'react-icons/hi';

const Footer = () => {
    const { assets } = useShop();

    return (
        <footer className="bg-[#f5f0eb] pb-17 md:pb-0">
            {/* Main Footer Content */}
            <div className="max-w-[1400px] mx-auto px-5 py-12 md:py-16">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-6">
                    {/* Logo & Contact Info */}
                    <div className="lg:col-span-1">
                        <Link to="/" className="block mb-6">
                            <img
                                src={assets.webLogo}
                                alt="Jelwo Logo"
                                className="h-8 md:h-10 w-auto object-contain"
                            />
                        </Link>
                        <div className="space-y-3">
                            <div className="flex items-start gap-2 text-gray-600 text-[13px] md:text-[14px]">
                                <HiOutlineLocationMarker className="text-[#a58063] mt-1 flex-shrink-0" size={16} />
                                <span>55 East 10th street, new york,<br />ny 10003, united states</span>
                            </div>
                            <div className="flex items-center gap-2 text-gray-600 text-[13px] md:text-[14px]">
                                <HiOutlinePhone className="text-[#a58063] flex-shrink-0" size={16} />
                                <span>+ (220) 123 456 7890</span>
                            </div>
                            <div className="flex items-center gap-2 text-gray-600 text-[13px] md:text-[14px]">
                                <HiOutlineMail className="text-[#a58063] flex-shrink-0" size={16} />
                                <span>demo123546@gmail.com</span>
                            </div>
                        </div>
                    </div>

                    {/* Information */}
                    <div>
                        <h3 className="text-[#a58063] text-[14px] md:text-[15px] font-medium mb-4 md:mb-6">
                            Information
                        </h3>
                        <ul className="space-y-2 md:space-y-3">
                            <li><Link to="/about" className="text-gray-600 text-[13px] md:text-[14px] hover:text-[#a58063] transition-colors">About us</Link></li>
                            <li><Link to="/contact" className="text-gray-600 text-[13px] md:text-[14px] hover:text-[#a58063] transition-colors">Contact us</Link></li>
                            <li><Link to="/faq" className="text-gray-600 text-[13px] md:text-[14px] hover:text-[#a58063] transition-colors">Faq's</Link></li>
                            <li><Link to="/news" className="text-gray-600 text-[13px] md:text-[14px] hover:text-[#a58063] transition-colors">News</Link></li>
                        </ul>
                    </div>

                    {/* Privacy & Terms */}
                    <div>
                        <h3 className="text-[#a58063] text-[14px] md:text-[15px] font-medium mb-4 md:mb-6">
                            Privacy & terms
                        </h3>
                        <ul className="space-y-2 md:space-y-3">
                            <li><Link to="/privacy-policy" className="text-gray-600 text-[13px] md:text-[14px] hover:text-[#a58063] transition-colors">Privacy policy</Link></li>
                            <li><Link to="/refund-policy" className="text-gray-600 text-[13px] md:text-[14px] hover:text-[#a58063] transition-colors">Refund policy</Link></li>
                            <li><Link to="/shipping" className="text-gray-600 text-[13px] md:text-[14px] hover:text-[#a58063] transition-colors">Shipping & return</Link></li>
                            <li><Link to="/terms" className="text-gray-600 text-[13px] md:text-[14px] hover:text-[#a58063] transition-colors">Terms & condition</Link></li>
                        </ul>
                    </div>

                    {/* Category */}
                    <div>
                        <h3 className="text-[#a58063] text-[14px] md:text-[15px] font-medium mb-4 md:mb-6">
                            Category
                        </h3>
                        <ul className="space-y-2 md:space-y-3">
                            <li><Link to="/category/rings" className="text-gray-600 text-[13px] md:text-[14px] hover:text-[#a58063] transition-colors">Rings</Link></li>
                            <li><Link to="/category/earring" className="text-gray-600 text-[13px] md:text-[14px] hover:text-[#a58063] transition-colors">Earring</Link></li>
                            <li><Link to="/category/pendant" className="text-gray-600 text-[13px] md:text-[14px] hover:text-[#a58063] transition-colors">Pendant</Link></li>
                            <li><Link to="/category/necklaces" className="text-gray-600 text-[13px] md:text-[14px] hover:text-[#a58063] transition-colors">Necklaces</Link></li>
                            <li><Link to="/category/bracelets" className="text-gray-600 text-[13px] md:text-[14px] hover:text-[#a58063] transition-colors">Bracelets</Link></li>
                        </ul>
                    </div>

                    {/* Visit Store */}
                    <div>
                        <h3 className="text-[#a58063] text-[14px] md:text-[15px] font-medium mb-4 md:mb-6">
                            Visit store
                        </h3>
                        <ul className="space-y-2 md:space-y-3 text-gray-600 text-[13px] md:text-[14px]">
                            <li>Mon - sat : 10am - 11pm</li>
                            <li>Sun : 10am - 4pm</li>
                            <li>7 Days a week</li>
                        </ul>
                    </div>
                </div>

                {/* Social Icons & Newsletter */}
                <div className="flex flex-col lg:flex-row items-center justify-between gap-6 mt-10 md:mt-12 pt-8 border-t border-gray-200">
                    {/* Social Icons */}
                    <div className="flex items-center gap-3">
                        <a href="#" className="w-10 h-10 rounded-full border border-gray-300 flex items-center justify-center text-gray-500 hover:border-[#a58063] hover:text-[#a58063] transition-all">
                            <FiFacebook size={18} />
                        </a>
                        <a href="#" className="w-10 h-10 rounded-full border border-gray-300 flex items-center justify-center text-gray-500 hover:border-[#a58063] hover:text-[#a58063] transition-all">
                            <FaXTwitter size={18} />
                        </a>
                        <a href="#" className="w-10 h-10 rounded-full border border-gray-300 flex items-center justify-center text-gray-500 hover:border-[#a58063] hover:text-[#a58063] transition-all">
                            <FiInstagram size={18} />
                        </a>
                        <a href="#" className="w-10 h-10 rounded-full border border-gray-300 flex items-center justify-center text-gray-500 hover:border-[#a58063] hover:text-[#a58063] transition-all">
                            <FaPinterest size={18} />
                        </a>
                        <a href="#" className="w-10 h-10 rounded-full border border-gray-300 flex items-center justify-center text-gray-500 hover:border-[#a58063] hover:text-[#a58063] transition-all">
                            <FiYoutube size={18} />
                        </a>
                    </div>

                    {/* Newsletter */}
                    <div className="flex flex-col sm:flex-row items-center gap-4">
                        <p className="text-gray-600 text-[13px] md:text-[14px]">Subscribe and get 15% discount.</p>
                        <div className="flex">
                            <input
                                type="email"
                                placeholder="Enter your email"
                                className="px-4 py-2.5 text-[13px] md:text-[14px] bg-white border border-gray-200 rounded-l-sm focus:outline-none focus:border-[#a58063] w-[200px] md:w-[220px]"
                            />
                            <button className="px-6 py-2.5 bg-[#a58063] text-white text-[12px] md:text-[13px] font-medium uppercase tracking-wider rounded-r-sm hover:bg-[#8a6a52] transition-colors cursor-pointer">
                                Subscribe
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Bottom Bar */}
            <div className="border-t border-gray-200 bg-white">
                <div className="max-w-[1400px] mx-auto px-5 py-4 flex flex-col md:flex-row items-center justify-between gap-4">
                    <p className="text-gray-500 text-[12px] md:text-[13px]">
                        Copyright © 2026 by spacingtech
                    </p>
                    <img
                        src={assets.payments_png}
                        alt="Payment methods"
                        className="h-6 md:h-7 object-contain"
                    />
                </div>
            </div>
        </footer>
    );
};

export default Footer;

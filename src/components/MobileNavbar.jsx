import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useShop } from '../context/ShopContext';
import { FiHome, FiSearch, FiUser } from 'react-icons/fi';
import { IoHeartOutline, IoGridOutline } from 'react-icons/io5';

const MobileNavbar = () => {
    const location = useLocation();
    const { wishlist, setIsCartOpen } = useShop();
    const [isSearchOpen, setIsSearchOpen] = React.useState(false);

    const navItems = [
        { icon: FiHome, label: 'Home', path: '/' },
        { icon: FiSearch, label: 'Search', path: null, action: 'search' },
        { icon: IoGridOutline, label: 'Shop', path: '/collection' },
        { icon: IoHeartOutline, label: 'Wishlist', path: '/wishlist', badge: wishlist.length },
        { icon: FiUser, label: 'Account', path: '/account' },
    ];

    const isActive = (path) => location.pathname === path;

    const handleClick = (item) => {
        if (item.action === 'search') {
            // Trigger search - we'll need to communicate with the main navbar
            const searchEvent = new CustomEvent('openMobileSearch');
            window.dispatchEvent(searchEvent);
        }
    };

    return (
        <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 z-[100]">
            <div className="flex items-center justify-around py-2">
                {navItems.map((item, index) => {
                    const Icon = item.icon;
                    const active = isActive(item.path);

                    if (item.path) {
                        return (
                            <Link
                                key={index}
                                to={item.path}
                                className={`flex flex-col items-center gap-1 px-3 py-1 transition-colors ${active ? 'text-[#a58063]' : 'text-gray-600 hover:text-gray-800'}`}
                            >
                                <div className="relative">
                                    <Icon size={22} strokeWidth={1.5} />
                                    {item.badge > 0 && (
                                        <span className="absolute -top-1 -right-2 bg-[#a58063] text-white text-[9px] font-bold w-4 h-4 flex items-center justify-center rounded-full">
                                            {item.badge}
                                        </span>
                                    )}
                                </div>
                                <span className="text-[10px] font-medium">{item.label}</span>
                            </Link>
                        );
                    }

                    return (
                        <button
                            key={index}
                            onClick={() => handleClick(item)}
                            className="flex flex-col items-center gap-1 px-3 py-1 text-gray-600 hover:text-gray-800 transition-colors cursor-pointer"
                        >
                            <Icon size={22} strokeWidth={1.5} />
                            <span className="text-[10px] font-medium">{item.label}</span>
                        </button>
                    );
                })}
            </div>
        </nav>
    );
};

export default MobileNavbar;

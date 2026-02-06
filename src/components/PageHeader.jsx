import React from 'react';
import { Link } from 'react-router-dom';
import { useShop } from '../context/ShopContext';

const PageHeader = ({ title, breadcrumb, backgroundImage }) => {
    const { assets } = useShop();

    // Use provided background image or default from assets
    const bgImage = backgroundImage || assets.TitleBgImg;

    return (
        <div
            className="relative w-full h-[120px] md:h-[150px] bg-cover bg-center flex items-center justify-center"
            style={{ backgroundImage: `url(${bgImage})` }}
        >
            {/* Dark Overlay */}
            <div className="absolute inset-0 bg-black/40"></div>

            {/* Content */}
            <div className="relative z-10 text-center text-white">
                {/* Breadcrumb */}
                <div className="text-xs md:text-sm tracking-widest uppercase mb-1 flex items-center justify-center gap-2">
                    {breadcrumb || (
                        <>
                            <Link to="/" className="hover:text-gray-300 transition-colors">HOME</Link>
                            <span>-</span>
                            <span>{title}</span>
                        </>
                    )}
                </div>

                {/* Page Title */}
                <h1 className="text-2xl md:text-3xl font-medium capitalize">
                    {title}
                </h1>
            </div>
        </div>
    );
};

export default PageHeader;

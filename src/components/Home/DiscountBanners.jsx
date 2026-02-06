import React from 'react';
import { Link } from 'react-router-dom';
import { assets } from '../../assets/assets';

const DiscountBanners = () => {
    return (
        <section className="py-12 px-4 md:px-8 lg:px-16 bg-white">
            {/* Top Offer Bar */}
            <div className="flex justify-center mb-12">
                <div className="bg-[#f8f3f0] px-8 py-3 rounded-full flex items-center gap-3 shadow-sm border border-orange-50/50">
                    <span className="text-gray-800 font-medium tracking-wide text-xs md:text-sm uppercase">
                        DIAMONDS FOR EVERY EXCUSE 1500+ DESIGNS UNDER
                    </span>
                    <span className="bg-[#a58063] text-white px-3 py-1 rounded-full text-xs md:text-sm font-bold animate-blink-slow">
                        $200
                    </span>
                </div>
            </div>

            {/* Banners Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-7xl mx-auto">
                {/* Left Banner */}
                <div className="relative overflow-hidden group h-[300px] md:h-[400px] lg:h-[450px]">
                    <img
                        src={assets.discount_img1}
                        alt="Exquisite Collection"
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 flex flex-col justify-center items-end text-right px-8 md:px-12 pointer-events-none">
                        <div className="max-w-[180px] md:max-w-[250px]">
                            <span className="text-[10px] md:text-xs font-bold tracking-[0.2em] text-gray-500 uppercase mb-2 block">
                                GET A 30% DISCOUNT
                            </span>
                            <h2 className="text-3xl md:text-4xl lg:text-5xl text-gray-800 leading-tight mb-6 libre-baskerville-italic font-normal">
                                Exquisite <br /> collection
                            </h2>
                            <Link to="/collection/diamond" className="pointer-events-auto bg-[#a58063] text-white px-8 md:px-10 py-3 md:py-4 rounded-full font-bold text-[11px] md:text-xs uppercase tracking-widest hover:bg-[#8a6a50] transition-all duration-300 text-center inline-block">
                                SHOP NOW
                            </Link>
                        </div>
                    </div>
                </div>

                {/* Right Banner */}
                <div className="relative overflow-hidden group h-[300px] md:h-[400px] lg:h-[450px]">
                    <img
                        src={assets.discount_img2}
                        alt="Diamond Necklace"
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 flex flex-col justify-center items-start text-left px-8 md:px-12 pointer-events-none">
                        <div className="max-w-[180px] md:max-w-[250px]">
                            <span className="text-[10px] md:text-xs font-bold tracking-[0.2em] text-gray-500 uppercase mb-2 block">
                                20% OFF ON WASTAGE
                            </span>
                            <h2 className="text-3xl md:text-4xl lg:text-5xl text-gray-800 leading-tight mb-6 libre-baskerville-italic font-normal">
                                Diamond <br /> necklace
                            </h2>
                            <Link to="/collection/neckleces" className="pointer-events-auto bg-[#a58063] text-white px-8 md:px-10 py-3 md:py-4 rounded-full font-bold text-[11px] md:text-xs uppercase tracking-widest hover:bg-[#8a6a50] transition-all duration-300 text-center inline-block">
                                SHOP NOW
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default DiscountBanners;

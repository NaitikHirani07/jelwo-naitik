import React, { useState } from 'react';
import { useShop } from '../../context/ShopContext';
import { IoPlaySharp, IoCloseOutline } from "react-icons/io5";

const PromoBanner = () => {
    const { promobar_img1, promobar_img2, Home_section_video } = useShop();
    const [isVideoOpen, setIsVideoOpen] = useState(false);

    const toggleVideo = () => {
        setIsVideoOpen(!isVideoOpen);
    };

    return (
        <section className="bg-white py-16">
            <div className="max-w-[1400px] mx-auto px-4 md:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-[1.5fr_1fr] xl:grid-cols-[1.8fr_1fr] 2xl:grid-cols-[2fr_1fr]">
                    {/* Left Side - Promo Image 1 */}
                    <div className="bg-[#fdf1ec] overflow-hidden">
                        {/* Image Container */}
                        <div className="relative h-[300px] lg:h-[500px] overflow-hidden group">
                            <img
                                src={promobar_img1}
                                alt="Promo Banner"
                                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                            />
                            {/* Text Overlay - Hidden on mobile, visible on md+ */}
                            <div className="hidden lg:flex absolute inset-0 flex-col justify-center px-8 xl:px-16 items-end text-left">
                                <div className="max-w-[300px] xl:max-w-[420px]">
                                    <h2 className="text-3xl xl:text-5xl text-gray-800 libre-baskerville-italic font-normal mb-4">
                                        Unleash your inner shine
                                    </h2>
                                    <p className="text-gray-600 text-sm xl:text-base mb-8 leading-relaxed">
                                        It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout.
                                    </p>
                                    <button className="w-fit px-8 py-3 bg-[#a58063] text-white text-sm font-bold uppercase tracking-widest hover:bg-gray-800 transition-colors rounded-full">
                                        SHOP NOW
                                    </button>
                                </div>
                            </div>
                        </div>
                        {/* Text Below Image - Visible on mobile, hidden on md+ */}
                        <div className="lg:hidden p-6 text-center">
                            <h2 className="text-2xl text-gray-800 libre-baskerville-italic font-normal mb-3">
                                Unleash your inner shine
                            </h2>
                            <p className="text-gray-600 text-sm mb-6 leading-relaxed">
                                It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout.
                            </p>
                            <button className="w-fit px-8 py-3 bg-[#a58063] text-white text-sm font-bold uppercase tracking-widest hover:bg-gray-800 transition-colors rounded-full">
                                SHOP NOW
                            </button>
                        </div>
                    </div>

                    {/* Right Side - Video Section */}
                    <div className="relative h-[400px] lg:h-[500px] overflow-hidden group">
                        <img
                            src={promobar_img2}
                            alt="Video Thumbnail"
                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                        />

                        {/* Play Button Overlay */}
                        <div className="absolute inset-0 flex items-center justify-center bg-black/10 group-hover:bg-black/20 transition-colors duration-300">
                            <button
                                onClick={toggleVideo}
                                className="w-20 h-20 bg-white rounded-full flex items-center justify-center shadow-lg transform transition-transform duration-300 hover:scale-110 cursor-pointer"
                            >
                                <IoPlaySharp className="text-[#a58063] text-3xl ml-1" />
                            </button>

                            {/* Pulse Effect */}
                            <div className="absolute w-20 h-20 bg-white rounded-full animate-ping opacity-30 pointer-events-none"></div>
                        </div>
                    </div>
                </div>

                {/* Video Modal */}
                {isVideoOpen && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4">
                        <div className="relative w-full max-w-5xl aspect-video bg-black rounded-lg overflow-hidden shadow-2xl">
                            <button
                                onClick={toggleVideo}
                                className="absolute top-4 right-4 text-white hover:text-gray-300 z-10 p-2 bg-black/50 rounded-full"
                            >
                                <IoCloseOutline size={30} />
                            </button>
                            <video
                                src={Home_section_video}
                                controls
                                autoPlay
                                className="w-full h-full object-contain"
                            >
                                Your browser does not support the video tag.
                            </video>
                        </div>
                    </div>
                )}
            </div>
        </section>
    );
};

export default PromoBanner;

import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Parallax } from 'swiper/modules';
import { IoArrowBackOutline, IoArrowForwardOutline } from "react-icons/io5";
import { useShop } from '../../context/ShopContext';

import 'swiper/css';
import 'swiper/css/navigation';

const Hero = () => {
    const { heroSlides, swiperLogo } = useShop();

    return (
        <div className="relative group overflow-hidden">
            <Swiper
                modules={[Navigation, Parallax]}
                parallax={true}
                speed={1200}
                spaceBetween={0}
                navigation={{
                    prevEl: '.swiper-button-prev-custom',
                    nextEl: '.swiper-button-next-custom',
                }}
                loop={false}
                allowTouchMove={true}
                className="h-[500px] md:h-[600px] lg:h-[750px] w-full"
            >
                {heroSlides && heroSlides.map((slide, index) => (
                    <SwiperSlide key={index}>
                        {({ isActive }) => (
                            <div className="relative w-full h-full flex items-center justify-center">
                                <div
                                    className="absolute inset-0 bg-cover bg-center bg-no-repeat"
                                    style={{ backgroundImage: `url(${slide.bg})` }}
                                />

                                <div className="relative z-10 text-center flex flex-col items-center px-4">
                                    <img
                                        src={swiperLogo}
                                        alt="Logo"
                                        className={`w-16 md:w-20 lg:w-24 mb-12 transition-all duration-1000 delay-300 transform ${isActive ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-20'}`}
                                        data-swiper-parallax="-300"
                                    />

                                    <h1
                                        className={`text-3xl md:text-5xl lg:text-7xl font-normal text-gray-800 tracking-tight mb-16 max-w-2xl transition-all duration-1000 delay-500 transform ${isActive ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-20'} libre-baskerville-italic`}
                                        data-swiper-parallax="-200"
                                    >
                                        {slide.title}
                                    </h1>

                                    <button
                                        className={`bg-[#a58063] text-white px-8 md:px-12 py-3 md:py-4 rounded-full font-bold text-[13px] md:text-sm uppercase tracking-widest hover:bg-[#8a6a50] transition-all duration-700 delay-700 transform ${isActive ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-20'}`}
                                        data-swiper-parallax="-100"
                                    >
                                        SHOP NOW
                                    </button>
                                </div>
                            </div>
                        )}
                    </SwiperSlide>
                ))}

                <button className="swiper-button-prev-custom absolute left-4 md:left-10 top-1/2 -translate-y-1/2 z-20 w-10 md:w-12 h-10 md:h-12 flex items-center justify-center bg-white/80 hover:bg-white text-gray-800 rounded-full shadow-lg transition-all duration-300 disabled:opacity-30 disabled:cursor-not-allowed">
                    <IoArrowBackOutline size={20} />
                </button>
                <button className="swiper-button-next-custom absolute right-4 md:right-10 top-1/2 -translate-y-1/2 z-20 w-10 md:w-12 h-10 md:h-12 flex items-center justify-center bg-white/80 hover:bg-white text-gray-800 rounded-full shadow-lg transition-all duration-300 disabled:opacity-30 disabled:cursor-not-allowed">
                    <IoArrowForwardOutline size={20} />
                </button>
            </Swiper>

            <div className="absolute inset-0 pointer-events-none opacity-20 z-0">
            </div>
        </div>
    );
};

export default Hero;

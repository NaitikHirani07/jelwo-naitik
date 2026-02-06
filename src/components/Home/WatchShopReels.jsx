import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation } from 'swiper/modules';
import { useShop } from '../../context/ShopContext';
import { FaChevronLeft, FaChevronRight } from 'react-icons/fa';
import 'swiper/css';
import 'swiper/css/navigation';

const WatchShopReels = () => {
    const { reelData, collectionProducts, popularProducts } = useShop();
    const [isBeginning, setIsBeginning] = React.useState(true);
    const [isEnd, setIsEnd] = React.useState(false);

    // Helper to find regular product image from assets
    const getProductImage = (productId) => {
        const product = [...collectionProducts, ...popularProducts].find(p => p.id === productId);
        return product ? product.images[0] : null;
    };

    return (
        <section className="py-20 px-4 md:px-8 bg-white relative">
            <div className="max-w-[1400px] mx-auto">
                {/* Title Section */}
                <div className="text-center mb-16">
                    <h2 className="text-4xl md:text-5xl lg:text-6xl text-gray-800 libre-baskerville-italic font-normal">
                        Watch & shop reels
                    </h2>
                </div>

                {/* Swiper Container */}
                <div className="relative">
                    <Swiper
                        modules={[Navigation]}
                        spaceBetween={20}
                        slidesPerView={1}
                        navigation={{
                            prevEl: '.reels-prev',
                            nextEl: '.reels-next',
                        }}
                        onSlideChange={(swiper) => {
                            setIsBeginning(swiper.isBeginning);
                            setIsEnd(swiper.isEnd);
                        }}
                        onInit={(swiper) => {
                            setIsBeginning(swiper.isBeginning);
                            setIsEnd(swiper.isEnd);
                        }}
                        loop={false}
                        breakpoints={{
                            640: { slidesPerView: 2 },
                            1024: { slidesPerView: 3 },
                            1280: { slidesPerView: 5 },
                        }}
                        className="reels-swiper"
                    >
                        {reelData && reelData.map((reel) => (
                            <SwiperSlide key={reel.id}>
                                <div className="relative rounded-lg overflow-hidden h-[500px] md:h-[600px] group">
                                    {/* Video Background */}
                                    <video
                                        autoPlay
                                        loop
                                        muted
                                        playsInline
                                        className="absolute inset-0 w-full h-full object-cover"
                                    >
                                        <source src={reel.video} type="video/mp4" />
                                    </video>

                                    {/* Content Overlay */}
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent flex flex-col justify-end p-4">
                                        {/* Product Card Overlay */}
                                        <div className="bg-white/10 backdrop-blur-md rounded-xl p-3 mb-3 border border-white/20">
                                            <div className="flex items-center gap-3">
                                                {/* Product Image Box */}
                                                <div className="w-16 h-16 bg-white rounded-lg flex items-center justify-center overflow-hidden flex-shrink-0">
                                                    <img
                                                        src={getProductImage(reel.productId)}
                                                        alt={reel.title}
                                                        className="w-full h-full object-contain p-1"
                                                    />
                                                </div>
                                                {/* Product Info */}
                                                <div className="text-white overflow-hidden">
                                                    <h4 className="text-sm font-semibold truncate mb-1">
                                                        {reel.title}
                                                    </h4>
                                                    <p className="text-sm">
                                                        Rs. {reel.price.toFixed(2)}
                                                    </p>
                                                </div>
                                            </div>
                                        </div>

                                        {/* Add to Cart Button */}
                                        <button className="w-full py-4 bg-[#a58063] hover:bg-[#8a6a50] text-white text-xs font-bold uppercase tracking-widest rounded-full transition-all duration-300 cursor-pointer">
                                            ADD TO CART
                                        </button>
                                    </div>
                                </div>
                            </SwiperSlide>
                        ))}
                    </Swiper>

                    {/* Custom Navigation Buttons below swiper */}
                    <div className="flex justify-center items-center gap-4 mt-12">
                        <button
                            className={`reels-prev w-12 h-12 rounded-full border border-gray-200 flex items-center justify-center transition-all duration-300 shadow-sm ${isBeginning
                                ? 'opacity-30 cursor-not-allowed text-gray-400'
                                : 'text-gray-400 hover:bg-[#a58063] hover:text-white hover:border-[#a58063]'
                                }`}
                        >
                            <FaChevronLeft size={14} />
                        </button>
                        <button
                            className={`reels-next w-12 h-12 rounded-full bg-gray-200 flex items-center justify-center transition-all duration-300 shadow-sm ${isEnd
                                ? 'opacity-30 cursor-not-allowed text-gray-600'
                                : 'text-gray-600 hover:bg-[#a58063] hover:text-white'
                                }`}
                        >
                            <FaChevronRight size={14} />
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default WatchShopReels;

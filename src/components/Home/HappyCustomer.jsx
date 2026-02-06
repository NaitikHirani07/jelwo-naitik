import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay } from 'swiper/modules';
import { useShop } from '../../context/ShopContext';
import { FaStar, FaQuoteRight } from 'react-icons/fa';
import 'swiper/css';

const HappyCustomer = () => {
    const { happyClientReview } = useShop();

    // Render stars based on rating
    const renderStars = (rating) => {
        return Array.from({ length: 5 }, (_, index) => (
            <FaStar
                key={index}
                className={index < Math.floor(rating) ? 'text-[#d4a853]' : 'text-gray-300'}
                size={14}
            />
        ));
    };

    return (
        <section className="py-16 px-4 md:px-8 lg:px-16 bg-white">
            <div className="max-w-[1400px] mx-auto">
                {/* Title Section */}
                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-4xl lg:text-5xl text-gray-800 libre-baskerville-italic font-normal">
                        Happy customer
                    </h2>
                </div>

                {/* Swiper for Reviews */}
                <Swiper
                    modules={[Autoplay]}
                    spaceBetween={30}
                    slidesPerView={1}
                    loop={true}
                    autoplay={{
                        delay: 4000,
                        disableOnInteraction: false,
                    }}
                    breakpoints={{
                        768: {
                            slidesPerView: 2,
                        },
                    }}
                    className="happy-customer-swiper"
                >
                    {happyClientReview && happyClientReview.map((client) => (
                        <SwiperSlide key={client.id}>
                            <div className="bg-white p-6 md:p-8">
                                {/* Rating and Review Count */}
                                <div className="flex items-center gap-2 mb-4">
                                    <div className="flex gap-0.5">
                                        {renderStars(client.rating)}
                                    </div>
                                    <span className="text-[#a58063] text-sm">( {client.reviewCount} )</span>
                                </div>

                                {/* Review Text */}
                                <p className="text-gray-600 text-sm leading-relaxed mb-6 italic">
                                    {client.review}
                                </p>

                                {/* Divider */}
                                <div className="border-t border-gray-200 pt-6">
                                    {/* Client Info */}
                                    <div className="flex items-center justify-between">
                                        <div className="flex items-center gap-4">
                                            {/* Client Image */}
                                            <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-gray-100">
                                                <img
                                                    src={client.image}
                                                    alt={client.name}
                                                    className="w-full h-full object-cover"
                                                />
                                            </div>
                                            {/* Name and Role */}
                                            <div>
                                                <h4 className="text-[#a58063] font-semibold text-base">
                                                    {client.name}
                                                </h4>
                                                <p className="text-gray-500 text-sm">
                                                    {client.role}
                                                </p>
                                            </div>
                                        </div>
                                        {/* Quote Icon */}
                                        <FaQuoteRight className="text-[#c9a87c] text-4xl md:text-5xl opacity-80" />
                                    </div>
                                </div>
                            </div>
                        </SwiperSlide>
                    ))}
                </Swiper>
            </div>
        </section>
    );
};

export default HappyCustomer;

import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay } from 'swiper/modules';
import { Link } from 'react-router-dom';
import { useShop } from '../../context/ShopContext';
import { IoArrowForwardOutline } from 'react-icons/io5';
import 'swiper/css';

const NewsJewelrys = () => {
    const { blogData } = useShop();

    // Take only the first few blogs for the swiper
    const newsItems = blogData ? blogData.slice(0, 6) : [];

    // Helper to format date like "02, MAR 2025"
    const formatDate = (dateStr) => {
        const date = new Date(dateStr);
        if (isNaN(date.getTime())) return dateStr;

        const day = String(date.getDate()).padStart(2, '0');
        const month = date.toLocaleString('en-US', { month: 'short' }).toUpperCase();
        const year = date.getFullYear();

        return `${day}, ${month} ${year}`;
    };

    return (
        <section className="py-16 bg-white overflow-hidden">
            <div className="max-w-[1400px] mx-auto px-4 md:px-8">
                {/* Title Section */}
                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-5xl text-gray-800 libre-baskerville-italic font-normal">
                        Jewelry news
                    </h2>
                </div>

                {/* Swiper Section */}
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
                        640: {
                            slidesPerView: 2,
                        },
                        1024: {
                            slidesPerView: 3,
                        },
                    }}
                    className="pb-12"
                >
                    {newsItems.map((blog) => (
                        <SwiperSlide key={blog.id}>
                            <div className="flex flex-col h-full group">
                                {/* Image Container */}
                                <div className="relative overflow-hidden mb-6 aspect-[4/3] cursor-pointer">
                                    <img
                                        src={blog.image}
                                        alt={blog.title}
                                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                    />
                                    {/* Hover Overlay */}
                                    <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                                        <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300 shadow-lg">
                                            <IoArrowForwardOutline className="text-[#a58063] text-xl" />
                                        </div>
                                    </div>
                                    {/* Link overlay for the whole image area */}
                                    <Link
                                        to={`/blog/${blog.id}`}
                                        className="absolute inset-0 z-10"
                                    />
                                </div>

                                {/* Content Section */}
                                <div className="text-center flex flex-col items-center flex-grow">
                                    {/* Meta Info */}
                                    <div className="flex items-center gap-2 mb-3 text-[#a58063] text-sm md:text-base tracking-wider uppercase">
                                        <span>{formatDate(blog.date)}</span>
                                        <span className="text-gray-300">|</span>
                                        <span>By {blog.author}</span>
                                    </div>

                                    {/* Short Description */}
                                    <p className="text-gray-600 text-xs md:text-sm leading-relaxed mb-6 line-clamp-3 px-4">
                                        {blog.description}
                                    </p>

                                    {/* READ MORE Button */}
                                    <div className="mt-auto">
                                        <Link
                                            to={`/blog/${blog.id}`}
                                            className="inline-block px-8 py-3 bg-[#a58063] text-white text-[11px] md:text-xs font-bold uppercase tracking-widest hover:bg-[#8a6a50] transition-all duration-300 rounded-full"
                                        >
                                            READ MORE
                                        </Link>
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

export default NewsJewelrys;

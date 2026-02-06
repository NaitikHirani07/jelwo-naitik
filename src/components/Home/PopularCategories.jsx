import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay } from 'swiper/modules';
import { Link } from 'react-router-dom';
import { useShop } from '../../context/ShopContext';
import 'swiper/css';
import popularCatImg1 from '../../assets/popularCatImg1.png';
import popularCatImg2 from '../../assets/popularCatImg2.png';
import popularCatImg3 from '../../assets/popularCatImg3.png';
import popularCatImg4 from '../../assets/popularCatImg4.png';
import popularCatImg5 from '../../assets/popularCatImg5.png';

const PopularCategories = () => {
    const { groupedCategories } = useShop();

    // Define the categories we want to show and their display order
    const targetCategories = ["Rings", "Earrings", "Bracelets", "Neckleces", "Pendants"];

    // Image mapping array corresponding to the targetCategories order
    const categoryImages = [popularCatImg1, popularCatImg2, popularCatImg3, popularCatImg4, popularCatImg5];

    // Filter and map the context data to our target list
    const filteredCategories = groupedCategories.filter(cat =>
        targetCategories.includes(cat.id)
    ).sort((a, b) => {
        return targetCategories.indexOf(a.id) - targetCategories.indexOf(b.id);
    });

    return (
        <section className="py-16 bg-white">
            <div className="max-w-[1400px] mx-auto px-4 md:px-8">
                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-5xl text-gray-800 libre-baskerville-italic font-normal mb-2">
                        Popular category
                    </h2>
                </div>

                <div className="relative">
                    <Swiper
                        modules={[Autoplay]}
                        spaceBetween={30}
                        slidesPerView={1}
                        loop={true}
                        autoplay={{
                            delay: 3000,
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
                        {filteredCategories.map((cat, index) => (
                            <SwiperSlide key={index}>
                                <div className="relative h-[400px] md:h-[500px] group overflow-hidden cursor-pointer">
                                    {/* Background Image */}
                                    <div
                                        className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                                        style={{ backgroundImage: `url(${categoryImages[index] || cat.image})` }}
                                    ></div>

                                    {/* Content Overlay - White Box */}
                                    <div className="absolute bottom-8 left-0 right-0 mx-auto w-[85%] bg-white p-6 md:p-8 text-center shadow-sm transition-transform duration-300 group-hover:-translate-y-2">
                                        <span className="text-[11px] md:text-xs font-bold text-gray-500 tracking-[0.1em] uppercase block mb-3">
                                            {cat.count} + ITEMS
                                        </span>
                                        <h3 className="text-2xl md:text-4xl text-gray-800 libre-baskerville-italic font-normal mb-6">
                                            {cat.name}
                                        </h3>
                                        <Link
                                            to={`/collection/${cat.id.toLowerCase()}`}
                                            className="inline-block text-[11px] md:text-xs font-bold text-gray-400 uppercase tracking-widest border-b border-gray-300 pb-1 hover:text-[#a58063] hover:border-[#a58063] transition-colors"
                                        >
                                            SHOP NOW
                                        </Link>
                                    </div>
                                </div>
                            </SwiperSlide>
                        ))}
                    </Swiper>
                </div>
            </div>
        </section>
    );
};

export default PopularCategories;

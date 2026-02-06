import React from 'react';
import PageHeader from '../components/PageHeader';
import { useShop } from '../context/ShopContext';
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import { LuTruck, LuRefreshCw } from 'react-icons/lu';
import { BiDollar } from 'react-icons/bi';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Autoplay } from 'swiper/modules';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/navigation';

const About = () => {
    const { assets, clientReviews, teamMembers } = useShop();

    const stats = [
        {
            id: 1,
            title: "5,000+ HAPPY CUSTOMER",
            description: "The customer's perception is your reality. Your most unhappy customers are your greatest source of learning"
        },
        {
            id: 2,
            title: "40 YEARS OF EXPERIENCES",
            description: "Awards can give you a tremendous amount of encouragement to keep getting better, no matter how young or old you are."
        },
        {
            id: 3,
            title: "40 YEARS OF EXPERIENCES",
            description: "Lorem Ipsum is simply dummy text printing and typesetting"
        }
    ];

    return (
        <div className="w-full overflow-hidden">
            <FadeStyles />
            <PageHeader title="About Us" />

            {/* Original Story Section */}
            <div className="max-w-[1400px] mx-auto px-5 py-16 md:py-24">
                <div className="text-center mb-12 md:mb-16">
                    <p className="text-[#a58063] text-[13px] md:text-[14px] font-bold uppercase tracking-[0.2em] mb-3">
                        SINCE 1982 OUR STORY
                    </p>
                    <h2 className="text-4xl md:text-5xl font-serif text-[#1a1a1a]">
                        Our about story
                    </h2>
                </div>

                <div className="w-full mb-16 md:mb-24 overflow-hidden rounded-sm group">
                    <img
                        src={assets.AboutUsImg1}
                        alt="Jewelry making process"
                        className="w-full h-auto object-cover transition-transform duration-700 ease-in-out group-hover:scale-105"
                    />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-16">
                    {stats.map((stat) => (
                        <div key={stat.id} className="text-center">
                            <h3 className="text-[#1a1a1a] text-[14px] md:text-[15px] font-bold uppercase tracking-widest mb-4">
                                {stat.title}
                            </h3>
                            <p className="text-gray-500 text-[14px] md:text-[15px] leading-relaxed max-w-[350px] mx-auto">
                                {stat.description}
                            </p>
                        </div>
                    ))}
                </div>
            </div>

            {/* Client Reviews Section using Swiper.js */}
            <section className="relative">
                {/* Pink Background Wrapper (Top half) */}
                <div className="absolute inset-0 h-[70%] md:h-[65%] bg-[#faf5f5] z-0"></div>

                <div className="max-w-[1400px] mx-auto px-5 relative pb-32 md:pb-48 z-10 pt-12 md:pt-16">
                    {/* Swiper Container */}
                    <Swiper
                        modules={[Navigation, Autoplay]}
                        navigation={{
                            prevEl: '.swiper-button-prev-custom',
                            nextEl: '.swiper-button-next-custom',
                        }}
                        autoplay={{ delay: 5000, disableOnInteraction: false }}
                        loop={true}
                        spaceBetween={50}
                        slidesPerView={1}
                        className="testimonial-swiper"
                    >
                        {clientReviews.map((review) => (
                            <SwiperSlide key={review.id}>
                                <div className="flex flex-col items-center">
                                    {/* Floating Avatar */}
                                    <div className="w-20 h-20 md:w-24 md:h-24 rounded-full border-[6px] border-white shadow-sm overflow-hidden bg-white mb-8 group transition-transform duration-500 hover:scale-105">
                                        <img
                                            src={review.image}
                                            alt={review.name}
                                            className="w-full h-full object-cover"
                                        />
                                    </div>

                                    {/* Review Content */}
                                    <div className="text-center max-w-[800px] mx-auto px-4">
                                        <p className="text-[#a58063] text-[12px] md:text-[13px] font-bold uppercase tracking-[0.2em] mb-6">
                                            {review.subTitle}
                                        </p>
                                        <h3 className="text-gray-600 text-2xl md:text-3xl font-serif italic mb-8 leading-snug">
                                            {review.content}
                                        </h3>
                                        <p className="text-gray-900 font-bold text-[14px] tracking-widest uppercase">
                                            {review.name}
                                        </p>
                                    </div>
                                </div>
                            </SwiperSlide>
                        ))}
                    </Swiper>

                    {/* Navigation Arrows Custom */}
                    <button className="swiper-button-prev-custom absolute left-0 top-[50%] -translate-y-1/2 w-10 h-10 md:w-12 md:h-12 flex items-center justify-center rounded-full bg-white shadow-md text-gray-400 hover:text-black hover:shadow-lg transition-all z-20 cursor-pointer">
                        <FiChevronLeft size={24} />
                    </button>
                    <button className="swiper-button-next-custom absolute right-0 top-[50%] -translate-y-1/2 w-10 h-10 md:w-12 md:h-12 flex items-center justify-center rounded-full bg-white shadow-md text-gray-400 hover:text-black hover:shadow-lg transition-all z-20 cursor-pointer">
                        <FiChevronRight size={24} />
                    </button>
                </div>

                {/* Big Image Banner - Overlapping */}
                <div className="max-w-[1400px] mx-auto px-5 -mt-24 md:-mt-36 relative z-30">
                    <div className="rounded-sm overflow-hidden shadow-2xl group">
                        <img
                            src={assets.AboutUsImg2}
                            alt="Collection showcase"
                            className="w-full h-auto object-cover transition-transform duration-1000 group-hover:scale-105"
                        />
                    </div>
                </div>

                {/* Secondary Content Columns - White Background */}
                <div className="bg-white py-16 md:py-24 relative z-30">
                    <div className="max-w-[1400px] mx-auto px-5 grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-24">
                        <div className="text-center group">
                            <h4 className="text-[#1a1a1a] text-[16px] md:text-[18px] font-bold mb-4 transition-colors group-hover:text-[#a58063]">
                                Fashion is what you're offered four times a yea by designers fashions fade
                            </h4>
                            <p className="text-gray-500 text-[14px] md:text-[15px] leading-relaxed max-w-[450px] mx-auto">
                                In early 1982, founder and creative direct or had the idea to design a bag collection where comfort, fashion, and distinction are key.
                            </p>
                        </div>
                        <div className="text-center group">
                            <h4 className="text-[#1a1a1a] text-[16px] md:text-[18px] font-bold mb-4 transition-colors group-hover:text-[#a58063]">
                                I prefer to shock rather than to bore through repetition style is eternal
                            </h4>
                            <p className="text-gray-500 text-[14px] md:text-[15px] leading-relaxed max-w-[450px] mx-auto">
                                I have always believed that fashion was not only to make women more beautiful, but also to reassure them, give them confidence.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Meet Our Team Section */}
            <section className="bg-white py-16 md:py-24">
                <div className="max-w-[1400px] mx-auto px-5">
                    {/* Section Header */}
                    <div className="text-center mb-12 md:mb-16">
                        <p className="text-[#a58063] text-[12px] md:text-[13px] font-bold uppercase tracking-[0.2em] mb-3">
                            HIGHLIY SKILLED
                        </p>
                        <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif text-[#1a1a1a]">
                            Meet our teams
                        </h2>
                    </div>

                    {/* Team Grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8 lg:gap-10">
                        {teamMembers.map((member) => (
                            <div key={member.id} className="text-center">
                                {/* Image Container with Hover Effect */}
                                <div className="overflow-hidden cursor-pointer mb-4 md:mb-6 bg-gray-100">
                                    <img
                                        src={member.image}
                                        alt={member.name}
                                        className="w-full h-auto object-cover transition-transform duration-500 ease-in-out hover:scale-[0.92]"
                                    />
                                </div>
                                {/* Member Info */}
                                <h3 className="text-[#1a1a1a] text-[14px] md:text-[15px] font-bold uppercase tracking-widest mb-1">
                                    {member.name}
                                </h3>
                                <p className="text-gray-500 text-[13px] md:text-[14px]">
                                    {member.role}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section className="bg-white py-16 md:py-20 border-t border-gray-100">
                <div className="max-w-[1400px] mx-auto px-5">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-8 lg:gap-12">
                        {/* Fast Shipping */}
                        <div className="flex flex-col items-center text-center">
                            <div className="w-24 h-24 md:w-28 md:h-28 rounded-full bg-gray-100 flex items-center justify-center mb-6">
                                <LuTruck className="text-[#a58063] text-3xl md:text-4xl" />
                            </div>
                            <h3 className="text-[#1a1a1a] text-[14px] md:text-[15px] font-bold uppercase tracking-widest mb-3">
                                FAST SHIPPING
                            </h3>
                            <p className="text-gray-500 text-[13px] md:text-[14px] leading-relaxed max-w-[280px]">
                                Free Shipping starts now! No minimums. No coupon required.
                            </p>
                        </div>

                        {/* Easy Returns */}
                        <div className="flex flex-col items-center text-center">
                            <div className="w-24 h-24 md:w-28 md:h-28 rounded-full bg-gray-100 flex items-center justify-center mb-6">
                                <LuRefreshCw className="text-[#a58063] text-3xl md:text-4xl" />
                            </div>
                            <h3 className="text-[#1a1a1a] text-[14px] md:text-[15px] font-bold uppercase tracking-widest mb-3">
                                EASY RETURNS
                            </h3>
                            <p className="text-gray-500 text-[13px] md:text-[14px] leading-relaxed max-w-[280px]">
                                Do everything with a good heart and expect nothing in return
                            </p>
                        </div>

                        {/* 100% Money Secure */}
                        <div className="flex flex-col items-center text-center">
                            <div className="w-24 h-24 md:w-28 md:h-28 rounded-full bg-gray-100 flex items-center justify-center mb-6">
                                <BiDollar className="text-[#a58063] text-3xl md:text-4xl" />
                            </div>
                            <h3 className="text-[#1a1a1a] text-[14px] md:text-[15px] font-bold uppercase tracking-widest mb-3">
                                100% MONEY SECURE
                            </h3>
                            <p className="text-gray-500 text-[13px] md:text-[14px] leading-relaxed max-w-[280px]">
                                100% MONEY SECURE
                            </p>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

// Keeping these for potential use or reference
const FadeStyles = () => (
    <style>{`
        .testimonial-swiper {
            width: 100%;
            height: auto;
        }
        /* Custom Swiper slide transition feel */
        .swiper-slide {
            transition: opacity 0.6s ease-in-out;
        }
    `}</style>
);

export default About;

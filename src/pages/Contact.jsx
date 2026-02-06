import React from 'react';
import PageHeader from '../components/PageHeader';
import { FiMapPin, FiPhone, FiMail, FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import { FaFacebookF, FaXTwitter, FaInstagram, FaPinterestP, FaYoutube } from 'react-icons/fa6';
import { useShop } from '../context/ShopContext';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Autoplay } from 'swiper/modules';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/navigation';

const Contact = () => {
    const { assets, locationData } = useShop();

    return (
        <div className="w-full overflow-hidden">
            <PageHeader title="Contact" />

            {/* Quick Support Section */}
            <div className="max-w-[1400px] mx-auto px-5 py-16 md:py-24">
                <div className="text-center mb-12 md:mb-20">
                    <h2 className="text-3xl md:text-4xl font-serif text-[#1a1a1a]">
                        Quick support
                    </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8 lg:gap-16">
                    <div className="flex flex-col items-center text-center">
                        <div className="w-24 h-24 md:w-32 md:h-32 rounded-full bg-[#f6f4f2] flex items-center justify-center mb-6 md:mb-8 transition-transform duration-300 hover:scale-105 cursor-pointer">
                            <FiMapPin className="text-[#a58063] text-2xl md:text-3xl" />
                        </div>
                        <h3 className="text-[#1a1a1a] text-[15px] md:text-[16px] font-bold uppercase tracking-widest mb-3 md:mb-4">
                            STORE LOCATION
                        </h3>
                        <p className="text-gray-500 text-[14px] md:text-[15px] leading-relaxed max-w-[280px]">
                            14 Ringe lane, las vegas, nv, 89156 united states
                        </p>
                    </div>

                    <div className="flex flex-col items-center text-center">
                        <div className="w-24 h-24 md:w-32 md:h-32 rounded-full bg-[#f6f4f2] flex items-center justify-center mb-6 md:mb-8 transition-transform duration-300 hover:scale-105 cursor-pointer">
                            <FiPhone className="text-[#a58063] text-2xl md:text-3xl" />
                        </div>
                        <h3 className="text-[#1a1a1a] text-[15px] md:text-[16px] font-bold uppercase tracking-widest mb-3 md:mb-4">
                            CONTACT CALL
                        </h3>
                        <p className="text-gray-500 text-[14px] md:text-[15px] leading-relaxed max-w-[280px]">
                            +00-1234567890
                        </p>
                    </div>

                    <div className="flex flex-col items-center text-center">
                        <div className="w-24 h-24 md:w-32 md:h-32 rounded-full bg-[#f6f4f2] flex items-center justify-center mb-6 md:mb-8 transition-transform duration-300 hover:scale-105 cursor-pointer">
                            <FiMail className="text-[#a58063] text-2xl md:text-3xl" />
                        </div>
                        <h3 className="text-[#1a1a1a] text-[15px] md:text-[16px] font-bold uppercase tracking-widest mb-3 md:mb-4">
                            CONTACT MAIL
                        </h3>
                        <p className="text-gray-500 text-[14px] md:text-[15px] leading-relaxed max-w-[280px]">
                            demo@support.com
                        </p>
                    </div>
                </div>
            </div>

            {/* Section 1: Get in touch */}
            <section className="relative mt-16 md:mt-24 bg-[#f6f4f2]">
                {/* Full width background image (Top) */}
                <div
                    className="w-full h-[400px] md:h-[500px] bg-cover bg-center"
                    style={{ backgroundImage: `url(${assets.contect_image_1})` }}
                ></div>

                {/* Swiper Card Content */}
                <div className="max-w-[1400px] mx-auto px-5 relative -mt-32 md:-mt-48 z-10">
                    <div className="bg-white p-8 md:p-16 shadow-xl rounded-sm">
                        <div className="text-center mb-12 md:mb-16">
                            <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif text-[#1a1a1a]">
                                Get in touch
                            </h2>
                        </div>

                        <div className="relative group/swiper">
                            <Swiper
                                modules={[Navigation, Autoplay]}
                                navigation={{
                                    prevEl: '.swiper-button-prev-contact',
                                    nextEl: '.swiper-button-next-contact',
                                }}
                                autoplay={{ delay: 4000, disableOnInteraction: false }}
                                loop={false}
                                spaceBetween={30}
                                breakpoints={{
                                    0: { slidesPerView: 1 },
                                    640: { slidesPerView: 2 },
                                    1024: { slidesPerView: 4 }
                                }}
                                onReachEnd={(swiper) => {
                                    setTimeout(() => {
                                        swiper.slideTo(0);
                                    }, 4000);
                                }}
                                className="contact-swiper"
                            >
                                {locationData.map((location) => (
                                    <SwiperSlide key={location.id}>
                                        <div className="flex flex-col items-center text-center">
                                            {/* Flag Image */}
                                            <div className="h-10 mb-6 flex items-center justify-center">
                                                <img
                                                    src={location.image}
                                                    alt={location.name}
                                                    className="max-h-full w-auto object-contain shadow-sm"
                                                />
                                            </div>

                                            {/* Address */}
                                            <p className="text-gray-500 text-[13px] md:text-[14px] leading-relaxed mb-6 min-h-[60px]">
                                                {location.address}
                                            </p>

                                            {/* Contact Info */}
                                            <div className="space-y-1 mb-6">
                                                <p className="text-gray-900 text-[14px]">{location.phone}</p>
                                                <p className="text-gray-900 text-[14px]">{location.email}</p>
                                            </div>

                                            {/* Name */}
                                            <p className="text-[#a58063] font-serif text-lg md:text-xl border-b border-[#a58063] inline-block pb-1">
                                                {location.name}
                                            </p>
                                        </div>
                                    </SwiperSlide>
                                ))}
                            </Swiper>

                            {/* Custom Navigation */}
                            <button className="swiper-button-prev-contact absolute left-[-20px] md:left-[-40px] top-1/2 -translate-y-1/2 text-gray-400 hover:text-black transition-all z-20 cursor-pointer hidden sm:flex">
                                <FiChevronLeft size={24} />
                            </button>
                            <button className="swiper-button-next-contact absolute right-[-20px] md:right-[-40px] top-1/2 -translate-y-1/2 text-gray-400 hover:text-black transition-all z-20 cursor-pointer hidden sm:flex">
                                <FiChevronRight size={24} />
                            </button>
                        </div>
                    </div>
                </div>
            </section>

            {/* Section 2: Keep in touch with us */}
            <section className="bg-[#f6f4f2] w-full pb-16 md:pb-24">
                <div className="max-w-[1400px] mx-auto px-5">
                    <div className="text-center mb-12 md:mb-16">
                        <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif text-[#1a1a1a] pt-12 md:pt-16">
                            Keep in touch with us
                        </h2>
                    </div>

                    <form className="max-w-[1100px] mx-auto">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-10">
                            <div className="space-y-6">
                                <input type="text" placeholder="Your full name" className="w-full p-4 bg-white outline-none placeholder:text-gray-400 text-sm border-none shadow-sm" />
                                <input type="email" placeholder="Your email address" className="w-full p-4 bg-white outline-none placeholder:text-gray-400 text-sm border-none shadow-sm" />
                                <input type="tel" placeholder="Your mobile number" className="w-full p-4 bg-white outline-none placeholder:text-gray-400 text-sm border-none shadow-sm" />
                            </div>
                            <div className="h-full">
                                <textarea placeholder="Your message here..." rows="8" className="w-full p-4 bg-white outline-none placeholder:text-gray-400 text-sm h-full resize-none border-none shadow-sm" />
                            </div>
                        </div>

                        <div className="mt-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-8 md:gap-16">
                            <div className="flex items-start md:items-center gap-3">
                                <input type="checkbox" id="terms" className="mt-1 md:mt-0 w-4 h-4 rounded border-gray-300 text-[#a58063] focus:ring-[#a58063] cursor-pointer" />
                                <label htmlFor="terms" className="text-gray-500 text-[13px] md:text-sm cursor-pointer leading-relaxed">
                                    I accept the terms & conditions and I understand that my data will be hold securely in accordance with the privacy policy.
                                </label>
                            </div>
                            <button className="w-full md:w-auto bg-[#aa8e7c] text-white px-10 py-4 uppercase tracking-[0.2em] text-[12px] font-bold hover:bg-[#8e7666] transition-colors whitespace-nowrap rounded-full cursor-pointer">
                                SEND MESSAGE
                            </button>
                        </div>
                    </form>
                </div>
            </section>

            {/* Informational Contact Section */}
            <section className="bg-white py-16 md:py-24 lg:py-32">
                <div className="max-w-[1400px] mx-auto px-5">
                    <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-24">
                        {/* Image side */}
                        <div className="w-full lg:w-1/2">
                            <img
                                src={assets.contect_image_2}
                                alt="Contact Us"
                                className="w-full h-auto object-cover rounded-sm shadow-sm"
                            />
                        </div>

                        {/* Content side */}
                        <div className="w-full lg:w-1/2 space-y-10">
                            <div>
                                <p className="text-[#a58063] text-[13px] font-bold tracking-[0.2em] mb-4 uppercase">
                                    WE'D LOVE TO HEAR FROM YOU
                                </p>
                                <h2 className="text-4xl md:text-5xl lg:text-5xl font-serif text-[#1a1a1a]">
                                    Contact us
                                </h2>
                            </div>

                            <div className="space-y-8">
                                <div className="flex gap-6">
                                    <div className="w-12 h-12 rounded-full border border-gray-100 flex items-center justify-center shrink-0">
                                        <FiMapPin className="text-xl text-[#1a1a1a]" />
                                    </div>
                                    <div>
                                        <p className="font-bold text-[13px] tracking-[0.15em] uppercase mb-2">ADDRESS</p>
                                        <p className="text-gray-500 text-[15px] leading-relaxed max-w-[320px]">
                                            70 Washington square south new york, NY 10012, united states
                                        </p>
                                    </div>
                                </div>

                                <div className="flex gap-6">
                                    <div className="w-12 h-12 rounded-full border border-gray-100 flex items-center justify-center shrink-0">
                                        <FiPhone className="text-xl text-[#1a1a1a]" />
                                    </div>
                                    <div>
                                        <p className="font-bold text-[13px] tracking-[0.15em] uppercase mb-2">PHONE</p>
                                        <p className="text-gray-500 text-[15px] leading-relaxed">
                                            +1 234 567 8910
                                        </p>
                                    </div>
                                </div>

                                <div className="flex gap-6">
                                    <div className="w-12 h-12 rounded-full border border-gray-100 flex items-center justify-center shrink-0">
                                        <FiMail className="text-xl text-[#1a1a1a]" />
                                    </div>
                                    <div>
                                        <p className="font-bold text-[13px] tracking-[0.15em] uppercase mb-2">EMAIL</p>
                                        <p className="text-gray-500 text-[15px] leading-relaxed">
                                            info@yourdomain.com
                                        </p>
                                    </div>
                                </div>
                            </div>

                            <div className="flex items-center gap-6 pt-4">
                                <FaFacebookF className="text-[14px] cursor-pointer hover:text-[#a58063] transition-colors" />
                                <FaXTwitter className="text-[14px] cursor-pointer hover:text-[#a58063] transition-colors" />
                                <FaInstagram className="text-[14px] cursor-pointer hover:text-[#a58063] transition-colors" />
                                <FaPinterestP className="text-[14px] cursor-pointer hover:text-[#a58063] transition-colors" />
                                <FaYoutube className="text-[14px] cursor-pointer hover:text-[#a58063] transition-colors" />
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Contact;

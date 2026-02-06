import React from 'react';
import PageHeader from '../components/PageHeader';
import { FiPhone, FiMail, FiMapPin, FiClock } from 'react-icons/fi';
import { useShop } from '../context/ShopContext';

const StoreLocation = () => {
    const { shopLocations } = useShop();

    return (
        <div className="w-full bg-white">
            <PageHeader title="Store Location" />

            <div className="max-w-[1400px] mx-auto px-5 py-16 md:py-24">
                <div className="space-y-24 md:space-y-32">
                    {shopLocations && shopLocations.map((store) => (
                        <div
                            key={store.id}
                            className={`grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-20 items-center ${store.reverse ? 'md:flex-row-reverse' : ''}`}
                        >
                            {/* Image Section */}
                            <div className={`overflow-hidden ${store.reverse ? 'md:order-2' : ''} max-w-[550px] mx-auto w-full`}>
                                <img
                                    src={store.image}
                                    alt={store.name}
                                    className="w-full aspect-[4/5] object-cover hover:scale-110 transition-transform duration-1000 ease-in-out cursor-pointer"
                                />
                            </div>

                            {/* Content Section */}
                            <div className={`space-y-8 ${store.reverse ? 'md:order-1' : ''}`}>
                                <h2 className="text-3xl md:text-4xl font-serif text-[#1a1a1a] mb-12">
                                    {store.name}
                                </h2>

                                <div className="space-y-8">
                                    <div className="flex gap-4">
                                        <div className="mt-1">
                                            <FiPhone className="text-gray-500 text-[18px]" />
                                        </div>
                                        <div>
                                            <h3 className="text-[11px] font-bold text-[#1a1a1a] uppercase tracking-[0.2em] mb-1">LET'S TALK</h3>
                                            <p className="text-gray-500 text-[14px]">{store.phone}</p>
                                        </div>
                                    </div>

                                    <div className="flex gap-4">
                                        <div className="mt-1">
                                            <FiMail className="text-gray-500 text-[18px]" />
                                        </div>
                                        <div>
                                            <h3 className="text-[11px] font-bold text-[#1a1a1a] uppercase tracking-[0.2em] mb-1">SAY HI</h3>
                                            <p className="text-gray-500 text-[14px]">{store.email}</p>
                                        </div>
                                    </div>

                                    <div className="flex gap-4">
                                        <div className="mt-1">
                                            <FiMapPin className="text-gray-500 text-[18px]" />
                                        </div>
                                        <div>
                                            <h3 className="text-[11px] font-bold text-[#1a1a1a] uppercase tracking-[0.2em] mb-1">STORE ADDRESS</h3>
                                            <p className="text-gray-500 text-[14px] leading-relaxed max-w-[250px]">{store.address}</p>
                                        </div>
                                    </div>

                                    <div className="flex gap-4">
                                        <div className="mt-1">
                                            <FiClock className="text-gray-500 text-[18px]" />
                                        </div>
                                        <div>
                                            <h3 className="text-[11px] font-bold text-[#1a1a1a] uppercase tracking-[0.2em] mb-1">OPENING HOURS</h3>
                                            <p className="text-gray-500 text-[14px]">{store.hours}</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default StoreLocation;

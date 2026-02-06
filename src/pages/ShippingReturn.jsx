import React from 'react';
import PageHeader from '../components/PageHeader';

const ShippingReturn = () => {
    return (
        <div className="w-full bg-white font-sans">
            <PageHeader title="Shipping & Return" />
            <div className="max-w-[1400px] mx-auto px-5 py-16 md:py-24">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-24">

                    {/* Left Column */}
                    <div className="space-y-12">
                        {/* RETURNS */}
                        <section>
                            <h2 className="text-[14px] font-bold text-[#1a1a1a] uppercase tracking-[0.15em] mb-6">
                                RETURNS
                            </h2>
                            <p className="text-gray-500 text-[14px] md:text-[15px] leading-relaxed mb-6">
                                The Green to Wear 2.0 standard aims to minimize the environmental impact of textile production. To this end, we have developed Inditex's The List program.
                            </p>
                            <ul className="space-y-4 list-disc pl-5">
                                <li className="text-gray-500 text-[14px] md:text-[15px] marker:text-gray-400">
                                    The Green to Wear 2.0 standard aims to minimize
                                </li>
                                <li className="text-gray-500 text-[14px] md:text-[15px] marker:text-gray-400">
                                    The Green to Wear 2.0 standard aims to minimize
                                </li>
                                <li className="text-gray-500 text-[14px] md:text-[15px] marker:text-gray-400">
                                    The Green to Wear 2.0 standard aims to minimize
                                </li>
                                <li className="text-gray-500 text-[14px] md:text-[15px] marker:text-gray-400">
                                    To this end, we have developed Inditex's The List program.
                                </li>
                            </ul>
                        </section>

                        {/* EXCHANGES */}
                        <section>
                            <h2 className="text-[14px] font-bold text-[#1a1a1a] uppercase tracking-[0.15em] mb-6">
                                EXCHANGES
                            </h2>
                            <p className="text-gray-500 text-[14px] md:text-[15px] leading-relaxed mb-6">
                                The Green to Wear 2.0 standard aims to minimize the environmental impact of textile production.
                            </p>
                            <p className="text-gray-500 text-[14px] md:text-[15px] leading-relaxed mb-8">
                                The Green to Wear 2.0 standard aims to minimize the environmental impact of textile production. To this end, we have developed Inditex's The List program.
                            </p>
                            <ul className="space-y-8 list-disc pl-5">
                                <li className="text-[#1a1a1a] text-[14px] font-bold marker:text-gray-400">
                                    We only replace items if they are defective or damaged:
                                    <p className="text-gray-500 font-normal mt-2">The Green to Wear 2.0 standard aims to minimize the environmental impact of textile production.</p>
                                </li>
                                <li className="text-[#1a1a1a] text-[14px] font-bold marker:text-gray-400">
                                    If the item wasn't marked as a gift when purchased:
                                    <p className="text-gray-500 font-normal mt-2">The Green to Wear 2.0 standard aims to minimize the environmental impact of textile production.</p>
                                </li>
                            </ul>
                        </section>
                    </div>

                    {/* Right Column */}
                    <div className="space-y-12">
                        {/* REFUNDS */}
                        <section>
                            <h2 className="text-[14px] font-bold text-[#1a1a1a] uppercase tracking-[0.15em] mb-6">
                                REFUNDS
                            </h2>
                            <p className="text-gray-500 text-[14px] md:text-[15px] leading-relaxed mb-6">
                                The Green to Wear 2.0 standard aims to minimize the environmental impact of textile production. To this end, we have developed Inditex's The List program.
                            </p>
                            <ul className="space-y-4 list-disc pl-5">
                                <li className="text-gray-500 text-[14px] md:text-[15px] marker:text-gray-400">
                                    The Green to Wear 2.0 standard aims to minimize
                                </li>
                                <li className="text-gray-500 text-[14px] md:text-[15px] marker:text-gray-400">
                                    To this end, we have developed Inditex's The List program.
                                </li>
                                <li className="text-gray-500 text-[14px] md:text-[15px] marker:text-gray-400">
                                    The Green to Wear 2.0 standard aims to minimize
                                </li>
                                <li className="text-gray-500 text-[14px] md:text-[15px] marker:text-gray-400">
                                    To this end, we have developed Inditex's The List program.
                                </li>
                            </ul>
                        </section>

                        {/* SHIPPING */}
                        <section>
                            <h2 className="text-[14px] font-bold text-[#1a1a1a] uppercase tracking-[0.15em] mb-6">
                                SHIPPING
                            </h2>
                            <p className="text-gray-500 text-[14px] md:text-[15px] leading-relaxed mb-6">
                                The Green to Wear 2.0 standard aims to minimize the environmental impact of textile production.
                            </p>
                            <p className="text-gray-500 text-[14px] md:text-[15px] leading-relaxed mb-8">
                                The Green to Wear 2.0 standard aims to minize the environmental impact of textile production. To this end, we have developed Inditex's The List program.
                            </p>
                            <ul className="space-y-8 list-disc pl-5">
                                <li className="text-[#1a1a1a] text-[14px] font-bold marker:text-gray-400">
                                    To return your product:
                                    <p className="text-gray-500 font-normal mt-2">The Green to Wear 2.0 standard aims to minimize the environmental impact of textile production.</p>
                                </li>
                                <li className="text-[#1a1a1a] text-[14px] font-bold marker:text-gray-400">
                                    Depending on where you live:
                                    <p className="text-gray-500 font-normal mt-2">The Green to Wear 2.0 standard aims to minimize the environmental impact of textile production.</p>
                                </li>
                            </ul>
                        </section>
                    </div>

                </div>
            </div>
        </div>
    );
};

export default ShippingReturn;

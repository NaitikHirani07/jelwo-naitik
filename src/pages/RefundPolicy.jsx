import React from 'react';
import PageHeader from '../components/PageHeader';

const RefundPolicy = () => {
    return (
        <div className="w-full bg-white font-sans">
            <PageHeader title="Refund Policy" />

            <div className="max-w-[1400px] mx-auto px-5 py-16 md:py-24">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-24">

                    {/* Left Column */}
                    <div className="space-y-10">
                        <section>
                            <p className="text-gray-500 text-[14px] md:text-[15px] leading-relaxed mb-6">
                                We have a 30-day return policy, which means you have 30 days after receiving your item to request a return.
                            </p>
                            <p className="text-gray-500 text-[14px] md:text-[15px] leading-relaxed mb-6">
                                The Green to Wear 2.0 standard aims to minimize the environmental impact of textile production.
                            </p>
                            <ul className="space-y-4 list-disc pl-5 mb-10">
                                <li className="text-gray-500 text-[14px] md:text-[15px] marker:text-gray-400">
                                    The Green to Wear 2.0 standard aims to minimize
                                </li>
                                <li className="text-gray-500 text-[14px] md:text-[15px] marker:text-gray-400">
                                    The Green to Wear 2.0 standard aims to minimize
                                </li>
                            </ul>
                        </section>

                        <section>
                            <h2 className="text-[14px] font-bold text-[#1a1a1a] uppercase tracking-[0.1em] mb-6">
                                DAMAGES AND ISSUES
                            </h2>
                            <p className="text-gray-500 text-[14px] md:text-[15px] leading-relaxed">
                                The Green to Wear 2.0 standard aims to minimize the environmental impact of textile production. To this end, we have developed Inditex's The List program.
                            </p>
                        </section>

                        <section>
                            <h2 className="text-[14px] font-bold text-[#1a1a1a] uppercase tracking-[0.1em] mb-6">
                                EXCHANGES
                            </h2>
                            <ul className="space-y-8 list-disc pl-5">
                                <li className="text-[#1a1a1a] text-[14px] font-bold marker:text-gray-400">
                                    Examples of Personal Information collected:
                                    <p className="text-gray-500 font-normal mt-2 lowercase">The Green to Wear 2.0 standard aims to minimize the environmental impact of textile production.</p>
                                </li>
                                <li className="text-[#1a1a1a] text-[14px] font-bold marker:text-gray-400">
                                    Purpose of collection:
                                    <p className="text-gray-500 font-normal mt-2 lowercase">The Green to Wear 2.0 standard aims to minimize the environmental impact of textile production.</p>
                                </li>
                            </ul>
                            <div className="mt-10 space-y-6">
                                <p className="text-gray-500 text-[14px] md:text-[15px] leading-relaxed">
                                    The Green to Wear 2.0 standard aims to minimize the environmental impact of textile production.
                                </p>
                                <p className="text-gray-500 text-[14px] md:text-[15px] leading-relaxed">
                                    The Green to Wear 2.0 standard aims to minimize the environmental impact of textile production. To this end, we have developed Inditex's The List program.
                                </p>
                            </div>
                        </section>
                    </div>

                    {/* Right Column */}
                    <div className="space-y-10">
                        <section>
                            <p className="text-gray-500 text-[14px] md:text-[15px] leading-relaxed mb-6">
                                You can always contact us for any return questionat <span className="text-[#a58063]">support@store.com</span>
                            </p>
                            <p className="text-gray-500 text-[14px] md:text-[15px] leading-relaxed mb-6">
                                The Green to Wear 2.0 standard aims to minimize the environmental impact of textile production.
                            </p>
                            <ul className="space-y-4 list-disc pl-5 mb-10">
                                <li className="text-gray-500 text-[14px] md:text-[15px] marker:text-gray-400">
                                    The Green to Wear 2.0 standard aims to minimize
                                </li>
                                <li className="text-gray-500 text-[14px] md:text-[15px] marker:text-gray-400">
                                    The Green to Wear 2.0 standard aims to minimize
                                </li>
                            </ul>
                        </section>

                        <section>
                            <h2 className="text-[14px] font-bold text-[#1a1a1a] uppercase tracking-[0.1em] mb-6">
                                EXCEPTIONS / NON-RETURNABLE ITEMS
                            </h2>
                            <p className="text-gray-500 text-[14px] md:text-[15px] leading-relaxed">
                                The Green to Wear 2.0 standard aims to minimize the environmental impact of textile production. To this end, we have developed Inditex's The List program.
                            </p>
                        </section>

                        <section>
                            <h2 className="text-[14px] font-bold text-[#1a1a1a] uppercase tracking-[0.1em] mb-6">
                                REFUNDS
                            </h2>
                            <ul className="space-y-8 list-disc pl-5">
                                <li className="text-[#1a1a1a] text-[14px] font-bold marker:text-gray-400">
                                    Examples of Personal Information collected:
                                    <p className="text-gray-500 font-normal mt-2 lowercase">The Green to Wear 2.0 standard aims to minimize the environmental impact of textile production.</p>
                                </li>
                                <li className="text-[#1a1a1a] text-[14px] font-bold marker:text-gray-400">
                                    Purpose of collection:
                                    <p className="text-gray-500 font-normal mt-2 lowercase">The Green to Wear 2.0 standard aims to minimize the environmental impact of textile production.</p>
                                </li>
                            </ul>
                            <div className="mt-10 space-y-6">
                                <p className="text-gray-500 text-[14px] md:text-[15px] leading-relaxed">
                                    The Green to Wear 2.0 standard aims to minimize the environmental impact of textile production.
                                </p>
                                <p className="text-gray-500 text-[14px] md:text-[15px] leading-relaxed">
                                    The Green to Wear 2.0 standard aims to minimize the environmental impact of textile production.
                                </p>
                            </div>
                        </section>
                    </div>

                </div>
            </div>
        </div>
    );
};

export default RefundPolicy;

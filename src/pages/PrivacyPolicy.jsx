import React from 'react';
import PageHeader from '../components/PageHeader';

const PrivacyPolicy = () => {
    const greenText = "The Green to Wear 2.0 standard aims to minimize the environmental impact of textile production.";

    const cookieData = [
        { name: "_dgjc", function: "The Green to Wear 2.0 standard aims" },
        { name: "_secure", function: "The Green to Wear 2.0 standard aims" },
        { name: "cart_tt", function: "The Green to Wear 2.0 standard aims" },
        { name: "secret", function: "The Green to Wear 2.0 standard aims" },
        { name: "secure_customer", function: "The Green to Wear 2.0 standard aims" },
        { name: "_shopify_u", function: "The Green to Wear 2.0 standard aims" }
    ];

    return (
        <div className="w-full bg-white">
            <PageHeader title="Privacy Policy" />

            <div className="max-w-[1400px] mx-auto px-5 py-16 md:py-24">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-24">

                    {/* Left Column */}
                    <div className="space-y-12">
                        {/* Collecting personal information */}
                        <section>
                            <h2 className="text-2xl md:text-[28px] font-serif text-[#1a1a1a] mb-6">
                                Collecting personal information
                            </h2>
                            <p className="text-gray-500 text-[14px] md:text-[15px] leading-relaxed mb-8">
                                When you visit the Site, we collect certain information about your device, your interaction with the Site, and information necessary to process your purchases. We may also collect additional information if you for customer support.
                            </p>

                            <div className="space-y-8">
                                <div>
                                    <h3 className="text-[13px] font-bold text-[#1a1a1a] uppercase tracking-[0.1em] mb-4">DEVICE INFORMATION</h3>
                                    <ul className="space-y-4 list-disc pl-5">
                                        <li className="text-[#1a1a1a] text-[14px] font-medium marker:text-gray-400">
                                            Examples of personal information collected:
                                            <p className="text-gray-500 font-normal mt-1 italic">{greenText}</p>
                                        </li>
                                        <li className="text-[#1a1a1a] text-[14px] font-medium marker:text-gray-400">
                                            Purpose of collection:
                                            <p className="text-gray-500 font-normal mt-1 italic">{greenText}</p>
                                        </li>
                                        <li className="text-[#1a1a1a] text-[14px] font-medium marker:text-gray-400">
                                            Source of collection:
                                            <p className="text-gray-500 font-normal mt-1 italic">{greenText}</p>
                                        </li>
                                    </ul>
                                </div>

                                <div>
                                    <h3 className="text-[13px] font-bold text-[#1a1a1a] uppercase tracking-[0.1em] mb-4">ORDER INFORMATION</h3>
                                    <ul className="space-y-4 list-disc pl-5">
                                        <li className="text-[#1a1a1a] text-[14px] font-medium marker:text-gray-400">
                                            Examples of personal information collected:
                                            <p className="text-gray-500 font-normal mt-1 italic">{greenText}</p>
                                        </li>
                                        <li className="text-[#1a1a1a] text-[14px] font-medium marker:text-gray-400">
                                            Purpose of collection:
                                            <p className="text-gray-500 font-normal mt-1 italic">{greenText}</p>
                                        </li>
                                        <li className="text-[#1a1a1a] text-[14px] font-medium marker:text-gray-400">
                                            Source of collection:
                                            <p className="text-gray-500 font-normal mt-1 italic">{greenText}</p>
                                        </li>
                                    </ul>
                                </div>

                                <div>
                                    <h3 className="text-[13px] font-bold text-[#1a1a1a] uppercase tracking-[0.1em] mb-4">CUSTOMER SUPPORT INFORMATION</h3>
                                    <ul className="space-y-4 list-disc pl-5">
                                        <li className="text-[#1a1a1a] text-[14px] font-medium marker:text-gray-400">
                                            Examples of personal information collected:
                                            <p className="text-gray-500 font-normal mt-1 italic">{greenText}</p>
                                        </li>
                                        <li className="text-[#1a1a1a] text-[14px] font-medium marker:text-gray-400">
                                            Purpose of collection:
                                            <p className="text-gray-500 font-normal mt-1 italic">{greenText}</p>
                                        </li>
                                        <li className="text-[#1a1a1a] text-[14px] font-medium marker:text-gray-400">
                                            Source of collection:
                                            <p className="text-gray-500 font-normal mt-1 italic">{greenText}</p>
                                        </li>
                                    </ul>
                                </div>
                            </div>
                        </section>

                        {/* Your rights */}
                        <section>
                            <h2 className="text-2xl md:text-[28px] font-serif text-[#1a1a1a] mb-6">
                                Your rights
                            </h2>
                            <ul className="space-y-6 list-disc pl-5">
                                <li className="text-[#1a1a1a] text-[14px] font-bold marker:text-gray-400 uppercase tracking-wide">
                                    GDPR
                                    <p className="text-gray-500 font-normal mt-2 lowercase">{greenText}</p>
                                </li>
                            </ul>
                            <p className="text-gray-500 text-[14px] md:text-[15px] leading-relaxed mt-4">
                                {greenText}
                            </p>

                            <div className="mt-8">
                                <h3 className="text-[13px] font-bold text-[#1a1a1a] uppercase tracking-[0.1em] mb-4">CCPA</h3>
                                <div className="space-y-4">
                                    <p className="text-gray-500 text-[14px] md:text-[15px] leading-relaxed">
                                        {greenText}
                                    </p>
                                    <p className="text-gray-500 text-[14px] md:text-[15px] leading-relaxed">
                                        {greenText}
                                    </p>
                                </div>
                            </div>
                        </section>

                        {/* Changes */}
                        <section>
                            <h2 className="text-2xl md:text-[28px] font-serif text-[#1a1a1a] mb-6">
                                Changes
                            </h2>
                            <div className="space-y-4">
                                <p className="text-gray-500 text-[14px] md:text-[15px] leading-relaxed">
                                    {greenText}
                                </p>
                                <p className="text-gray-500 text-[14px] md:text-[15px] leading-relaxed">
                                    {greenText}
                                </p>
                                <p className="text-gray-500 text-[14px] md:text-[15px] leading-relaxed">
                                    {greenText}
                                </p>
                            </div>
                        </section>
                    </div>

                    {/* Right Column */}
                    <div className="space-y-12">
                        {/* Sharing personal information */}
                        <section>
                            <h2 className="text-2xl md:text-[28px] font-serif text-[#1a1a1a] mb-6">
                                Sharing personal information
                            </h2>
                            <p className="text-gray-500 text-[14px] md:text-[15px] leading-relaxed">
                                By using the Service, You agree to the collection and use of information in accordance with this Privacy Policy. This PrivacyPolicy has been created with the help of the TermsFeed PrivacyPolicy Generator.
                            </p>
                        </section>

                        {/* BEHAVIOURAL ADVERTISING */}
                        <section>
                            <h2 className="text-2xl md:text-[28px] font-serif text-[#1a1a1a] mb-6 uppercase">
                                BEHAVIOURAL ADVERTISING
                            </h2>
                            <div className="space-y-6">
                                <p className="text-gray-500 text-[14px] md:text-[15px] leading-relaxed">
                                    {greenText}
                                </p>
                                <p className="text-gray-500 text-[14px] md:text-[15px] leading-relaxed">
                                    By using the Service, You agree to the collection and use of information in accordance with this Privacy Policy. This PrivacyPolicy has been created with the help of the TermsFeed PrivacyPolicy Generator.
                                </p>
                                <p className="text-gray-500 text-[14px] md:text-[15px] leading-relaxed">
                                    {greenText}
                                </p>
                                <p className="text-gray-500 text-[14px] md:text-[15px] leading-relaxed">
                                    When you visit the Site, we collect certain information about your device, your interaction with the Site, and information necessary to process your purchases. We may also collect additional information if you for customer support.
                                </p>
                                <p className="text-gray-500 text-[14px] md:text-[15px] leading-relaxed">
                                    {greenText}
                                </p>
                            </div>
                        </section>

                        {/* Selling personal information */}
                        <section>
                            <h2 className="text-2xl md:text-[28px] font-serif text-[#1a1a1a] mb-6">
                                Selling personal information
                            </h2>
                            <div className="space-y-6">
                                <p className="text-gray-500 text-[14px] md:text-[15px] leading-relaxed">
                                    {greenText}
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
                                <p className="text-gray-500 text-[14px] md:text-[15px] leading-relaxed">
                                    The Green to Wear 2.0 standard aims to minimize the environmental impact of textile production. To this end, we have developed Inditex's The List program.
                                </p>
                            </div>
                        </section>

                        {/* Cookies */}
                        <section>
                            <h2 className="text-2xl md:text-[28px] font-serif text-[#1a1a1a] mb-6">
                                Cookies
                            </h2>
                            <p className="text-gray-500 text-[14px] md:text-[15px] leading-relaxed">
                                The Green to Wear 2.0 standard aims to minimize the environmental impact of textile production. To this end, we have developed Inditex's The List program.
                            </p>
                        </section>

                        {/* COOKIES NECESSARY FOR THE FUNCTIONING OF THE STORE */}
                        <section>
                            <h2 className="text-2xl md:text-[28px] font-serif text-[#1a1a1a] mb-6 uppercase">
                                COOKIES NECESSARY FOR THE FUNCTIONING OF THE STORE
                            </h2>
                            <p className="text-gray-500 text-[14px] md:text-[15px] leading-relaxed mb-8">
                                {greenText}
                            </p>

                            <div className="overflow-x-auto border border-gray-100">
                                <table className="w-full text-left text-[14px] border-collapse">
                                    <thead>
                                        <tr className="bg-gray-50">
                                            <th className="px-6 py-4 font-bold text-[#1a1a1a] border-b border-gray-100">Name</th>
                                            <th className="px-6 py-4 font-bold text-[#1a1a1a] border-b border-gray-100">Function</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-gray-100">
                                        {cookieData.map((row, idx) => (
                                            <tr key={idx}>
                                                <td className="px-6 py-4 text-[#1a1a1a] italic">{row.name}</td>
                                                <td className="px-6 py-4 text-gray-500">{row.function}</td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </section>

                        {/* REPORTING AND ANALYTICS */}
                        <section>
                            <h2 className="text-2xl md:text-[28px] font-serif text-[#1a1a1a] mb-6 uppercase">
                                REPORTING AND ANALYTICS
                            </h2>
                            <p className="text-gray-500 text-[14px] md:text-[15px] leading-relaxed mb-8">
                                We have a 30-day return policy, which means you have 30 days after receiving your item to request a return.
                            </p>

                            <div className="overflow-x-auto border border-gray-100">
                                <table className="w-full text-left text-[14px] border-collapse">
                                    <thead>
                                        <tr className="bg-gray-50">
                                            <th className="px-6 py-4 font-bold text-[#1a1a1a] border-b border-gray-100">Name</th>
                                            <th className="px-6 py-4 font-bold text-[#1a1a1a] border-b border-gray-100">Function</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-gray-100">
                                        {cookieData.slice(0, 5).map((row, idx) => (
                                            <tr key={idx}>
                                                <td className="px-6 py-4 text-[#1a1a1a] italic">{row.name}</td>
                                                <td className="px-6 py-4 text-gray-500">{row.function}</td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </section>
                    </div>

                </div>
            </div>
        </div>
    );
};

export default PrivacyPolicy;

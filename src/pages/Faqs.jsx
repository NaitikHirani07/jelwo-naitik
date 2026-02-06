import React, { useState } from 'react';
import PageHeader from '../components/PageHeader';
import { FiPlus, FiMinus } from 'react-icons/fi';

const Faqs = () => {
    const [openIndex, setOpenIndex] = useState("shop-0");

    const faqData = [
        {
            category: "Shopping Information",
            id: "shop",
            questions: [
                "HOW CAN I CONTACT YOU?",
                "DO YOU HAVE RESTOCK NOTIFICATIONS?",
                "HOW DO I CARE FOR MY ITEMS?",
                "HOW DO I KNOW WHAT SIZE I AM?",
                "HOW DO I USE A GIFT CARD?",
                "HOW OFTEN DO YOU RESTOCK ITEMS?",
                "WHERE ARE YOUR PRODUCTS MADE?"
            ]
        },
        {
            category: "Returns and exchanges",
            id: "return",
            questions: [
                "CAN I RETURN OR EXCHANGE SOMETHING IN STORE?",
                "HOW DO I GET A SHIPPING LABEL?",
                "WHAT DO I DO IF I RECEIVE A DEFECTIVE ITEM?"
            ]
        },
        {
            category: "Payment information",
            id: "payment",
            questions: [
                "PELLENTESQUE HABITANT MORBI TRISTIQUE SENECTUS ET NETUS?",
                "HOW MUCH IS SHIPPING AND HOW LONG WILL IT TAKE?",
                "HOW LONG WILL IT TAKE TO GET MY PACKAGE?",
                "BRANDING IS SIMPLY A MORE EFFICIENT WAY TO SELL THINGS?"
            ]
        }
    ];

    const answer = "We do have restock notifications! If a product is coming back in stock, simply click on the size of the product you're wanting to be notified of and a button should appear that says once someone back in stock, it will send you an email to notify you";

    const toggleFAQ = (index) => {
        setOpenIndex(openIndex === index ? null : index);
    };

    return (
        <div className="w-full bg-white">
            <PageHeader title="Faq's" />

            <div className="max-w-[1400px] mx-auto px-5 py-20 md:py-32">
                <div className="flex flex-col lg:flex-row gap-16 lg:gap-24">

                    {/* Left Sidebar */}
                    <div className="w-full lg:w-1/4 lg:sticky lg:top-32 self-start border-l border-gray-100 pl-8 lg:pl-10">
                        <div className="mb-12">
                            <p className="text-[#a58063] text-[12px] font-bold tracking-[0.2em] mb-3 uppercase">
                                MOST COMMON
                            </p>
                            <h2 className="text-4xl md:text-5xl font-serif text-[#1a1a1a]">
                                Questions
                            </h2>
                        </div>

                        <ul className="space-y-6">
                            {["MY ACCOUNT", "COMPANY POLICIES", "PAYMENT OPTIONS", "TERM AND CONDITIONS"].map((item, idx) => (
                                <li key={idx}>
                                    <a href="#" className="text-[#1a1a1a] text-[13px] font-bold tracking-[0.15em] hover:text-[#a58063] transition-colors duration-300 cursor-pointer">
                                        {item}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Right Content */}
                    <div className="w-full lg:w-3/4">
                        {faqData.map((section, sIdx) => (
                            <div key={sIdx} className={sIdx === 0 ? "mb-16" : "mb-16"}>
                                <h3 className="text-2xl md:text-3xl font-serif text-[#1a1a1a] mb-10">
                                    {section.category}
                                </h3>

                                <div className="border-t border-gray-100">
                                    {section.questions.map((q, qIdx) => {
                                        const uniqueId = `${section.id}-${qIdx}`;
                                        const isOpen = openIndex === uniqueId;

                                        return (
                                            <div key={qIdx} className="border-b border-gray-100">
                                                <button
                                                    onClick={() => toggleFAQ(uniqueId)}
                                                    className="w-full py-6 flex items-center justify-between text-left group transition-all duration-300 cursor-pointer"
                                                >
                                                    <span className={`text-[13px] md:text-[14px] font-bold tracking-[0.1em] uppercase transition-colors duration-300 ${isOpen ? 'text-[#a58063]' : 'text-gray-900'}`}>
                                                        {q}
                                                    </span>
                                                    <span className="shrink-0 ml-4 transition-transform duration-300">
                                                        {isOpen ? <FiMinus className="text-gray-400" /> : <FiPlus className="text-gray-400" />}
                                                    </span>
                                                </button>

                                                <div className={`grid transition-all duration-500 ease-in-out ${isOpen ? 'grid-rows-[1fr] opacity-100 pb-8' : 'grid-rows-[0fr] opacity-0'}`}>
                                                    <div className="overflow-hidden">
                                                        <p className="text-gray-500 text-[14px] leading-relaxed max-w-[90%]">
                                                            {answer}
                                                        </p>
                                                    </div>
                                                </div>
                                            </div>
                                        );
                                    })}
                                </div>
                            </div>
                        ))}
                    </div>

                </div>
            </div>
        </div>
    );
};

export default Faqs;

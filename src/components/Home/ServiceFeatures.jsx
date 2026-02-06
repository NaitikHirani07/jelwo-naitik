import React from 'react';
import { LiaShippingFastSolid } from "react-icons/lia";
import { BiSupport, BiCheckShield } from "react-icons/bi";
import { RiExchangeDollarLine } from "react-icons/ri";

const ServiceFeatures = () => {
    const features = [
        {
            id: 1,
            title: "Free shipping",
            subtitle: "Free shipping all order",
            icon: <LiaShippingFastSolid className="w-10 h-10 text-[#a58063]" />,
        },
        {
            id: 2,
            title: "Quality support",
            subtitle: "Contact us anytime",
            icon: <BiSupport className="w-10 h-10 text-[#a58063]" />,
        },
        {
            id: 3,
            title: "Money return",
            subtitle: "30 days for free return",
            icon: <RiExchangeDollarLine className="w-10 h-10 text-[#a58063]" />,
        },
        {
            id: 4,
            title: "Secured payment",
            subtitle: "Payment cards accepted",
            icon: <BiCheckShield className="w-10 h-10 text-[#a58063]" />,
        },
    ];

    return (
        <section className="py-5 bg-white">
            <div className="max-w-[1400px] mx-auto px-4 md:px-8">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border border-gray-300">
                    {features.map((feature, index) => (
                        <div
                            key={feature.id}
                            className={`flex items-center justify-center gap-4 group cursor-pointer py-8 xl:py-10 
                                border-b border-gray-300 last:border-b-0
                                sm:border-b-0 sm:odd:border-r sm:border-gray-300 sm:[&:nth-child(-n+2)]:border-b
                                lg:border-b-0 lg:border-r lg:border-gray-300 lg:last:border-r-0
                            `}
                        >
                            <div className="transition-transform duration-500 group-hover:scale-x-[-1]">
                                {feature.icon}
                            </div>
                            <div className="flex flex-col justify-center">
                                <h3 className="text-sm font-bold text-gray-800 uppercase tracking-wide">
                                    {feature.title}
                                </h3>
                                <p className="text-xs text-gray-500">{feature.subtitle}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default ServiceFeatures;

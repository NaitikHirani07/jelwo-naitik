import React from 'react';
import { Link } from 'react-router-dom';
import PageHeader from '../components/PageHeader';
import { useShop } from '../context/ShopContext';

const Collection = () => {
    const { groupedCategories } = useShop();

    return (
        <div className="collection-page pb-20 bg-white">
            <PageHeader title="Collection" />

            <div className="max-w-[1400px] mx-auto px-4 md:px-10 mt-10">
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6 md:gap-8">
                    {groupedCategories.map((category) => (
                        <Link to={`/collection/${category.id.toLowerCase()}`} key={category.id} className="group cursor-pointer">
                            <div className="relative aspect-square bg-[#f8f8f8] flex items-center justify-center p-6 md:p-10 overflow-hidden">
                                {/* Count Badge */}
                                <div className="absolute top-3 left-3 bg-white text-gray-500 text-[11px] w-5 h-5 flex items-center justify-center border border-gray-100 shadow-sm z-10 font-bold">
                                    {category.count}
                                </div>

                                {/* Product Image */}
                                <img
                                    src={category.image}
                                    alt={category.name}
                                    className="max-w-full max-h-full object-contain transition-transform duration-500 group-hover:scale-105"
                                />
                            </div>

                            {/* Category Label */}
                            <div className="mt-4 text-center">
                                <h3 className="text-[11px] font-semibold tracking-widest text-gray-800 uppercase">
                                    {category.name}
                                </h3>
                            </div>
                        </Link>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Collection;

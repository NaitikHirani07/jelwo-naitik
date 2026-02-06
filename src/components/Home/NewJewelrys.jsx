import React from 'react';
import { Link } from 'react-router-dom';
import { useShop } from '../../context/ShopContext';
import ProductCard from '../ProductCard';

const NewJewelrys = () => {
    const { popularProducts } = useShop();

    // Display only the first 4 products as per design
    const newJewelryItems = popularProducts.slice(0, 4);

    return (
        <section className="py-16 px-4 md:px-8 lg:px-16 bg-white">
            <div className="max-w-[1400px] mx-auto">
                {/* Title Section */}
                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-4xl lg:text-5xl text-gray-800 libre-baskerville-italic font-normal">
                        New jewelrys
                    </h2>
                </div>

                {/* Products Grid - 4 columns */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {newJewelryItems.map((product) => (
                        <ProductCard key={product.id} product={product} />
                    ))}
                </div>

                {/* VIEW COLLECTION Button */}
                <div className="text-center mt-12">
                    <Link
                        to="/collection"
                        className="inline-block bg-[#a58063] text-white text-sm font-semibold tracking-widest uppercase px-10 py-4 rounded-full hover:bg-[#8a6a50] transition-all duration-300"
                    >
                        VIEW COLLECTION
                    </Link>
                </div>
            </div>
        </section>
    );
};

export default NewJewelrys;

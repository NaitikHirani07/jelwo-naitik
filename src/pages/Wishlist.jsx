import React from 'react';
import PageHeader from '../components/PageHeader';
import { useWishlist } from '../hooks/useWishlist';
import ProductCard from '../components/ProductCard';
import { Link } from 'react-router-dom';

const Wishlist = () => {
    const { wishlist } = useWishlist();

    return (
        <div className="wishlist-page pb-20 bg-white">
            <PageHeader title="Wishlist" />

            <div className="max-w-[1400px] mx-auto px-4 md:px-10 mt-10 min-h-[400px]">
                {wishlist.length > 0 ? (
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6 md:gap-8">
                        {wishlist.map((product) => (
                            <ProductCard key={product.id} product={product} />
                        ))}
                    </div>
                ) : (
                    <div className="flex flex-col items-center justify-center py-20 text-center">
                        <h2 className="text-2xl font-bold text-gray-800 mb-4">Your wishlist is empty</h2>
                        <p className="text-gray-500 mb-8">You haven't added any products to your wishlist yet.</p>
                        <Link
                            to="/collection"
                            className="bg-[#a58063] text-white px-8 py-3 rounded-full text-xs font-bold uppercase tracking-widest hover:bg-[#8a6a52] transition-colors"
                        >
                            RETURN TO SHOP
                        </Link>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Wishlist;

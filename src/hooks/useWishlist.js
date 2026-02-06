import { useShop } from '../context/ShopContext';

export const useWishlist = () => {
    const { wishlist, addToWishlist, removeFromWishlist, isInWishlist, toast } = useShop();

    const toggleWishlist = (product) => {
        if (isInWishlist(product.title)) {
            removeFromWishlist(product.title);
        } else {
            addToWishlist(product);
        }
    };

    return {
        wishlist,
        addToWishlist,
        removeFromWishlist,
        isInWishlist,
        toggleWishlist,
        toast
    };
};

export default useWishlist;

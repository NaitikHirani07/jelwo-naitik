import { useShop } from '../context/ShopContext';

export const useCart = () => {
    const {
        cartItems,
        addToCart,
        removeFromCart,
        updateQuantity,
        cartSubtotal,
        isCartOpen,
        setIsCartOpen,
        toggleCart
    } = useShop();

    return {
        cartItems,
        addToCart,
        removeFromCart,
        updateQuantity,
        cartSubtotal,
        isCartOpen,
        setIsCartOpen,
        toggleCart,
        cartCount: cartItems.reduce((acc, item) => acc + item.quantity, 0)
    };
};

export default useCart;

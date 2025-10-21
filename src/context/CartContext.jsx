import { createContext, useState } from 'react';
export const CartContext = createContext();
export function CartProvider({ children }) {
  const [cart, setCart] = useState([]);

  const addItem = (item) => {console.log("Item added to cart:", item);

    setCart(prev => {

      const existingItemIndex = prev.findIndex(
        cartItem => cartItem.title === item.title
      );
      
      if (existingItemIndex >= 0) {

        const updatedCart = [...prev];
        updatedCart[existingItemIndex] = {
          ...updatedCart[existingItemIndex],
          quantity: (updatedCart[existingItemIndex].quantity || 1) + 1
        };
        return updatedCart;
      } else {

        return [...prev, { ...item, quantity: 1 }];
      }
    });
  };

  const removeItem = (index) => {
    setCart(prev => prev.filter((_, i) => i !== index));
  };

  const clearCart = () => setCart([]);

  return (
    <CartContext.Provider value={{ cart, addItem, removeItem, clearCart }}>
      {children}
    </CartContext.Provider>
  );
}

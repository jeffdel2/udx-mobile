import React, { createContext, useContext, useState } from 'react';

interface Ticket {
  id: string;
  name: string;
  price: number;
  description: string;
}

interface CartContextType {
  cart: Ticket[];
  addToCart: (ticket: Ticket) => void;
  removeFromCart: (index: number) => void;
  clearCart: () => void;
  getTotal: () => number;
  getCartCount: () => number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const useCart = () => {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [cart, setCart] = useState<Ticket[]>([]);

  const addToCart = (ticket: Ticket) => {
    setCart(prevCart => [...prevCart, ticket]);
  };

  const removeFromCart = (index: number) => {
    setCart(prevCart => prevCart.filter((_, i) => i !== index));
  };

  const clearCart = () => {
    setCart([]);
  };

  const getTotal = () => {
    return cart.reduce((sum, ticket) => sum + ticket.price, 0);
  };

  const getCartCount = () => {
    return cart.length;
  };

  const value: CartContextType = {
    cart,
    addToCart,
    removeFromCart,
    clearCart,
    getTotal,
    getCartCount,
  };

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  );
}; 
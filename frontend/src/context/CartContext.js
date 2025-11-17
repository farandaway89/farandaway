import React, { createContext, useContext, useState, useEffect } from 'react';

const CartContext = createContext();

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([]);
  const [orderStep, setOrderStep] = useState(1); // 1: Menu, 2: Cart, 3: Complete

  // Calculate total amount
  const getTotalAmount = () => {
    return cart.reduce((total, item) => total + item.price * item.quantity, 0);
  };

  // Calculate total items
  const getTotalItems = () => {
    return cart.reduce((total, item) => total + item.quantity, 0);
  };

  // Add item to cart
  const addToCart = (item) => {
    setCart(prevCart => {
      const existingItem = prevCart.find(
        cartItem => cartItem.id === item.id && cartItem.selectedSize === item.selectedSize
      );

      if (existingItem) {
        return prevCart.map(cartItem =>
          cartItem.id === item.id && cartItem.selectedSize === item.selectedSize
            ? { ...cartItem, quantity: cartItem.quantity + 1 }
            : cartItem
        );
      }

      return [...prevCart, { ...item, quantity: 1 }];
    });
  };

  // Remove item from cart
  const removeFromCart = (itemId, selectedSize) => {
    setCart(prevCart =>
      prevCart.filter(item => !(item.id === itemId && item.selectedSize === selectedSize))
    );
  };

  // Update item quantity
  const updateQuantity = (itemId, selectedSize, quantity) => {
    if (quantity <= 0) {
      removeFromCart(itemId, selectedSize);
      return;
    }

    setCart(prevCart =>
      prevCart.map(item =>
        item.id === itemId && item.selectedSize === selectedSize
          ? { ...item, quantity }
          : item
      )
    );
  };

  // Clear cart
  const clearCart = () => {
    setCart([]);
  };

  // Reset order
  const resetOrder = () => {
    setCart([]);
    setOrderStep(1);
  };

  const value = {
    cart,
    orderStep,
    setOrderStep,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    resetOrder,
    getTotalAmount,
    getTotalItems
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};

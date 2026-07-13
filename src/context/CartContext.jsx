import { createContext, useContext, useState, useCallback, useEffect } from 'react';

const CartContext = createContext(null);

const CART_KEY = 'frameAuraCart';

function readCart() {
  try {
    const cart = localStorage.getItem(CART_KEY);
    return cart ? JSON.parse(cart) : [];
  } catch {
    return [];
  }
}

export function CartProvider({ children }) {
  const [cart, setCart] = useState(() => readCart());

  // Keep state in sync if cart is changed from another tab/window
  useEffect(() => {
    const onStorage = (e) => {
      if (e.key === CART_KEY) setCart(readCart());
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  const saveCart = useCallback((nextCart) => {
    localStorage.setItem(CART_KEY, JSON.stringify(nextCart));
    setCart(nextCart);
  }, []);

  const addToCart = useCallback((product, quantity) => {
    const qty = parseInt(quantity, 10) || 1;
    const current = readCart();
    const existingItem = current.find((item) => item.id === product.id);

    let next;
    if (existingItem) {
      next = current.map((item) =>
        item.id === product.id ? { ...item, quantity: item.quantity + qty } : item
      );
    } else {
      next = [
        ...current,
        {
          id: product.id,
          name: product.name,
          price: product.price,
          image: product.image,
          quantity: qty,
        },
      ];
    }
    saveCart(next);
  }, [saveCart]);

  const removeItemByIndex = useCallback((index) => {
    const current = readCart();
    const next = current.filter((_, i) => i !== index);
    saveCart(next);
  }, [saveCart]);

  const replaceCart = useCallback((items) => {
    saveCart(items);
  }, [saveCart]);

  const clearCart = useCallback(() => {
    localStorage.removeItem(CART_KEY);
    setCart([]);
  }, []);

  const cartCount = cart.reduce((total, item) => total + (parseInt(item.quantity, 10) || 0), 0);

  const value = {
    cart,
    cartCount,
    addToCart,
    removeItemByIndex,
    replaceCart,
    clearCart,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within a CartProvider');
  return ctx;
}

import React, { createContext, useContext, useState } from 'react';
import { YARD_LOCATIONS } from '../data/siteData';

const OrderContext = createContext(null);

export function OrderProvider({ children }) {
  const [items, setItems] = useState([]);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [selectedYard, setSelectedYard] = useState(YARD_LOCATIONS[0].name);
  const [pricingTier, setPricingTier] = useState('retail'); // 'retail' | 'wholesale'

  const addItem = (product, yards = 1) => {
    const qty = Math.max(1, Number(yards) || 1);
    setItems((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, yards: item.yards + qty } : item
        );
      }
      return [...prev, { ...product, yards: qty }];
    });
    setIsDrawerOpen(true);
  };

  const updateYards = (id, yards) => {
    const qty = Number(yards);
    if (qty <= 0) {
      removeItem(id);
      return;
    }
    setItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, yards: qty } : item))
    );
  };

  const removeItem = (id) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
  };

  const clearOrder = () => setItems([]);

  const totalYards = items.reduce((sum, item) => sum + item.yards, 0);
  const estimatedSubtotal = items.reduce((sum, item) => {
    const unitPrice =
      pricingTier === 'wholesale' ? item.wholesalePrice : item.retailPrice;
    return sum + unitPrice * item.yards;
  }, 0);

  return (
    <OrderContext.Provider
      value={{
        items,
        isDrawerOpen,
        setIsDrawerOpen,
        selectedYard,
        setSelectedYard,
        pricingTier,
        setPricingTier,
        addItem,
        updateYards,
        removeItem,
        clearOrder,
        totalYards,
        estimatedSubtotal,
      }}
    >
      {children}
    </OrderContext.Provider>
  );
}

export function useOrder() {
  const ctx = useContext(OrderContext);
  if (!ctx) throw new Error('useOrder must be used inside OrderProvider');
  return ctx;
}

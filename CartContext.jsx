import React, { createContext, useContext, useReducer } from 'react';

export const COUPONS = {
  SAVE10: { code: 'SAVE10', discountPercent: 10, label: '10% Off Subtotal' },
  SAVE20: { code: 'SAVE20', discountPercent: 20, label: '20% Off Subtotal' },
  STUDENT15: { code: 'STUDENT15', discountPercent: 15, label: '15% Student Discount' },
};

const initialState = {
  items: [
    {
      id: 'prod-1',
      name: 'Mechanical Tactile Keyboard',
      category: 'Peripherals',
      price: 3499,
      quantity: 1,
    },
  ],
  appliedCoupon: null,
  couponError: '',
};

function cartReducer(state, action) {
  switch (action.type) {
    case 'ADD_TO_CART': {
      const existing = state.items.find((item) => item.id === action.payload.id);
      if (existing) {
        return {
          ...state,
          items: state.items.map((item) =>
            item.id === action.payload.id
              ? { ...item, quantity: item.quantity + 1 }
              : item
          ),
        };
      }
      return {
        ...state,
        items: [...state.items, { ...action.payload, quantity: 1 }],
      };
    }

    case 'REMOVE_ITEM': {
      return {
        ...state,
        items: state.items.filter((item) => item.id !== action.payload),
      };
    }

    case 'UPDATE_QUANTITY': {
      const { id, delta } = action.payload;
      return {
        ...state,
        items: state.items
          .map((item) =>
            item.id === id ? { ...item, quantity: item.quantity + delta } : item
          )
          .filter((item) => item.quantity > 0),
      };
    }

    case 'APPLY_COUPON': {
      const code = action.payload.trim().toUpperCase();
      if (!code) {
        return { ...state, couponError: 'Please enter a coupon code.' };
      }
      const match = COUPONS[code];
      if (!match) {
        return {
          ...state,
          couponError: `Invalid coupon "${code}". Try SAVE10, SAVE20, or STUDENT15.`,
        };
      }
      return {
        ...state,
        appliedCoupon: match,
        couponError: '',
      };
    }

    case 'REMOVE_COUPON': {
      return { ...state, appliedCoupon: null, couponError: '' };
    }

    case 'CLEAR_CART': {
      return { ...state, items: [], appliedCoupon: null, couponError: '' };
    }

    default:
      return state;
  }
}

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const [state, dispatch] = useReducer(cartReducer, initialState);

  const subtotal = state.items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  const discountRate = state.appliedCoupon ? state.appliedCoupon.discountPercent : 0;
  const discountAmount = Math.round((subtotal * discountRate) / 100);
  const taxableAmount = Math.max(0, subtotal - discountAmount);
  const gstAmount = Math.round(taxableAmount * 0.18);
  const grandTotal = taxableAmount + gstAmount;
  const totalCount = state.items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <CartContext.Provider
      value={{
        items: state.items,
        appliedCoupon: state.appliedCoupon,
        couponError: state.couponError,
        subtotal,
        discountAmount,
        taxableAmount,
        gstAmount,
        grandTotal,
        totalCount,
        dispatch,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error('useCart must be used within CartProvider');
  }
  return ctx;
}

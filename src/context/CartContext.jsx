import { createContext, useCallback, useContext, useEffect, useMemo, useReducer, useRef, useState } from 'react';
import { products } from '../data/products';

const CartContext = createContext(null);
const STORAGE_KEY = 'lili-lou-cart-v1';
const productById = Object.fromEntries(products.map((p) => [p.id, p]));

const lineKey = (productId, size) => `${productId}__${size}`;

function reducer(state, action) {
  switch (action.type) {
    case 'add': {
      const key = lineKey(action.productId, action.size);
      const existing = state.find((l) => l.key === key);
      if (existing) {
        return state.map((l) => (l.key === key ? { ...l, qty: l.qty + action.qty } : l));
      }
      return [...state, { key, productId: action.productId, size: action.size, qty: action.qty }];
    }
    case 'setQty':
      return state
        .map((l) => (l.key === action.key ? { ...l, qty: action.qty } : l))
        .filter((l) => l.qty > 0);
    case 'remove':
      return state.filter((l) => l.key !== action.key);
    case 'clear':
      return [];
    default:
      return state;
  }
}

function loadInitial() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed.filter((l) => productById[l.productId] && l.qty > 0) : [];
  } catch {
    return [];
  }
}

export function CartProvider({ children }) {
  const [lines, dispatch] = useReducer(reducer, undefined, loadInitial);
  const [isOpen, setIsOpen] = useState(false);
  const [toast, setToast] = useState(null);
  const toastTimer = useRef(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(lines));
    } catch {
      /* storage unavailable — cart still works in memory */
    }
  }, [lines]);

  useEffect(() => () => clearTimeout(toastTimer.current), []);

  const addItem = useCallback((product, size, qty = 1) => {
    dispatch({ type: 'add', productId: product.id, size, qty });
    clearTimeout(toastTimer.current);
    setToast({ id: Date.now(), product, size });
    toastTimer.current = setTimeout(() => setToast(null), 2600);
  }, []);

  const value = useMemo(() => {
    const items = lines.map((l) => ({ ...l, product: productById[l.productId] }));
    const count = items.reduce((sum, l) => sum + l.qty, 0);
    const subtotal = items.reduce((sum, l) => sum + l.qty * l.product.price, 0);
    return {
      items,
      count,
      subtotal,
      isOpen,
      toast,
      addItem,
      setQty: (key, qty) => dispatch({ type: 'setQty', key, qty }),
      removeItem: (key) => dispatch({ type: 'remove', key }),
      clearCart: () => dispatch({ type: 'clear' }),
      openCart: () => {
        setToast(null);
        setIsOpen(true);
      },
      closeCart: () => setIsOpen(false),
      dismissToast: () => setToast(null),
    };
  }, [lines, isOpen, toast, addItem]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used inside <CartProvider>');
  return ctx;
}

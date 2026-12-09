import React, { useState } from 'react';
import {
  CheckCircle2,
  Headphones,
  Keyboard,
  Laptop,
  Minus,
  Monitor,
  Mouse,
  Plus,
  ShoppingBag,
  ShoppingCart,
  Tag,
  Trash2,
  Usb,
} from 'lucide-react';
import { CartProvider, useCart } from './CartContext.jsx';

const PRODUCTS = [
  {
    id: 'prod-1',
    name: 'Mechanical Tactile Keyboard',
    category: 'Peripherals',
    price: 3499,
    description: 'Compact 75% aluminum chassis with hot-swappable brown switches.',
    icon: Keyboard,
  },
  {
    id: 'prod-2',
    name: 'Precision Wireless Mouse',
    category: 'Peripherals',
    price: 1899,
    description: 'Dual-mode 2.4GHz and Bluetooth optical mouse with silent clicks.',
    icon: Mouse,
  },
  {
    id: 'prod-3',
    name: '27-inch QHD IPS Monitor',
    category: 'Displays',
    price: 19499,
    description: 'Factory-calibrated 99% sRGB display with USB-C power delivery.',
    icon: Monitor,
  },
  {
    id: 'prod-4',
    name: 'Studio Noise-Isolating Headphones',
    category: 'Audio',
    price: 4999,
    description: 'Closed-back reference drivers with memory foam ear cushions.',
    icon: Headphones,
  },
  {
    id: 'prod-5',
    name: '8-in-1 Aluminum USB-C Hub',
    category: 'Accessories',
    price: 2299,
    description: '4K HDMI, Gigabit Ethernet, SD reader, and 100W pass-through.',
    icon: Usb,
  },
  {
    id: 'prod-6',
    name: 'Ergonomic Laptop Stand',
    category: 'Accessories',
    price: 1299,
    description: 'Anodized CNC stand engineered for 13 to 16-inch notebooks.',
    icon: Laptop,
  },
];

function formatINR(value) {
  return `₹${value.toLocaleString('en-IN')}`;
}

function ShoppingCartWorkspace() {
  const {
    items,
    appliedCoupon,
    couponError,
    subtotal,
    discountAmount,
    taxableAmount,
    gstAmount,
    grandTotal,
    totalCount,
    dispatch,
  } = useCart();

  const [selectedCategory, setSelectedCategory] = useState('All');
  const [couponInput, setCouponInput] = useState('');
  const [orderPlaced, setOrderPlaced] = useState(false);

  const categories = ['All', 'Peripherals', 'Displays', 'Audio', 'Accessories'];

  const visibleProducts =
    selectedCategory === 'All'
      ? PRODUCTS
      : PRODUCTS.filter((p) => p.category === selectedCategory);

  const handleCouponSubmit = (e) => {
    e.preventDefault();
    dispatch({ type: 'APPLY_COUPON', payload: couponInput });
  };

  const handleCheckout = () => {
    if (items.length === 0) return;
    setOrderPlaced(true);
    dispatch({ type: 'CLEAR_CART' });
    setCouponInput('');
  };

  return (
    <div className="rounded-xl border border-slate-200 bg-white">
      <div className="flex flex-col gap-4 border-b border-slate-200 px-6 py-5 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
            <ShoppingBag className="h-4 w-4 text-blue-600" />
            <span>Context API + useReducer · Coupon &amp; 18% GST Engine</span>
          </div>
          <h2 className="mt-1 text-xl font-bold tracking-tight text-slate-900">
            Online Shopping Cart
          </h2>
        </div>

        <div className="flex items-center gap-4 text-sm font-semibold text-slate-800 tabular-nums">
          <span className="flex items-center gap-2">
            <ShoppingCart className="h-4 w-4 text-blue-600" />
            {totalCount} {totalCount === 1 ? 'item' : 'items'}
          </span>
          <span className="text-slate-300">|</span>
          <span className="font-mono text-slate-900">{formatINR(grandTotal)}</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12">
        <div className="border-b border-slate-200 p-6 lg:col-span-7 lg:border-b-0 lg:border-r">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <h3 className="text-base font-bold text-slate-900">Product Catalog</h3>
            <div className="flex flex-wrap gap-1.5">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
                    selectedCategory === cat
                      ? 'bg-slate-900 text-white'
                      : 'border border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {visibleProducts.map((product) => {
              const Icon = product.icon;
              const inCart = items.find((i) => i.id === product.id);
              return (
                <article
                  key={product.id}
                  className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-4 transition-colors hover:border-slate-300"
                >
                  <div>
                    <div className="mb-3 flex h-24 items-center justify-center rounded-lg border border-slate-100 bg-slate-50">
                      <Icon className="h-9 w-9 text-slate-700" strokeWidth={1.6} />
                    </div>
                    <p className="text-xs text-slate-500">{product.category}</p>
                    <h4 className="mt-0.5 text-sm font-bold text-slate-900">
                      {product.name}
                    </h4>
                    <p className="mt-1 text-xs leading-relaxed text-slate-600">
                      {product.description}
                    </p>
                  </div>

                  <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3">
                    <span className="font-mono text-sm font-bold text-slate-900 tabular-nums">
                      {formatINR(product.price)}
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        setOrderPlaced(false);
                        dispatch({ type: 'ADD_TO_CART', payload: product });
                      }}
                      className="rounded-lg bg-blue-600 px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-blue-700 whitespace-nowrap"
                    >
                      {inCart ? `Add More (${inCart.quantity})` : 'Add to Cart'}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        <aside className="bg-slate-50/70 p-6 lg:col-span-5">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-bold text-slate-900">Your Cart</h3>
            {items.length > 0 && (
              <button
                type="button"
                onClick={() => dispatch({ type: 'CLEAR_CART' })}
                className="text-xs font-medium text-slate-500 hover:text-red-600"
              >
                Clear Cart
              </button>
            )}
          </div>

          {orderPlaced && (
            <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-900">
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
              <div>
                <p className="font-bold">Order Confirmed</p>
                <p className="mt-0.5 text-xs text-emerald-800">
                  Your order has been placed and cart state has been reset.
                </p>
              </div>
            </div>
          )}

          {items.length === 0 ? (
            <div className="mt-6 rounded-xl border border-slate-200 bg-white p-8 text-center">
              <ShoppingCart className="mx-auto h-7 w-7 text-slate-400" />
              <p className="mt-2 text-sm font-semibold text-slate-800">
                Your shopping cart is empty
              </p>
              <p className="mt-1 text-xs text-slate-500">
                Add items from the product catalog to test quantity updates, coupons, and GST calculation.
              </p>
            </div>
          ) : (
            <div className="mt-4 space-y-5">
              <ul className="divide-y divide-slate-200 rounded-xl border border-slate-200 bg-white">
                {items.map((item) => (
                  <li key={item.id} className="flex items-center justify-between gap-3 p-4">
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-semibold text-slate-900">
                        {item.name}
                      </p>
                      <p className="mt-0.5 font-mono text-xs text-slate-500 tabular-nums">
                        {formatINR(item.price)} each
                      </p>
                    </div>

                    <div className="flex items-center gap-2">
                      <div className="flex items-center rounded-lg border border-slate-200 bg-slate-50">
                        <button
                          type="button"
                          onClick={() =>
                            dispatch({
                              type: 'UPDATE_QUANTITY',
                              payload: { id: item.id, delta: -1 },
                            })
                          }
                          className="p-1.5 text-slate-600 hover:text-slate-900"
                          aria-label={`Decrease quantity of ${item.name}`}
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="min-w-[26px] text-center font-mono text-xs font-bold text-slate-900 tabular-nums">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            dispatch({
                              type: 'UPDATE_QUANTITY',
                              payload: { id: item.id, delta: 1 },
                            })
                          }
                          className="p-1.5 text-slate-600 hover:text-slate-900"
                          aria-label={`Increase quantity of ${item.name}`}
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() =>
                          dispatch({ type: 'REMOVE_ITEM', payload: item.id })
                        }
                        className="rounded-md p-1.5 text-slate-400 hover:bg-red-50 hover:text-red-600"
                        aria-label={`Remove ${item.name}`}
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </li>
                ))}
              </ul>

              <div className="rounded-xl border border-slate-200 bg-white p-4">
                <form onSubmit={handleCouponSubmit} className="flex gap-2">
                  <div className="relative flex-1">
                    <Tag className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
                    <input
                      type="text"
                      value={couponInput}
                      onChange={(e) => setCouponInput(e.target.value)}
                      placeholder="Coupon code (SAVE10, SAVE20)"
                      className="w-full rounded-lg border border-slate-300 bg-white py-2 pl-8 pr-3 font-mono text-xs uppercase text-slate-900 focus:outline-2 focus:outline-blue-600"
                    />
                  </div>
                  <button
                    type="submit"
                    className="rounded-lg bg-slate-900 px-3.5 py-2 text-xs font-semibold text-white hover:bg-slate-800 whitespace-nowrap"
                  >
                    Apply
                  </button>
                </form>

                <div className="mt-2 flex flex-wrap gap-2 text-xs text-slate-500">
                  <span>Available codes:</span>
                  {['SAVE10', 'SAVE20', 'STUDENT15'].map((code) => (
                    <button
                      key={code}
                      type="button"
                      onClick={() => {
                        setCouponInput(code);
                        dispatch({ type: 'APPLY_COUPON', payload: code });
                      }}
                      className="font-mono font-semibold text-blue-600 hover:underline"
                    >
                      {code}
                    </button>
                  ))}
                </div>

                {couponError && (
                  <p className="mt-2 text-xs font-medium text-red-600">{couponError}</p>
                )}

                {appliedCoupon && (
                  <div className="mt-3 flex items-center justify-between rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2 text-xs text-emerald-900">
                    <span>
                      Applied <strong className="font-mono">{appliedCoupon.code}</strong> (
                      {appliedCoupon.discountPercent}% off)
                    </span>
                    <button
                      type="button"
                      onClick={() => dispatch({ type: 'REMOVE_COUPON' })}
                      className="font-semibold text-emerald-800 hover:underline"
                    >
                      Remove
                    </button>
                  </div>
                )}
              </div>

              <div className="rounded-xl border border-slate-200 bg-white p-4 space-y-2.5 text-sm">
                <div className="flex justify-between text-slate-600">
                  <span>Subtotal</span>
                  <span className="font-mono tabular-nums">{formatINR(subtotal)}</span>
                </div>
                {discountAmount > 0 && (
                  <div className="flex justify-between text-emerald-700">
                    <span>
                      Coupon Discount ({appliedCoupon.discountPercent}%)
                    </span>
                    <span className="font-mono tabular-nums">
                      -{formatINR(discountAmount)}
                    </span>
                  </div>
                )}
                <div className="flex justify-between text-slate-600">
                  <span>Taxable Value</span>
                  <span className="font-mono tabular-nums">
                    {formatINR(taxableAmount)}
                  </span>
                </div>
                <div className="flex justify-between text-slate-600">
                  <span>GST (18%)</span>
                  <span className="font-mono tabular-nums">{formatINR(gstAmount)}</span>
                </div>
                <div className="flex justify-between border-t border-slate-200 pt-3 text-base font-bold text-slate-900">
                  <span>Grand Total</span>
                  <span className="font-mono tabular-nums">{formatINR(grandTotal)}</span>
                </div>

                <button
                  type="button"
                  onClick={handleCheckout}
                  className="mt-2 w-full rounded-lg bg-blue-600 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-700"
                >
                  Place Order ({formatINR(grandTotal)})
                </button>
              </div>
            </div>
          )}
        </aside>
      </div>
    </div>
  );
}

function Assignment5App() {
  return (
    <CartProvider>
      <ShoppingCartWorkspace />
    </CartProvider>
  );
}

export default Assignment5App;

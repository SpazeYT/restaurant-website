'use client';

import React, { useState } from 'react';

const MENU_ITEMS = [
  { id: 1, name: 'Truffle Burger', price: 18.99, category: 'Mains', description: 'Wagyu beef, black truffle mayo, aged cheddar' },
  { id: 2, name: 'Artisanal Margherita Pizza', price: 16.50, category: 'Mains', description: 'San Marzano tomatoes, fresh mozzarella, basil' },
  { id: 3, name: 'Crispy Calamari', price: 14.00, category: 'Starters', description: 'Lightly fried squid with lemon garlic aioli' },
  { id: 4, name: 'Matcha Opera Cake', price: 9.50, category: 'Desserts', description: 'Japanese green tea sponge with ganache' },
  { id: 5, name: 'Signature Iced Latte', price: 6.00, category: 'Beverages', description: 'Single-origin espresso with oat milk' },
];

export default function OrderPage() {
  const [cart, setCart] = useState<Array<{ id: number; name: string; price: number; quantity: number }>>([]);
  const [checkoutSubmitted, setCheckoutSubmitted] = useState(false);
  const [customerName, setCustomerName] = useState('');
  const [customerAddress, setCustomerAddress] = useState('');

  const addToCart = (item: typeof MENU_ITEMS[0]) => {
    setCart((prevCart) => {
      const existing = prevCart.find((i) => i.id === item.id);
      if (existing) {
        return prevCart.map((i) => (i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i));
      }
      return [...prevCart, { id: item.id, name: item.name, price: item.price, quantity: 1 }];
    });
  };

  const removeFromCart = (id: number) => {
    setCart((prevCart) => prevCart.filter((i) => i.id !== id));
  };

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const handleCheckout = (e: React.FormEvent) => {
    e.preventDefault();
    if (cart.length === 0 || !customerName) return;
    setCheckoutSubmitted(true);
  };

  return (
    <main className="min-h-screen bg-gray-50 dark:bg-gray-900 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="md:col-span-2">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">Online Menu & Ordering</h1>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {MENU_ITEMS.map((item) => (
              <div key={item.id} data-testid={`menu-item-${item.id}`} className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow border border-gray-200 dark:border-gray-700 flex flex-col justify-between">
                <div>
                  <h3 className="font-semibold text-lg text-gray-900 dark:text-white">{item.name}</h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400 mb-2">{item.description}</p>
                  <span className="text-blue-600 font-bold">${item.price.toFixed(2)}</span>
                </div>
                <button
                  onClick={() => addToCart(item)}
                  data-testid={`add-to-cart-${item.id}`}
                  className="mt-4 px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded hover:bg-blue-700 transition-colors"
                >
                  Add to Cart
                </button>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow border border-gray-200 dark:border-gray-700 h-fit">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Your Cart</h2>
          {checkoutSubmitted ? (
            <div data-testid="checkout-success" className="text-center py-6">
              <div className="text-green-600 font-semibold text-lg mb-2">Order Placed Successfully!</div>
              <p className="text-gray-600 dark:text-gray-300 mb-4">Thank you, {customerName}. Your food is being prepared.</p>
              <button
                onClick={() => {
                  setCart([]);
                  setCheckoutSubmitted(false);
                  setCustomerName('');
                  setCustomerAddress('');
                }}
                className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
              >
                New Order
              </button>
            </div>
          ) : cart.length === 0 ? (
            <p className="text-gray-500 dark:text-gray-400">Your cart is empty.</p>
          ) : (
            <div className="space-y-4">
              <ul className="divide-y divide-gray-200 dark:divide-gray-700 max-h-60 overflow-y-auto">
                {cart.map((item) => (
                  <li key={item.id} className="py-2 flex justify-between items-center" data-testid={`cart-item-${item.id}`}>
                    <div>
                      <div className="font-medium text-gray-900 dark:text-white">{item.name}</div>
                      <div className="text-sm text-gray-500">
                        ${item.price.toFixed(2)} x {item.quantity}
                      </div>
                    </div>
                    <button
                      onClick={() => removeFromCart(item.id)}
                      data-testid={`remove-item-${item.id}`}
                      className="text-red-500 hover:text-red-700 text-sm font-medium"
                    >
                      Remove
                    </button>
                  </li>
                ))}
              </ul>
              <div className="border-t border-gray-200 dark:border-gray-700 pt-4 flex justify-between font-bold text-lg text-gray-900 dark:text-white">
                <span>Total:</span>
                <span data-testid="cart-total">${total.toFixed(2)}</span>
              </div>
              <form onSubmit={handleCheckout} className="space-y-3 pt-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Name *</label>
                  <input
                    type="text"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    data-testid="checkout-name"
                    className="mt-1 block w-full rounded border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-700 text-gray-900 dark:text-white px-3 py-1.5 border text-sm"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Delivery Address *</label>
                  <input
                    type="text"
                    value={customerAddress}
                    onChange={(e) => setCustomerAddress(e.target.value)}
                    data-testid="checkout-address"
                    className="mt-1 block w-full rounded border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-700 text-gray-900 dark:text-white px-3 py-1.5 border text-sm"
                    required
                  />
                </div>
                <button
                  type="submit"
                  data-testid="submit-checkout"
                  className="w-full py-2 bg-green-600 text-white rounded font-medium hover:bg-green-700 transition-colors"
                >
                  Checkout (${total.toFixed(2)})
                </button>
              </form>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}

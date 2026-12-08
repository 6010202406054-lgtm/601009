/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { MenuSection } from './components/MenuSection';
import { SeasideInfoSection } from './components/SeasideInfoSection';
import { Footer } from './components/Footer';
import { CartModal } from './components/CartModal';
import { TicketModal } from './components/TicketModal';
import { MenuItem, CartItem, OrderTicket, OrderStatus } from './types';
import { ShoppingBag, Ticket, Sparkles } from 'lucide-react';

const STORAGE_TICKET_KEY = 'kushima_lantern_active_ticket';
const STORAGE_CART_KEY = 'kushima_lantern_cart';

export default function App() {
  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_CART_KEY);
      if (saved) return JSON.parse(saved);
    } catch {
      // ignore
    }
    return [];
  });

  const [activeTicket, setActiveTicket] = useState<OrderTicket | null>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_TICKET_KEY);
      if (saved) return JSON.parse(saved);
    } catch {
      // ignore
    }
    return null;
  });

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isTicketOpen, setIsTicketOpen] = useState(false);

  // Sync cart to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_CART_KEY, JSON.stringify(cart));
    } catch {
      // ignore
    }
  }, [cart]);

  // Sync ticket to localStorage
  useEffect(() => {
    try {
      if (activeTicket) {
        localStorage.setItem(STORAGE_TICKET_KEY, JSON.stringify(activeTicket));
      } else {
        localStorage.removeItem(STORAGE_TICKET_KEY);
      }
    } catch {
      // ignore
    }
  }, [activeTicket]);

  const handleAddToCart = (item: MenuItem, quantity: number) => {
    setCart((prevCart) => {
      const existing = prevCart.find((ci) => ci.item.id === item.id);
      if (existing) {
        return prevCart.map((ci) =>
          ci.item.id === item.id
            ? { ...ci, quantity: Math.min(10, ci.quantity + quantity) }
            : ci
        );
      } else {
        return [...prevCart, { item, quantity: Math.min(10, quantity) }];
      }
    });
  };

  const handleUpdateQuantity = (id: string, qty: number) => {
    if (qty <= 0) {
      handleRemoveItem(id);
      return;
    }
    setCart((prevCart) =>
      prevCart.map((ci) => (ci.item.id === id ? { ...ci, quantity: Math.min(10, qty) } : ci))
    );
  };

  const handleRemoveItem = (id: string) => {
    setCart((prevCart) => prevCart.filter((ci) => ci.item.id !== id));
  };

  const handleClearCart = () => {
    setCart([]);
  };

  const handleOrderComplete = (newTicket: OrderTicket) => {
    setActiveTicket(newTicket);
    setIsCartOpen(false);
    setIsTicketOpen(true);
  };

  const handleUpdateTicketStatus = (status: OrderStatus) => {
    if (!activeTicket) return;
    setActiveTicket({ ...activeTicket, status });
  };

  const handleClearTicket = () => {
    if (window.confirm('整理券を破棄しますか？')) {
      setActiveTicket(null);
      setIsTicketOpen(false);
    }
  };

  const totalCartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const totalCartPrice = cart.reduce((sum, item) => sum + item.item.price * item.quantity, 0);

  const scrollToMenu = () => {
    const el = document.getElementById('menu-section');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#0c1022] text-slate-100 flex flex-col selection:bg-amber-500/30 selection:text-amber-200">
      {/* Top Header */}
      <Header
        activeTicket={activeTicket}
        onOpenTicket={() => setIsTicketOpen(true)}
        cartCount={totalCartCount}
        onOpenCart={() => setIsCartOpen(true)}
      />

      {/* Main Content */}
      <main className="flex-1 pb-24 md:pb-12">
        {/* Hero Section */}
        <Hero onExploreMenu={scrollToMenu} />

        {/* Menu Section */}
        <MenuSection onAddToCart={handleAddToCart} />

        {/* Access, Weather & Wishes Section */}
        <SeasideInfoSection />
      </main>

      {/* Footer */}
      <Footer />

      {/* Cart Modal */}
      <CartModal
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cart={cart}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
        onOrderComplete={handleOrderComplete}
      />

      {/* Ticket Modal */}
      <TicketModal
        isOpen={isTicketOpen}
        onClose={() => setIsTicketOpen(false)}
        ticket={activeTicket}
        onUpdateStatus={handleUpdateTicketStatus}
        onClearTicket={handleClearTicket}
      />

      {/* Mobile Bottom Floating Bar (Strict 15% Mobile Sticky Cap compliance) */}
      <div className="md:hidden fixed bottom-3 left-3 right-3 z-40 flex items-center gap-2 pointer-events-none">
        {activeTicket && (
          <button
            onClick={() => setIsTicketOpen(true)}
            className="pointer-events-auto flex-1 flex items-center justify-center gap-1.5 py-3 px-3 rounded-2xl bg-indigo-600/95 hover:bg-indigo-500 text-white font-bold text-xs shadow-xl backdrop-blur-md border border-indigo-400/30 active:scale-95 transition-all"
          >
            <Ticket className="w-4 h-4" />
            <span>整理券 #{activeTicket.ticketNumber}</span>
            {activeTicket.status === 'ready' && (
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
            )}
          </button>
        )}

        <button
          onClick={() => setIsCartOpen(true)}
          className={`pointer-events-auto flex items-center justify-between py-3 px-4 rounded-2xl shadow-xl backdrop-blur-md border border-amber-400/40 active:scale-95 transition-all ${
            activeTicket ? 'flex-1' : 'w-full'
          } bg-gradient-to-r from-amber-500 via-orange-500 to-amber-500 text-slate-950`}
        >
          <div className="flex items-center gap-2">
            <ShoppingBag className="w-4 h-4 fill-slate-950" />
            <span className="text-xs font-bold">
              {totalCartCount > 0 ? `${totalCartCount}品 注文する` : 'カートを見る'}
            </span>
          </div>
          {totalCartCount > 0 ? (
            <span className="text-xs font-black font-mono tabular-nums">
              ¥{totalCartPrice.toLocaleString()}
            </span>
          ) : (
            <Sparkles className="w-3.5 h-3.5" />
          )}
        </button>
      </div>
    </div>
  );
}

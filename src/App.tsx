import React, { createContext, useContext, useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { HomePage } from './components/pages/HomePage';
import { SellPage } from './components/pages/SellPage';
import { ProductSellPage } from './components/pages/ProductSellPage';
import { DonatePage } from './components/pages/DonatePage';
import { CartPage } from './components/pages/CartPage';
import { CheckoutPage } from './components/pages/CheckoutPage';
import { ThankYouPage } from './components/pages/ThankYouPage';
import { FAQPage } from './components/pages/FAQPage';
import { AboutPage } from './components/pages/AboutPage';
import { ContactPage } from './components/pages/ContactPage';
import { AuthPage } from './components/pages/AuthPage';
import { AdminLoginPage } from './components/pages/AdminLoginPage';
import { AdminDashboardPage } from './components/pages/AdminDashboardPage';
import { Toaster } from './components/ui/sonner';
import { ensureDataInitialized } from './utils/initialize-data';

export interface CartItem {
  id: string;
  category: string;
  title: string;
  description: string;
  images: string[];
  estimatedPrice: number;
  answers: Record<string, any>;
}

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  isLoggedIn: boolean;
  isAdmin?: boolean;
}

export interface Review {
  id: string;
  userName: string;
  rating: number;
  review: string;
  date: string;
  orderType: 'sell' | 'donate';
  items: string[];
  verified: boolean;
}

interface AppContextType {
  cart: CartItem[];
  addToCart: (item: CartItem) => void;
  removeFromCart: (id: string) => void;
  updateCartItem: (id: string, updates: Partial<CartItem>) => void;
  clearCart: () => void;
  user: User | null;
  setUser: (user: User | null) => void;
  reviews: Review[];
  addReview: (review: Omit<Review, 'id' | 'date'>) => void;
}

const AppContext = createContext<AppContextType>({
  cart: [],
  addToCart: () => {},
  removeFromCart: () => {},
  updateCartItem: () => {},
  clearCart: () => {},
  user: null,
  setUser: () => {},
  reviews: [],
  addReview: () => {},
});

export const useAppContext = () => useContext(AppContext);

export default function App() {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [user, setUser] = useState<User | null>(null);
  const [reviews, setReviews] = useState<Review[]>([]);

  // Initialize local data and sample reviews
  useEffect(() => {
    // Initialize local data
    ensureDataInitialized();
    
    // Initialize some sample reviews for better UX
    const sampleReviews: Review[] = [
      {
        id: '1',
        userName: 'Rajesh Kumar',
        rating: 5,
        review: 'Excellent service! Got instant quote for my laptop and pickup was done same day.',
        date: '2024-01-15',
        orderType: 'sell',
        items: ['MacBook Pro 2020'],
        verified: true
      },
      {
        id: '2',
        userName: 'Priya Sharma',
        rating: 5,
        review: 'Very professional team. Fair pricing and hassle-free process.',
        date: '2024-01-10',
        orderType: 'sell',
        items: ['Samsung Galaxy S22'],
        verified: true
      },
      {
        id: '3',
        userName: 'Amit Singh',
        rating: 4,
        review: 'Good experience overall. Could improve pickup timing but great prices.',
        date: '2024-01-08',
        orderType: 'sell',
        items: ['LG Refrigerator', 'Washing Machine'],
        verified: true
      }
    ];
    setReviews(sampleReviews);
  }, []);

  const addToCart = (item: CartItem) => {
    setCart(prev => [...prev, item]);
  };

  const removeFromCart = (id: string) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  const updateCartItem = (id: string, updates: Partial<CartItem>) => {
    setCart(prev => prev.map(item => 
      item.id === id ? { ...item, ...updates } : item
    ));
  };

  const clearCart = () => {
    setCart([]);
  };

  const addReview = (review: Omit<Review, 'id' | 'date'>) => {
    const newReview: Review = {
      ...review,
      id: Date.now().toString(),
      date: new Date().toISOString().split('T')[0],
    };
    setReviews(prev => [newReview, ...prev]);
  };

  return (
    <AppContext.Provider value={{
      cart,
      addToCart,
      removeFromCart,
      updateCartItem,
      clearCart,
      user,
      setUser,
      reviews,
      addReview,
    }}>
      <Router>
        <div className="min-h-screen bg-gray-50 flex flex-col">
          <Header />
          <main className="flex-1">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/sell" element={<SellPage />} />
              <Route path="/sell/:category" element={<ProductSellPage />} />
              <Route path="/donate" element={<DonatePage />} />
              <Route path="/cart" element={<CartPage />} />
              <Route path="/checkout" element={<CheckoutPage />} />
              <Route path="/thank-you" element={<ThankYouPage />} />
              <Route path="/faq" element={<FAQPage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="/auth" element={<AuthPage />} />
              <Route path="/admin/login" element={<AdminLoginPage />} />
              <Route path="/admin/dashboard" element={<AdminDashboardPage />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </main>
          <Footer />
          <Toaster />
        </div>
      </Router>
    </AppContext.Provider>
  );
}
import React, { createContext, useContext, useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, Link } from 'react-router-dom';

// Simple Cart Item interface
export interface CartItem {
  id: string;
  category: string;
  title: string;
  description: string;
  images: string[];
  estimatedPrice: number;
  answers: Record<string, any>;
}

// Simple User interface
export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  isLoggedIn: boolean;
  isAdmin?: boolean;
}

// Context
interface AppContextType {
  cart: CartItem[];
  addToCart: (item: CartItem) => void;
  removeFromCart: (id: string) => void;
  clearCart: () => void;
  user: User | null;
  setUser: (user: User | null) => void;
}

const AppContext = createContext<AppContextType>({
  cart: [],
  addToCart: () => {},
  removeFromCart: () => {},
  clearCart: () => {},
  user: null,
  setUser: () => {},
});

export const useAppContext = () => useContext(AppContext);

// Simple Header Component
function SimpleHeader() {
  const { cart } = useAppContext();
  
  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="flex items-center space-x-2">
            <span className="text-xl font-semibold text-gray-900">EcoRecycle</span>
          </Link>
          
          <nav className="flex items-center space-x-8">
            <Link to="/" className="text-gray-700 hover:text-green-600">Home</Link>
            <Link to="/sell" className="text-gray-700 hover:text-green-600">Sell</Link>
            <Link to="/cart" className="text-gray-700 hover:text-green-600">
              Cart ({cart.length})
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
}

// Simple Page Components
function SimpleSellPage() {
  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <h1 className="text-3xl font-bold text-gray-900 mb-6">Sell Your Electronics</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <Link to="/sell/mobile-tablet" className="block">
          <div className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition-shadow">
            <h3 className="text-lg font-semibold mb-2">Mobile & Tablets</h3>
            <p className="text-gray-600">📱 Smartphones, Tablets</p>
          </div>
        </Link>
        <Link to="/sell/computer-accessories" className="block">
          <div className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition-shadow">
            <h3 className="text-lg font-semibold mb-2">Computers</h3>
            <p className="text-gray-600">💻 Laptops, Desktops</p>
          </div>
        </Link>
      </div>
    </div>
  );
}

function SimpleCartPage() {
  const { cart, removeFromCart } = useAppContext();
  
  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <h1 className="text-3xl font-bold text-gray-900 mb-6">Shopping Cart</h1>
      {cart.length === 0 ? (
        <p className="text-gray-600">Your cart is empty.</p>
      ) : (
        <div className="space-y-4">
          {cart.map(item => (
            <div key={item.id} className="bg-white p-4 rounded-lg shadow">
              <h3 className="font-semibold">{item.title}</h3>
              <p className="text-gray-600">${item.estimatedPrice}</p>
              <button 
                onClick={() => removeFromCart(item.id)}
                className="bg-red-500 text-white px-3 py-1 rounded mt-2 hover:bg-red-600"
              >
                Remove
              </button>
            </div>
          ))}
          <Link to="/checkout">
            <button className="bg-green-600 text-white px-6 py-3 rounded hover:bg-green-700">
              Proceed to Checkout
            </button>
          </Link>
        </div>
      )}
    </div>
  );
}

function SimpleProductPage() {
  const { addToCart } = useAppContext();
  
  const handleAddToCart = () => {
    const item: CartItem = {
      id: Date.now().toString(),
      category: 'mobile-tablet',
      title: 'Test Mobile Phone',
      description: 'A test device',
      images: [],
      estimatedPrice: 100,
      answers: {}
    };
    addToCart(item);
    alert('Added to cart!');
  };
  
  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <h1 className="text-3xl font-bold text-gray-900 mb-6">Sell Your Mobile</h1>
      <div className="bg-white p-6 rounded-lg shadow">
        <p className="mb-4">Quick test for mobile phone selling</p>
        <button 
          onClick={handleAddToCart}
          className="bg-green-600 text-white px-6 py-3 rounded hover:bg-green-700"
        >
          Add to Cart (Test)
        </button>
      </div>
    </div>
  );
}

function SimpleCheckoutPage() {
  const { cart, clearCart } = useAppContext();
  
  const handleCheckout = () => {
    alert('Order placed successfully!');
    clearCart();
  };
  
  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <h1 className="text-3xl font-bold text-gray-900 mb-6">Checkout</h1>
      <div className="bg-white p-6 rounded-lg shadow">
        <h3 className="font-semibold mb-4">Order Summary</h3>
        {cart.map(item => (
          <div key={item.id} className="flex justify-between mb-2">
            <span>{item.title}</span>
            <span>${item.estimatedPrice}</span>
          </div>
        ))}
        <div className="border-t pt-4 mt-4">
          <div className="flex justify-between font-semibold">
            <span>Total:</span>
            <span>${cart.reduce((sum, item) => sum + item.estimatedPrice, 0)}</span>
          </div>
          <button 
            onClick={handleCheckout}
            className="bg-green-600 text-white px-6 py-3 rounded hover:bg-green-700 mt-4 w-full"
          >
            Place Order
          </button>
        </div>
      </div>
    </div>
  );
}

function SimpleHomePage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-green-600 text-white py-16 text-center">
        <h1 className="text-4xl font-bold mb-4">Turn Your Electronics Into Cash</h1>
        <p className="text-lg mb-8">Get the best price for your devices</p>
        <Link to="/sell">
          <button className="bg-white text-green-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100">
            Start Selling Now
          </button>
        </Link>
      </div>
      
      <div className="max-w-7xl mx-auto px-4 py-16">
        <h2 className="text-3xl font-bold text-center mb-12">How It Works</h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="text-center">
            <div className="w-16 h-16 bg-green-600 text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">1</div>
            <h3 className="font-semibold mb-2">Select Device</h3>
            <p className="text-gray-600">Choose your device category</p>
          </div>
          <div className="text-center">
            <div className="w-16 h-16 bg-green-600 text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">2</div>
            <h3 className="font-semibold mb-2">Get Quote</h3>
            <p className="text-gray-600">Instant price estimation</p>
          </div>
          <div className="text-center">
            <div className="w-16 h-16 bg-green-600 text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">3</div>
            <h3 className="font-semibold mb-2">Schedule Pickup</h3>
            <p className="text-gray-600">Free home collection</p>
          </div>
          <div className="text-center">
            <div className="w-16 h-16 bg-green-600 text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">4</div>
            <h3 className="font-semibold mb-2">Get Paid</h3>
            <p className="text-gray-600">Instant payment</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function App() {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [user, setUser] = useState<User | null>(null);

  const addToCart = (item: CartItem) => {
    setCart(prev => [...prev, item]);
  };

  const removeFromCart = (id: string) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  const clearCart = () => {
    setCart([]);
  };

  return (
    <AppContext.Provider value={{
      cart,
      addToCart,
      removeFromCart,
      clearCart,
      user,
      setUser,
    }}>
      <Router>
        <div className="min-h-screen bg-gray-50 flex flex-col">
          <SimpleHeader />
          <main className="flex-1">
            <Routes>
              <Route path="/" element={<SimpleHomePage />} />
              <Route path="/sell" element={<SimpleSellPage />} />
              <Route path="/sell/:category" element={<SimpleProductPage />} />
              <Route path="/cart" element={<SimpleCartPage />} />
              <Route path="/checkout" element={<SimpleCheckoutPage />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </main>
        </div>
      </Router>
    </AppContext.Provider>
  );
}
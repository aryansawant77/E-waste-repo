import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { Trash2, Edit3, ShoppingCart, ArrowLeft } from "lucide-react";
import { Button } from "../ui/button";
import { Card, CardContent } from "../ui/card";
import { useAppContext } from "../../App";
import { ImageWithFallback } from "../figma/ImageWithFallback";
import API from "../../utils/api";

import { toast } from "sonner";

export function CartPage() {
  const { cart, removeFromCart } = useAppContext();
  const navigate = useNavigate();

  const totalPrice = cart.reduce((sum, item) => sum + item.estimatedPrice, 0);

  const handleRemoveItem = (id: string) => {
    removeFromCart(id);
  };

  const handleEditItem = (category: string) => {
    navigate(`/sell/${category}`);
  };

  

  const handleCheckout = async () => {
  if (cart.length === 0) {
    toast.error("Your cart is empty!");
    return;
  }

  try {
    const res = await API.post(
      "/orders",
      {
        items: cart.map((item) => ({
          productId: item.id,       // must exist
          name: item.title,         // must exist
          price: item.estimatedPrice,
          quantity: 1,
        })),
        totalPrice,
        paymentMethod: "upi",
      },
      { withCredentials: true } // if using cookies
    );

    toast.success("Order created successfully!");
    navigate(`/checkout?orderId=${res.data._id}`);
  } catch (error: any) {
    console.error("Order error:", error.response?.data || error.message);
    toast.error(error.response?.data?.message || "Failed to create order");
  }
};



  if (cart.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center space-y-6">
            <ShoppingCart className="h-24 w-24 text-gray-300 mx-auto" />
            <h1 className="text-3xl font-bold text-gray-900">
              Your Cart is Empty
            </h1>
            <p className="text-gray-600 max-w-md mx-auto">
              Start by selecting a product category and adding items to your
              cart.
            </p>
            <Link to="/sell">
              <Button size="lg" className="bg-green-600 hover:bg-green-700">
                Browse Categories
              </Button>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <section className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Link to="/sell">
                <Button variant="ghost" size="sm">
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  Continue Shopping
                </Button>
              </Link>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">
                  Shopping Cart
                </h1>
                <p className="text-gray-600">
                  {cart.length} {cart.length === 1 ? "item" : "items"} in your
                  cart
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            {cart.map((item) => (
              <Card key={item.id} className="overflow-hidden">
                <CardContent className="p-6">
                  <div className="flex flex-col md:flex-row gap-6">
                    {/* Product Image */}
                    <div className="flex-shrink-0">
                      {item.images.length > 0 ? (
                        <ImageWithFallback
                          src={item.images[0]}
                          alt={item.title}
                          className="w-32 h-32 object-cover rounded-lg"
                        />
                      ) : (
                        <div className="w-32 h-32 bg-gray-200 rounded-lg flex items-center justify-center">
                          <span className="text-4xl">
                            {item.category === "mobile-tablet"
                              ? "📱"
                              : item.category === "computer-accessories"
                              ? "💻"
                              : item.category === "tv"
                              ? "📺"
                              : item.category === "air-conditioner"
                              ? "❄️"
                              : item.category === "refrigerator"
                              ? "🧊"
                              : "📦"}
                          </span>
                        </div>
                      )}
                    </div>

                    {/* Product Details */}
                    <div className="flex-1 space-y-3">
                      <div>
                        <h3 className="text-lg font-semibold text-gray-900">
                          {item.title}
                        </h3>
                        <p className="text-gray-600 text-sm mt-1">
                          {item.description}
                        </p>
                      </div>

                      {/* Product Specifications */}
                      <div className="space-y-2">
                        <h4 className="text-sm font-medium text-gray-700">
                          Specifications:
                        </h4>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-sm">
                          {Object.entries(item.answers).map(([key, value]) => (
                            <div key={key} className="flex justify-between">
                              <span className="text-gray-500 capitalize">
                                {key.replace("-", " ")}:
                              </span>
                              <span className="text-gray-700 capitalize">
                                {String(value).replace("-", " ")}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Actions */}
                      <div className="flex items-center justify-between pt-4 border-t">
                        <div className="text-2xl font-bold text-green-600">
                          ${item.estimatedPrice}
                        </div>
                        <div className="flex items-center space-x-2">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleEditItem(item.category)}
                          >
                            <Edit3 className="h-4 w-4 mr-1" />
                            Edit
                          </Button>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleRemoveItem(item.id)}
                            className="text-red-600 hover:text-red-700 hover:border-red-300"
                          >
                            <Trash2 className="h-4 w-4 mr-1" />
                            Remove
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Order Summary */}
          <div className="space-y-6">
            <Card>
              <CardContent className="p-6 space-y-4">
                <h3 className="text-lg font-semibold text-gray-900">
                  Order Summary
                </h3>

                <div className="space-y-3">
                  {cart.map((item) => (
                    <div key={item.id} className="flex justify-between text-sm">
                      <span className="text-gray-600 truncate mr-2">
                        {item.title}
                      </span>
                      <span className="text-gray-900">
                        ${item.estimatedPrice}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="border-t pt-3">
                  <div className="flex justify-between items-center">
                    <span className="text-lg font-semibold text-gray-900">
                      Total:
                    </span>
                    <span className="text-2xl font-bold text-green-600">
                      ${totalPrice}
                    </span>
                  </div>
                </div>

                <Button
                  onClick={handleCheckout}
                  className="w-full bg-green-600 hover:bg-green-700"
                  size="lg"
                >
                  Proceed to Checkout
                </Button>

                <p className="text-xs text-gray-500 text-center">
                  * Final prices may vary based on actual device condition during
                  pickup
                </p>
              </CardContent>
            </Card>

            {/* Benefits Reminder */}
            <Card>
              <CardContent className="p-4">
                <h4 className="font-medium text-gray-900 mb-3">
                  What happens next?
                </h4>
                <ul className="text-sm text-gray-600 space-y-2">
                  <li className="flex items-start space-x-2">
                    <span className="text-green-600">✓</span>
                    <span>Schedule free pickup</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <span className="text-green-600">✓</span>
                    <span>Device inspection at your location</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <span className="text-green-600">✓</span>
                    <span>Instant payment upon pickup</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <span className="text-green-600">✓</span>
                    <span>Secure data wiping & eco-friendly recycling</span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            {/* Environmental Impact */}
            <Card className="bg-green-50 border-green-200">
              <CardContent className="p-4 text-center">
                <div className="text-2xl mb-2">🌱</div>
                <h4 className="font-medium text-green-800 mb-1">
                  Environmental Impact
                </h4>
                <p className="text-sm text-green-700">
                  By recycling {cart.length}{" "}
                  {cart.length === 1 ? "device" : "devices"}, you're helping save
                  approximately {cart.length * 2}kg of e-waste from landfills!
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}

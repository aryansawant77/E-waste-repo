// src/pages/CheckoutPage.tsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Calendar,
  Banknote,
  CreditCard,
  Smartphone,
  Heart,
} from "lucide-react";
import { Button } from "../ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { RadioGroup, RadioGroupItem } from "../ui/radio-group";
import { Textarea } from "../ui/textarea";
import { useAppContext } from "../../App";
import  API from "../../utils/api";


// Safe toast fallback
let toast: any;
try {
  toast = require("sonner@2.0.3").toast;
} catch {
  toast = {
    error: (msg: string) => alert("Error: " + msg),
    success: (msg: string) => alert("Success: " + msg),
  };
}

interface FormData {
  name: string;
  mobile: string;
  address: string;
  city: string;
  pincode: string;
  pickupDate: string;
  pickupTime: string;
  paymentMethod: string;
  specialInstructions: string;
}

export function CheckoutPage() {
  const { cart, clearCart, user } = useAppContext();
  const navigate = useNavigate();

  const [formData, setFormData] = useState<FormData>({
    name: user?.name || "",
    mobile: user?.phone || "",
    address: "",
    city: "",
    pincode: "",
    pickupDate: "",
    pickupTime: "",
    paymentMethod: "",
    specialInstructions: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const totalPrice = cart.reduce((sum, item) => sum + item.estimatedPrice, 0);

  // Generate available pickup dates (next 7 days, no Sundays)
  const getAvailableDates = () => {
    const dates = [];
    const today = new Date();
    for (let i = 1; i <= 10; i++) {
      const date = new Date(today);
      date.setDate(today.getDate() + i);
      if (date.getDay() !== 0) {
        dates.push({
          value: date.toISOString().split("T")[0],
          label: date.toLocaleDateString("en-US", {
            weekday: "long",
            month: "short",
            day: "numeric",
          }),
        });
      }
      if (dates.length >= 7) break;
    }
    return dates;
  };

  const timeSlots = [
    { value: "09:00-12:00", label: "9:00 AM - 12:00 PM" },
    { value: "12:00-15:00", label: "12:00 PM - 3:00 PM" },
    { value: "15:00-18:00", label: "3:00 PM - 6:00 PM" },
    { value: "18:00-21:00", label: "6:00 PM - 9:00 PM" },
  ];

  const paymentMethods = [
    { value: "cash", label: "Cash on Pickup", icon: Banknote, description: "Pay in cash when we collect your items" },
    { value: "bank", label: "Bank Transfer", icon: CreditCard, description: "Direct transfer to your bank account" },
    { value: "wallet", label: "Digital Wallet", icon: Smartphone, description: "UPI/PayTM/Google Pay transfer" },
    { value: "donate", label: "Donate to Charity", icon: Heart, description: "Donate the amount to environmental NGOs" },
  ];

  const handleInputChange = (field: keyof FormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const validateForm = () => {
    const required = ["name", "mobile", "address", "city", "pincode", "pickupDate", "pickupTime", "paymentMethod"];
    for (const field of required) {
      if (!formData[field as keyof FormData]) {
        toast.error(`Please fill in ${field}`);
        return false;
      }
    }
    if (!/^\d{10}$/.test(formData.mobile)) {
      toast.error("Enter a valid 10-digit mobile number");
      return false;
    }
    if (!/^\d{6}$/.test(formData.pincode)) {
      toast.error("Enter a valid 6-digit pincode");
      return false;
    }
    return true;
  };

const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();
  if (!validateForm()) return;
  setIsSubmitting(true);

  try {
    
    // 1️⃣ Create order (must match backend schema)
    const orderRes = await API.post("/orders", {
      items: cart.map((item) => ({
        productId: item.id || item._id, // ensure productId is passed
        name: item.title,
        price: item.estimatedPrice,
        quantity: 1, // default since cart doesn’t track qty
      })),
      totalPrice,
      paymentMethod: formData.paymentMethod,
      shippingAddress: {
        fullName: formData.fullName,
        address: formData.address,
        city: formData.city,
        state: formData.state,
        postalCode: formData.pincode, // backend expects postalCode
        country: "India", // hardcode or add field in form
      },
    });

    const orderId = orderRes.data._id;

    // 2️⃣ Create appointment

    // 3️⃣ Record payment
    // 3️⃣ Record payment
await API.post("/payments", {
  orderId,               // 👈 must be included
  amount: totalPrice,
  method: formData.paymentMethod,
  status: "success",     // or "paid" if you stick to schema
});


    clearCart();
    toast.success("Order placed successfully!");
    navigate("/thank-you");
  } catch (error: any) {
    console.error("Checkout error:", error.response?.data || error.message);
    toast.error(error.response?.data?.message || "Checkout failed. Try again.");
  } finally {
    setIsSubmitting(false);
  }
};


  if (cart.length === 0) {
    navigate("/cart");
    return null;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* 🔹 Header */}
      <section className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <h1 className="text-2xl font-bold text-gray-900">Checkout</h1>
          <p className="text-gray-600">Complete your order and schedule pickup</p>
        </div>
      </section>

      {/* 🔹 Main Checkout Form */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <form onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Left side form */}
            <div className="lg:col-span-2 space-y-6">
              {/* Contact Info */}
              <Card>
                <CardHeader><CardTitle>Contact Information</CardTitle></CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="name">Full Name *</Label>
                      <Input id="name" value={formData.name} onChange={(e) => handleInputChange("name", e.target.value)} />
                    </div>
                    <div>
                      <Label htmlFor="mobile">Mobile *</Label>
                      <Input id="mobile" value={formData.mobile} onChange={(e) => handleInputChange("mobile", e.target.value)} />
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Address */}
              <Card>
                <CardHeader><CardTitle>Pickup Address</CardTitle></CardHeader>
                <CardContent className="space-y-4">
                  <Textarea id="address" value={formData.address} onChange={(e) => handleInputChange("address", e.target.value)} placeholder="House/Flat No., Street, Area" rows={3} />
                  <div className="grid grid-cols-2 gap-4">
                    <Input id="city" value={formData.city} onChange={(e) => handleInputChange("city", e.target.value)} placeholder="City" />
                    <Input id="pincode" value={formData.pincode} onChange={(e) => handleInputChange("pincode", e.target.value)} placeholder="Pincode" />
                  </div>
                </CardContent>
              </Card>

              {/* Schedule */}
              <Card>
                <CardHeader><CardTitle className="flex items-center"><Calendar className="h-5 w-5 mr-2" />Pickup Schedule</CardTitle></CardHeader>
                <CardContent className="space-y-4">
                  <Select value={formData.pickupDate} onValueChange={(v) => handleInputChange("pickupDate", v)}>
                    <SelectTrigger><SelectValue placeholder="Select pickup date" /></SelectTrigger>
                    <SelectContent>
                      {getAvailableDates().map((d) => (
                        <SelectItem key={d.value} value={d.value}>{d.label}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <Select value={formData.pickupTime} onValueChange={(v) => handleInputChange("pickupTime", v)}>
                    <SelectTrigger><SelectValue placeholder="Select time slot" /></SelectTrigger>
                    <SelectContent>
                      {timeSlots.map((t) => (
                        <SelectItem key={t.value} value={t.value}>{t.label}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <Textarea id="specialInstructions" value={formData.specialInstructions} onChange={(e) => handleInputChange("specialInstructions", e.target.value)} placeholder="Any special instructions..." />
                </CardContent>
              </Card>

              {/* Payment */}
              <Card>
                <CardHeader><CardTitle>Payment Method</CardTitle></CardHeader>
                <CardContent>
                  <RadioGroup value={formData.paymentMethod} onValueChange={(v) => handleInputChange("paymentMethod", v)}>
                    {paymentMethods.map((m) => {
                      const Icon = m.icon;
                      return (
                        <div key={m.value} className={`border rounded-lg p-4 mb-3 ${formData.paymentMethod === m.value ? "border-green-500 bg-green-50" : "border-gray-200"}`}>
                          <div className="flex items-center space-x-3">
                            <RadioGroupItem value={m.value} id={m.value} />
                            <Icon className="h-5 w-5 text-gray-600" />
                            <Label htmlFor={m.value}>{m.label}</Label>
                          </div>
                          <p className="text-sm text-gray-500">{m.description}</p>
                        </div>
                      );
                    })}
                  </RadioGroup>
                </CardContent>
              </Card>
            </div>

            {/* Right side summary */}
            <div className="space-y-6">
              {/* Order Summary */}
              <Card>
                <CardHeader><CardTitle>Order Summary</CardTitle></CardHeader>
                <CardContent className="space-y-4">
                  {cart.map((item) => (
                    <div key={item.id} className="flex justify-between text-sm">
                      <span>{item.title}</span>
                      <span>₹{item.estimatedPrice}</span>
                    </div>
                  ))}
                  <div className="border-t pt-3 flex justify-between">
                    <span className="text-lg font-semibold">Total:</span>
                    <span className="text-2xl font-bold text-green-600">₹{totalPrice}</span>
                  </div>
                  <Button type="submit" className="w-full bg-green-600" disabled={isSubmitting}>
                    {isSubmitting ? "Processing..." : "Confirm Order"}
                  </Button>
                </CardContent>
              </Card>

              {/* Security */}
              <Card className="bg-blue-50 border-blue-200">
                <CardContent className="p-4">
                  <h4 className="font-medium text-blue-800 mb-2">🔒 Data Security</h4>
                  <p className="text-sm text-blue-700">All personal data on your devices will be securely erased before recycling or reselling.</p>
                </CardContent>
              </Card>

              {/* Process Steps */}
              <Card>
                <CardHeader><CardTitle className="text-base">What happens next?</CardTitle></CardHeader>
                <CardContent className="space-y-3">
                  {["Order Confirmation via SMS & email", "Pickup Team arrival", "Device Inspection", "Instant Payment"].map((s, i) => (
                    <div key={i} className="flex items-start space-x-3">
                      <div className="w-6 h-6 bg-green-600 text-white rounded-full flex items-center justify-center text-sm">{i + 1}</div>
                      <p className="text-sm">{s}</p>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}

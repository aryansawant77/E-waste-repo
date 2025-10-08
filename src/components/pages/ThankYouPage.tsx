import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle, Calendar, MapPin, Phone, Download, Home, ShoppingCart, Leaf, Star } from 'lucide-react';
import { Button } from '../ui/button';
import { Card, CardContent } from '../ui/card';
import { RatingReviewModal } from '../RatingReviewModal';
import { useAppContext } from '../../App';

interface OrderData {
  id: string;
  items: any[];
  total: number;
  customerInfo: {
    name: string;
    mobile: string;
    address: string;
    city: string;
    pincode: string;
    pickupDate: string;
    pickupTime: string;
    paymentMethod: string;
  };
  orderDate: string;
  status: string;
}

export function ThankYouPage() {
  const [orderData, setOrderData] = useState<OrderData | null>(null);
  const [showReviewModal, setShowReviewModal] = useState(false);
  const { addReview, user } = useAppContext();

  useEffect(() => {
    // Retrieve order data from localStorage
    const storedOrder = localStorage.getItem('lastOrder');
    if (storedOrder) {
      setOrderData(JSON.parse(storedOrder));
    }
  }, []);

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const formatTime = (timeSlot: string) => {
    return timeSlot.replace('-', ' - ');
  };

  const getPaymentMethodLabel = (method: string) => {
    const methods = {
      'cash': 'Cash on Pickup',
      'bank': 'Bank Transfer',
      'wallet': 'Digital Wallet',
      'donate': 'Donation to Charity'
    };
    return methods[method as keyof typeof methods] || method;
  };

  const downloadReceipt = () => {
    // Mock download functionality
    const receiptData = {
      orderId: orderData?.id,
      orderDate: orderData?.orderDate,
      items: orderData?.items,
      total: orderData?.total,
      customer: orderData?.customerInfo
    };
    
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(receiptData, null, 2));
    const downloadAnchorNode = document.createElement('a');
    downloadAnchorNode.setAttribute("href", dataStr);
    downloadAnchorNode.setAttribute("download", `ecorecycle-receipt-${orderData?.id}.json`);
    document.body.appendChild(downloadAnchorNode);
    downloadAnchorNode.click();
    downloadAnchorNode.remove();
  };

  const handleReviewSubmit = (rating: number, review: string) => {
    if (orderData && user) {
      addReview({
        userName: user.name,
        rating,
        review,
        orderType: 'sell',
        items: orderData.items.map(item => item.title),
        verified: true
      });
    }
    setShowReviewModal(false);
  };

  if (!orderData) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Order Not Found</h1>
          <p className="text-gray-600 mb-6">We couldn't find your order details.</p>
          <Link to="/">
            <Button>Return to Homepage</Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Success Header */}
      <section className="bg-green-600 text-white py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="space-y-6">
            <div className="w-20 h-20 bg-white bg-opacity-20 rounded-full flex items-center justify-center mx-auto">
              <CheckCircle className="h-12 w-12 text-white" />
            </div>
            <h1 className="text-4xl font-bold">
              Thank You for Contributing to a Greener Planet! 🌱
            </h1>
            <p className="text-xl text-green-100 max-w-2xl mx-auto">
              Your order has been confirmed successfully. Our team will contact you soon 
              to schedule the pickup.
            </p>
            <div className="bg-white bg-opacity-10 rounded-lg p-6 inline-block">
              <p className="text-lg">Order ID: <span className="font-mono font-bold">#{orderData.id}</span></p>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Order Details */}
          <div className="space-y-6">
            {/* Order Summary */}
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold text-gray-900">Order Summary</h3>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={downloadReceipt}
                    className="flex items-center space-x-2"
                  >
                    <Download className="h-4 w-4" />
                    <span>Download Receipt</span>
                  </Button>
                </div>
                
                <div className="space-y-3">
                  {orderData.items.map((item, index) => (
                    <div key={index} className="flex justify-between items-center py-2 border-b last:border-b-0">
                      <div>
                        <p className="font-medium text-gray-900">{item.title}</p>
                        <p className="text-sm text-gray-500">{item.description}</p>
                      </div>
                      <p className="font-semibold text-green-600">${item.estimatedPrice}</p>
                    </div>
                  ))}
                </div>
                
                <div className="border-t pt-4 mt-4">
                  <div className="flex justify-between items-center">
                    <span className="text-lg font-semibold text-gray-900">Total Amount:</span>
                    <span className="text-2xl font-bold text-green-600">${orderData.total}</span>
                  </div>
                  <p className="text-sm text-gray-500 mt-1">
                    Payment Method: {getPaymentMethodLabel(orderData.customerInfo.paymentMethod)}
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Pickup Details */}
            <Card>
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Pickup Details</h3>
                
                <div className="space-y-4">
                  <div className="flex items-start space-x-3">
                    <Calendar className="h-5 w-5 text-green-600 mt-0.5" />
                    <div>
                      <p className="font-medium text-gray-900">Pickup Date & Time</p>
                      <p className="text-gray-600">
                        {formatDate(orderData.customerInfo.pickupDate)} at {formatTime(orderData.customerInfo.pickupTime)}
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-3">
                    <MapPin className="h-5 w-5 text-green-600 mt-0.5" />
                    <div>
                      <p className="font-medium text-gray-900">Pickup Address</p>
                      <p className="text-gray-600">
                        {orderData.customerInfo.address}<br />
                        {orderData.customerInfo.city}, {orderData.customerInfo.pincode}
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-3">
                    <Phone className="h-5 w-5 text-green-600 mt-0.5" />
                    <div>
                      <p className="font-medium text-gray-900">Contact Information</p>
                      <p className="text-gray-600">
                        {orderData.customerInfo.name}<br />
                        +91 {orderData.customerInfo.mobile}
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Right Column */}
          <div className="space-y-6">
            {/* What's Next */}
            <Card>
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">What Happens Next?</h3>
                
                <div className="space-y-4">
                  <div className="flex items-start space-x-4">
                    <div className="w-8 h-8 bg-green-600 text-white rounded-full flex items-center justify-center text-sm font-semibold">
                      1
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">Confirmation Call</p>
                      <p className="text-sm text-gray-600">
                        Our team will call you within 2 hours to confirm the pickup details.
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-4">
                    <div className="w-8 h-8 bg-green-600 text-white rounded-full flex items-center justify-center text-sm font-semibold">
                      2
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">Pickup Team Arrival</p>
                      <p className="text-sm text-gray-600">
                        Our certified team will arrive at your scheduled time with proper equipment.
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-4">
                    <div className="w-8 h-8 bg-green-600 text-white rounded-full flex items-center justify-center text-sm font-semibold">
                      3
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">Device Inspection</p>
                      <p className="text-sm text-gray-600">
                        Quick inspection and final price confirmation based on actual condition.
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-4">
                    <div className="w-8 h-8 bg-green-600 text-white rounded-full flex items-center justify-center text-sm font-semibold">
                      4
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">Instant Payment</p>
                      <p className="text-sm text-gray-600">
                        Get paid immediately via your preferred payment method.
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Environmental Impact */}
            <Card className="bg-green-50 border-green-200">
              <CardContent className="p-6 text-center">
                <Leaf className="h-12 w-12 text-green-600 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-green-800 mb-2">Environmental Impact</h3>
                <p className="text-green-700 mb-4">
                  By recycling {orderData.items.length} {orderData.items.length === 1 ? 'device' : 'devices'}, 
                  you're helping save approximately <strong>{orderData.items.length * 2}kg</strong> of 
                  e-waste from landfills and reducing carbon emissions!
                </p>
                <div className="bg-white bg-opacity-50 rounded-lg p-4">
                  <p className="text-sm text-green-600 font-medium">
                    🌍 You've contributed to a cleaner planet!
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Support Information */}
            <Card>
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Need Help?</h3>
                
                <div className="space-y-3">
                  <p className="text-gray-600">
                    If you have any questions about your order or need to reschedule 
                    the pickup, please contact our support team:
                  </p>
                  
                  <div className="space-y-2">
                    <p className="text-sm">
                      <strong>Phone:</strong> +91 1800-123-4567 (Toll Free)
                    </p>
                    <p className="text-sm">
                      <strong>Email:</strong> support@ecorecycle.com
                    </p>
                    <p className="text-sm">
                      <strong>Hours:</strong> 9:00 AM - 8:00 PM (Mon-Sat)
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Review Request */}
            <Card className="bg-blue-50 border-blue-200">
              <CardContent className="p-6 text-center">
                <Star className="h-12 w-12 text-yellow-500 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-blue-800 mb-2">How was your experience?</h3>
                <p className="text-blue-700 mb-4">
                  Help other users by sharing your experience with EcoRecycle
                </p>
                <Button 
                  onClick={() => setShowReviewModal(true)}
                  className="bg-blue-600 hover:bg-blue-700"
                >
                  <Star className="h-4 w-4 mr-2" />
                  Rate & Review
                </Button>
              </CardContent>
            </Card>

            {/* Action Buttons */}
            <div className="space-y-3">
              <Link to="/" className="block">
                <Button className="w-full bg-green-600 hover:bg-green-700">
                  <Home className="h-4 w-4 mr-2" />
                  Return to Homepage
                </Button>
              </Link>
              
              <Link to="/sell" className="block">
                <Button variant="outline" className="w-full">
                  <ShoppingCart className="h-4 w-4 mr-2" />
                  Sell More Items
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Review Modal */}
      <RatingReviewModal
        isOpen={showReviewModal}
        onClose={() => setShowReviewModal(false)}
        onSubmit={handleReviewSubmit}
        orderDetails={{
          orderId: orderData?.id || '',
          items: orderData?.items.map(item => item.title) || []
        }}
      />
    </div>
  );
}
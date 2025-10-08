import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Heart, Gift, Users, School, CheckCircle } from 'lucide-react';
import { Button } from '../ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Textarea } from '../ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { ImageWithFallback } from '../figma/ImageWithFallback';

const DONATION_CATEGORIES = [
  { id: 'mobile', name: 'Mobile Phones', icon: '📱' },
  { id: 'laptop', name: 'Laptops & Computers', icon: '💻' },
  { id: 'tablet', name: 'Tablets', icon: '📲' },
  { id: 'tv', name: 'TVs & Monitors', icon: '📺' },
  { id: 'audio', name: 'Audio Devices', icon: '🎧' },
  { id: 'gaming', name: 'Gaming Consoles', icon: '🎮' },
  { id: 'appliances', name: 'Home Appliances', icon: '🏠' },
  { id: 'accessories', name: 'Accessories', icon: '🔌' },
];

const NGO_OPTIONS = [
  'Digital Divide Foundation',
  'TechForGood NGO',
  'Educational Technology Alliance',
  'Community Tech Center',
  'Green Electronics Initiative',
  'Other (Please specify)'
];

export function DonatePage() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    category: '',
    deviceName: '',
    brand: '',
    model: '',
    condition: '',
    description: '',
    quantity: '1',
    preferredNGO: '',
    customNGO: '',
    donorName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    pincode: '',
    pickupDate: '',
    specialInstructions: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Mock submission
    setIsSubmitted(true);
    setTimeout(() => {
      navigate('/');
    }, 3000);
  };

  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 flex items-center justify-center p-4">
        <Card className="max-w-md w-full text-center">
          <CardContent className="p-8">
            <div className="mb-6">
              <CheckCircle className="h-16 w-16 text-green-600 mx-auto mb-4" />
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Thank You for Your Donation!</h2>
              <p className="text-gray-600">
                Your generous donation will help bridge the digital divide and support those in need.
              </p>
            </div>
            <div className="bg-green-50 p-4 rounded-lg mb-6">
              <p className="text-green-800 mb-2">
                <strong>What happens next?</strong>
              </p>
              <ul className="text-sm text-green-700 space-y-1">
                <li>• Our team will contact you within 24 hours</li>
                <li>• We'll schedule a convenient pickup time</li>
                <li>• Your device will be refurbished and donated</li>
                <li>• You'll receive an impact report</li>
              </ul>
            </div>
            <p className="text-sm text-gray-500">Redirecting to homepage...</p>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-green-600 to-blue-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Heart className="h-16 w-16 mx-auto mb-6" />
          <h1 className="text-4xl sm:text-5xl lg:text-6xl mb-6">
            Donate Your Electronics
          </h1>
          <p className="text-xl sm:text-2xl mb-8 max-w-3xl mx-auto">
            Give your old electronics a new life. Help bridge the digital divide by donating to NGOs, schools, and communities in need.
          </p>
        </div>
      </div>

      {/* Impact Stats */}
      <div className="bg-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <Gift className="h-12 w-12 text-green-600 mx-auto mb-4" />
              <div className="text-3xl font-bold text-gray-900 mb-2">50,000+</div>
              <div className="text-gray-600">Devices Donated</div>
            </div>
            <div className="text-center">
              <Users className="h-12 w-12 text-blue-600 mx-auto mb-4" />
              <div className="text-3xl font-bold text-gray-900 mb-2">200+</div>
              <div className="text-gray-600">Partner NGOs</div>
            </div>
            <div className="text-center">
              <School className="h-12 w-12 text-purple-600 mx-auto mb-4" />
              <div className="text-3xl font-bold text-gray-900 mb-2">1,500+</div>
              <div className="text-gray-600">Students Helped</div>
            </div>
          </div>
        </div>
      </div>

      {/* Donation Form */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <Card>
          <CardHeader>
            <CardTitle>Donation Form</CardTitle>
            <CardDescription>
              Please provide details about the device you'd like to donate. We'll handle the rest!
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-8">
              {/* Device Information */}
              <div className="space-y-6">
                <h3 className="text-lg font-semibold border-b pb-2">Device Information</h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <Label htmlFor="category">Device Category *</Label>
                    <Select value={formData.category} onValueChange={(value: string) => handleInputChange('category', value)}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select category" />
                      </SelectTrigger>
                      <SelectContent>
                        {DONATION_CATEGORIES.map((category) => (
                          <SelectItem key={category.id} value={category.id}>
                            {category.icon} {category.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label htmlFor="deviceName">Device Name *</Label>
                    <Input
                      id="deviceName"
                      value={formData.deviceName}
                      onChange={(e) => handleInputChange('deviceName', e.target.value)}
                      placeholder="e.g., iPhone 12, MacBook Pro"
                      required
                    />
                  </div>

                  <div>
                    <Label htmlFor="brand">Brand</Label>
                    <Input
                      id="brand"
                      value={formData.brand}
                      onChange={(e) => handleInputChange('brand', e.target.value)}
                      placeholder="e.g., Apple, Samsung, Dell"
                    />
                  </div>

                  <div>
                    <Label htmlFor="model">Model</Label>
                    <Input
                      id="model"
                      value={formData.model}
                      onChange={(e) => handleInputChange('model', e.target.value)}
                      placeholder="e.g., A2172, XPS 13"
                    />
                  </div>

                  <div>
                    <Label htmlFor="condition">Condition *</Label>
                    <Select value={formData.condition} onValueChange={(value: string) => handleInputChange('condition', value)}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select condition" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="excellent">Excellent - Like new</SelectItem>
                        <SelectItem value="good">Good - Minor wear</SelectItem>
                        <SelectItem value="fair">Fair - Some issues but functional</SelectItem>
                        <SelectItem value="poor">Poor - Needs repair</SelectItem>
                        <SelectItem value="broken">Broken - For parts only</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label htmlFor="quantity">Quantity</Label>
                    <Select value={formData.quantity} onValueChange={(value: string) => handleInputChange('quantity', value)}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select quantity" />
                      </SelectTrigger>
                      <SelectContent>
                        {[1, 2, 3, 4, 5, 10, 20, 50].map((num) => (
                          <SelectItem key={num} value={num.toString()}>{num}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div>
                  <Label htmlFor="description">Description</Label>
                  <Textarea
                    id="description"
                    value={formData.description}
                    onChange={(e) => handleInputChange('description', e.target.value)}
                    placeholder="Any additional details about the device condition, accessories included, etc."
                    rows={3}
                  />
                </div>
              </div>

              {/* Donation Preference */}
              <div className="space-y-6">
                <h3 className="text-lg font-semibold border-b pb-2">Donation Preference</h3>
                
                <div>
                  <Label htmlFor="preferredNGO">Preferred NGO/Organization</Label>
                  <Select value={formData.preferredNGO} onValueChange={(value: string) => handleInputChange('preferredNGO', value)}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select an organization or choose 'Other'" />
                    </SelectTrigger>
                    <SelectContent>
                      {NGO_OPTIONS.map((ngo) => (
                        <SelectItem key={ngo} value={ngo}>{ngo}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {formData.preferredNGO === 'Other (Please specify)' && (
                  <div>
                    <Label htmlFor="customNGO">Specify Organization</Label>
                    <Input
                      id="customNGO"
                      value={formData.customNGO}
                      onChange={(e) => handleInputChange('customNGO', e.target.value)}
                      placeholder="Enter organization name"
                    />
                  </div>
                )}
              </div>

              {/* Contact Information */}
              <div className="space-y-6">
                <h3 className="text-lg font-semibold border-b pb-2">Contact Information</h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <Label htmlFor="donorName">Full Name *</Label>
                    <Input
                      id="donorName"
                      value={formData.donorName}
                      onChange={(e) => handleInputChange('donorName', e.target.value)}
                      placeholder="Your full name"
                      required
                    />
                  </div>

                  <div>
                    <Label htmlFor="email">Email *</Label>
                    <Input
                      id="email"
                      type="email"
                      value={formData.email}
                      onChange={(e) => handleInputChange('email', e.target.value)}
                      placeholder="your.email@example.com"
                      required
                    />
                  </div>

                  <div>
                    <Label htmlFor="phone">Phone Number *</Label>
                    <Input
                      id="phone"
                      value={formData.phone}
                      onChange={(e) => handleInputChange('phone', e.target.value)}
                      placeholder="+91 98765 43210"
                      required
                    />
                  </div>

                  <div>
                    <Label htmlFor="pickupDate">Preferred Pickup Date</Label>
                    <Input
                      id="pickupDate"
                      type="date"
                      value={formData.pickupDate}
                      onChange={(e) => handleInputChange('pickupDate', e.target.value)}
                      min={new Date().toISOString().split('T')[0]}
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="address">Pickup Address *</Label>
                  <Textarea
                    id="address"
                    value={formData.address}
                    onChange={(e) => handleInputChange('address', e.target.value)}
                    placeholder="Complete pickup address"
                    rows={2}
                    required
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <Label htmlFor="city">City *</Label>
                    <Input
                      id="city"
                      value={formData.city}
                      onChange={(e) => handleInputChange('city', e.target.value)}
                      placeholder="Your city"
                      required
                    />
                  </div>

                  <div>
                    <Label htmlFor="pincode">Pincode *</Label>
                    <Input
                      id="pincode"
                      value={formData.pincode}
                      onChange={(e) => handleInputChange('pincode', e.target.value)}
                      placeholder="6-digit pincode"
                      required
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="specialInstructions">Special Instructions</Label>
                  <Textarea
                    id="specialInstructions"
                    value={formData.specialInstructions}
                    onChange={(e) => handleInputChange('specialInstructions', e.target.value)}
                    placeholder="Any special pickup instructions, preferred time slots, etc."
                    rows={2}
                  />
                </div>
              </div>

              <div className="bg-blue-50 p-4 rounded-lg">
                <p className="text-blue-800 text-sm">
                  <strong>Note:</strong> All donated devices will be securely wiped of personal data before refurbishment. 
                  You will receive a certificate of donation and an impact report showing how your donation helped others.
                </p>
              </div>

              <Button 
                type="submit" 
                className="w-full bg-green-600 hover:bg-green-700"
                size="lg"
              >
                Submit Donation Request
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
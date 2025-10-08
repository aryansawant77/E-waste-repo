import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Calculator, ShoppingCart, ArrowLeft, AlertCircle, CheckCircle } from 'lucide-react';
import { Button } from '../ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { Progress } from '../ui/progress';
import { useAppContext } from '../../App';
// Safe toast fallback
let toast: any;
try {
  toast = require('sonner@2.0.3').toast;
} catch (error) {
  console.warn('Toast library not available, using fallback');
  toast = {
    error: (message: string) => {
      console.error('Error:', message);
      alert('Error: ' + message);
    },
    success: (message: string) => {
      console.log('Success:', message);
      alert('Success: ' + message);
    },
  };
}
import { QuestionnaireForm } from '../QuestionnaireForm';
import { PriceCalculator } from '../PriceCalculator';
import { ProgressIndicator } from '../ProgressIndicator';
import { allQuestionnaireConfigs } from '../../utils/complete-questionnaires';
import { apiService, calculatePriceLocally, formatPrice, validateAnswers, PriceBreakdown } from '../../utils/api';

interface CategoryDisplayConfig {
  name: string;
  icon: string;
  basePrice: number;
  description: string;
}

export function ProductSellPage() {
  const { category } = useParams<{ category: string }>();
  const navigate = useNavigate();
  const { addToCart } = useAppContext();
  
  const [answers, setAnswers] = useState<Record<string, any>>({});
  const [images, setImages] = useState<string[]>([]);
  const [estimatedPrice, setEstimatedPrice] = useState(0);
  const [priceBreakdown, setPriceBreakdown] = useState<PriceBreakdown | null>(null);
  const [loading, setLoading] = useState(false);
  const [submissionId, setSubmissionId] = useState<string | null>(null);
  const [validationErrors, setValidationErrors] = useState<string[]>([]);

  // Use complete questionnaire configs
  const allConfigs = allQuestionnaireConfigs;
  
  const categoryDisplayConfigs: Record<string, CategoryDisplayConfig> = {
    'air-conditioner': {
      name: 'Air Conditioner',
      icon: '❄️',
      basePrice: 8000,
      description: 'Get instant quote for your AC - Split, Window, or Portable'
    },
    'computer-accessories': {
      name: 'Computer & Accessories',
      icon: '💻',
      basePrice: 15000,
      description: 'Sell your laptop, desktop, or computer accessories'
    },
    'refrigerator': {
      name: 'Refrigerator',
      icon: '🧊',
      basePrice: 12000,
      description: 'Turn your old fridge into cash with our instant valuation'
    },
    'mobile-tablet': {
      name: 'Mobile Phones & Tablets',
      icon: '📱',
      basePrice: 5000,
      description: 'Get the best price for your smartphone or tablet'
    },
    'fan': {
      name: 'Fan',
      icon: '🌀',
      basePrice: 2000,
      description: 'Sell your ceiling, table, or pedestal fan'
    },
    'geyser': {
      name: 'Geyser',
      icon: '♨️',
      basePrice: 4000,
      description: 'Get quote for your water heater or geyser'
    },
    'heater': {
      name: 'Heater',
      icon: '🔥',
      basePrice: 3000,
      description: 'Sell your room heater or heating appliance'
    },
    'kitchen-appliances': {
      name: 'Kitchen Appliances',
      icon: '🍳',
      basePrice: 3500,
      description: 'Microwave, mixer grinder, toaster, and more'
    },
    'tv': {
      name: 'Television',
      icon: '📺',
      basePrice: 10000,
      description: 'LED, LCD, OLED, Smart TV - get instant pricing'
    },
    'washing-machine': {
      name: 'Washing Machine',
      icon: '🫧',
      basePrice: 8000,
      description: 'Front load, top load, or semi-automatic'
    }
  };

  const currentConfig = category ? allConfigs[category] : null;
  const currentDisplayConfig = category ? categoryDisplayConfigs[category] : null;

  useEffect(() => {
    if (!currentConfig || !currentDisplayConfig || !category) return;
    
    // Create a stable key for comparison to prevent infinite loops
    const answersKey = JSON.stringify(answers);
    
    try {
      const result = calculatePriceLocally(category, answers, currentDisplayConfig.basePrice);
      
      // Only update if the price actually changed to prevent unnecessary re-renders
      if (result.finalPrice !== estimatedPrice) {
        setEstimatedPrice(result.finalPrice);
      }
      
      // Only update breakdown if it actually changed
      const newBreakdownKey = JSON.stringify(result.breakdown);
      const currentBreakdownKey = JSON.stringify(priceBreakdown);
      if (newBreakdownKey !== currentBreakdownKey) {
        setPriceBreakdown(result.breakdown);
      }
      
    } catch (error) {
      console.error('Error calculating price:', error);
      // Only set fallback if current price is different
      if (estimatedPrice !== currentDisplayConfig.basePrice) {
        setEstimatedPrice(currentDisplayConfig.basePrice);
        setPriceBreakdown(null);
      }
    }
  }, [JSON.stringify(answers), category]); // Simplified dependencies to prevent infinite loops

  const handleAnswerChange = (questionId: string, value: any) => {
    setAnswers(prev => ({
      ...prev,
      [questionId]: value
    }));
    
    // Clear validation errors when user updates answers
    setValidationErrors([]);
  };

  const handleImagesChange = (newImages: string[]) => {
    setImages(newImages);
  };

  const handleSubmitProduct = async (event?: React.MouseEvent) => {
    if (event) {
      event.preventDefault();
      event.stopPropagation();
    }
    
    if (!currentConfig || !category || !currentDisplayConfig) {
      toast.error('Configuration error. Please try again.');
      return;
    }

    // Validate answers (made more permissive for testing)
    const validation = validateAnswers(currentConfig.questions, answers);
    
    // For testing, allow submission even if not all fields are filled
    if (!validation.isValid && Object.keys(answers).length === 0) {
      setValidationErrors(validation.missingFields);
      const errorMessage = `Please fill in at least one field to test. Missing: ${validation.missingFields.join(', ')}`;
      toast.error(errorMessage);
      
      // Scroll to top to show validation errors
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    setLoading(true);
    
    try {
      // Create cart item with current estimated price
      const cartItem = {
        id: Date.now().toString(),
        category,
        title: currentDisplayConfig.name,
        description: answers.description || `${currentDisplayConfig.name} - ${answers.brand || 'Unknown Brand'}`,
        images,
        estimatedPrice: estimatedPrice || currentDisplayConfig.basePrice,
        answers
      };

      // Add to cart
      addToCart(cartItem);
      
      // Show success message
      toast.success('Product added to cart successfully!');
      
      // Navigate to cart
      navigate('/cart');
      
    } catch (error) {
      console.error('Error in submission process:', error);
      toast.error('Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (!currentConfig || !currentDisplayConfig || !category) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Category Not Found</h1>
          <p className="text-gray-600">The product category you're looking for doesn't exist.</p>
          <Button onClick={() => navigate('/sell')} className="mt-4">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Categories
          </Button>
        </div>
      </div>
    );
  }

  // Calculate completion percentage
  const requiredQuestions = currentConfig.questions.filter(q => q.required);
  const answeredRequired = requiredQuestions.filter(q => answers[q.id] && answers[q.id] !== '');
  const completionPercentage = (answeredRequired.length / requiredQuestions.length) * 100;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <section className="bg-gradient-to-r from-green-600 to-green-700 text-white py-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-6">
            <Button 
              variant="ghost" 
              onClick={() => navigate('/sell')}
              className="text-white hover:bg-white/10"
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Categories
            </Button>
            <Badge variant="secondary" className="bg-white/20 text-white">
              {Math.round(completionPercentage)}% Complete
            </Badge>
          </div>
          
          <div className="text-center">
            <div className="text-6xl mb-4">{currentDisplayConfig.icon}</div>
            <h1 className="text-4xl font-bold mb-3">Sell Your {currentDisplayConfig.name}</h1>
            <p className="text-green-100 text-lg mb-4">{currentDisplayConfig.description}</p>
            
            {/* Progress Bar */}
            <div className="max-w-md mx-auto">
              <Progress value={completionPercentage} className="h-2 bg-white/20" />
              <p className="text-sm text-green-100 mt-2">
                {answeredRequired.length} of {requiredQuestions.length} required fields completed
              </p>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Validation Errors */}
        {validationErrors.length > 0 && (
          <Card className="mb-6 border-red-200 bg-red-50">
            <CardContent className="p-4">
              <div className="flex items-center space-x-2 text-red-700">
                <AlertCircle className="h-5 w-5" />
                <h3 className="font-medium">Please complete the following required fields:</h3>
              </div>
              <ul className="mt-2 text-sm text-red-600">
                {validationErrors.map((field, index) => (
                  <li key={index}>• {field}</li>
                ))}
              </ul>
            </CardContent>
          </Card>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Questions Form */}
          <div className="lg:col-span-2">
            <ProgressIndicator
              currentStep={Math.ceil(completionPercentage / 25)}
              totalSteps={4}
              completionPercentage={completionPercentage}
              answeredQuestions={answeredRequired.length}
              totalQuestions={requiredQuestions.length}
            />
            
            <QuestionnaireForm
              questions={currentConfig.questions}
              answers={answers}
              onAnswerChange={handleAnswerChange}
              onImagesChange={handleImagesChange}
            />
          </div>

          {/* Price Estimation Sidebar */}
          <div className="space-y-6">
            <div className="sticky top-6">
              <PriceCalculator 
                finalPrice={estimatedPrice}
                breakdown={priceBreakdown}
                completionPercentage={completionPercentage}
                isValid={completionPercentage >= 100}
              />
              
              <Card className="mt-4">
                <CardContent className="p-4">
                  <Button 
                    onClick={handleSubmitProduct}
                    className="w-full bg-green-600 hover:bg-green-700 h-12 mb-4 transition-all duration-200"
                    disabled={loading}
                  >
                    {loading ? (
                      <div className="flex items-center space-x-2">
                        <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                        <span>Processing...</span>
                      </div>
                    ) : completionPercentage < 100 ? (
                      <>
                        <ShoppingCart className="h-4 w-4 mr-2" />
                        Complete Form to Add to Cart ({Math.round(completionPercentage)}%)
                      </>
                    ) : (
                      <>
                        <ShoppingCart className="h-4 w-4 mr-2" />
                        Add to Cart - ${estimatedPrice}
                      </>
                    )}
                  </Button>

                  {submissionId && (
                    <Badge variant="outline" className="w-full justify-center mb-4">
                      <CheckCircle className="h-3 w-3 mr-1" />
                      Verified Quote #{submissionId.slice(-6)}
                    </Badge>
                  )}

                  <div className="text-xs text-gray-500 space-y-1">
                    <p className="flex items-center">
                      <CheckCircle className="h-3 w-3 mr-1 text-green-600" />
                      Free home pickup within 24 hours
                    </p>
                    <p className="flex items-center">
                      <CheckCircle className="h-3 w-3 mr-1 text-green-600" />
                      Instant payment after verification
                    </p>
                    <p className="flex items-center">
                      <CheckCircle className="h-3 w-3 mr-1 text-green-600" />
                      100% secure data wiping
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* DEBUG: Test Button */}
            <Card className="border-2 border-dashed border-blue-300 bg-blue-50">
              <CardContent className="p-4">
                <h4 className="font-medium text-blue-900 mb-3">🧪 Debug Test</h4>
                <Button 
                  onClick={() => {
                    const testItem = {
                      id: `test-${Date.now()}`,
                      category: 'test',
                      title: 'Test Item',
                      description: 'Simple test',
                      images: [],
                      estimatedPrice: 50,
                      answers: {}
                    };
                    
                    try {
                      addToCart(testItem);
                      toast.success('Test item added to cart!');
                      navigate('/cart');
                    } catch (err) {
                      console.error('Test error:', err);
                      toast.error('Test failed: ' + err);
                    }
                  }}
                  variant="outline"
                  className="w-full"
                  size="sm"
                >
                  🧪 Quick Test - Add Item to Cart
                </Button>
                <p className="text-xs text-blue-600 mt-2">
                  This bypasses all validation and adds a test item directly to cart
                </p>
              </CardContent>
            </Card>

            {/* Trust Indicators */}
            <Card>
              <CardContent className="p-4">
                <h4 className="font-medium text-gray-900 mb-3">Why choose EcoRecycle?</h4>
                <ul className="text-sm text-gray-600 space-y-2">
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-green-600 mr-2" />
                    Free home pickup
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-green-600 mr-2" />
                    Instant payment
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-green-600 mr-2" />
                    100% data security
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-green-600 mr-2" />
                    Eco-friendly recycling
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-green-600 mr-2" />
                    Best market prices
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
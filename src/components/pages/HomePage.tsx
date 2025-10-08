import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight, Smartphone, Laptop, Tv, Refrigerator, CheckCircle, Shield, DollarSign, Truck, Leaf, Heart } from 'lucide-react';
import { Button } from '../ui/button';
import { Card, CardContent } from '../ui/card';
import { ImageWithFallback } from '../figma/ImageWithFallback';
import { ReviewsSection } from '../ReviewsSection';
import { useAppContext } from '../../App';

export function HomePage() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const { reviews } = useAppContext();

  const heroSlides = [
    {
      image: "https://images.unsplash.com/photo-1645520718652-9342896b0eec?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbGVjdHJvbmljJTIwcmVjeWNsaW5nJTIwZW52aXJvbm1lbnQlMjBncmVlbnxlbnwxfHx8fDE3NTc3Njk2MzR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      title: "Turn Your Old Electronics Into Cash",
      subtitle: "Get the best price for your electronic devices while helping the environment",
      cta: "Start Selling Now"
    },
    {
      image: "https://images.unsplash.com/photo-1680370834492-4e683c0d14c2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2JpbGUlMjBwaG9uZSUyMGxhcHRvcCUyMGVsZWN0cm9uaWNzfGVufDF8fHx8MTc1Nzc2OTYzN3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      title: "Responsible E-Waste Management",
      subtitle: "Join thousands who trust us with their electronic recycling needs",
      cta: "Learn More"
    },
    {
      image: "https://images.unsplash.com/photo-1602048839393-68d2b28dcc9b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoYXBweSUyMHBlb3BsZSUyMGVudmlyb25tZW50JTIwc3VzdGFpbmFibGV8ZW58MXx8fHwxNzU3NzY5NjM5fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      title: "Make a Difference Today",
      subtitle: "Every device recycled contributes to a cleaner, greener planet",
      cta: "Get Started"
    }
  ];

  const steps = [
    {
      number: "1",
      title: "Select Your Device",
      description: "Choose from our wide range of electronic categories"
    },
    {
      number: "2",
      title: "Answer Questions",
      description: "Tell us about your device's condition and specifications"
    },
    {
      number: "3",
      title: "Get Instant Price",
      description: "Receive a fair market price quote immediately"
    },
    {
      number: "4",
      title: "Schedule Pickup",
      description: "Free pickup from your doorstep and get paid instantly"
    }
  ];

  const trendingProducts = [
    {
      icon: Smartphone,
      name: "Mobile Phones",
      description: "iPhone, Android, Working or Non-working",
      startingPrice: 1000,
      category: "mobile-tablet"
    },
    {
      icon: Laptop,
      name: "Laptops",
      description: "MacBook, Windows, All Brands",
      startingPrice: 2500,
      category: "computer-accessories"
    },
    {
      icon: Tv,
      name: "Smart TVs",
      description: "LED, OLED, All Sizes",
      startingPrice: 2000,
      category: "tv"
    },
    {
      icon: Refrigerator,
      name: "Appliances",
      description: "AC, Refrigerator, Washing Machine",
      startingPrice: 3000,
      category: "refrigerator"
    }
  ];

  const benefits = [
    {
      icon: Truck,
      title: "Free Home Pickup",
      description: "We come to your doorstep to collect your devices at no extra cost"
    },
    {
      icon: DollarSign,
      title: "Best Market Price",
      description: "Get competitive pricing based on current market rates"
    },
    {
      icon: Shield,
      title: "100% Data Safety",
      description: "Complete data wiping with certified security protocols"
    },
    {
      icon: Leaf,
      title: "Eco-Friendly Process",
      description: "Environmentally responsible recycling and refurbishing"
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [heroSlides.length]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + heroSlides.length) % heroSlides.length);
  };

  return (
    <div className="space-y-16">
      {/* Hero Banner/Slider */}
      <section className="relative h-[500px] md:h-[600px] overflow-hidden">
        {heroSlides.map((slide, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-opacity duration-1000 ${
              index === currentSlide ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <ImageWithFallback
              src={slide.image}
              alt={slide.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-black bg-opacity-40" />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center text-white space-y-6 max-w-4xl px-4">
                <h1 className="text-4xl md:text-6xl font-bold">{slide.title}</h1>
                <p className="text-lg md:text-xl text-gray-200 max-w-2xl mx-auto">
                  {slide.subtitle}
                </p>
                <Link to="/sell">
                  <Button size="lg" className="bg-green-600 hover:bg-green-700 text-white px-8 py-3">
                    {slide.cta}
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        ))}
        
        {/* Navigation Arrows */}
        <button
          onClick={prevSlide}
          className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white bg-opacity-20 hover:bg-opacity-30 text-white p-2 rounded-full transition-all"
        >
          <ChevronLeft className="h-6 w-6" />
        </button>
        <button
          onClick={nextSlide}
          className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white bg-opacity-20 hover:bg-opacity-30 text-white p-2 rounded-full transition-all"
        >
          <ChevronRight className="h-6 w-6" />
        </button>

        {/* Slide Indicators */}
        <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
          {heroSlides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`w-3 h-3 rounded-full transition-all ${
                index === currentSlide ? 'bg-white' : 'bg-white bg-opacity-50'
              }`}
            />
          ))}
        </div>
      </section>

      {/* 4 Steps Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4 mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
              4 Simple Steps to Sell
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Our streamlined process makes selling your electronics quick and hassle-free
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, index) => (
              <div key={index} className="text-center space-y-4">
                <div className="w-16 h-16 bg-green-600 text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto">
                  {step.number}
                </div>
                <h3 className="text-xl font-semibold text-gray-900">{step.title}</h3>
                <p className="text-gray-600">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trending Products */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4 mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
              Trending Products to Sell
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Get instant quotes for the most popular electronic devices
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {trendingProducts.map((product, index) => {
              const Icon = product.icon;
              return (
                <Card key={index} className="hover:shadow-lg transition-shadow cursor-pointer">
                  <CardContent className="p-6 text-center space-y-4">
                    <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto">
                      <Icon className="h-8 w-8 text-blue-600" />
                    </div>
                    <h3 className="text-lg font-semibold text-gray-900">{product.name}</h3>
                    <p className="text-gray-600 text-sm">{product.description}</p>
                    <p className="text-green-600 font-semibold">
                      Starting from ₹{product.startingPrice}
                    </p>
                    <Link to={`/sell/${product.category}`}>
                      <Button variant="outline" className="w-full">
                        Sell Now
                      </Button>
                    </Link>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4 mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
              Why Choose EcoRecycle?
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              We're committed to providing the best service while protecting the environment
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit, index) => {
              const Icon = benefit.icon;
              return (
                <div key={index} className="text-center space-y-4">
                  <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto">
                    <Icon className="h-8 w-8 text-green-600" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900">{benefit.title}</h3>
                  <p className="text-gray-600">{benefit.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Reviews Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ReviewsSection maxReviews={6} />
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-green-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="space-y-6 text-white">
            <h2 className="text-3xl md:text-4xl font-bold">
              Ready to Make a Difference?
            </h2>
            <p className="text-lg text-green-100 max-w-2xl mx-auto">
              Join thousands of users who have already contributed to a cleaner planet 
              while earning money from their old electronics.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/sell">
                <Button size="lg" variant="outline" className="bg-white text-green-600 hover:bg-gray-100">
                  Start Selling Now
                </Button>
              </Link>
              <Link to="/donate">
                <Button size="lg" variant="ghost" className="text-white border-white hover:bg-green-700">
                  <Heart className="h-5 w-5 mr-2" />
                  Donate Instead
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
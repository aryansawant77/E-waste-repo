import React from 'react';
import { Leaf, Target, Users, Award, ArrowRight, Shield, Recycle, Truck, CheckCircle } from 'lucide-react';
import { Card, CardContent } from '../ui/card';
import { Button } from '../ui/button';
import { Link } from 'react-router-dom';
import { ImageWithFallback } from '../figma/ImageWithFallback';

export function AboutPage() {
  const stats = [
    { label: 'Devices Recycled', value: '50,000+', icon: Recycle },
    { label: 'Happy Customers', value: '25,000+', icon: Users },
    { label: 'Tons of E-Waste Prevented', value: '500+', icon: Leaf },
    { label: 'Cities Served', value: '15+', icon: Truck }
  ];

  const processSteps = [
    {
      step: '01',
      title: 'Collection',
      description: 'Free pickup from your doorstep with proper safety protocols and equipment.',
      icon: Truck
    },
    {
      step: '02',
      title: 'Sorting & Assessment',
      description: 'Professional evaluation and categorization of devices based on condition and repairability.',
      icon: CheckCircle
    },
    {
      step: '03',
      title: 'Data Wiping',
      description: 'Certified data destruction using military-grade wiping protocols for complete security.',
      icon: Shield
    },
    {
      step: '04',
      title: 'Refurbishing',
      description: 'Working devices are professionally refurbished to extend their lifecycle and usability.',
      icon: Target
    },
    {
      step: '05',
      title: 'Reselling',
      description: 'Refurbished devices are sold to verified buyers, making technology more accessible.',
      icon: Users
    },
    {
      step: '06',
      title: 'Responsible Recycling',
      description: 'Non-repairable devices are recycled with proper material recovery and safe disposal.',
      icon: Recycle
    }
  ];

  const values = [
    {
      icon: Leaf,
      title: 'Environmental Responsibility',
      description: 'We are committed to reducing electronic waste and its harmful impact on our planet through responsible recycling practices.'
    },
    {
      icon: Shield,
      title: 'Data Security',
      description: 'Your privacy is our priority. We ensure complete and certified data destruction on all devices we handle.'
    },
    {
      icon: Users,
      title: 'Customer First',
      description: 'We provide transparent pricing, convenient service, and exceptional customer support throughout your journey with us.'
    },
    {
      icon: Award,
      title: 'Quality & Trust',
      description: 'All our processes are certified and audited. We maintain the highest standards in e-waste management and customer service.'
    }
  ];

  const certifications = [
    'Central Pollution Control Board (CPCB) Certified',
    'ISO 14001 Environmental Management',
    'ISO 27001 Information Security',
    'e-Stewards Certified Recycler',
    'NIST 800-88 Data Wiping Compliance',
    'BIS (Bureau of Indian Standards) Certified'
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-green-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h1 className="text-4xl md:text-5xl font-bold">
                Building a Sustainable Future Through E-Waste Recycling
              </h1>
              <p className="text-lg text-green-100 leading-relaxed">
                EcoRecycle is India's leading electronic waste management platform, 
                making it easy for individuals and businesses to responsibly dispose 
                of their electronic devices while earning money and protecting the environment.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/sell">
                  <Button size="lg" variant="outline" className="bg-transparent border-white text-white hover:bg-white hover:text-green-600">
                    Start Recycling Today
                  </Button>
                </Link>
                <Link to="/contact">
                  <Button size="lg" variant="ghost" className="text-white hover:bg-green-700">
                    Contact Us
                  </Button>
                </Link>
              </div>
            </div>
            <div className="relative">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1602048839393-68d2b28dcc9b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoYXBweSUyMHBlb3BsZSUyMGVudmlyb25tZW50JTIwc3VzdGFpbmFibGV8ZW58MXx8fHwxNzU3NzY5NjM5fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Sustainable environment"
                className="rounded-lg shadow-xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <div key={index} className="text-center">
                  <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Icon className="h-8 w-8 text-green-600" />
                  </div>
                  <div className="text-3xl font-bold text-gray-900 mb-2">{stat.value}</div>
                  <div className="text-gray-600">{stat.label}</div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <Card>
              <CardContent className="p-8">
                <div className="flex items-center space-x-3 mb-6">
                  <Target className="h-8 w-8 text-green-600" />
                  <h3 className="text-2xl font-bold text-gray-900">Our Mission</h3>
                </div>
                <p className="text-gray-600 leading-relaxed">
                  To make electronic waste recycling accessible, profitable, and secure for 
                  everyone while contributing to a cleaner, more sustainable planet. We believe 
                  that responsible e-waste management should be convenient and rewarding.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-8">
                <div className="flex items-center space-x-3 mb-6">
                  <Leaf className="h-8 w-8 text-green-600" />
                  <h3 className="text-2xl font-bold text-gray-900">Our Vision</h3>
                </div>
                <p className="text-gray-600 leading-relaxed">
                  To create a world where electronic waste is seen as a valuable resource 
                  rather than trash. We envision a circular economy where every electronic 
                  device is either reused, refurbished, or recycled responsibly.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Process Diagram */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Our 6-Step Process
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              From collection to final recycling, every step is designed to maximize 
              environmental benefit while ensuring complete data security.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {processSteps.map((step, index) => {
              const Icon = step.icon;
              return (
                <div key={index} className="relative">
                  <Card className="h-full hover:shadow-lg transition-shadow">
                    <CardContent className="p-6 text-center">
                      <div className="text-4xl font-bold text-green-600 mb-4">
                        {step.step}
                      </div>
                      <Icon className="h-12 w-12 text-gray-600 mx-auto mb-4" />
                      <h3 className="text-lg font-semibold text-gray-900 mb-3">
                        {step.title}
                      </h3>
                      <p className="text-gray-600 text-sm leading-relaxed">
                        {step.description}
                      </p>
                    </CardContent>
                  </Card>
                  
                  {/* Arrow for desktop */}
                  {index < processSteps.length - 1 && index % 3 !== 2 && (
                    <div className="hidden lg:block absolute top-1/2 -right-4 transform -translate-y-1/2">
                      <ArrowRight className="h-6 w-6 text-green-600" />
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Our Core Values
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              These principles guide everything we do and ensure we deliver 
              the highest quality service to our customers and the environment.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <Card key={index} className="hover:shadow-lg transition-shadow">
                  <CardContent className="p-8">
                    <div className="flex items-start space-x-4">
                      <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                        <Icon className="h-6 w-6 text-green-600" />
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold text-gray-900 mb-3">
                          {value.title}
                        </h3>
                        <p className="text-gray-600 leading-relaxed">
                          {value.description}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Data Safety Assurance */}
      <section className="py-16 bg-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <Shield className="h-16 w-16 text-blue-600 mx-auto mb-6" />
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              100% Data Security Guarantee
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed">
              We understand the importance of your personal data. Our certified data 
              wiping process ensures complete destruction of all information on your 
              devices before any recycling or reselling activities take place.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {certifications.map((cert, index) => (
              <div key={index} className="bg-white rounded-lg p-4 flex items-center space-x-3">
                <CheckCircle className="h-5 w-5 text-green-600 flex-shrink-0" />
                <span className="text-gray-700 text-sm">{cert}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-green-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="space-y-6 text-white">
            <h2 className="text-3xl font-bold">
              Ready to Make a Positive Impact?
            </h2>
            <p className="text-lg text-green-100 max-w-2xl mx-auto">
              Join thousands of environmentally conscious individuals who trust 
              EcoRecycle with their electronic waste management needs.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/sell">
                <Button size="lg" variant="outline" className="bg-transparent border-white text-white hover:bg-white hover:text-green-600">
                  Start Selling Now
                </Button>
              </Link>
              <Link to="/contact">
                <Button size="lg" variant="ghost" className="text-white hover:bg-green-700">
                  Get in Touch
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
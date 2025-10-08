import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Smartphone, 
  Laptop, 
  Tv, 
  Refrigerator, 
  Wind, 
  Coffee, 
  WashingMachine,
  Zap,
  Flame,
  Search
} from 'lucide-react';
import { Card, CardContent } from '../ui/card';
import { Input } from '../ui/input';
import { useState } from 'react';
import { getCategoriesForDisplay } from '../../utils/complete-questionnaires';

export function SellPage() {
  const [searchQuery, setSearchQuery] = useState('');

  // Icon mapping for categories
  const iconMap: Record<string, React.ComponentType<any>> = {
    'air-conditioner': Wind,
    'computer-accessories': Laptop,
    'fan': Wind,
    'geyser': Zap,
    'heater': Flame,
    'kitchen-appliances': Coffee,
    'mobile-tablet': Smartphone,
    'refrigerator': Refrigerator,
    'tv': Tv,
    'washing-machine': WashingMachine
  };

  // Color mapping for categories
  const colorMap: Record<string, string> = {
    'air-conditioner': 'bg-blue-100 text-blue-600',
    'computer-accessories': 'bg-purple-100 text-purple-600',
    'fan': 'bg-cyan-100 text-cyan-600',
    'geyser': 'bg-orange-100 text-orange-600',
    'heater': 'bg-red-100 text-red-600',
    'kitchen-appliances': 'bg-yellow-100 text-yellow-600',
    'mobile-tablet': 'bg-green-100 text-green-600',
    'refrigerator': 'bg-indigo-100 text-indigo-600',
    'tv': 'bg-pink-100 text-pink-600',
    'washing-machine': 'bg-violet-100 text-violet-600'
  };

  // Get categories from local service
  const categoriesData = getCategoriesForDisplay();
  
  const categories = categoriesData.map(category => ({
    id: category.id,
    name: category.name,
    icon: iconMap[category.id] || Coffee,
    description: category.description,
    count: '50+ models', // Generic count since we don't have actual model counts
    color: colorMap[category.id] || 'bg-gray-100 text-gray-600'
  }));

  const filteredCategories = categories.filter(category =>
    category.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    category.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header Section */}
      <section className="bg-green-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-6">
            <h1 className="text-4xl md:text-5xl font-bold">
              Sell Your Electronics
            </h1>
            <p className="text-lg text-green-100 max-w-2xl mx-auto">
              Choose your device category and get an instant quote. We accept both working 
              and non-working electronics.
            </p>
            
            {/* Search Bar */}
            <div className="max-w-md mx-auto relative">
              <Input
                type="text"
                placeholder="Search for a category..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="bg-white text-gray-900 pr-10"
              />
              <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
            </div>
          </div>
        </div>
      </section>

      {/* Categories Grid */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredCategories.map((category) => {
              const Icon = category.icon;
              return (
                <Link key={category.id} to={`/sell/${category.id}`}>
                  <Card className="hover:shadow-lg transition-all duration-300 hover:scale-105 cursor-pointer h-full">
                    <CardContent className="p-6 text-center space-y-4">
                      <div className={`w-16 h-16 rounded-full flex items-center justify-center mx-auto ${category.color}`}>
                        <Icon className="h-8 w-8" />
                      </div>
                      <div className="space-y-2">
                        <h3 className="text-lg font-semibold text-gray-900">
                          {category.name}
                        </h3>
                        <p className="text-gray-600 text-sm">
                          {category.description}
                        </p>
                        <p className="text-xs text-gray-500">
                          {category.count}
                        </p>
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              );
            })}
          </div>

          {filteredCategories.length === 0 && (
            <div className="text-center py-12">
              <p className="text-gray-500 text-lg">
                No categories found matching "{searchQuery}"
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Info Section */}
      <section className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="space-y-4">
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto">
                <Zap className="h-6 w-6 text-green-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900">
                Working & Non-Working
              </h3>
              <p className="text-gray-600">
                We accept devices in any condition. Even broken electronics have value!
              </p>
            </div>
            
            <div className="space-y-4">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto">
                <Search className="h-6 w-6 text-blue-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900">
                Instant Evaluation
              </h3>
              <p className="text-gray-600">
                Get a price quote in minutes with our smart evaluation system.
              </p>
            </div>
            
            <div className="space-y-4">
              <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto">
                <Refrigerator className="h-6 w-6 text-purple-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900">
                All Categories
              </h3>
              <p className="text-gray-600">
                From smartphones to large appliances, we handle all types of electronics.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
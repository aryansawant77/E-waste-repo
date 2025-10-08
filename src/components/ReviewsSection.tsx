import React from 'react';
import { Star, User } from 'lucide-react';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';

interface Review {
  id: string;
  userName: string;
  rating: number;
  review: string;
  date: string;
  orderType: 'sell' | 'donate';
  items: string[];
  verified: boolean;
}

interface ReviewsSectionProps {
  reviews?: Review[];
  showTitle?: boolean;
  maxReviews?: number;
}

// Mock reviews data
const defaultReviews: Review[] = [
  {
    id: '1',
    userName: 'Priya Sharma',
    rating: 5,
    review: 'Excellent service! They gave me a fair price for my old iPhone and the pickup was very convenient. The team was professional and the entire process was smooth.',
    date: '2024-01-10',
    orderType: 'sell',
    items: ['iPhone 11'],
    verified: true
  },
  {
    id: '2',
    userName: 'Raj Patel',
    rating: 4,
    review: 'Good experience overall. The donation process was easy and I loved knowing that my old laptop would help students in need. Quick pickup and great communication.',
    date: '2024-01-08',
    orderType: 'donate',
    items: ['Dell Laptop'],
    verified: true
  },
  {
    id: '3',
    userName: 'Anita Kumar',
    rating: 5,
    review: 'Amazing platform! Sold my Samsung Galaxy and got paid within 24 hours. The price was better than other platforms I checked. Highly recommended!',
    date: '2024-01-05',
    orderType: 'sell',
    items: ['Samsung Galaxy S21'],
    verified: true
  },
  {
    id: '4',
    userName: 'Vikram Singh',
    rating: 4,
    review: 'Very satisfied with the service. The team was punctual for pickup and the whole process was hassle-free. Will definitely use again.',
    date: '2024-01-03',
    orderType: 'sell',
    items: ['MacBook Air'],
    verified: true
  },
  {
    id: '5',
    userName: 'Meera Joshi',
    rating: 5,
    review: 'Fantastic initiative! Donated my old electronics and they kept me updated about how they were helping local schools. Great social impact!',
    date: '2024-01-01',
    orderType: 'donate',
    items: ['iPad', 'Headphones'],
    verified: true
  },
  {
    id: '6',
    userName: 'Arjun Reddy',
    rating: 4,
    review: 'Good pricing and quick service. The valuation was fair and transparent. The pickup was scheduled exactly as promised.',
    date: '2023-12-28',
    orderType: 'sell',
    items: ['OnePlus 9'],
    verified: true
  }
];

export function ReviewsSection({ reviews = defaultReviews, showTitle = true, maxReviews }: ReviewsSectionProps) {
  const displayReviews = maxReviews ? reviews.slice(0, maxReviews) : reviews;
  
  const averageRating = reviews.length > 0 
    ? reviews.reduce((sum, review) => sum + review.rating, 0) / reviews.length 
    : 0;

  const renderStars = (rating: number, size: 'sm' | 'md' = 'sm') => {
    const starSize = size === 'sm' ? 'h-4 w-4' : 'h-5 w-5';
    
    return Array.from({ length: 5 }, (_, index) => (
      <Star
        key={index}
        className={`${starSize} ${
          index < rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'
        }`}
      />
    ));
  };

  if (reviews.length === 0) {
    return (
      <div className="text-center py-8">
        <Star className="h-12 w-12 text-gray-300 mx-auto mb-4" />
        <p className="text-gray-500">No reviews yet. Be the first to leave a review!</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {showTitle && (
        <div className="text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">What Our Customers Say</h2>
          <div className="flex items-center justify-center space-x-2 mb-2">
            <div className="flex items-center space-x-1">
              {renderStars(Math.round(averageRating), 'md')}
            </div>
            <span className="text-xl font-semibold">{averageRating.toFixed(1)}</span>
            <span className="text-gray-500">({reviews.length} reviews)</span>
          </div>
          <p className="text-gray-600">Based on verified customer experiences</p>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {displayReviews.map((review) => (
          <Card key={review.id} className="hover:shadow-md transition-shadow">
            <CardContent className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center space-x-3">
                  <div className="bg-blue-100 p-2 rounded-full">
                    <User className="h-5 w-5 text-blue-600" />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">{review.userName}</p>
                    <p className="text-sm text-gray-500">{review.date}</p>
                  </div>
                </div>
                {review.verified && (
                  <Badge variant="secondary" className="text-xs">
                    Verified
                  </Badge>
                )}
              </div>

              <div className="flex items-center space-x-1 mb-3">
                {renderStars(review.rating)}
                <span className="text-sm font-medium ml-2">{review.rating}/5</span>
              </div>

              <p className="text-gray-700 mb-4 line-clamp-4">{review.review}</p>

              <div className="pt-4 border-t border-gray-100">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-500">
                    {review.orderType === 'sell' ? 'Sold' : 'Donated'}: {review.items.join(', ')}
                  </span>
                  <Badge 
                    variant={review.orderType === 'sell' ? 'default' : 'secondary'}
                    className="text-xs"
                  >
                    {review.orderType === 'sell' ? 'Sale' : 'Donation'}
                  </Badge>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {maxReviews && reviews.length > maxReviews && (
        <div className="text-center">
          <p className="text-gray-500">
            Showing {maxReviews} of {reviews.length} reviews
          </p>
        </div>
      )}
    </div>
  );
}
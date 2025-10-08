// Complete questionnaire service with all 10 categories
// This consolidates all questionnaires in one place for easy access

import { QuestionnaireConfig, questionnaireConfigs, pricingRules } from './questionnaires';
import { extendedQuestionnaireConfigs, extendedPricingRules } from './questionnaires-extended';

// All available questionnaires
export const allQuestionnaireConfigs: Record<string, QuestionnaireConfig> = {
  ...questionnaireConfigs,
  ...extendedQuestionnaireConfigs
};

// All pricing rules
export const allPricingRules: Record<string, any> = {
  ...pricingRules,
  ...extendedPricingRules
};

// Category metadata for UI display
export const categoryMetadata = {
  'air-conditioner': {
    name: 'Air Conditioner',
    icon: '❄️',
    description: 'Split, Window, Inverter ACs',
    estimatedRange: '₹5,000 - ₹25,000'
  },
  'computer-accessories': {
    name: 'Computer & Accessories',
    icon: '💻',
    description: 'Laptops, Desktops, Monitors',
    estimatedRange: '₹8,000 - ₹40,000'
  },
  'refrigerator': {
    name: 'Refrigerator',
    icon: '🧊',
    description: 'Single, Double Door, Side-by-Side',
    estimatedRange: '₹6,000 - ₹30,000'
  },
  'mobile-tablet': {
    name: 'Mobile & Tablets',
    icon: '📱',
    description: 'Smartphones, Tablets',
    estimatedRange: '₹2,000 - ₹15,000'
  },
  'tv': {
    name: 'Television',
    icon: '📺',
    description: 'LED, LCD, OLED, Smart TV',
    estimatedRange: '₹3,000 - ₹25,000'
  },
  'washing-machine': {
    name: 'Washing Machine',
    icon: '🫧',
    description: 'Front Load, Top Load, Semi-Auto',
    estimatedRange: '₹4,000 - ₹20,000'
  },
  'fan': {
    name: 'Fan',
    icon: '🌀',
    description: 'Ceiling, Table, Pedestal Fans',
    estimatedRange: '₹500 - ₹3,000'
  },
  'geyser': {
    name: 'Geyser',
    icon: '♨️',
    description: 'Instant, Storage, Gas, Solar',
    estimatedRange: '₹1,500 - ₹8,000'
  },
  'heater': {
    name: 'Heater',
    icon: '🔥',
    description: 'Room, Oil-filled, Fan Heaters',
    estimatedRange: '₹800 - ₹5,000'
  },
  'kitchen-appliances': {
    name: 'Kitchen Appliances',
    icon: '🍳',
    description: 'Microwave, Mixer, Induction',
    estimatedRange: '₹1,000 - ₹8,000'
  }
};

// Get all available categories
export function getAllCategories() {
  return Object.keys(allQuestionnaireConfigs);
}

// Get questionnaire by category
export function getQuestionnaireByCategory(category: string): QuestionnaireConfig | null {
  return allQuestionnaireConfigs[category] || null;
}

// Get category metadata
export function getCategoryMetadata(category: string) {
  return categoryMetadata[category] || {
    name: category.replace('-', ' ').replace(/\b\w/g, l => l.toUpperCase()),
    icon: '📦',
    description: 'Electronic item',
    estimatedRange: '₹1,000 - ₹10,000'
  };
}

// Check if category exists
export function isCategoryValid(category: string): boolean {
  return category in allQuestionnaireConfigs;
}

// Get categories for sell page grid
export function getCategoriesForDisplay() {
  return getAllCategories().map(category => ({
    id: category,
    ...getCategoryMetadata(category),
    questionnaire: getQuestionnaireByCategory(category)
  }));
}

// Search categories by name
export function searchCategories(query: string) {
  const lowerQuery = query.toLowerCase();
  return getCategoriesForDisplay().filter(category => 
    category.name.toLowerCase().includes(lowerQuery) ||
    category.description.toLowerCase().includes(lowerQuery) ||
    category.id.toLowerCase().includes(lowerQuery)
  );
}

// Get popular categories (you can customize this based on your needs)
export function getPopularCategories() {
  const popularCategoryIds = [
    'mobile-tablet',
    'air-conditioner', 
    'tv',
    'refrigerator',
    'washing-machine',
    'computer-accessories'
  ];
  
  return popularCategoryIds
    .filter(id => isCategoryValid(id))
    .map(category => ({
      id: category,
      ...getCategoryMetadata(category),
      questionnaire: getQuestionnaireByCategory(category)
    }));
}

// Get category statistics
export function getCategoryStats() {
  const categories = getAllCategories();
  const totalQuestions = categories.reduce((sum, category) => {
    const questionnaire = getQuestionnaireByCategory(category);
    return sum + (questionnaire?.questions.length || 0);
  }, 0);
  return {
    totalCategories: categories.length,
    totalQuestions,
    averageQuestionsPerCategory: Math.round(totalQuestions / categories.length),
    categories: categories.map(category => {
      const questionnaire = getQuestionnaireByCategory(category);
      return {
        id: category,
        name: getCategoryMetadata(category).name,
        questionCount: questionnaire?.questions.length || 0,
        basePrice: questionnaire?.basePrice || 0
      };
    })
  };
}
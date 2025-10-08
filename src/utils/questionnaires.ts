export interface QuestionOption {
  value: string;
  label: string;
}

export interface Question {
  id: string;
  type: 'select' | 'text' | 'number' | 'date' | 'file' | 'textarea' | 'radio';
  label: string;
  required: boolean;
  placeholder?: string;
  options?: QuestionOption[];
  min?: number;
  max?: number;
  accept?: string;
  multiple?: boolean;
  maxFiles?: number;
}

export interface QuestionnaireConfig {
  category: string;
  name: string;
  icon: string;
  basePrice: number;
  questions: Question[];
}

export const questionnaireConfigs: Record<string, QuestionnaireConfig> = {
  'air-conditioner': {
    category: 'air-conditioner',
    name: 'Air Conditioner',
    icon: '❄️',
    basePrice: 8000,
    questions: [
      {
        id: 'brand',
        type: 'select',
        label: 'What is the brand of your AC?',
        required: true,
        options: [
          { value: 'lg', label: 'LG' },
          { value: 'samsung', label: 'Samsung' },
          { value: 'voltas', label: 'Voltas' },
          { value: 'daikin', label: 'Daikin' },
          { value: 'hitachi', label: 'Hitachi' },
          { value: 'carrier', label: 'Carrier' },
          { value: 'whirlpool', label: 'Whirlpool' },
          { value: 'godrej', label: 'Godrej' },
          { value: 'other', label: 'Other' }
        ]
      },
      {
        id: 'model',
        type: 'text',
        label: 'Enter the model name/number',
        required: true,
        placeholder: 'e.g., Split AC 1.5 Ton'
      },
      {
        id: 'type',
        type: 'select',
        label: 'What type of AC is it?',
        required: true,
        options: [
          { value: 'split', label: 'Split' },
          { value: 'window', label: 'Window' },
          { value: 'inverter', label: 'Inverter' },
          { value: 'portable', label: 'Portable' }
        ]
      },
      {
        id: 'capacity',
        type: 'select',
        label: 'What is the capacity (tonnage)?',
        required: true,
        options: [
          { value: '0.8', label: '0.8 Ton' },
          { value: '1', label: '1 Ton' },
          { value: '1.5', label: '1.5 Ton' },
          { value: '2', label: '2 Ton' },
          { value: '2.5', label: '2.5 Ton' },
          { value: '3', label: '3 Ton' },
          { value: 'other', label: 'Other' }
        ]
      },
      {
        id: 'age',
        type: 'number',
        label: 'How old is the AC? (in years)',
        required: true,
        min: 0,
        max: 20
      },
      {
        id: 'workingCondition',
        type: 'select',
        label: 'Is the AC in working condition?',
        required: true,
        options: [
          { value: 'yes', label: 'Yes' },
          { value: 'no', label: 'No' },
          { value: 'partially', label: 'Partially' }
        ]
      },
      {
        id: 'repairs',
        type: 'select',
        label: 'Has it undergone any major repairs?',
        required: true,
        options: [
          { value: 'none', label: 'None' },
          { value: 'compressor', label: 'Compressor' },
          { value: 'gas-refill', label: 'Gas Refill' },
          { value: 'other', label: 'Other' }
        ]
      },
      {
        id: 'damages',
        type: 'select',
        label: 'Are there visible damages?',
        required: true,
        options: [
          { value: 'none', label: 'None' },
          { value: 'rust', label: 'Rust' },
          { value: 'dents', label: 'Dents' },
          { value: 'broken-parts', label: 'Broken Parts' }
        ]
      },
      {
        id: 'lastService',
        type: 'date',
        label: 'When was the AC last serviced?',
        required: false
      },
      {
        id: 'accessories',
        type: 'select',
        label: 'Do you still have the remote and installation kit?',
        required: true,
        options: [
          { value: 'yes', label: 'Yes' },
          { value: 'no', label: 'No' },
          { value: 'partial', label: 'Partial' }
        ]
      },
      {
        id: 'warranty',
        type: 'select',
        label: 'Is the AC under warranty?',
        required: true,
        options: [
          { value: 'yes', label: 'Yes' },
          { value: 'no', label: 'No' },
          { value: 'expired', label: 'Expired' }
        ]
      },
      {
        id: 'images',
        type: 'file',
        label: 'Upload pictures of your AC',
        required: false,
        multiple: true,
        accept: 'image/*',
        maxFiles: 5
      },
      {
        id: 'description',
        type: 'textarea',
        label: 'Add any extra description',
        required: false,
        placeholder: 'Any additional information about your AC...'
      }
    ]
  },

  'computer-accessories': {
    category: 'computer-accessories',
    name: 'Computer & Accessories',
    icon: '💻',
    basePrice: 15000,
    questions: [
      {
        id: 'deviceType',
        type: 'select',
        label: 'What type of device is it?',
        required: true,
        options: [
          { value: 'desktop', label: 'Desktop' },
          { value: 'laptop', label: 'Laptop' },
          { value: 'monitor', label: 'Monitor' },
          { value: 'printer', label: 'Printer' },
          { value: 'accessories', label: 'Accessories' }
        ]
      },
      {
        id: 'brand',
        type: 'select',
        label: 'Brand of the device',
        required: true,
        options: [
          { value: 'hp', label: 'HP' },
          { value: 'dell', label: 'Dell' },
          { value: 'lenovo', label: 'Lenovo' },
          { value: 'acer', label: 'Acer' },
          { value: 'asus', label: 'Asus' },
          { value: 'apple', label: 'Apple' },
          { value: 'other', label: 'Other' }
        ]
      },
      {
        id: 'model',
        type: 'text',
        label: 'Enter the model name/number',
        required: true,
        placeholder: 'e.g., ThinkPad E14, MacBook Air M1'
      },
      {
        id: 'processor',
        type: 'text',
        label: 'Processor details',
        required: true,
        placeholder: 'e.g., i3/i5/i7/i9, Ryzen 5/7, M1, etc.'
      },
      {
        id: 'ram',
        type: 'select',
        label: 'Installed RAM',
        required: true,
        options: [
          { value: '2gb', label: '2 GB' },
          { value: '4gb', label: '4 GB' },
          { value: '8gb', label: '8 GB' },
          { value: '16gb', label: '16 GB' },
          { value: '32gb', label: '32 GB' },
          { value: 'other', label: 'Other' }
        ]
      },
      {
        id: 'storage',
        type: 'select',
        label: 'Storage capacity',
        required: true,
        options: [
          { value: '128gb', label: '128 GB' },
          { value: '256gb', label: '256 GB' },
          { value: '512gb', label: '512 GB' },
          { value: '1tb', label: '1 TB' },
          { value: 'other', label: 'Other' }
        ]
      },
      {
        id: 'age',
        type: 'number',
        label: 'Age of device (in years)',
        required: true,
        min: 0,
        max: 15
      },
      {
        id: 'batteryCondition',
        type: 'select',
        label: 'Battery condition (for laptops)',
        required: false,
        options: [
          { value: 'good', label: 'Good' },
          { value: 'weak', label: 'Weak' },
          { value: 'dead', label: 'Dead' },
          { value: 'not-applicable', label: 'Not Applicable' }
        ]
      },
      {
        id: 'screenCondition',
        type: 'select',
        label: 'Screen condition (for laptops/monitors)',
        required: false,
        options: [
          { value: 'no-cracks', label: 'No Cracks' },
          { value: 'minor-scratches', label: 'Minor Scratches' },
          { value: 'broken-screen', label: 'Broken Screen' }
        ]
      },
      {
        id: 'workingCondition',
        type: 'select',
        label: 'Working condition',
        required: true,
        options: [
          { value: 'fully-working', label: 'Fully Working' },
          { value: 'partially-working', label: 'Partially Working' },
          { value: 'not-working', label: 'Not Working' }
        ]
      },
      {
        id: 'issues',
        type: 'select',
        label: 'Any major issues?',
        required: true,
        options: [
          { value: 'none', label: 'None' },
          { value: 'motherboard', label: 'Motherboard' },
          { value: 'hard-disk', label: 'Hard Disk' },
          { value: 'keyboard', label: 'Keyboard' },
          { value: 'other', label: 'Other' }
        ]
      },
      {
        id: 'accessories',
        type: 'select',
        label: 'Do you have accessories (charger, keyboard, mouse, cables)?',
        required: true,
        options: [
          { value: 'yes', label: 'Yes' },
          { value: 'no', label: 'No' },
          { value: 'partial', label: 'Partial' }
        ]
      },
      {
        id: 'images',
        type: 'file',
        label: 'Upload pictures of your device',
        required: false,
        multiple: true,
        accept: 'image/*',
        maxFiles: 5
      },
      {
        id: 'description',
        type: 'textarea',
        label: 'Add any extra description',
        required: false,
        placeholder: 'Any additional information about your device...'
      }
    ]
  },

  'refrigerator': {
    category: 'refrigerator',
    name: 'Refrigerator',
    icon: '🧊',
    basePrice: 12000,
    questions: [
      {
        id: 'brand',
        type: 'select',
        label: 'Brand',
        required: true,
        options: [
          { value: 'lg', label: 'LG' },
          { value: 'samsung', label: 'Samsung' },
          { value: 'whirlpool', label: 'Whirlpool' },
          { value: 'godrej', label: 'Godrej' },
          { value: 'haier', label: 'Haier' },
          { value: 'other', label: 'Other' }
        ]
      },
      {
        id: 'model',
        type: 'text',
        label: 'Model',
        required: true,
        placeholder: 'Enter model name/number'
      },
      {
        id: 'type',
        type: 'select',
        label: 'Type',
        required: true,
        options: [
          { value: 'single-door', label: 'Single Door' },
          { value: 'double-door', label: 'Double Door' },
          { value: 'triple-door', label: 'Triple Door' },
          { value: 'side-by-side', label: 'Side-by-Side' },
          { value: 'mini', label: 'Mini' }
        ]
      },
      {
        id: 'capacity',
        type: 'number',
        label: 'Capacity (Litres)',
        required: true,
        min: 50,
        max: 1000
      },
      {
        id: 'age',
        type: 'number',
        label: 'Age (Years)',
        required: true,
        min: 0,
        max: 20
      },
      {
        id: 'workingCondition',
        type: 'select',
        label: 'Working Condition',
        required: true,
        options: [
          { value: 'yes', label: 'Yes' },
          { value: 'no', label: 'No' },
          { value: 'partially', label: 'Partially' }
        ]
      },
      {
        id: 'issues',
        type: 'select',
        label: 'Any major issues?',
        required: true,
        options: [
          { value: 'none', label: 'None' },
          { value: 'compressor', label: 'Compressor' },
          { value: 'cooling', label: 'Cooling' },
          { value: 'gas-leakage', label: 'Gas Leakage' },
          { value: 'other', label: 'Other' }
        ]
      },
      {
        id: 'damages',
        type: 'select',
        label: 'Visible Damages',
        required: true,
        options: [
          { value: 'none', label: 'None' },
          { value: 'rust', label: 'Rust' },
          { value: 'dents', label: 'Dents' },
          { value: 'broken-parts', label: 'Broken Parts' }
        ]
      },
      {
        id: 'lastService',
        type: 'date',
        label: 'Last Servicing Date',
        required: false
      },
      {
        id: 'warranty',
        type: 'select',
        label: 'Is warranty available?',
        required: true,
        options: [
          { value: 'yes', label: 'Yes' },
          { value: 'no', label: 'No' },
          { value: 'expired', label: 'Expired' }
        ]
      },
      {
        id: 'images',
        type: 'file',
        label: 'Upload pictures',
        required: false,
        multiple: true,
        accept: 'image/*',
        maxFiles: 5
      },
      {
        id: 'description',
        type: 'textarea',
        label: 'Add description',
        required: false,
        placeholder: 'Any additional information...'
      }
    ]
  },

  'mobile-tablet': {
    category: 'mobile-tablet',
    name: 'Mobile Phones & Tablets',
    icon: '📱',
    basePrice: 5000,
    questions: [
      {
        id: 'deviceType',
        type: 'select',
        label: 'Device Type',
        required: true,
        options: [
          { value: 'smartphone', label: 'Smartphone' },
          { value: 'tablet', label: 'Tablet' }
        ]
      },
      {
        id: 'brand',
        type: 'select',
        label: 'Brand',
        required: true,
        options: [
          { value: 'apple', label: 'Apple' },
          { value: 'samsung', label: 'Samsung' },
          { value: 'xiaomi', label: 'Xiaomi' },
          { value: 'realme', label: 'Realme' },
          { value: 'oneplus', label: 'OnePlus' },
          { value: 'oppo', label: 'Oppo' },
          { value: 'vivo', label: 'Vivo' },
          { value: 'other', label: 'Other' }
        ]
      },
      {
        id: 'model',
        type: 'text',
        label: 'Model',
        required: true,
        placeholder: 'e.g., iPhone 13 Pro, Galaxy S21'
      },
      {
        id: 'storage',
        type: 'select',
        label: 'Storage',
        required: true,
        options: [
          { value: '32gb', label: '32 GB' },
          { value: '64gb', label: '64 GB' },
          { value: '128gb', label: '128 GB' },
          { value: '256gb', label: '256 GB' },
          { value: '512gb', label: '512 GB' },
          { value: '1tb', label: '1 TB' }
        ]
      },
      {
        id: 'ram',
        type: 'select',
        label: 'RAM',
        required: true,
        options: [
          { value: '2gb', label: '2 GB' },
          { value: '4gb', label: '4 GB' },
          { value: '6gb', label: '6 GB' },
          { value: '8gb', label: '8 GB' },
          { value: '12gb', label: '12 GB' },
          { value: 'other', label: 'Other' }
        ]
      },
      {
        id: 'age',
        type: 'number',
        label: 'Age (Years)',
        required: true,
        min: 0,
        max: 10
      },
      {
        id: 'workingCondition',
        type: 'select',
        label: 'Working Condition',
        required: true,
        options: [
          { value: 'fully-working', label: 'Fully Working' },
          { value: 'partially-working', label: 'Partially Working' },
          { value: 'dead', label: 'Dead' }
        ]
      },
      {
        id: 'screenCondition',
        type: 'select',
        label: 'Screen Condition',
        required: true,
        options: [
          { value: 'good', label: 'Good' },
          { value: 'minor-scratches', label: 'Minor Scratches' },
          { value: 'cracked-screen', label: 'Cracked Screen' },
          { value: 'dead-display', label: 'Dead Display' }
        ]
      },
      {
        id: 'batteryCondition',
        type: 'select',
        label: 'Battery Condition',
        required: true,
        options: [
          { value: 'good', label: 'Good' },
          { value: 'weak', label: 'Weak' },
          { value: 'dead', label: 'Dead' }
        ]
      },
      {
        id: 'accessories',
        type: 'select',
        label: 'Is the charger/box available?',
        required: true,
        options: [
          { value: 'yes', label: 'Yes' },
          { value: 'no', label: 'No' },
          { value: 'partial', label: 'Partial' }
        ]
      },
      {
        id: 'warranty',
        type: 'select',
        label: 'Is the device under warranty?',
        required: true,
        options: [
          { value: 'yes', label: 'Yes' },
          { value: 'no', label: 'No' },
          { value: 'expired', label: 'Expired' }
        ]
      },
      {
        id: 'images',
        type: 'file',
        label: 'Upload pictures',
        required: false,
        multiple: true,
        accept: 'image/*',
        maxFiles: 5
      },
      {
        id: 'description',
        type: 'textarea',
        label: 'Add description',
        required: false,
        placeholder: 'Any additional information...'
      }
    ]
  }

  // Additional categories will be added in separate files to keep this manageable
};

// Price calculation multipliers for each category
export const pricingRules: Record<string, any> = {
  'air-conditioner': {
    basePrice: 8000,
    rules: {
      brand: {
        'daikin': 1.3,
        'lg': 1.2,
        'samsung': 1.2,
        'voltas': 1.0,
        'hitachi': 1.1,
        'carrier': 1.1,
        'whirlpool': 0.9,
        'godrej': 0.9,
        'other': 0.8
      },
      type: {
        'inverter': 1.3,
        'split': 1.0,
        'window': 0.8,
        'portable': 0.7
      },
      capacity: {
        '0.8': 0.7,
        '1': 0.8,
        '1.5': 1.0,
        '2': 1.3,
        '2.5': 1.5,
        '3': 1.7,
        'other': 1.0
      },
      workingCondition: {
        'yes': 1.0,
        'partially': 0.6,
        'no': 0.3
      },
      repairs: {
        'none': 1.0,
        'gas-refill': 0.9,
        'compressor': 0.7,
        'other': 0.8
      },
      damages: {
        'none': 1.0,
        'rust': 0.8,
        'dents': 0.9,
        'broken-parts': 0.6
      },
      accessories: {
        'yes': 1.0,
        'partial': 0.9,
        'no': 0.8
      },
      warranty: {
        'yes': 1.2,
        'expired': 1.0,
        'no': 1.0
      }
    }
  },
  'computer-accessories': {
    basePrice: 15000,
    rules: {
      deviceType: {
        'laptop': 1.0,
        'desktop': 0.8,
        'monitor': 0.4,
        'printer': 0.3,
        'accessories': 0.2
      },
      brand: {
        'apple': 1.5,
        'dell': 1.2,
        'hp': 1.1,
        'lenovo': 1.1,
        'asus': 1.0,
        'acer': 0.9,
        'other': 0.8
      },
      ram: {
        '2gb': 0.6,
        '4gb': 0.8,
        '8gb': 1.0,
        '16gb': 1.3,
        '32gb': 1.6,
        'other': 1.0
      },
      storage: {
        '128gb': 0.8,
        '256gb': 1.0,
        '512gb': 1.2,
        '1tb': 1.4,
        'other': 1.0
      },
      workingCondition: {
        'fully-working': 1.0,
        'partially-working': 0.6,
        'not-working': 0.3
      },
      batteryCondition: {
        'good': 1.0,
        'weak': 0.8,
        'dead': 0.6,
        'not-applicable': 1.0
      },
      screenCondition: {
        'no-cracks': 1.0,
        'minor-scratches': 0.9,
        'broken-screen': 0.5
      },
      issues: {
        'none': 1.0,
        'keyboard': 0.9,
        'hard-disk': 0.7,
        'motherboard': 0.4,
        'other': 0.8
      },
      accessories: {
        'yes': 1.0,
        'partial': 0.9,
        'no': 0.8
      }
    }
  },
  'refrigerator': {
    basePrice: 12000,
    rules: {
      brand: {
        'lg': 1.2,
        'samsung': 1.2,
        'whirlpool': 1.1,
        'godrej': 1.0,
        'haier': 0.9,
        'other': 0.8
      },
      type: {
        'side-by-side': 1.4,
        'triple-door': 1.3,
        'double-door': 1.0,
        'single-door': 0.7,
        'mini': 0.4
      },
      workingCondition: {
        'yes': 1.0,
        'partially': 0.6,
        'no': 0.3
      },
      issues: {
        'none': 1.0,
        'cooling': 0.8,
        'compressor': 0.5,
        'gas-leakage': 0.4,
        'other': 0.7
      },
      damages: {
        'none': 1.0,
        'rust': 0.8,
        'dents': 0.9,
        'broken-parts': 0.6
      },
      warranty: {
        'yes': 1.2,
        'expired': 1.0,
        'no': 1.0
      }
    }
  },
  'mobile-tablet': {
    basePrice: 5000,
    rules: {
      deviceType: {
        'smartphone': 1.0,
        'tablet': 0.8
      },
      brand: {
        'apple': 1.8,
        'samsung': 1.3,
        'oneplus': 1.2,
        'xiaomi': 1.0,
        'realme': 0.9,
        'oppo': 0.9,
        'vivo': 0.9,
        'other': 0.7
      },
      storage: {
        '32gb': 0.7,
        '64gb': 0.8,
        '128gb': 1.0,
        '256gb': 1.3,
        '512gb': 1.6,
        '1tb': 2.0
      },
      ram: {
        '2gb': 0.6,
        '4gb': 0.8,
        '6gb': 1.0,
        '8gb': 1.2,
        '12gb': 1.4,
        'other': 1.0
      },
      workingCondition: {
        'fully-working': 1.0,
        'partially-working': 0.6,
        'dead': 0.2
      },
      screenCondition: {
        'good': 1.0,
        'minor-scratches': 0.9,
        'cracked-screen': 0.6,
        'dead-display': 0.3
      },
      batteryCondition: {
        'good': 1.0,
        'weak': 0.8,
        'dead': 0.6
      },
      accessories: {
        'yes': 1.0,
        'partial': 0.9,
        'no': 0.8
      },
      warranty: {
        'yes': 1.3,
        'expired': 1.0,
        'no': 1.0
      }
    }
  }
};

// Age-based depreciation
export function getAgeMultiplier(age: number): number {
  if (age <= 1) return 1.0;
  if (age <= 2) return 0.85;
  if (age <= 3) return 0.7;
  if (age <= 4) return 0.55;
  if (age <= 5) return 0.4;
  return 0.25;
}

// Calculate price based on questionnaire answers
export function calculatePrice(category: string, answers: Record<string, any>): number {
  const config = questionnaireConfigs[category];
  const pricing = pricingRules[category];
  
  if (!config || !pricing) return 0;
  
  let basePrice = config.basePrice;
  let multiplier = 1;
  
  // Apply multipliers based on answers
  Object.entries(answers).forEach(([questionId, answer]) => {
    const rule = pricing.rules?.[questionId];
    if (rule && rule[answer]) {
      multiplier *= rule[answer];
    }
  });
  
  // Apply age-based depreciation
  if (answers.age && typeof answers.age === 'number') {
    multiplier *= getAgeMultiplier(answers.age);
  }
  
  return Math.round(basePrice * multiplier);
}
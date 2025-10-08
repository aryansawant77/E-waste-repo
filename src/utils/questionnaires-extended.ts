import { QuestionnaireConfig } from './questionnaires';

// Extended questionnaire configurations for additional categories
export const extendedQuestionnaireConfigs: Record<string, QuestionnaireConfig> = {
  'fan': {
    category: 'fan',
    name: 'Fan',
    icon: '🌀',
    basePrice: 2000,
    questions: [
      {
        id: 'brand',
        type: 'select',
        label: 'Brand',
        required: true,
        options: [
          { value: 'bajaj', label: 'Bajaj' },
          { value: 'crompton', label: 'Crompton' },
          { value: 'orient', label: 'Orient' },
          { value: 'havells', label: 'Havells' },
          { value: 'usha', label: 'Usha' },
          { value: 'other', label: 'Other' }
        ]
      },
      {
        id: 'type',
        type: 'select',
        label: 'Type',
        required: true,
        options: [
          { value: 'ceiling-fan', label: 'Ceiling Fan' },
          { value: 'table-fan', label: 'Table Fan' },
          { value: 'pedestal-fan', label: 'Pedestal Fan' },
          { value: 'wall-fan', label: 'Wall Fan' },
          { value: 'exhaust-fan', label: 'Exhaust Fan' }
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
        id: 'powerRating',
        type: 'number',
        label: 'Power Rating (Watts)',
        required: true,
        min: 20,
        max: 200
      },
      {
        id: 'age',
        type: 'number',
        label: 'Age (Years)',
        required: true,
        min: 0,
        max: 15
      },
      {
        id: 'workingCondition',
        type: 'select',
        label: 'Working Condition',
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
          { value: 'motor', label: 'Motor' },
          { value: 'blades', label: 'Blades' },
          { value: 'regulator', label: 'Regulator' },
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
          { value: 'bent-blades', label: 'Bent Blades' },
          { value: 'broken-stand', label: 'Broken Stand' }
        ]
      },
      {
        id: 'warranty',
        type: 'select',
        label: 'Warranty',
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

  'geyser': {
    category: 'geyser',
    name: 'Geyser',
    icon: '♨️',
    basePrice: 4000,
    questions: [
      {
        id: 'brand',
        type: 'select',
        label: 'Brand',
        required: true,
        options: [
          { value: 'bajaj', label: 'Bajaj' },
          { value: 'ao-smith', label: 'AO Smith' },
          { value: 'crompton', label: 'Crompton' },
          { value: 'havells', label: 'Havells' },
          { value: 'racold', label: 'Racold' },
          { value: 'usha', label: 'Usha' },
          { value: 'other', label: 'Other' }
        ]
      },
      {
        id: 'type',
        type: 'select',
        label: 'Type',
        required: true,
        options: [
          { value: 'instant', label: 'Instant' },
          { value: 'storage', label: 'Storage' },
          { value: 'gas', label: 'Gas' },
          { value: 'solar', label: 'Solar' }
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
        id: 'capacity',
        type: 'number',
        label: 'Capacity (Litres)',
        required: true,
        min: 1,
        max: 100
      },
      {
        id: 'powerRating',
        type: 'number',
        label: 'Power Rating (Watts)',
        required: true,
        min: 1000,
        max: 5000
      },
      {
        id: 'age',
        type: 'number',
        label: 'Age (Years)',
        required: true,
        min: 0,
        max: 15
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
        label: 'Issues',
        required: true,
        options: [
          { value: 'none', label: 'None' },
          { value: 'heating-element', label: 'Heating Element' },
          { value: 'thermostat', label: 'Thermostat' },
          { value: 'leakage', label: 'Leakage' },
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
          { value: 'broken-parts', label: 'Broken Parts' }
        ]
      },
      {
        id: 'warranty',
        type: 'select',
        label: 'Warranty',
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

  'heater': {
    category: 'heater',
    name: 'Heater',
    icon: '🔥',
    basePrice: 3000,
    questions: [
      {
        id: 'brand',
        type: 'select',
        label: 'Brand',
        required: true,
        options: [
          { value: 'bajaj', label: 'Bajaj' },
          { value: 'havells', label: 'Havells' },
          { value: 'orient', label: 'Orient' },
          { value: 'morphy-richards', label: 'Morphy Richards' },
          { value: 'usha', label: 'Usha' },
          { value: 'other', label: 'Other' }
        ]
      },
      {
        id: 'type',
        type: 'select',
        label: 'Type',
        required: true,
        options: [
          { value: 'room-heater', label: 'Room Heater' },
          { value: 'oil-filled', label: 'Oil-Filled' },
          { value: 'fan-heater', label: 'Fan Heater' },
          { value: 'halogen', label: 'Halogen' },
          { value: 'infrared', label: 'Infrared' }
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
        id: 'powerRating',
        type: 'number',
        label: 'Power Rating (Watts)',
        required: true,
        min: 500,
        max: 3000
      },
      {
        id: 'age',
        type: 'number',
        label: 'Age (Years)',
        required: true,
        min: 0,
        max: 15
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
        label: 'Issues',
        required: true,
        options: [
          { value: 'none', label: 'None' },
          { value: 'heating-element', label: 'Heating Element' },
          { value: 'thermostat', label: 'Thermostat' },
          { value: 'fan-motor', label: 'Fan Motor' },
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
          { value: 'cracks', label: 'Cracks' },
          { value: 'broken-parts', label: 'Broken Parts' }
        ]
      },
      {
        id: 'warranty',
        type: 'select',
        label: 'Warranty',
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

  'kitchen-appliances': {
    category: 'kitchen-appliances',
    name: 'Kitchen Appliances',
    icon: '🍳',
    basePrice: 3500,
    questions: [
      {
        id: 'applianceType',
        type: 'select',
        label: 'Type of Appliance',
        required: true,
        options: [
          { value: 'microwave', label: 'Microwave' },
          { value: 'mixer-grinder', label: 'Mixer Grinder' },
          { value: 'toaster', label: 'Toaster' },
          { value: 'induction', label: 'Induction' },
          { value: 'juicer', label: 'Juicer' },
          { value: 'coffee-maker', label: 'Coffee Maker' },
          { value: 'other', label: 'Other' }
        ]
      },
      {
        id: 'brand',
        type: 'select',
        label: 'Brand',
        required: true,
        options: [
          { value: 'lg', label: 'LG' },
          { value: 'samsung', label: 'Samsung' },
          { value: 'philips', label: 'Philips' },
          { value: 'prestige', label: 'Prestige' },
          { value: 'morphy-richards', label: 'Morphy Richards' },
          { value: 'bajaj', label: 'Bajaj' },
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
        id: 'powerRating',
        type: 'number',
        label: 'Power Rating (Watts)',
        required: true,
        min: 100,
        max: 2000
      },
      {
        id: 'age',
        type: 'number',
        label: 'Age (Years)',
        required: true,
        min: 0,
        max: 15
      },
      {
        id: 'workingCondition',
        type: 'select',
        label: 'Working Condition',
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
        label: 'Issues',
        required: true,
        options: [
          { value: 'none', label: 'None' },
          { value: 'heating-element', label: 'Heating Element' },
          { value: 'motor', label: 'Motor' },
          { value: 'buttons', label: 'Buttons' },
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
          { value: 'scratches', label: 'Scratches' },
          { value: 'rust', label: 'Rust' },
          { value: 'broken-body-parts', label: 'Broken Body/Parts' }
        ]
      },
      {
        id: 'warranty',
        type: 'select',
        label: 'Warranty',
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

  'tv': {
    category: 'tv',
    name: 'Television',
    icon: '📺',
    basePrice: 10000,
    questions: [
      {
        id: 'brand',
        type: 'select',
        label: 'Brand',
        required: true,
        options: [
          { value: 'samsung', label: 'Samsung' },
          { value: 'lg', label: 'LG' },
          { value: 'sony', label: 'Sony' },
          { value: 'mi', label: 'Mi' },
          { value: 'tcl', label: 'TCL' },
          { value: 'panasonic', label: 'Panasonic' },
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
          { value: 'led', label: 'LED' },
          { value: 'lcd', label: 'LCD' },
          { value: 'oled', label: 'OLED' },
          { value: 'qled', label: 'QLED' },
          { value: 'plasma', label: 'Plasma' },
          { value: 'smart-tv', label: 'Smart TV' },
          { value: 'crt', label: 'CRT' }
        ]
      },
      {
        id: 'screenSize',
        type: 'select',
        label: 'Screen Size (inches)',
        required: true,
        options: [
          { value: '24', label: '24"' },
          { value: '32', label: '32"' },
          { value: '40', label: '40"' },
          { value: '43', label: '43"' },
          { value: '50', label: '50"' },
          { value: '55', label: '55"' },
          { value: '65+', label: '65"+' }
        ]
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
        label: 'Issues',
        required: true,
        options: [
          { value: 'none', label: 'None' },
          { value: 'display', label: 'Display' },
          { value: 'sound', label: 'Sound' },
          { value: 'power-supply', label: 'Power Supply' },
          { value: 'ports', label: 'Ports' },
          { value: 'other', label: 'Other' }
        ]
      },
      {
        id: 'remoteAvailability',
        type: 'select',
        label: 'Remote Availability',
        required: true,
        options: [
          { value: 'yes', label: 'Yes' },
          { value: 'no', label: 'No' }
        ]
      },
      {
        id: 'damages',
        type: 'select',
        label: 'Visible Damages',
        required: true,
        options: [
          { value: 'none', label: 'None' },
          { value: 'scratches', label: 'Scratches' },
          { value: 'cracked-screen', label: 'Cracked Screen' },
          { value: 'other', label: 'Other' }
        ]
      },
      {
        id: 'warranty',
        type: 'select',
        label: 'Warranty',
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

  'washing-machine': {
    category: 'washing-machine',
    name: 'Washing Machine',
    icon: '🫧',
    basePrice: 8000,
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
          { value: 'ifb', label: 'IFB' },
          { value: 'godrej', label: 'Godrej' },
          { value: 'bosch', label: 'Bosch' },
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
          { value: 'semi-automatic', label: 'Semi-Automatic' },
          { value: 'fully-automatic-top-load', label: 'Fully Automatic - Top Load' },
          { value: 'fully-automatic-front-load', label: 'Fully Automatic - Front Load' }
        ]
      },
      {
        id: 'capacity',
        type: 'select',
        label: 'Capacity (Kg)',
        required: true,
        options: [
          { value: '5kg', label: '5 Kg' },
          { value: '6kg', label: '6 Kg' },
          { value: '7kg', label: '7 Kg' },
          { value: '8kg', label: '8 Kg' },
          { value: '9kg', label: '9 Kg' },
          { value: '10kg+', label: '10+ Kg' }
        ]
      },
      {
        id: 'age',
        type: 'number',
        label: 'Age (Years)',
        required: true,
        min: 0,
        max: 15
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
        label: 'Issues',
        required: true,
        options: [
          { value: 'none', label: 'None' },
          { value: 'drum', label: 'Drum' },
          { value: 'motor', label: 'Motor' },
          { value: 'pump', label: 'Pump' },
          { value: 'control-panel', label: 'Control Panel' },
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
          { value: 'broken-door', label: 'Broken Door' }
        ]
      },
      {
        id: 'warranty',
        type: 'select',
        label: 'Warranty',
        required: true,
        options: [
          { value: 'yes', label: 'Yes' },
          { value: 'no', label: 'No' },
          { value: 'expired', label: 'Expired' }
        ]
      },
      {
        id: 'accessories',
        type: 'select',
        label: 'Accessories (pipe, stand, cover)',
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
};

// Extended pricing rules for additional categories
export const extendedPricingRules: Record<string, any> = {
  'fan': {
    basePrice: 2000,
    rules: {
      brand: {
        'bajaj': 1.1,
        'crompton': 1.1,
        'orient': 1.0,
        'havells': 1.0,
        'usha': 0.9,
        'other': 0.8
      },
      type: {
        'ceiling-fan': 1.0,
        'pedestal-fan': 0.8,
        'table-fan': 0.6,
        'wall-fan': 0.7,
        'exhaust-fan': 0.5
      },
      workingCondition: {
        'fully-working': 1.0,
        'partially-working': 0.6,
        'not-working': 0.3
      },
      issues: {
        'none': 1.0,
        'regulator': 0.9,
        'blades': 0.8,
        'motor': 0.5,
        'other': 0.7
      },
      damages: {
        'none': 1.0,
        'rust': 0.8,
        'bent-blades': 0.7,
        'broken-stand': 0.6
      },
      warranty: {
        'yes': 1.2,
        'expired': 1.0,
        'no': 1.0
      }
    }
  },
  'geyser': {
    basePrice: 4000,
    rules: {
      brand: {
        'ao-smith': 1.3,
        'bajaj': 1.1,
        'racold': 1.2,
        'crompton': 1.0,
        'havells': 1.0,
        'usha': 0.9,
        'other': 0.8
      },
      type: {
        'storage': 1.0,
        'instant': 0.8,
        'gas': 0.9,
        'solar': 1.3
      },
      workingCondition: {
        'yes': 1.0,
        'partially': 0.6,
        'no': 0.3
      },
      issues: {
        'none': 1.0,
        'thermostat': 0.8,
        'heating-element': 0.6,
        'leakage': 0.4,
        'other': 0.7
      },
      damages: {
        'none': 1.0,
        'rust': 0.8,
        'broken-parts': 0.6
      },
      warranty: {
        'yes': 1.2,
        'expired': 1.0,
        'no': 1.0
      }
    }
  },
  'heater': {
    basePrice: 3000,
    rules: {
      brand: {
        'bajaj': 1.1,
        'havells': 1.1,
        'orient': 1.0,
        'morphy-richards': 1.2,
        'usha': 0.9,
        'other': 0.8
      },
      type: {
        'oil-filled': 1.2,
        'room-heater': 1.0,
        'fan-heater': 0.9,
        'halogen': 0.8,
        'infrared': 0.8
      },
      workingCondition: {
        'yes': 1.0,
        'partially': 0.6,
        'no': 0.3
      },
      issues: {
        'none': 1.0,
        'thermostat': 0.8,
        'heating-element': 0.6,
        'fan-motor': 0.7,
        'other': 0.7
      },
      damages: {
        'none': 1.0,
        'rust': 0.8,
        'cracks': 0.7,
        'broken-parts': 0.6
      },
      warranty: {
        'yes': 1.2,
        'expired': 1.0,
        'no': 1.0
      }
    }
  },
  'kitchen-appliances': {
    basePrice: 3500,
    rules: {
      applianceType: {
        'microwave': 1.2,
        'mixer-grinder': 1.0,
        'induction': 1.1,
        'toaster': 0.6,
        'juicer': 0.8,
        'coffee-maker': 0.9,
        'other': 0.7
      },
      brand: {
        'lg': 1.2,
        'samsung': 1.2,
        'philips': 1.1,
        'prestige': 1.0,
        'morphy-richards': 1.0,
        'bajaj': 0.9,
        'other': 0.8
      },
      workingCondition: {
        'fully-working': 1.0,
        'partially-working': 0.6,
        'not-working': 0.3
      },
      issues: {
        'none': 1.0,
        'buttons': 0.8,
        'motor': 0.6,
        'heating-element': 0.5,
        'other': 0.7
      },
      damages: {
        'none': 1.0,
        'scratches': 0.9,
        'rust': 0.8,
        'broken-body-parts': 0.6
      },
      warranty: {
        'yes': 1.2,
        'expired': 1.0,
        'no': 1.0
      }
    }
  },
  'tv': {
    basePrice: 10000,
    rules: {
      brand: {
        'samsung': 1.3,
        'lg': 1.3,
        'sony': 1.4,
        'mi': 1.0,
        'tcl': 0.9,
        'panasonic': 1.1,
        'other': 0.8
      },
      type: {
        'oled': 2.0,
        'qled': 1.6,
        'smart-tv': 1.3,
        'led': 1.0,
        'lcd': 0.8,
        'plasma': 0.6,
        'crt': 0.2
      },
      screenSize: {
        '24': 0.6,
        '32': 0.8,
        '40': 1.0,
        '43': 1.1,
        '50': 1.3,
        '55': 1.5,
        '65+': 2.0
      },
      workingCondition: {
        'yes': 1.0,
        'partially': 0.6,
        'no': 0.3
      },
      issues: {
        'none': 1.0,
        'sound': 0.8,
        'ports': 0.9,
        'power-supply': 0.6,
        'display': 0.4,
        'other': 0.7
      },
      remoteAvailability: {
        'yes': 1.0,
        'no': 0.9
      },
      damages: {
        'none': 1.0,
        'scratches': 0.9,
        'cracked-screen': 0.4,
        'other': 0.8
      },
      warranty: {
        'yes': 1.2,
        'expired': 1.0,
        'no': 1.0
      }
    }
  },
  'washing-machine': {
    basePrice: 8000,
    rules: {
      brand: {
        'lg': 1.2,
        'samsung': 1.2,
        'bosch': 1.3,
        'ifb': 1.2,
        'whirlpool': 1.1,
        'godrej': 1.0,
        'other': 0.8
      },
      type: {
        'fully-automatic-front-load': 1.3,
        'fully-automatic-top-load': 1.0,
        'semi-automatic': 0.7
      },
      capacity: {
        '5kg': 0.7,
        '6kg': 0.8,
        '7kg': 1.0,
        '8kg': 1.2,
        '9kg': 1.4,
        '10kg+': 1.6
      },
      workingCondition: {
        'yes': 1.0,
        'partially': 0.6,
        'no': 0.3
      },
      issues: {
        'none': 1.0,
        'control-panel': 0.8,
        'pump': 0.7,
        'motor': 0.5,
        'drum': 0.4,
        'other': 0.6
      },
      damages: {
        'none': 1.0,
        'rust': 0.8,
        'dents': 0.9,
        'broken-door': 0.6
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
  }
};
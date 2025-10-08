// Local data initialization - no database required
// All data is managed locally in the browser

import { questionnaireConfigs } from './questionnaires';
import { extendedQuestionnaireConfigs } from './questionnaires-extended';

// Initialize all questionnaire and pricing data locally
export async function initializeAllData() {
  try {
    console.log('Initializing local questionnaire and pricing data...');
    
    // Simulate async initialization
    await new Promise(resolve => setTimeout(resolve, 100));
    
    // All questionnaires are already available in local modules
    const totalQuestionnaireCount = Object.keys({
      ...questionnaireConfigs,
      ...extendedQuestionnaireConfigs
    }).length;
    
    console.log(`✅ Local data initialized successfully with ${totalQuestionnaireCount} questionnaires`);
    console.log('Available categories:');
    Object.keys({ ...questionnaireConfigs, ...extendedQuestionnaireConfigs }).forEach(category => {
      console.log(`  - ${category}`);
    });
    
    return true;
  } catch (error) {
    console.error('❌ Error during local initialization:', error);
    return false;
  }
}

// Call this function when the app loads - always succeeds for local version
export async function ensureDataInitialized() {
  console.log('✅ Using local data service - no backend required');
  
  // Initialize local data
  return await initializeAllData();
}
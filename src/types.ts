export interface LesionHotspot {
  id: string;
  xPercent: number; // 0 - 100
  yPercent: number; // 0 - 100
  widthPercent: number;
  heightPercent: number;
  label: string;
  confidence: number; // 0 - 100
  severity: 'mild' | 'moderate' | 'severe';
  tissueCondition: string;
}

export interface DiagnosisResult {
  id: string;
  plantName: string;
  commonName: string;
  diseaseName: string;
  pathogenTaxonomy: string;
  pathogenType: 'fungal' | 'bacterial' | 'viral' | 'pest' | 'abiotic' | 'healthy';
  confidence: number;
  status: 'healthy' | 'warning' | 'critical';
  summary: string;
  biologicalExplanation: string;
  chlorophyllIndex: string;
  turgorPressure: string;
  necrosisRisk: string;
  inferenceTimeMs: number;
  modelIdentifier: string;
  imageUrl: string;
  heatmapUrl?: string;
  lesions: LesionHotspot[];
  symptoms: string[];
  treatmentGuidance: {
    immediateAction: string;
    biologicalTreatment: string[];
    clinicalFungicide: string[];
    quarantineRequired: boolean;
  };
  preventionProtocols: string[];
  climateRequirements: {
    optimalHumidity: string;
    optimalTemp: string;
    lightingAdjustment: string;
  };
}

export interface CareProtocol {
  id: 'care' | 'watering' | 'soil' | 'prevention';
  title: string;
  emoji: string;
  shortSummary: string;
  heroBadge: string;
  actionText: string;
  overview: string;
  steps: {
    title: string;
    instruction: string;
    frequency: string;
    caution?: string;
  }[];
  specifications: {
    label: string;
    value: string;
  }[];
  recommendedTools: string[];
}

export interface LearningArticle {
  id: string;
  title: string;
  category: 'Pathology' | 'Care Protocol' | 'Substrates' | 'Hydration' | 'Biocontrol';
  icon: string;
  badgeBg: string;
  badgeText: string;
  readTime: string;
  excerpt: string;
  fullBody: string[];
  keyTakeaways: string[];
  actionableTips: string[];
}

export interface SpecimenPreset {
  id: string;
  name: string;
  plantSpecies: string;
  diseaseLabel: string;
  thumbnail: string;
  imageUrl: string;
  heatmapUrl: string;
  diagnosis: DiagnosisResult;
}

export interface PlantCareDetails {
  watering: string;
  fertilization: string;
  sunlight: string;
  pruning: string;
  soil: string;
  pestPrevention: string;
}

export interface PlantDiseaseInfo {
  name: string;
  symptoms: string;
  prevention: string;
  treatment: string;
}

export interface Plant {
  id: string;
  name: string;
  scientificName: string;
  model: string;
  category: 'Vegetable' | 'Fruit' | 'Grain' | 'Ornamental';
  sunlight: string;
  water: string;
  soil: string;
  temperature: string;
  growthPeriod: string;
  difficulty: 'Easy' | 'Moderate' | 'Challenging';
  description: string;
  overview: string;
  careGuide: PlantCareDetails;
  commonDiseases: PlantDiseaseInfo[];
  commonPests: string[];
  relatedCareProtocolId: 'care' | 'watering' | 'soil' | 'prevention';
  relatedArticleId: string;
  botanicalStyle: {
    leafColor: number;
    accentColor: number;
    stemColor: number;
    type: 'tomato' | 'potato' | 'apple' | 'corn' | 'pepper' | 'grape' | 'strawberry' | 'rose';
  };
}

import { CareProtocol, DiagnosisResult, LearningArticle, SpecimenPreset } from '../types';

export const MONSTERA_EARLY_BLIGHT_IMG =
  'https://lh3.googleusercontent.com/aida-public/AB6AXuCN6pckZQpXQL4t0lJYnKKcy9_U-pVfJ9_ZC9Z0hc4N3EDz8M2c362zbJXJXI9d_uTM3otu8SeVuqfk9JYBKONECbtT1e97VI_dvCvZTSZzgOFalG38JCOr-UW7z_Rzmo6ZKs9eMM_pbUaH-chwDFYOgvsqW1syUMqt66JbKPXWrSetS0CKlJR7yLgx0tdkDPP3hsCCN1ZEyJ_plMY3o-_QNWhVtJxuE94TBWCmIAfHALBTwqNn6-3v';

export const FIDDLE_LEAF_RGB_IMG =
  'https://lh3.googleusercontent.com/aida-public/AB6AXuDrtiD79ItLczSuYn0bKLlRPbO10Rm7sEecNttrZUu4tVXiH0W0jEu-f0Rmywg-tRm443_hXcdeXLhXN-mwFf0XfuOZar-22Yo8EccwtNnnEnZBpErGrtHlUou1UHagK07So7BPxdfrX_N4R_MEaWhJeGGaK8naOfT5cpywH9xcH-x5kq7CJQOR3S3ZoCoIotjxyaddWMRnj0OlGXQmJueQJjnw7Ohb4kN9WQZxRrzFrTFIf1MWCaNu';

export const PATHOGEN_HEATMAP_IMG =
  'https://lh3.googleusercontent.com/aida-public/AB6AXuAttW6TAvpbSQN8VGghGj1N2el971jtyESRy3ojleydmEdV2dt7XhMGZzfT6ItFiXkame0jMtlIovHTQnR2EhQ68b0ca1Jpqseb_BhsOcfpttL8o6hivg4KXRlgcwnCzujdE78qJKRu8PM8PpmneKtkVSnAmE8RQKnN659pEGqAgKg7Z7QaCMBBHCmWxYq4c6BreWbqgpXfAXSEteoz1wwmaKTLVa2L_ruh7zRH3VVZS228ZtIPaN3j';

export const SPECIMEN_PRESETS: SpecimenPreset[] = [
  {
    id: 'early-blight-monstera',
    name: 'Monstera Deliciosa (Infected)',
    plantSpecies: 'Monstera deliciosa',
    diseaseLabel: 'Early Blight (Alternaria solani)',
    thumbnail: MONSTERA_EARLY_BLIGHT_IMG,
    imageUrl: MONSTERA_EARLY_BLIGHT_IMG,
    heatmapUrl: PATHOGEN_HEATMAP_IMG,
    diagnosis: {
      id: 'diag-001',
      plantName: 'Swiss Cheese Plant (Monstera deliciosa)',
      commonName: 'Monstera',
      diseaseName: 'Early Blight',
      pathogenTaxonomy: 'Alternaria solani / Alternaria alternata',
      pathogenType: 'fungal',
      confidence: 96.8,
      status: 'warning',
      summary:
        'Concentric dark necrotic lesions with chlorotic yellow halo margins detected along the mid-rib and interveinal laminae.',
      biologicalExplanation:
        'Alternaria solani is an opportunistic fungal pathogen that germinates when warm temperatures (24-29°C) coincide with extended foliage wetness. Spores penetrate stomatal pores or micro-abrasions on the leaf cuticle, producing alternaric acid which breaks down surrounding chlorophyll and triggers localized necrosis.',
      chlorophyllIndex: 'Normal (0.78 SPAD)',
      turgorPressure: '98.2% Optimal',
      necrosisRisk: '< 1.4% spreading',
      inferenceTimeMs: 142,
      modelIdentifier: 'AgroVision-X4 (Convolutional Spectral)',
      imageUrl: MONSTERA_EARLY_BLIGHT_IMG,
      heatmapUrl: PATHOGEN_HEATMAP_IMG,
      lesions: [
        {
          id: 'lesion-1',
          xPercent: 24,
          yPercent: 28,
          widthPercent: 28,
          heightPercent: 24,
          label: 'LESION_A [96.8%]',
          confidence: 96.8,
          severity: 'moderate',
          tissueCondition: 'Concentric concentric necrosis with yellow halo',
        },
        {
          id: 'lesion-2',
          xPercent: 62,
          yPercent: 60,
          widthPercent: 22,
          heightPercent: 20,
          label: 'MARGIN_B [91.2%]',
          confidence: 91.2,
          severity: 'mild',
          tissueCondition: 'Early fungal spore colony forming along secondary vein',
        },
      ],
      symptoms: [
        'Concentric "bullseye" rings with dark brown necrotic centers',
        'Chlorotic yellow halos surrounding dead foliage tissue',
        'Premature yellowing of basal leaves',
        'Localized cellular dehydration around infected margins',
      ],
      treatmentGuidance: {
        immediateAction:
          'Prune the most heavily infected leaf sections with sterilized shears (70% isopropyl alcohol). Avoid wetting the leaves during watering.',
        biologicalTreatment: [
          'Apply cold-pressed organic Neem oil solution (0.5% emulsion with warm water) every 5-7 days',
          'Spray Bacillus subtilis (beneficial biological biofungicide) to colonize leaf surface and suppress fungal hyphae',
          'Sprinkle horticultural copper soap spray on undersides of remaining leaves',
        ],
        clinicalFungicide: [
          'Chlorothalonil or Mancozeb broad-spectrum contact fungicide if infection exceeds 25% of canopy',
          'Azoxystrobin systemic fungicide for greenhouse or commercial settings',
        ],
        quarantineRequired: true,
      },
      preventionProtocols: [
        'Water exclusively at the base of the plant into the substrate, never over foliage',
        'Enhance room air circulation using a gentle oscillating fan to reduce leaf moisture dwell-time below 2 hours',
        'Sterilize gardening shears before and after trimming infected specimens',
        'Maintain relative ambient humidity between 45% - 60% during warm months',
      ],
      climateRequirements: {
        optimalHumidity: '50% - 60% RH',
        optimalTemp: '20°C - 25°C (68°F - 77°F)',
        lightingAdjustment: 'Bright indirect daylight; avoid scorching direct UV',
      },
    },
  },
  {
    id: 'healthy-ficus',
    name: 'Ficus Lyrata (Pristine Leaf)',
    plantSpecies: 'Ficus lyrata (Fiddle Leaf Fig)',
    diseaseLabel: 'Pristine Health (No Pathogens)',
    thumbnail: FIDDLE_LEAF_RGB_IMG,
    imageUrl: FIDDLE_LEAF_RGB_IMG,
    heatmapUrl: PATHOGEN_HEATMAP_IMG,
    diagnosis: {
      id: 'diag-002',
      plantName: 'Fiddle Leaf Fig (Ficus lyrata)',
      commonName: 'Fiddle Leaf Fig',
      diseaseName: 'Healthy Foliage',
      pathogenTaxonomy: 'Negative for pathogens (Foliar integrity: Optimal)',
      pathogenType: 'healthy',
      confidence: 99.4,
      status: 'healthy',
      summary:
        'Uniform cuticle pigmentation with high chlorophyll density. Robust venation with no signs of fungal hyphae, bacterial spotting, or mite webbing.',
      biologicalExplanation:
        'Stomatal distribution is clear, turgor pressure is well balanced at 98.4%, and photosynthetic electron transport capacity is unimpeded. Cuticular wax layer is intact and serving as an active hydrophobic barrier against aerial pathogens.',
      chlorophyllIndex: 'Optimal (0.91 SPAD)',
      turgorPressure: '98.4% Optimal',
      necrosisRisk: '0.0%',
      inferenceTimeMs: 118,
      modelIdentifier: 'AgroVision-X4 (Convolutional Spectral)',
      imageUrl: FIDDLE_LEAF_RGB_IMG,
      heatmapUrl: PATHOGEN_HEATMAP_IMG,
      lesions: [],
      symptoms: [
        'Vibrant emerald green leaf color across entire blade',
        'Distinct, prominent raised pale veins with no vascular browning',
        'Firm, upright leaf orientation demonstrating healthy cell turgor',
      ],
      treatmentGuidance: {
        immediateAction: 'No curative treatment required. Maintain current care schedule.',
        biologicalTreatment: [
          'Gently wipe dust off leaf blades monthly with a damp microfiber cloth to maximize photosynthetic absorption',
          'Apply mild kelp/seaweed extract foliar spray every 6 weeks for micronutrient vigor',
        ],
        clinicalFungicide: ['Not required'],
        quarantineRequired: false,
      },
      preventionProtocols: [
        'Ensure planter pot has free-flowing drainage holes to prevent anaerobic root stress',
        'Rotate plant 90 degrees monthly for symmetrical canopy growth',
        'Maintain consistent soil drying cycle (top 2-3 inches dry before watering)',
      ],
      climateRequirements: {
        optimalHumidity: '55% - 70% RH',
        optimalTemp: '18°C - 26°C (65°F - 78°F)',
        lightingAdjustment: 'Consistent bright filtered sun near an east- or south-facing window',
      },
    },
  },
  {
    id: 'powdery-mildew',
    name: 'Begonia / Rose (Powdery Mildew)',
    plantSpecies: 'Begonia maculata',
    diseaseLabel: 'Powdery Mildew (Podosphaera / Erysiphe)',
    thumbnail: MONSTERA_EARLY_BLIGHT_IMG,
    imageUrl: MONSTERA_EARLY_BLIGHT_IMG,
    heatmapUrl: PATHOGEN_HEATMAP_IMG,
    diagnosis: {
      id: 'diag-003',
      plantName: 'Polka Dot Begonia (Begonia maculata)',
      commonName: 'Begonia',
      diseaseName: 'Powdery Mildew',
      pathogenTaxonomy: 'Erysiphales sp. (Obligate biotrophic ascomycete)',
      pathogenType: 'fungal',
      confidence: 94.2,
      status: 'warning',
      summary:
        'Superficial white powdery mycelium patches spreading on upper adaxial leaf surfaces with curling leaf margins.',
      biologicalExplanation:
        'Powdery mildew fungi do not require standing water to germinate, flourishing in high atmospheric humidity coupled with stagnant airflow. Haustoria penetrate epidermal cells to drain nutrients without killing host cells immediately.',
      chlorophyllIndex: 'Suppressed (0.62 SPAD)',
      turgorPressure: '89.5% Sub-optimal',
      necrosisRisk: '6.8% progressive',
      inferenceTimeMs: 135,
      modelIdentifier: 'AgroVision-X4 (Convolutional Spectral)',
      imageUrl: MONSTERA_EARLY_BLIGHT_IMG,
      heatmapUrl: PATHOGEN_HEATMAP_IMG,
      lesions: [
        {
          id: 'lesion-pm-1',
          xPercent: 35,
          yPercent: 20,
          widthPercent: 30,
          heightPercent: 25,
          label: 'MYCELIUM_PATCH [94.2%]',
          confidence: 94.2,
          severity: 'moderate',
          tissueCondition: 'White talcum-like fungal mat covering epidermal cells',
        },
      ],
      symptoms: [
        'White or grayish powdery dusting on upper leaf surfaces',
        'Leaf edges curling upward or distorting',
        'Dull, chalky foliage texture with premature leaf drop',
      ],
      treatmentGuidance: {
        immediateAction:
          'Isolate plant from companions. Increase air exchange around plant immediately.',
        biologicalTreatment: [
          'Potassium bicarbonate spray (3g per 1L water with a drop of castile soap) to alter surface pH',
          'Diluted milk spray (40% whole milk, 60% water) exposed to bright daylight creates natural antiseptic radicals',
          'Sulfur vapor or dusting for severe persistent fungal colonies',
        ],
        clinicalFungicide: [
          'Myclobutanil or Trifloxystrobin for systemic fungal suppression',
        ],
        quarantineRequired: true,
      },
      preventionProtocols: [
        'Space plants at least 12 inches apart to allow cross-ventilation',
        'Lower relative night-time humidity below 75%',
        'Avoid over-fertilizing with high-nitrogen foods which produce soft, susceptible foliage',
      ],
      climateRequirements: {
        optimalHumidity: '40% - 50% RH',
        optimalTemp: '20°C - 24°C (68°F - 75°F)',
        lightingAdjustment: 'Moderate indirect light with gentle fan breeze',
      },
    },
  },
];

export const CARE_PROTOCOLS: CareProtocol[] = [
  {
    id: 'care',
    title: 'Plant Care',
    emoji: '🌱',
    shortSummary:
      'Everyday horticultural maintenance, pruning routines, light orientation adjustments, and seasonal foliage wiping.',
    heroBadge: 'ROUTINE MAINTENANCE',
    actionText: 'View Care Routine',
    overview:
      'Holistic plant wellness begins with proactive daily and weekly maintenance routines designed to eliminate environmental stressors before pathogens can take hold.',
    steps: [
      {
        title: 'Foliage Inspection & Dust Cleansing',
        instruction:
          'Wipe broad leaves with a damp micro-fiber towel using tepid water every 2-3 weeks to restore full photon absorption for photosynthesis.',
        frequency: 'Bi-weekly',
      },
      {
        title: 'Sterile Pruning of Senescent Leaves',
        instruction:
          'Trim yellowing bottom foliage flush to the main stem using bypass pruners sterilized with 70% isopropyl alcohol.',
        frequency: 'As needed',
        caution: 'Never prune more than 20% of active canopy volume at one time.',
      },
      {
        title: 'Canopy Phototropism Rotation',
        instruction:
          'Rotate containers 90 degrees clockwise every 7-10 days to encourage uniform chlorophyll distribution and prevent one-sided leaning.',
        frequency: 'Weekly',
      },
      {
        title: 'Microclimatic Air Circulation',
        instruction:
          'Ensure gentle air exchange using ceiling or oscillating fans to disrupt fungal spore boundary layers without blowing cold drafts.',
        frequency: 'Continuous / Low',
      },
    ],
    specifications: [
      { label: 'Recommended Photoperiod', value: '12 - 14 Hours Indirect Light' },
      { label: 'PPFD Range for Tropicals', value: '150 - 300 µmol/m²/s' },
      { label: 'Leaf Cleansing Agent', value: 'Distilled water or dilute neem solution' },
      { label: 'Pruning Sanitizer', value: '70% Isopropyl alcohol' },
    ],
    recommendedTools: [
      'Ergonomic carbon-steel bypass pruners',
      'Ultra-fine microfiber dusting mitt',
      'Digital lux / PAR light meter',
    ],
  },
  {
    id: 'watering',
    title: 'Watering',
    emoji: '💧',
    shortSummary:
      'Tailored moisture requirements, drainage velocity assessments, and adaptive micro-climatic seasonal schedules.',
    heroBadge: 'HYDRATION CALIBRATION',
    actionText: 'Moisture Schedules',
    overview:
      'Over 80% of domestic plant demise stems from improper hydration velocity or waterlogged substrate environments that induce root suffocation and pythium fungal rot.',
    steps: [
      {
        title: 'Soil Sub-Layer Moisture Verification',
        instruction:
          'Insert an optical moisture meter or wooden probe 2-3 inches into the root ball. Never water based solely on surface dry appearance.',
        frequency: 'Prior to each watering',
      },
      {
        title: 'The Soak-and-Drain Technique',
        instruction:
          'Pour room-temperature filtered or dechlorinated water evenly across the entire surface until 10-15% drains through the pot base.',
        frequency: 'Every 7 - 12 days (Species dependent)',
      },
      {
        title: 'Evacuate Saucer Effluent',
        instruction:
          'Empty water pooling in the collection saucer after 20 minutes to prevent capillary back-siphoning and anaerobic root rot.',
        frequency: 'Post-watering check',
        caution: 'Never let root balls sit submerged in stale drainage runoff.',
      },
      {
        title: 'Seasonal Winter Reduction',
        instruction:
          'Cut watering cadence by 30-50% during dormant autumn and winter months when evaporation and transpiration slow down.',
        frequency: 'Seasonal transition',
      },
    ],
    specifications: [
      { label: 'Water Temperature', value: '18°C - 22°C (Room Temp)' },
      { label: 'Ideal Water TDS', value: '< 150 ppm (Dechlorinated)' },
      { label: 'Substrate Dryness Target', value: 'Top 50% dry for Monstera/Ficus' },
      { label: 'Drainage Percentage', value: '10% - 15% runoff volume' },
    ],
    recommendedTools: [
      'Long-neck precision stainless watering can',
      'Digital capacitive soil moisture probe',
      'Rainwater / Dechlorinated RO filter system',
    ],
  },
  {
    id: 'soil',
    title: 'Soil & Substrate',
    emoji: '🌍',
    shortSummary:
      'Substrate aeration checks, mycorrhizal biome balance, pH precision adjustments, and optimal organic nutrient mixes.',
    heroBadge: 'RHIZOSPHERE BIOCHEMISTRY',
    actionText: 'Substrate Guide',
    overview:
      'The rhizosphere provides structural anchoring, gas exchange, and symbiotic microbial networks essential for nutrient uptake and innate disease resistance.',
    steps: [
      {
        title: 'Aeration & Macropore Formulation',
        instruction:
          'Blend high-porosity aroid potting mix: 40% chunky pine bark, 25% coco coir, 20% coarse perlite or pumice, and 15% horticultural charcoal.',
        frequency: 'Repotting foundation',
      },
      {
        title: 'Rhizosphere pH Balancing',
        instruction:
          'Verify run-off pH sits within the optimal nutrient absorption sweet spot of 5.8 - 6.5. Amend with sulfur or dolomite lime if skewed.',
        frequency: 'Every 2 months',
      },
      {
        title: 'Mycorrhizal Bio-Inoculation',
        instruction:
          'Inoculate fresh substrate with Glomus intraradices beneficial mycorrhizae to boost root phosphorus uptake by up to 300%.',
        frequency: 'At potting / repotting',
      },
      {
        title: 'Substrate Leaching',
        instruction:
          'Flush substrate with copious pure water to wash out accumulated mineral fertilizer salts that cause leaf margin tip burn.',
        frequency: 'Every 90 days',
      },
    ],
    specifications: [
      { label: 'Target Substrate pH', value: '5.8 - 6.5 (Mildly Acidic)' },
      { label: 'Macroporosity Air Void', value: '20% - 25% Air Filled Porosity' },
      { label: 'Bark Chunk Sizing', value: '1/4" to 1/2" horticultural grade' },
      { label: 'Cation Exchange (CEC)', value: 'Moderate to High' },
    ],
    recommendedTools: [
      'Direct-soil needle probe pH meter',
      'Horticultural coarse horticultural perlite (#3)',
      'Granular endomycorrhizal root inoculant',
    ],
  },
  {
    id: 'prevention',
    title: 'Prevention',
    emoji: '🛡',
    shortSummary:
      'Proactive organic barrier shields, neem oil ratios, beneficial insects, and quarantine protocols for new plants.',
    heroBadge: 'BIOCONTROL & IMMUNITY',
    actionText: 'Defense Strategy',
    overview:
      'The most potent botanical remedy is early prophylactic exclusion: intercepting fungal spores, aphid crawlers, and spider mite colonies before exponential outbreaks.',
    steps: [
      {
        title: 'New Specimen 14-Day Quarantine',
        instruction:
          'Isolate all newly acquired nursery specimens in a separate room for 14 days, inspecting leaf undersides and stem nodes with a 10x loupe.',
        frequency: 'Every new plant purchase',
      },
      {
        title: 'Prophylactic Botanical Emulsion',
        instruction:
          'Spray foliage every 14 days with cold-pressed organic neem oil (5ml) and pure castile soap (2ml) per liter of water as an anti-feedant barrier.',
        frequency: 'Bi-weekly preventative',
      },
      {
        title: 'Biological Beneficial Allies',
        instruction:
          'Deploy predatory mites (Phytoseiulus persimilis or Amblyseius swirskii) to naturally police foliage against thrips and two-spotted spider mites.',
        frequency: 'Seasonal / Spring release',
      },
      {
        title: 'Sterile Tool Hygiene',
        instruction:
          'Flame or wipe cutting tools with 70% alcohol between cuts on different plant specimens to stop sap-borne viral and bacterial transmission.',
        frequency: 'Every single cut',
      },
    ],
    specifications: [
      { label: 'Quarantine Duration', value: '14 - 21 Days minimum' },
      { label: 'Neem Emulsion Concentration', value: '0.5% (5ml/L) Active Azadirachtin' },
      { label: 'Optimum Predatory Temp', value: '20°C - 28°C' },
      { label: 'Disinfectant Agent', value: '70% Isopropyl Alcohol' },
    ],
    recommendedTools: [
      'Continuous ultra-fine compression spray bottle',
      '10x/30x botanical inspection jewelers loupe',
      'Yellow sticky bio-monitoring cards',
    ],
  },
];

export const LEARNING_ARTICLES: LearningArticle[] = [
  {
    id: 'common-diseases',
    title: 'Common Plant Diseases: Identification & Triage',
    category: 'Pathology',
    icon: 'coronavirus',
    badgeBg: 'bg-red-500/15',
    badgeText: 'text-red-600 dark:text-red-400',
    readTime: '4 min read',
    excerpt:
      'Detect early symptoms of Powdery Mildew, Rust, and Leaf Spot before irreversible fungal spread occurs.',
    fullBody: [
      'Early blight and foliar leaf spots are predominantly caused by Alternaria, Cercospora, or Septoria fungal spores. They begin as micro-punctures on older leaves, forming concentric ring structures as the mycelium expands outward.',
      'Bacterial leaf spots differ from fungal spots by their water-soaked appearance and angular borders constrained by leaf veins. When wet, bacterial lesions may exude bacterial ooze that turns glossy when dried.',
      'Prompt intervention prevents spore sporulation: removing affected foliage, sanitizing pruning shears, and maintaining dry leaf surfaces halts 90% of household plant disease vectors.',
    ],
    keyTakeaways: [
      'Fungal spots show concentric rings; bacterial spots appear angular and water-soaked.',
      'Moist leaves act as fungal spore incubators; keep water off the leaf blades.',
      'Immediately isolate symptomatic specimens to prevent cross-contamination.',
    ],
    actionableTips: [
      'Use 70% rubbing alcohol to wipe blades between every cut.',
      'Dust sulfur or spray bio-fungicide containing Bacillus subtilis on neighboring leaves.',
    ],
  },
  {
    id: 'healthy-care',
    title: 'Healthy Plant Care: Light, Air & Circadian Equilibrium',
    category: 'Care Protocol',
    icon: 'wb_sunny',
    badgeBg: 'bg-emerald-500/15',
    badgeText: 'text-emerald-700 dark:text-emerald-400',
    readTime: '5 min read',
    excerpt:
      'Balancing circadian lighting, relative humidity thresholds, and seasonal temperature maintenance.',
    fullBody: [
      'Indoor foliage relies on photoperiods aligned with natural diurnal rhythms. Plants require a distinct rest phase (darkness) for cellular respiration and starch translocation from leaves into root systems.',
      'Filtered ambient illumination measured between 200 and 400 foot-candles (FC) supports lush photosynthesis without bleaching photoprotective carotenoid pigments.',
      'Microclimate humidity is best maintained through whole-room evaporative humidifiers rather than surface misting, which elevates fungal disease risk.',
    ],
    keyTakeaways: [
      'Plants need 8-10 hours of darkness daily for starch transport and metabolic rest.',
      'Misting creates transient wetness that encourages spore germination without raising real air humidity.',
      'Use full-spectrum LED fixtures with high CRI (>90) for indoor supplemental lighting.',
    ],
    actionableTips: [
      'Group plants together on pebble humidity trays to generate collective microclimates.',
      'Check light levels with your smartphone camera and a lux meter app.',
    ],
  },
  {
    id: 'soil-basics',
    title: 'Soil Basics: Drainage, Mycorrhizae & Bio-Aggregates',
    category: 'Substrates',
    icon: 'compost',
    badgeBg: 'bg-amber-500/15',
    badgeText: 'text-amber-700 dark:text-amber-400',
    readTime: '6 min read',
    excerpt:
      'Mastering drainage ratios, perlite mixtures, organic micro-biome vitality, and non-burning fertilizer cycles.',
    fullBody: [
      'Standard bagged potting soil often compacts within 6 months, collapsing the vital pore spaces required for root oxygen exchange. Roots consume oxygen during respiration to synthesize ATP needed for active ion transport.',
      'An ideal aroid and tropical substrate incorporates 30-50% coarse components such as horticultural pumice, orchid fir bark, and activated biochar to maintain permanent aeration channels.',
      'Beneficial fungi (mycorrhizae) intertwine with fine root hairs, creating an extended underground hyphal network that scavenges micronutrients in exchange for plant photosynthates.',
    ],
    keyTakeaways: [
      'Root systems breathe oxygen: soil compaction suffocates roots faster than nutrient deficiency.',
      'Chunky aggregates (bark, perlite, pumice) prevent water retention in the pot bottom.',
      'Flush potting soil with clean water every quarter to dissolve fertilizer salt crusts.',
    ],
    actionableTips: [
      'Always include at least 25% coarse perlite or pumice in every houseplant mix.',
      'Never press wet soil down tightly around root balls when repotting.',
    ],
  },
  {
    id: 'watering-guide',
    title: 'The Hydration Guide: Eliminating Root Rot Permanently',
    category: 'Hydration',
    icon: 'water_drop',
    badgeBg: 'bg-teal-500/15',
    badgeText: 'text-teal-700 dark:text-teal-400',
    readTime: '4 min read',
    excerpt:
      'Preventing anaerobic root rot through soak-and-dry techniques and seasonal frequency adjustments.',
    fullBody: [
      'Overwatering is not caused by applying too much volume at once; it is caused by watering too frequently, leaving the root zone continuously saturated without dry respiration intervals.',
      'Anaerobic Pythium and Phytophthora water molds proliferate in low-oxygen mud. They dissolve outer root sheaths, leaving stringy, brown, foul-smelling root skeletons unable to take up moisture.',
      'The soak-and-drain method flushes old carbon dioxide out of the pot while drawing fresh atmospheric oxygen down through the soil profile as water drains out.',
    ],
    keyTakeaways: [
      'Water thoroughly until runoff emerges, then allow top soil to dry appropriately.',
      'Never let decorative cachepots hold stagnant drainage runoff for more than 30 minutes.',
      'Water use drops dramatically during autumn and winter; scale back frequency accordingly.',
    ],
    actionableTips: [
      'Lift your pot to gauge weight: a dry plant feels noticeably featherweight.',
      'Always use pots with functional drainage holes.',
    ],
  },
  {
    id: 'pest-management',
    title: 'Pest Management: Biocontrol & Organic Deterrents',
    category: 'Biocontrol',
    icon: 'bug_report',
    badgeBg: 'bg-emerald-600/15',
    badgeText: 'text-emerald-800 dark:text-emerald-300',
    readTime: '5 min read',
    excerpt:
      'Eradicating aphids, thrips, and spider mites using gentle insecticidal soaps and organic deterrents.',
    fullBody: [
      'Common indoor plant pests include two-spotted spider mites (Tetranychus urticae), greenhouse thrips, scale insects, and mealybugs. Because natural outdoor predators are absent indoors, pest populations can multiply unchecked.',
      'Spider mites thrive in dry, warm atmospheres (<40% humidity). Their micro-webbing and stippling on leaf undersides can be countered by raising humidity and washing leaves with insecticidal soap.',
      'Beneficial biological control agents—such as green lacewing larvae, predatory mites, and beneficial nematodes—provide surgical, non-toxic suppression without harming beneficial mycorrhizae.',
    ],
    keyTakeaways: [
      'Check leaf undersides weekly with a 10x magnifier for early webbing or stippling.',
      'Insecticidal potassium salts dissolve pest exoskeletons on direct contact.',
      'Quarantine newly purchased plants for 2 to 3 weeks before introducing them to your collection.',
    ],
    actionableTips: [
      'Rinse heavily infested plants in the shower with a gentle lukewarm spray to knock off 75% of bugs.',
      'Apply cold-pressed neem oil in the evening to prevent leaf burn from bright light.',
    ],
  },
];

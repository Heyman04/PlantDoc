import { Plant } from '../types';

export const PLANTS_DATA: Plant[] = [
  {
    id: 'tomato',
    name: 'Tomato',
    scientificName: 'Solanum lycopersicum',
    model: '/models/plants/tomato.glb',
    category: 'Vegetable',
    sunlight: 'Full Sun (6-8 hours daily)',
    water: 'Medium Water (1-2 inches/week)',
    soil: 'Well-drained, rich loamy soil (pH 6.2 - 6.8)',
    temperature: '18°C - 29°C (65°F - 85°F)',
    growthPeriod: '60 - 85 days from transplant',
    difficulty: 'Easy',
    description:
      'Learn about tomato growth, common diseases, soil requirements, and plant care.',
    overview:
      'Tomatoes are warm-season nightshade perennials cultivated globally as annuals. Known for their vigorous indeterminate or determinate vine habits, high potassium demands, and vulnerability to fungal foliar blights during periods of high humidity.',
    careGuide: {
      watering:
        'Water consistently at the root zone in early morning to prevent fungal germination on foliage. Avoid erratic watering cycles to prevent blossom end rot and fruit splitting.',
      fertilization:
        'Feed with a balanced organic compost at planting, switching to high phosphorus and potassium formulation once first blossom clusters set.',
      sunlight:
        'Requires minimum 6 to 8 hours of direct unfiltered sunlight to foster strong photosynthesis and lycopene synthesis in developing fruit.',
      pruning:
        'Pinch non-flowering sucker shoots emerging between the main stem and leaf branches to focus vine energy into primary fruit clusters and maximize canopy airflow.',
      soil:
        'Deep, porous loam with generous organic worm humus or compost. Good drainage is paramount to protect roots from anaerobic pathogens.',
      pestPrevention:
        'Companion plant with French marigolds and basil to repel hornworms and nematodes. Inspect leaf undersides regularly for early aphid clusters.',
    },
    commonDiseases: [
      {
        name: 'Early Blight (Alternaria solani)',
        symptoms:
          'Concentric brown bullseye target rings on lower foliage, progressing upwards with distinct chlorotic yellow margins.',
        prevention:
          'Ensure 24-inch spacing between vines, avoid overhead wetting, and rotate solanaceous crops every 3 years.',
        treatment:
          'Prune affected bottom leaves with alcohol-sanitized shears and apply copper hydroxide or Bacillus subtilis biofungicide.',
      },
      {
        name: 'Late Blight (Phytophthora infestans)',
        symptoms:
          'Water-soaked dark lesions spreading rapidly across leaves and stems, with cottony white fungal growth on undersides in humid mornings.',
        prevention:
          'Select resistant cultivars, eliminate potato cull piles nearby, and maintain dry foliage.',
        treatment:
          'Remove infected plants immediately to protect neighbors. Treat surrounding specimens with protectant bio-fungicides.',
      },
      {
        name: 'Blossom End Rot',
        symptoms:
          'Sunken, leathery black patch at the blossom apex of the green or ripening fruit.',
        prevention:
          'Maintain consistent substrate moisture to facilitate steady root calcium absorption; test soil pH to ensure it stays between 6.2 - 6.8.',
        treatment:
          'Apply calcium nitrate foliar spray and mulch soil with organic straw to retain moisture stability.',
      },
    ],
    commonPests: ['Tomato Hornworm', 'Aphids', 'Whiteflies', 'Spider Mites'],
    relatedCareProtocolId: 'watering',
    relatedArticleId: 'common-diseases',
    botanicalStyle: {
      leafColor: 0x2e7d32,
      accentColor: 0xef4444, // red ripe fruit
      stemColor: 0x1b5e20,
      type: 'tomato',
    },
  },
  {
    id: 'potato',
    name: 'Potato',
    scientificName: 'Solanum tuberosum',
    model: '/models/plants/potato.glb',
    category: 'Vegetable',
    sunlight: 'Full Sun (6+ hours)',
    water: 'Medium (1 - 1.5 inches/week)',
    soil: 'Loose, acidic sandy loam (pH 5.0 - 6.0)',
    temperature: '15°C - 20°C (60°F - 70°F)',
    growthPeriod: '70 - 120 days depending on variety',
    difficulty: 'Easy',
    description:
      'Explore tuber development, hilling techniques, blight defense, and optimal harvest indicators.',
    overview:
      'Potatoes are starchy tuberous crops belonging to the Solanaceae family. They flourish in cool-season temperate conditions, requiring systematic soil hilling to shelter subterranean tubers from light exposure and solanine accumulation.',
    careGuide: {
      watering:
        'Keep soil evenly moist especially during tuber initiation and flowering stages. Taper watering slightly 2 weeks prior to harvest to toughen skins.',
      fertilization:
        'Incorporate well-rotted manure or 5-10-10 organic fertilizer prior to planting. Avoid excessive nitrogen which fosters excessive green foliage over tuber yield.',
      sunlight:
        'Needs ample direct sunlight for robust foliar growth, though the expanding tubers below ground must remain shielded from light.',
      pruning:
        'No foliage pruning required; hill up surrounding soil or straw around stems when plants reach 8 inches tall to protect swelling potatoes.',
      soil:
        'Light, well-drained acidic soil prevents common scab. Heavy clay must be amended with perlite and leaf compost to prevent deformed tubers.',
      pestPrevention:
        'Apply floating row covers during early sprout emergence to exclude Colorado potato beetles. Mulch with straw to hinder flea beetles.',
    },
    commonDiseases: [
      {
        name: 'Potato Scab (Streptomyces scabies)',
        symptoms:
          'Rough, corky, pitted lesions on tuber skins without harming the interior flesh.',
        prevention:
          'Maintain substrate pH below 5.2 and keep soil consistently moist during the first 6 weeks of tuber formation.',
        treatment:
          'Acidify alkaline soils with elemental agricultural sulfur; plant certified scab-resistant seed potatoes.',
      },
      {
        name: 'Blackleg & Soft Rot (Pectobacterium spp.)',
        symptoms:
          'Inky black decay at the stem base near the soil line with wilting yellowed top growth.',
        prevention:
          'Plant only certified pathogen-free seed pieces in well-drained warm soil (above 10°C).',
        treatment:
          'Rogue out and destroy infected plants promptly; sanitize all agricultural tools thoroughly.',
      },
    ],
    commonPests: ['Colorado Potato Beetle', 'Wireworms', 'Flea Beetles', 'Leafhoppers'],
    relatedCareProtocolId: 'soil',
    relatedArticleId: 'soil-nutrients',
    botanicalStyle: {
      leafColor: 0x33691e,
      accentColor: 0xa16207, // earthy tuber / violet flower
      stemColor: 0x1b5e20,
      type: 'potato',
    },
  },
  {
    id: 'apple',
    name: 'Apple',
    scientificName: 'Malus domestica',
    model: '/models/plants/apple.glb',
    category: 'Fruit',
    sunlight: 'Full Sun (8+ hours)',
    water: 'Medium Water (deep infrequent soaking)',
    soil: 'Well-drained, fertile loam (pH 6.0 - 7.0)',
    temperature: '10°C - 24°C (Requires winter chill hours)',
    growthPeriod: 'Perennial tree (fruit in late summer/autumn)',
    difficulty: 'Moderate',
    description:
      'Master apple orchard care, winter chilling, cedar rust prevention, and structural canopy pruning.',
    overview:
      'Apples are deciduous pome fruit trees belonging to the Rosaceae family. They require winter dormancy with cold chilling hours to break bud dormancy, balanced orchard airflow to repel fungal spores, and precise winter pruning to encourage fruiting spurs.',
    careGuide: {
      watering:
        'Young trees need 10 gallons weekly; mature trees benefit from deep infrequent irrigation during dry fruit-sizing months.',
      fertilization:
        'Apply balanced nitrogen-phosphorus-potassium organic fertilizer in early spring as bud-swell commences. Avoid high late-summer nitrogen.',
      sunlight:
        'Unobstructed full sun is essential for flower bud formation, fruit coloration, and rapid drying of foliar morning dew.',
      pruning:
        'Prune during late winter dormancy to establish an open-center or central-leader architecture, removing crossing, diseased, or vertical water shoots.',
      soil:
        'Deep loamy soils with unobstructed root penetration down to 3-4 feet. Clay hardpans should be broken up with organic cover cropping.',
      pestPrevention:
        'Deploy pheromone traps for codling moths in spring. Spray dormant horticultural oil before bud break to suffocate overwintering scale and aphid eggs.',
    },
    commonDiseases: [
      {
        name: 'Apple Scab (Venturia inaequalis)',
        symptoms:
          'Olive-green to velvety brown velvety spots on foliage and scabby cork-like lesions on fruit skins.',
        prevention:
          'Rake and compost all fallen autumn leaves to eliminate overwintering ascospore reservoirs; prune canopy for airflow.',
        treatment:
          'Apply liquid sulfur or biofungicide at green-tip bud stage through petal fall.',
      },
      {
        name: 'Cedar Apple Rust (Gymnosporangium juniperi-virginianae)',
        symptoms:
          'Bright yellow-orange foliar spots with tiny black pycnidia on upper surface and cup-like aecia below.',
        prevention:
          'Remove eastern red cedar or juniper hosts within 500 feet of orchard perimeter when possible.',
        treatment:
          'Apply systemic myclobutanil or copper-based protective sprays at pink bud phase.',
      },
    ],
    commonPests: ['Codling Moth', 'Apple Maggot', 'Plum Curculio', 'Woolly Apple Aphid'],
    relatedCareProtocolId: 'care',
    relatedArticleId: 'healthy-care',
    botanicalStyle: {
      leafColor: 0x1e5a22,
      accentColor: 0xdc2626, // crisp apple red
      stemColor: 0x4a3728, // woody bark
      type: 'apple',
    },
  },
  {
    id: 'corn',
    name: 'Corn',
    scientificName: 'Zea mays',
    model: '/models/plants/corn.glb',
    category: 'Grain',
    sunlight: 'Full Sun (8+ hours daily)',
    water: 'High Water (1.5 - 2 inches/week)',
    soil: 'Rich, moisture-retentive warm loam (pH 5.8 - 7.0)',
    temperature: '21°C - 32°C (70°F - 90°F)',
    growthPeriod: '65 - 100 days to harvest',
    difficulty: 'Easy',
    description:
      'Learn block pollination dynamics, heavy nitrogen feeding, corn borer defense, and ear filling.',
    overview:
      'Corn is a giant annual grass of remarkable photosynthetic efficiency (C4 metabolic pathway). Because corn is wind-pollinated, it must be planted in multi-row blocks rather than long single rows to ensure uniform ear kernel fill.',
    careGuide: {
      watering:
        'Requires continuous deep moisture, with critical peak demand during silking and tasseling phases when dry stress causes unpollinated blank cobs.',
      fertilization:
        'Heavy nitrogen feeder. Side-dress with organic feather meal or blood meal when stalks reach knee-high and again at tasseling.',
      sunlight:
        'Full intensity sunlight with high degree days. Avoid any shading from nearby structures or timber trees.',
      pruning:
        'Do not prune corn leaves or sucker shoots (tillers), as research proves tillers contribute photosynthetic sugars to the primary ear.',
      soil:
        'Deep, loose, fertile soil enriched with aged manure or green cover crop compost. Pre-warm soil above 15°C before direct sowing.',
      pestPrevention:
        'Apply a few drops of food-grade vegetable oil with organic Bt (Bacillus thuringiensis) to the silk tip of each ear 5 days after silks emerge.',
    },
    commonDiseases: [
      {
        name: 'Common Corn Smut (Ustilago maydis)',
        symptoms:
          'Large silvery-white galls on ears, tassels, or nodes that rupture to release velvety black teliospores.',
        prevention:
          'Avoid mechanical injuries to stalks during cultivation; practice 3-year field crop rotation.',
        treatment:
          'Cut out galls before they rupture and release spores (edible culinary delicacy "huitlacoche" if harvested young).',
      },
      {
        name: 'Northern Corn Leaf Blight (Exserohilum turcicum)',
        symptoms:
          'Long, elliptical grayish-green cigar-shaped lesions (1-6 inches long) parallel to leaf margins.',
        prevention:
          'Select genetically resistant hybrid cultivars and shred crop residue in autumn to accelerate breakdown.',
        treatment:
          'Apply strobilurin or triazole fungicide when lesions first appear on lower canopy prior to tasseling.',
      },
    ],
    commonPests: ['Corn Earworm', 'European Corn Borer', 'Armyworms', 'Corn Flea Beetle'],
    relatedCareProtocolId: 'soil',
    relatedArticleId: 'soil-nutrients',
    botanicalStyle: {
      leafColor: 0x2e7d32,
      accentColor: 0xfacc15, // golden yellow corn ear & tassel
      stemColor: 0x166534,
      type: 'corn',
    },
  },
  {
    id: 'pepper',
    name: 'Pepper',
    scientificName: 'Capsicum annuum',
    model: '/models/plants/pepper.glb',
    category: 'Vegetable',
    sunlight: 'Full Sun (6 - 8 hours)',
    water: 'Medium (Allow top inch to dry between waterings)',
    soil: 'Well-draining, rich sandy loam (pH 6.2 - 7.0)',
    temperature: '21°C - 29°C (70°F - 85°F)',
    growthPeriod: '60 - 90 days to green; 100+ days to ripe color',
    difficulty: 'Easy',
    description:
      'Explore sweet and chili pepper botany, blossom drop prevention, magnesium boosting, and sunscald avoidance.',
    overview:
      'Peppers are heat-loving solanaceous shrubs prized for crunchy bell pods and pungent capsicum peppers. They require warm ambient and substrate temperatures, adequate magnesium for chlorophyll synthesis, and good foliage canopy to shield fruits from sunscald.',
    careGuide: {
      watering:
        'Water thoroughly but let the top 1 inch of soil dry out between cycles. Peppers dislike waterlogged soils, which provoke fungal root rot.',
      fertilization:
        'Feed moderately; excessive nitrogen creates sprawling lush leaves while causing flower buds to drop prematurely without setting fruit.',
      sunlight:
        'Abundant warm direct sun. If midsummer temperatures exceed 35°C (95°F), light afternoon shade cloth prevents flower blossom drop.',
      pruning:
        'Pinch early flowers on small transplants to direct initial vigor into a strong woody stem framework before fruit bearing begins.',
      soil:
        'Warm, friable soil with plenty of mature compost. Supplement with Epsom salts (magnesium sulfate) spray if leaves exhibit interveinal yellowing.',
      pestPrevention:
        'Blast aphids with strong water spray. Release beneficial lacewings or ladybugs; apply neem emulsion for thrips and spider mites.',
    },
    commonDiseases: [
      {
        name: 'Bacterial Leaf Spot (Xanthomonas campestris)',
        symptoms:
          'Small circular to irregular water-soaked spots on leaves that turn brown with yellow margins, causing severe defoliation.',
        prevention:
          'Plant certified pathogen-tested seed; avoid handling plants when foliage is damp with morning dew or rain.',
        treatment:
          'Spray copper bactericide combined with mancozeb upon first onset to prevent systemic spread.',
      },
      {
        name: 'Phytophthora Blight (Phytophthora capsici)',
        symptoms:
          'Dark water-soaked stem lesions near the soil level leading to sudden permanent wilting of the entire plant.',
        prevention:
          'Plant on raised beds with drip irrigation; avoid fields with poor drainage or standing puddles.',
        treatment:
          'No curative chemical treatment exists; remove infected specimens immediately and avoid replanting peppers there for 4 years.',
      },
    ],
    commonPests: ['Pepper Weevil', 'Aphids', 'Hornworms', 'Broad Mites'],
    relatedCareProtocolId: 'watering',
    relatedArticleId: 'common-diseases',
    botanicalStyle: {
      leafColor: 0x1b5e20,
      accentColor: 0xe11d48, // fiery ruby pepper pod
      stemColor: 0x14532d,
      type: 'pepper',
    },
  },
  {
    id: 'grape',
    name: 'Grape',
    scientificName: 'Vitis vinifera',
    model: '/models/plants/grape.glb',
    category: 'Fruit',
    sunlight: 'Full Sun (7 - 8+ hours)',
    water: 'Low to Medium (Deep root system)',
    soil: 'Deep gravelly or rocky loams (pH 5.5 - 6.8)',
    temperature: '16°C - 30°C (Warm summers, cool dormant winters)',
    growthPeriod: 'Perennial climbing vine (fruiting in late summer)',
    difficulty: 'Moderate',
    description:
      'Master grapevine training, trellis airflow management, powdery mildew prevention, and berry cluster thinning.',
    overview:
      'Grapevines are vigorous perennial woody climbers equipped with grasping tendrils and deeply penetrating taproots. Grape production relies heavily on canopy trellis management (such as Guyot or cordon spur training) to balance leaf exposure with cluster ventilation.',
    careGuide: {
      watering:
        'Young vines need consistent hydration in years 1-2. Established mature vines have deep root systems and prefer regulated deficit irrigation to intensify fruit flavor.',
      fertilization:
        'Grapevines prefer lean, mineral-rich soils. Excessive nitrogen stimulates vigorous wild foliage, dense shading, and poor fruit set.',
      sunlight:
        'Maximum uninhibited sun exposure is needed to ripen sugars, degrade harsh pyrazines, and build protective polyphenol tannins.',
      pruning:
        'Annual winter dormant pruning is vital—up to 90% of the previous year’s cane wood must be removed to control crop load and stimulate vigorous new fruiting shoots.',
      soil:
        'Well-drained gravelly, rocky, or chalky substrates. Roots can penetrate 15-20 feet deep in search of subsoil moisture and minerals.',
      pestPrevention:
        'Deploy canopy bird netting as veraison (grape color change) begins. Spray wettable sulfur in early spring to suppress erinose mites and powdery mildew.',
    },
    commonDiseases: [
      {
        name: 'Powdery Mildew (Erysiphe necator)',
        symptoms:
          'White to grayish powdery coating on leaves, green shoots, and young grape berries, causing fruit skin splitting.',
        prevention:
          'Canopy leaf thinning around cluster zones to let sun and wind penetrate directly through the fruiting wire.',
        treatment:
          'Apply potassium bicarbonate, horticultural mineral oils, or elemental wettable sulfur early in the morning.',
      },
      {
        name: 'Black Rot (Guignardia bidwellii)',
        symptoms:
          'Reddish-brown leaf spots with black fruiting bodies, causing young berries to shrivel into hard, black, mummified raisins.',
        prevention:
          'Prune out all old canes and dispose of mummified berries clinging to the trellis over winter.',
        treatment:
          'Spray protective copper or myclobutanil fungicides starting at early shoot growth through 4 weeks post-bloom.',
      },
    ],
    commonPests: ['Grape Berry Moth', 'Phylloxera', 'Leafhoppers', 'Japanese Beetles'],
    relatedCareProtocolId: 'care',
    relatedArticleId: 'healthy-care',
    botanicalStyle: {
      leafColor: 0x15803d,
      accentColor: 0x7e22ce, // deep royal purple grape cluster
      stemColor: 0x5c4033, // twisting woody vine
      type: 'grape',
    },
  },
  {
    id: 'strawberry',
    name: 'Strawberry',
    scientificName: 'Fragaria × ananassa',
    model: '/models/plants/strawberry.glb',
    category: 'Fruit',
    sunlight: 'Full Sun (6 - 8 hours)',
    water: 'Medium Water (1 inch/week, steady moisture)',
    soil: 'Rich, moisture-retentive sandy loam (pH 5.5 - 6.5)',
    temperature: '15°C - 26°C (60°F - 80°F)',
    growthPeriod: 'Perennial runner crown (Spring / early Summer flush)',
    difficulty: 'Easy',
    description:
      'Learn crown planting depth, runner propagation, gray mold defense, and sweet berry harvesting.',
    overview:
      'Strawberries are low-growing herbaceous perennials belonging to the Rosaceae family. They spread via stolons (runners) and produce aggregate accessory fruits where the true botanical seeds (achenes) sit embedded on the red fleshy receptacle exterior.',
    careGuide: {
      watering:
        'Roots are shallow (top 6 inches), necessitating consistent moisture. Use drip tape beneath mulch to prevent water splashing onto delicate ripe berries.',
      fertilization:
        'Incorporate well-composted organic matter and slow-release organic fertilizer at bed preparation. Avoid excessive spring nitrogen which causes soft rotting berries.',
      sunlight:
        'Full direct sun guarantees maximal berry sweetness, firm texture, and vibrant crimson anthocyanin synthesis.',
      pruning:
        'Trim surplus vegetative runner stolons during the fruiting season so the mother crown directs full carbohydrates into plump berries.',
      soil:
        'Porous, acidic, humus-rich soil on raised mounded beds with pine straw or weed barrier fabric to keep berries elevated off damp earth.',
      pestPrevention:
        'Mulch cleanly with dry straw to deter slugs and snails. Cover with fine insect or bird netting as fruit transitions from green to white-blush.',
    },
    commonDiseases: [
      {
        name: 'Gray Mold (Botrytis cinerea)',
        symptoms:
          'Velvety gray fuzzy mold enveloping blossoms and ripening berries, turning fruit into mush.',
        prevention:
          'Mulch plants with clean dry straw to keep fruit off moist soil; space crowns 12 inches apart for breeze penetration.',
        treatment:
          'Pick and discard infected fruit immediately; spray biofungicide (Bacillus amyloliquefaciens) during the bloom period.',
      },
      {
        name: 'Leaf Spot (Mycosphaerella fragariae)',
        symptoms:
          'Small circular purple-red spots on foliage with white or light tan centers ("birds-eye" spots).',
        prevention:
          'Mow or trim foliage back after renovation post-harvest; avoid overhead evening sprinkling.',
        treatment:
          'Apply copper soap fungicide in early spring as new crown leaves begin emerging.',
      },
    ],
    commonPests: ['Slugs & Snails', 'Two-Spotted Spider Mite', 'Tarnished Plant Bug', 'Birds'],
    relatedCareProtocolId: 'prevention',
    relatedArticleId: 'common-diseases',
    botanicalStyle: {
      leafColor: 0x166534,
      accentColor: 0xf43f5e, // bright scarlet strawberry with green calyx
      stemColor: 0x22c55e,
      type: 'strawberry',
    },
  },
  {
    id: 'rose',
    name: 'Rose',
    scientificName: 'Rosa rubiginosa',
    model: '/models/plants/rose.glb',
    category: 'Ornamental',
    sunlight: 'Full Sun (6+ hours of morning sun)',
    water: 'Medium to High (Deep root soaking twice weekly)',
    soil: 'Rich, loose loam with generous compost (pH 6.5)',
    temperature: '15°C - 28°C (Dormant in freezing winters)',
    growthPeriod: 'Perennial flowering shrub (Continuous or repeat flushes)',
    difficulty: 'Moderate',
    description:
      'Explore rose bush anatomy, black spot defense, deadheading technique, and balanced soil aeration.',
    overview:
      'Roses are iconic woody perennial shrubs renowned for exquisite blooms, thorny canes, and layered aromatic petals. They are heavy feeders with intense nutrient requirements, demanding diligent foliage sanitation to stave off black spot and powdery mildew.',
    careGuide: {
      watering:
        'Soak deeply at the root crown twice weekly during flowering flushes. Never spray the blooms or foliage with overhead sprinklers.',
      fertilization:
        'Feed monthly throughout spring and early summer with a balanced organic rose food rich in bone meal, alfalfa meal, and kelp. Stop 6 weeks before first frost.',
      sunlight:
        'Needs at least 6 hours of full sun daily. Morning sun is especially crucial to rapidly evaporate dew and prevent overnight fungal incubation.',
      pruning:
        'Prune in late winter or early spring as leaf buds swell (forsythia bloom time). Cut canes at a 45-degree angle 1/4 inch above outward-facing buds.',
      soil:
        'Loamy, highly organic soil with superior drainage. Amend heavily with decomposed leaf mold, aged horse manure, and coarse perlite.',
      pestPrevention:
        'Wash aphid colonies off tender spring shoots with a blast of soapy water. Plant companion alliums (garlic or chives) around the root zone.',
    },
    commonDiseases: [
      {
        name: 'Black Spot (Diplocarpon rosae)',
        symptoms:
          'Circular black fringed lesions on upper leaf surfaces causing premature yellowing and heavy leaf drop.',
        prevention:
          'Water only at soil level, prune the center of the shrub to a vase shape for maximum wind flow, and clear fallen autumn leaves.',
        treatment:
          'Apply neem oil, sulfur spray, or potassium bicarbonate at 7-10 day intervals during humid rainy periods.',
      },
      {
        name: 'Rose Rust (Phragmidium tuberculatum)',
        symptoms:
          'Bright orange-yellow pustules on leaf undersides, followed by brown teleutospores in autumn.',
        prevention:
          'Prune out infected canes during winter pruning; avoid wetting foliage.',
        treatment:
          'Spray biofungicide or copper sulfate at first observation of pustules on lower leaves.',
      },
    ],
    commonPests: ['Rose Aphids', 'Japanese Beetles', 'Rose Sawfly (Rose Slug)', 'Spider Mites'],
    relatedCareProtocolId: 'prevention',
    relatedArticleId: 'healthy-care',
    botanicalStyle: {
      leafColor: 0x14532d,
      accentColor: 0xbe123c, // deep velvety rose red
      stemColor: 0x166534,
      type: 'rose',
    },
  },
];

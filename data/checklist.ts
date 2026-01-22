export interface ChecklistItem {
  id: string
  category: string
  title: string
  description: string
  wacReference: string
  requirements: string[]
  bestPractices?: string[]
  commonMistakes?: string[]
}

export const checklistData: ChecklistItem[] = [
  // POSTINGS
  {
    id: 'posting-1',
    category: 'Postings',
    title: 'ALTSA/CRU Hotline Poster',
    description: 'Post the ALTSA/Complaint Resolution Unit hotline abuse/neglect contact information in a visible location.',
    wacReference: 'WAC 388-76-10525',
    requirements: [
      'Must be visible to staff, visitors, and residents',
      'Use official poster from ALTSA',
      'Include toll-free number for reporting abuse/neglect'
    ],
    bestPractices: [
      'Place near main entrance or common area',
      'Ensure poster is at eye level',
      'Keep poster updated if contact information changes'
    ],
    commonMistakes: [
      'Placing poster in an area not easily visible',
      'Using outdated contact information',
      'Poster is damaged or faded'
    ]
  },
  {
    id: 'posting-2',
    category: 'Postings',
    title: 'WA State Ombudsman Contact Information',
    description: 'Post WA State Ombudsman contact information (included on ALTSA poster).',
    wacReference: 'WAC 388-76-10525',
    requirements: [
      'Must be visible to staff, visitors, and residents',
      'State Ombudsman toll-free number must be included'
    ],
    bestPractices: [
      'Verify poster includes both ALTSA and Ombudsman information',
      'Ensure poster is in English and other languages if needed'
    ]
  },
  {
    id: 'posting-3',
    category: 'Postings',
    title: 'Disability Rights of Washington Poster',
    description: 'Post Disability Rights of Washington poster (formerly Washington Protection & Advocacy System).',
    wacReference: 'WAC 388-76-10525',
    requirements: [
      'Must be visible to staff, visitors, and residents',
      'Order poster by calling 1-800-562-2702'
    ],
    bestPractices: [
      'Order poster well in advance of inspection',
      'Keep ordering information on file'
    ]
  },
  {
    id: 'posting-4',
    category: 'Postings',
    title: 'Complaint and Inspection Reports',
    description: 'Place in visible location in common use area a copy of all complaint and inspection reports from the last 12 months.',
    wacReference: 'WAC 388-76-10585',
    requirements: [
      'Must be in common use area',
      'Must include all reports from last 12 months',
      'Must be accessible to residents and visitors'
    ],
    bestPractices: [
      'Use a binder or folder for organization',
      'Keep reports in chronological order',
      'Ensure reports are legible and complete'
    ],
    commonMistakes: [
      'Missing reports from the 12-month period',
      'Reports not easily accessible',
      'Reports are incomplete or illegible'
    ]
  },
  {
    id: 'posting-5',
    category: 'Postings',
    title: 'Statement of Available Reports',
    description: 'Post a statement that the past three years of annual inspection and complaint reports are available upon request.',
    wacReference: 'WAC 388-76-10585',
    requirements: [
      'Must be posted in visible location',
      'Must state reports from past 3 years are available',
      'Must be clear and readable'
    ]
  },
  {
    id: 'posting-6',
    category: 'Postings',
    title: 'AFH License Display Area',
    description: 'Have an area designated to post your AFH License.',
    wacReference: 'WAC 388-76-10584',
    requirements: [
      'Designated area must be visible',
      'License must be posted when received'
    ],
    bestPractices: [
      'Use a frame to protect license',
      'Place near main entrance',
      'Ensure license is current and valid'
    ]
  },
  {
    id: 'posting-7',
    category: 'Postings',
    title: 'Emergency Evacuation Floor Plan',
    description: 'Post your emergency evacuation floor plan on each level of the house.',
    wacReference: 'WAC 388-76-10885/10890',
    requirements: [
      'Must be posted on each level',
      'Floor plan must be specific to that level',
      'Must indicate route from each bedroom out of home',
      'Must show location of doors, windows, and outdoor meeting place'
    ],
    bestPractices: [
      'Use clear, easy-to-read diagrams',
      'Include arrows showing evacuation routes',
      'Mark meeting place clearly',
      'Use contrasting colors for visibility'
    ],
    commonMistakes: [
      'Using generic floor plans not specific to each level',
      'Missing evacuation routes from bedrooms',
      'Not showing outdoor meeting place',
      'Floor plans are too small or hard to read'
    ]
  },
  
  // COMMON AREAS
  {
    id: 'common-1',
    category: 'Common Areas',
    title: 'Homelike Common Area',
    description: 'Common area must be homelike, with furnishings that each resident may use and large enough for all residents to use at the same time.',
    wacReference: 'WAC 388-76-10705',
    requirements: [
      'Must be homelike in appearance',
      'Furnishings must be available for each resident',
      'Must accommodate all residents simultaneously',
      'Cannot be used as bedroom or sleeping area'
    ],
    bestPractices: [
      'Include comfortable seating for all residents',
      'Provide tables for activities and meals',
      'Create welcoming, home-like atmosphere',
      'Ensure adequate space for mobility devices'
    ],
    commonMistakes: [
      'Common area too small for all residents',
      'Using common area as sleeping space',
      'Insufficient or inappropriate furnishings',
      'Not considering mobility device space'
    ]
  },
  {
    id: 'common-2',
    category: 'Common Areas',
    title: 'Adequate Lighting',
    description: 'Lighting must be adequate for each task a resident or staff does.',
    wacReference: 'WAC 388-76-10740',
    requirements: [
      'Lighting must be adequate for all tasks',
      'Must consider both resident and staff needs',
      'Must be functional and safe'
    ],
    bestPractices: [
      'Use natural light when possible',
      'Provide task lighting for reading and activities',
      'Ensure switches are easily accessible',
      'Consider night lighting for safety'
    ]
  },
  {
    id: 'common-3',
    category: 'Common Areas',
    title: 'Fireplace Safety',
    description: 'Fireplaces that will be used must prevent the possibility of a resident being burned. A sturdy flame resistant barrier will need to be installed.',
    wacReference: 'WAC 388-76-10825/10750',
    requirements: [
      'If used: sturdy flame resistant barrier preventing access to hot surfaces',
      'If not used: provide notice and demonstrate prevention of usage'
    ],
    bestPractices: [
      'Barrier must be professionally installed',
      'Barrier must cover all access points',
      'If not using fireplace, consider permanent barrier',
      'Document decision and safety measures'
    ],
    commonMistakes: [
      'Inadequate barrier coverage',
      'Barrier not flame resistant',
      'Not demonstrating prevention if unused',
      'Barrier not securely installed'
    ]
  },

  // BEDROOMS
  {
    id: 'bedroom-1',
    category: 'Bedrooms',
    title: 'Resident Privacy',
    description: 'Resident privacy must be maintained in the bedroom; i.e. curtains or blinds on windows, bedroom door that closes securely.',
    wacReference: 'WAC 388-76-10575',
    requirements: [
      'Curtains or blinds on windows',
      'Bedroom door closes securely',
      'Minimum door width opening: 27 inches',
      'Door allows visual and auditory privacy',
      'Acceptable door types: pocket, bi-fold, side hinged, barn style'
    ],
    bestPractices: [
      'Ensure curtains/blinds provide complete privacy',
      'Test door closure mechanism',
      'Verify door width meets minimum',
      'Consider soundproofing for auditory privacy'
    ],
    commonMistakes: [
      'Missing window coverings',
      'Door does not close properly',
      'Door opening less than 27 inches',
      'Gaps allowing visual access'
    ]
  },
  {
    id: 'bedroom-2',
    category: 'Bedrooms',
    title: 'Outside Room Access',
    description: 'Each bedroom is an outside room and must have direct access to hallways and corridors and unrestricted access to common use area.',
    wacReference: 'WAC 388-76-10685',
    requirements: [
      'Bedroom must be an outside room (has exterior wall)',
      'Direct access to hallways/corridors',
      'Unrestricted access to common areas'
    ],
    bestPractices: [
      'Verify bedroom meets outside room definition',
      'Ensure clear pathways to common areas',
      'Remove any barriers blocking access'
    ]
  },
  {
    id: 'bedroom-3',
    category: 'Bedrooms',
    title: 'Minimum Usable Floor Space',
    description: 'Bedrooms must meet minimum requirement of usable floor space: 80 usable sq feet for 1 resident & at least 120 usable sq feet for 2 residents.',
    wacReference: 'WAC 388-76-10685/10690',
    requirements: [
      '80 sq ft usable floor space for 1 resident',
      '120 sq ft usable floor space for 2 residents',
      'Must meet WAC definition of "usable floor space"'
    ],
    bestPractices: [
      'Measure carefully excluding closets and built-ins',
      'Document measurements',
      'Ensure space is truly usable',
      'Consider furniture placement'
    ],
    commonMistakes: [
      'Including non-usable space in measurements',
      'Not meeting minimum square footage',
      'Incorrect calculation for 2-resident rooms',
      'Not understanding "usable floor space" definition'
    ]
  },
  {
    id: 'bedroom-4',
    category: 'Bedrooms',
    title: 'Closet or Storage Space',
    description: 'Every bedroom must have a closet or place to store resident clothing.',
    wacReference: 'WAC 388-76-10715',
    requirements: [
      'Closet or storage space required',
      'Closet doors not required, but if present must open easily from inside and outside',
      'Slider doors must have floor guide installed'
    ],
    bestPractices: [
      'Ensure adequate storage space',
      'If using armoire/dresser, must be in bedroom at inspection',
      'Test door mechanisms if present',
      'Install floor guides properly for sliders'
    ],
    commonMistakes: [
      'Missing storage space',
      'Slider doors without floor guides',
      'Doors that don\'t open easily',
      'Armoire/dresser not present at inspection'
    ]
  },
  {
    id: 'bedroom-5',
    category: 'Bedrooms',
    title: 'Rapid Access to Locked Rooms',
    description: 'Staff must have means of rapid access to locked bedrooms, toilet rooms, shower rooms, closet and other resident rooms.',
    wacReference: 'WAC 388-76-10750',
    requirements: [
      'Rapid access mechanism required for locked rooms',
      'Applies to bedrooms, bathrooms, closets, and other resident rooms',
      'Note: locks not required for initial inspection'
    ],
    bestPractices: [
      'Use keyless entry systems if locks are installed',
      'Keep master keys accessible but secure',
      'Document access procedures',
      'Train staff on access methods'
    ]
  },
  {
    id: 'bedroom-6',
    category: 'Bedrooms',
    title: 'Window Egress Requirements',
    description: 'Windows must open easily and without a key or tool. Window egress must not be blocked.',
    wacReference: 'WAC 388-76-10795/10685/10750',
    requirements: [
      'Windows open easily without key or tool',
      'Minimum opening area: 5.7 sq ft (5.0 sq ft for grade level)',
      'Minimum opening height: 24 inches',
      'Minimum opening width: 20 inches',
      'Window sill cannot exceed 44 inches from floor',
      'Egress not blocked inside or outside',
      'Screens intact and securely installed'
    ],
    bestPractices: [
      'Test all windows before inspection',
      'Measure opening dimensions carefully',
      'Ensure screens are properly installed',
      'Keep window tracks clean',
      'Remove any obstructions'
    ],
    commonMistakes: [
      'Windows require key or tool to open',
      'Opening area less than minimum',
      'Window sill too high',
      'Egress blocked by furniture or landscaping',
      'Missing or damaged screens',
      'Dirty window tracks'
    ]
  },
  {
    id: 'bedroom-7',
    category: 'Bedrooms',
    title: 'Storage for Personal Belongings',
    description: 'Each resident bedroom must have adequate storage space for clothing and personal belongings.',
    wacReference: 'WAC 388-76-10765',
    requirements: [
      'Adequate storage space required',
      'If using armoire/dresser instead of closet, must be in bedroom at inspection',
      'Armoire/dresser measurements subtracted from usable floor space'
    ],
    bestPractices: [
      'Ensure sufficient storage for resident needs',
      'Have armoire/dresser present if using instead of closet',
      'Document storage solutions',
      'Consider resident preferences'
    ]
  },

  // BATHROOMS
  {
    id: 'bathroom-1',
    category: 'Bathrooms',
    title: 'Grab Bars',
    description: 'There must be securely fastened grab bars at the toilet, and in bathing facilities, such as tubs and showers to be utilized by residents.',
    wacReference: 'WAC 388-76-10695, WAC 51-51-0330',
    requirements: [
      'Grab bars at toilet',
      'Grab bars in tubs and showers',
      'Must be securely fastened',
      'Bathrooms not for resident use exempt',
      'Must demonstrate plan to prevent resident access to non-compliant bathrooms'
    ],
    bestPractices: [
      'Follow WAC 51-51-0330 specifications',
      'Install grab bars at proper heights',
      'Ensure secure installation',
      'Test grab bar stability',
      'Document which bathrooms are for resident use'
    ],
    commonMistakes: [
      'Missing grab bars at toilet or bathing facilities',
      'Grab bars not securely fastened',
      'Incorrect grab bar placement or height',
      'No plan to prevent access to non-compliant bathrooms'
    ]
  },
  {
    id: 'bathroom-2',
    category: 'Bathrooms',
    title: 'Rapid Access to Locked Bathrooms',
    description: 'Staff must have a means of rapid access to locked bathroom if door has a lock on it.',
    wacReference: 'WAC 388-76-10750',
    requirements: [
      'Rapid access mechanism required if bathroom has lock',
      'Bathroom vanity drawers must not block door when open'
    ],
    bestPractices: [
      'Use keyless entry systems',
      'Ensure vanity placement doesn\'t block door',
      'Test door operation with drawers open',
      'Train staff on access procedures'
    ]
  },
  {
    id: 'bathroom-3',
    category: 'Bathrooms',
    title: 'Toilet Access and Ratio',
    description: 'There must be access to a toilet, shower/tub without going through another resident\'s bedroom; including 1 flushing toilet per 5 persons.',
    wacReference: 'WAC 388-76-10780',
    requirements: [
      'Access without going through another resident\'s bedroom',
      '1 flushing toilet per 5 persons',
      'Count all persons: residents, applicant, caregiver, etc.'
    ],
    bestPractices: [
      'Calculate total persons accurately',
      'Ensure accessible pathways',
      'Plan bathroom locations strategically',
      'Document calculations'
    ],
    commonMistakes: [
      'Incorrect person count',
      'Toilet access through another bedroom',
      'Not meeting 1:5 ratio',
      'Forgetting to count staff/applicant'
    ]
  },
  {
    id: 'bathroom-4',
    category: 'Bathrooms',
    title: 'Toilet Paper Holder',
    description: 'Every toilet must have a toilet paper holder.',
    wacReference: 'WAC 388-76-10750',
    requirements: [
      'Toilet paper holder required for each toilet',
      'Must be functional and accessible'
    ],
    bestPractices: [
      'Install holders at appropriate height',
      'Ensure holders are secure',
      'Stock toilet paper before inspection'
    ]
  },
  {
    id: 'bathroom-5',
    category: 'Bathrooms',
    title: 'Bathroom Privacy',
    description: 'Residents must have visual and auditory privacy in the bathroom, with no gaps at the door and privacy coverings or glass at the windows.',
    wacReference: 'WAC 388-76-10575',
    requirements: [
      'Visual privacy required',
      'Auditory privacy required',
      'No gaps at door',
      'Privacy coverings or glass at windows'
    ],
    bestPractices: [
      'Check door gaps carefully',
      'Install appropriate window coverings',
      'Consider soundproofing if needed',
      'Test privacy from outside'
    ],
    commonMistakes: [
      'Gaps at door allowing visual access',
      'Missing window coverings',
      'Insufficient privacy measures'
    ]
  },
  {
    id: 'bathroom-6',
    category: 'Bathrooms',
    title: 'Bathroom Lighting',
    description: 'Bathrooms must have sufficient lighting.',
    wacReference: 'WAC 388-76-10740',
    requirements: [
      'Sufficient lighting required',
      'Must be adequate for tasks'
    ],
    bestPractices: [
      'Use bright, even lighting',
      'Consider task lighting near mirror',
      'Ensure switches are accessible',
      'Test lighting at different times of day'
    ]
  },
  {
    id: 'bathroom-7',
    category: 'Bathrooms',
    title: 'Water Temperature',
    description: 'Bathroom water temperature may not exceed 120-degrees Fahrenheit.',
    wacReference: 'WAC 388-76-10750',
    requirements: [
      'Water temperature not to exceed 120°F',
      'Applies to all resident-use sinks and bathing facilities'
    ],
    bestPractices: [
      'Install thermostatic mixing valves',
      'Test water temperature regularly',
      'Document temperature checks',
      'Have backup plan if system fails'
    ],
    commonMistakes: [
      'Water temperature exceeds 120°F',
      'Not testing all fixtures',
      'No temperature control mechanism',
      'Inconsistent temperatures'
    ]
  },

  // EXTERIOR
  {
    id: 'exterior-1',
    category: 'Exterior',
    title: 'Main Entrance Door',
    description: 'The main entrance/exit door must have a lever handle that unlocks inside and outside mechanisms and opens the door, from inside of the house, with a single press of the lever handle.',
    wacReference: 'WAC 388-76-10695, WAC 51-51-330.4',
    requirements: [
      'Lever handle required (not knob)',
      'Unlocks inside and outside mechanisms',
      'Opens with single press from inside',
      'Allows reentry without key, tool, or special knowledge',
      'Lever handle on outside as well'
    ],
    bestPractices: [
      'Install ADA-compliant lever handles',
      'Test door operation thoroughly',
      'Ensure smooth operation',
      'Consider electronic locks with lever handles'
    ],
    commonMistakes: [
      'Using knob instead of lever handle',
      'Requiring key or tool for reentry',
      'Door doesn\'t open with single press',
      'Lever handle only on inside'
    ]
  },
  {
    id: 'exterior-2',
    category: 'Exterior',
    title: 'Stairs and Handrails',
    description: 'Steps or stairs to be utilized by residents must have handrails on both sides extending the full length.',
    wacReference: 'WAC 388-76-10695, WAC 51-51-330.10',
    requirements: [
      'Handrails on both sides',
      'Extend full length of steps/stairs',
      'If not utilized by residents, must demonstrate plan to make inaccessible'
    ],
    bestPractices: [
      'Install handrails at proper height',
      'Ensure handrails are graspable',
      'Test handrail stability',
      'Document plan if stairs not for resident use'
    ],
    commonMistakes: [
      'Missing handrails on one or both sides',
      'Handrails don\'t extend full length',
      'Handrails not graspable',
      'No plan for unused stairs'
    ]
  },
  {
    id: 'exterior-3',
    category: 'Exterior',
    title: 'Ramps',
    description: 'Ramps must have a safe slope (8.3% or less), graspable handrails on both sides, 3x3 ft. landings, and non-slip surface.',
    wacReference: 'WAC 388-76-10695/10730/10745, WAC 51-51-330.9',
    requirements: [
      'Safe slope: 8.3% or less',
      'Graspable handrails on both sides',
      '3x3 ft. landings at top, bottom, and changes in direction',
      'Landing slope not to exceed 2%',
      'Non-slip surface',
      'Must be inspected by building official'
    ],
    bestPractices: [
      'Have ramp inspected before inspection',
      'Document inspection approval',
      'Ensure proper slope calculation',
      'Test handrail graspability',
      'Maintain non-slip surface'
    ],
    commonMistakes: [
      'Slope exceeds 8.3%',
      'Missing handrails or landings',
      'Landing slope exceeds 2%',
      'Not inspected by building official',
      'Slippery surface'
    ]
  },
  {
    id: 'exterior-4',
    category: 'Exterior',
    title: 'Door Thresholds',
    description: 'Doorways must have smooth transitions on bottom of door threshold to maintain a safe, non-trip hazard.',
    wacReference: 'WAC 388-76-10750',
    requirements: [
      'Smooth transitions at thresholds',
      'No trip hazards',
      'Safe for mobility devices'
    ],
    bestPractices: [
      'Use low-profile thresholds',
      'Test with mobility devices',
      'Ensure smooth transitions',
      'Consider beveled edges'
    ]
  },
  {
    id: 'exterior-5',
    category: 'Exterior',
    title: 'Decks',
    description: 'Decks must be safe including having a non-slip surface, sturdy barriers as required and edges cannot be a trip hazard.',
    wacReference: 'WAC 388-76-10750',
    requirements: [
      'Non-slip surface',
      'Sturdy barriers as required',
      'No trip hazards at edges',
      'Safe for resident use'
    ],
    bestPractices: [
      'Use non-slip decking material',
      'Install proper railings',
      'Ensure edges are safe',
      'Regular maintenance and inspection'
    ]
  },
  {
    id: 'exterior-6',
    category: 'Exterior',
    title: 'Outdoor Resident Area',
    description: 'An outdoor resident area must be safe, usable and accessible to residents. This space must be large enough to accommodate all AFH residents at the same time.',
    wacReference: 'WAC 388-76-10750',
    requirements: [
      'Safe from hazards (busy roads, trip hazards, yard tools, chemicals)',
      'Usable and accessible',
      'Large enough for all residents simultaneously',
      'Does not need to be furnished at inspection'
    ],
    bestPractices: [
      'Remove or secure all hazards',
      'Ensure clear pathways',
      'Consider shade and seating',
      'Plan for accessibility',
      'Document safety measures'
    ],
    commonMistakes: [
      'Hazards present (tools, chemicals)',
      'Area too small for all residents',
      'Not accessible',
      'Trip hazards present'
    ]
  },
  {
    id: 'exterior-7',
    category: 'Exterior',
    title: 'Water Hazards',
    description: 'If you have water hazards as described in WAC 388-76-10783, you must ensure resident safety per this WAC.',
    wacReference: 'WAC 388-76-10783/10784',
    requirements: [
      'Identify all water hazards',
      'Implement safety measures per WAC',
      'Ensure resident safety'
    ],
    bestPractices: [
      'Review WAC 388-76-10783 carefully',
      'Document all water hazards',
      'Implement appropriate barriers',
      'Have safety plan in place'
    ]
  },

  // KITCHEN AND LAUNDRY
  {
    id: 'kitchen-1',
    category: 'Kitchen and Laundry',
    title: 'Laundry Service Plan',
    description: 'A plan must be in place for providing laundry service as needed. If laundry passes through kitchen, must have written infection control plan.',
    wacReference: 'WAC 388-76-10410',
    requirements: [
      'Plan for laundry service required',
      'If laundry passes through kitchen: written infection control plan',
      'Plan must prevent cross contamination'
    ],
    bestPractices: [
      'Document laundry procedures',
      'Separate clean and dirty laundry',
      'Use proper infection control measures',
      'Train staff on procedures'
    ],
    commonMistakes: [
      'No written plan',
      'Missing infection control plan if applicable',
      'Plan doesn\'t address cross contamination',
      'Not following plan'
    ]
  },
  {
    id: 'kitchen-2',
    category: 'Kitchen and Laundry',
    title: 'Kitchen Stocking',
    description: 'Kitchen must be stocked with pots/pans, dishes, silverware, and glasses. The kitchen should be stocked as if residents were moving in on inspection day.',
    wacReference: 'WAC 388-76-10750',
    requirements: [
      'Pots and pans',
      'Dishes',
      'Silverware',
      'Glasses',
      'Stocked as if residents moving in'
    ],
    bestPractices: [
      'Stock for full resident capacity',
      'Ensure adequate quantities',
      'Have items clean and ready',
      'Consider dietary needs'
    ],
    commonMistakes: [
      'Insufficient quantities',
      'Items not clean',
      'Missing essential items',
      'Not stocked for inspection'
    ]
  },
  {
    id: 'kitchen-3',
    category: 'Kitchen and Laundry',
    title: 'Kitchen Cleanliness',
    description: 'Kitchen and equipment must be maintained in a clean and sanitary state.',
    wacReference: 'WAC 388-76-10735',
    requirements: [
      'Clean and sanitary state',
      'Applies to kitchen and all equipment'
    ],
    bestPractices: [
      'Follow food safety guidelines',
      'Regular cleaning schedule',
      'Proper storage',
      'Maintain equipment'
    ]
  },
  {
    id: 'kitchen-4',
    category: 'Kitchen and Laundry',
    title: 'Kitchen Water Temperature',
    description: 'Water temperature at resident-use sink(s) must not exceed 120° Fahrenheit.',
    wacReference: 'WAC 388-76-10750',
    requirements: [
      'Water temperature not to exceed 120°F',
      'Applies to resident-use sinks'
    ],
    bestPractices: [
      'Install temperature control',
      'Test regularly',
      'Document checks'
    ]
  },

  // MEDICATIONS
  {
    id: 'medication-1',
    category: 'Medications',
    title: 'Locked Medication Storage',
    description: 'All prescribed, over the counter, and refrigerated medications must be kept in locked storage.',
    wacReference: 'WAC 388-76-10485',
    requirements: [
      'All medications in locked storage',
      'Includes prescribed medications',
      'Includes over-the-counter medications',
      'Includes refrigerated medications'
    ],
    bestPractices: [
      'Use dedicated medication storage',
      'Separate refrigerated medications',
      'Maintain lock security',
      'Document storage procedures'
    ],
    commonMistakes: [
      'Medications not locked',
      'Missing refrigerated medication lock',
      'Over-the-counter medications not secured',
      'Inadequate storage'
    ]
  },

  // OTHER ITEMS
  {
    id: 'other-1',
    category: 'Other Items',
    title: 'Electronic Monitoring Equipment',
    description: 'If using electronic monitoring equipment, review WAC section carefully. Security cameras can be utilized at entrances and exits but may not show resident gathering areas.',
    wacReference: 'WAC 388-76-10720/10725',
    requirements: [
      'Review WAC section carefully',
      'Security cameras allowed at entrances/exits',
      'Cannot show resident gathering areas at initial inspection'
    ],
    bestPractices: [
      'Document camera locations',
      'Ensure privacy compliance',
      'Review WAC requirements thoroughly',
      'Have policy in place'
    ]
  },
  {
    id: 'other-2',
    category: 'Other Items',
    title: 'Call Bell System',
    description: 'Call bell system for residents to acquire care & services IF caregiver\'s bedroom not within hearing distance.',
    wacReference: 'WAC 388-76-10400/10685',
    requirements: [
      'Required if caregiver bedroom not within hearing distance',
      'Must allow residents to call for care and services'
    ],
    bestPractices: [
      'Test system functionality',
      'Ensure all residents can access',
      'Train staff on response procedures',
      'Have backup plan'
    ]
  },
  {
    id: 'other-3',
    category: 'Other Items',
    title: 'Garage Safety',
    description: 'If the garage contains hazards to the residents, you must have a plan as to how you will keep residents safe from these hazards.',
    wacReference: 'WAC 388-76-10750',
    requirements: [
      'Identify garage hazards',
      'Have plan to keep residents safe',
      'Implement safety measures'
    ],
    bestPractices: [
      'Document hazards',
      'Secure garage access',
      'Remove or secure hazardous items',
      'Have written safety plan'
    ]
  },
  {
    id: 'other-4',
    category: 'Other Items',
    title: 'Smoke Detectors',
    description: 'Working smoke detectors must be installed on each level, in each resident bedroom & in proximity to where staff sleep. Must be interconnected per International Residential Code.',
    wacReference: 'WAC 388-76-10805',
    requirements: [
      'On each level of home',
      'In each resident bedroom',
      'Near staff sleeping areas',
      'Must be interconnected',
      'Per International Residential Code',
      'Will be tested during inspection'
    ],
    bestPractices: [
      'Install interconnected system',
      'Test all detectors',
      'Have batteries/spares available',
      'Document installation',
      'Follow IRC requirements'
    ],
    commonMistakes: [
      'Missing detectors in bedrooms',
      'Not interconnected',
      'Not working properly',
      'Missing near staff areas',
      'Not meeting IRC requirements'
    ]
  },
  {
    id: 'other-5',
    category: 'Other Items',
    title: 'Space Heaters',
    description: 'Space heaters must have an Underwriters Laboratories (UL) rating.',
    wacReference: 'WAC 388-76-10825',
    requirements: [
      'Must have UL rating',
      'Must be safe for use'
    ],
    bestPractices: [
      'Verify UL rating before purchase',
      'Follow manufacturer instructions',
      'Ensure safe placement',
      'Have safety policy'
    ]
  },
  {
    id: 'other-6',
    category: 'Other Items',
    title: 'Wall Mounted Heaters',
    description: 'If you have individual wall mounted (cadet) heaters, you need to follow manufacturer instructions and safety information. If hot to touch, must be made inaccessible.',
    wacReference: 'WAC 388-76-10750',
    requirements: [
      'Follow manufacturer instructions',
      'If hot to touch, make inaccessible',
      'Prevent burn risk'
    ],
    bestPractices: [
      'Test heater temperature',
      'Install barriers if needed',
      'Follow manufacturer guidelines',
      'Document safety measures'
    ]
  },
  {
    id: 'other-7',
    category: 'Other Items',
    title: 'Baseboard Heaters',
    description: 'Baseboard heaters must be made inaccessible if unit is hot to touch and poses a burn risk to residents.',
    wacReference: 'WAC 388-76-10750',
    requirements: [
      'If hot to touch, make inaccessible',
      'Prevent burn risk',
      'Ensure resident safety'
    ],
    bestPractices: [
      'Test heater temperature',
      'Install appropriate barriers',
      'Ensure barriers are secure',
      'Document measures'
    ]
  },
  {
    id: 'other-8',
    category: 'Other Items',
    title: 'Room Temperature',
    description: 'Room temperature must be at least 68°F during waking hours & not less than 60°F at night.',
    wacReference: 'WAC 388-76-10775',
    requirements: [
      'At least 68°F during waking hours',
      'Not less than 60°F at night',
      'Must be maintained'
    ],
    bestPractices: [
      'Have reliable heating system',
      'Monitor temperatures',
      'Document temperature checks',
      'Have backup heating if needed'
    ],
    commonMistakes: [
      'Temperature too low',
      'Not maintaining minimums',
      'No temperature monitoring',
      'Inadequate heating system'
    ]
  },
  {
    id: 'other-9',
    category: 'Other Items',
    title: 'Resident Telephone',
    description: 'A telephone for resident(s) to use in private; must be activated and in service at time of inspection. This does not have to be a landline.',
    wacReference: 'WAC 388-76-10770',
    requirements: [
      'Telephone for resident use',
      'Must be private',
      'Activated and in service',
      'Can be landline or cell phone'
    ],
    bestPractices: [
      'Ensure privacy for calls',
      'Test phone service',
      'Make accessible to residents',
      'Have instructions available'
    ]
  },
  {
    id: 'other-10',
    category: 'Other Items',
    title: 'Toxic Substances Storage',
    description: 'Provide storage for toxic substances that is only accessible to residents under direct supervision.',
    wacReference: 'WAC 388-76-10750',
    requirements: [
      'Storage for toxic substances',
      'Only accessible under direct supervision',
      'Secure storage required'
    ],
    bestPractices: [
      'Identify all toxic substances',
      'Use locked storage',
      'Document storage procedures',
      'Train staff on access'
    ],
    commonMistakes: [
      'Toxic substances accessible',
      'No secure storage',
      'Missing storage plan',
      'Not following procedures'
    ]
  },
  {
    id: 'other-11',
    category: 'Other Items',
    title: 'Window Screens',
    description: 'All windows that can be opened must have screens to prevent flies and/or bugs from entering the home when the window is open.',
    wacReference: 'WAC 388-76-10750',
    requirements: [
      'Screens on all openable windows',
      'Must prevent insect entry',
      'Must be intact and securely installed'
    ],
    bestPractices: [
      'Check all screens',
      'Repair or replace damaged screens',
      'Ensure secure installation',
      'Test screen effectiveness'
    ],
    commonMistakes: [
      'Missing screens',
      'Damaged screens',
      'Screens not securely installed',
      'Gaps allowing insect entry'
    ]
  },

  // ADMINISTRATIVE RECORDS
  {
    id: 'admin-1',
    category: 'Administrative Records',
    title: 'Staff Orientation Checklist',
    description: 'Provide a staff orientation checklist. This is the checklist the home will use to orient new staff to specific processes and requirements for the home.',
    wacReference: 'WAC 388-112A-0240',
    requirements: [
      'Staff orientation checklist required',
      'Must cover home-specific processes',
      'Must cover home-specific requirements'
    ],
    bestPractices: [
      'Create comprehensive checklist',
      'Include all required topics',
      'Document completion',
      'Update as needed'
    ]
  },
  {
    id: 'admin-2',
    category: 'Administrative Records',
    title: 'Employee Qualifications System',
    description: 'Have a process and system to ensure employees meet caregiver qualifications, including 1st Aid/CPR.',
    wacReference: 'WAC 388-76-10130/10135, WAC 388-112A',
    requirements: [
      'Process to verify qualifications',
      'System to track qualifications',
      'Includes First Aid/CPR',
      'Meets caregiver qualification requirements'
    ],
    bestPractices: [
      'Document verification process',
      'Maintain qualification records',
      'Track expiration dates',
      'Ensure compliance'
    ],
    commonMistakes: [
      'No verification process',
      'Missing qualification records',
      'Expired certifications',
      'Incomplete documentation'
    ]
  },
  {
    id: 'admin-3',
    category: 'Administrative Records',
    title: 'Disclosure of Charges Form',
    description: 'The adult family home must complete the department\'s disclosure of charges form and provide a copy to each resident admitted to the home.',
    wacReference: 'WAC 388-76-10540',
    requirements: [
      'Complete department\'s form',
      'Provide copy to each resident',
      'Must be provided at admission'
    ],
    bestPractices: [
      'Use current department form',
      'Complete accurately',
      'Provide at admission',
      'Keep copies on file'
    ]
  },
  {
    id: 'admin-4',
    category: 'Administrative Records',
    title: 'Pet Vaccination Records',
    description: 'For any pets, living or visiting, in the home: proof of updated rabies vaccination is REQUIRED.',
    wacReference: 'WAC 388-76-10230',
    requirements: [
      'Proof of rabies vaccination required',
      'Applies to all pets (living or visiting)',
      'Must be current/updated'
    ],
    bestPractices: [
      'Maintain vaccination records',
      'Keep records current',
      'Document all pets',
      'Have records available'
    ],
    commonMistakes: [
      'Missing vaccination records',
      'Expired vaccinations',
      'Not documenting visiting pets',
      'Records not available'
    ]
  },
  {
    id: 'admin-5',
    category: 'Administrative Records',
    title: 'Sewage Disposal System Proof',
    description: 'Provide proof of type of sewage disposal system [PUBLIC SEWER OR INDEPENDENT SEWAGE SYSTEM].',
    wacReference: 'WAC 388-76-10755',
    requirements: [
      'Proof of sewage system type required',
      'If septic: inspection document showing approval and capacity',
      'Must show how many people can be accommodated'
    ],
    bestPractices: [
      'Obtain inspection document early',
      'Ensure document shows capacity',
      'Keep document current',
      'Contact local health authority if questions'
    ],
    commonMistakes: [
      'Missing proof',
      'Septic not inspected',
      'Capacity not documented',
      'Outdated inspection'
    ]
  },
  {
    id: 'admin-6',
    category: 'Administrative Records',
    title: 'Water System Proof',
    description: 'Provide proof of your water system [PUBLIC OR PRIVATE WATER SUPPLY].',
    wacReference: 'WAC 388-76-10790',
    requirements: [
      'Proof of water system type required',
      'If private well: inspection document showing approval and water rating',
      'Must be from local health/inspecting authority'
    ],
    bestPractices: [
      'Obtain inspection document early',
      'Ensure document shows water rating',
      'Keep document current',
      'Contact local health authority if questions'
    ],
    commonMistakes: [
      'Missing proof',
      'Well not inspected',
      'Water rating not documented',
      'Outdated inspection'
    ]
  },
  {
    id: 'admin-7',
    category: 'Administrative Records',
    title: 'Resident Record System',
    description: 'You must have a system to maintain confidential resident records so you can provide the needed care to the residents.',
    wacReference: 'WAC 388-76-10315',
    requirements: [
      'System for resident records',
      'Must maintain confidentiality',
      'Must support care provision',
      'Must be organized'
    ],
    bestPractices: [
      'Use secure storage',
      'Organize systematically',
      'Maintain confidentiality',
      'Ensure accessibility for care'
    ]
  },
  {
    id: 'admin-8',
    category: 'Administrative Records',
    title: 'Required Resident Record Documents',
    description: 'Your system must be organized so there is a place for required documents including Medication Log, Resident Information Sheet, Financial Records, Personal Inventory, Medical Orders, Legal Documents, Resident Assessment, Service Plans, Nurse Delegation, and Disclosure of Charges.',
    wacReference: 'WAC 388-76-10320/10325/10335/10355/10475/10540',
    requirements: [
      'Medication Log (WAC 388-76-10475)',
      'Resident Information Sheet (WAC 388-76-10320)',
      'Financial Record Keeping (WAC 388-76-10320)',
      'Personal Inventory Sheet (WAC 388-76-10320)',
      'Medical Professional Orders (WAC 388-76-10320)',
      'Legal Documents (WAC 388-76-10325)',
      'Resident Assessment (WAC 388-76-10335)',
      'Preliminary Service Plan (WAC 388-76-10320)',
      'Negotiated Care Plan (WAC 388-76-10355)',
      'Nurse Delegation (WAC 388-76-10315)',
      'Disclosure of Charges (WAC 388-76-10540)'
    ],
    bestPractices: [
      'Create organized filing system',
      'Use consistent format',
      'Maintain all required documents',
      'Ensure easy access',
      'Keep documents current'
    ],
    commonMistakes: [
      'Missing required documents',
      'Poor organization',
      'Incomplete records',
      'Not maintaining documents'
    ]
  },

  // POLICIES
  {
    id: 'policy-1',
    category: 'Policies',
    title: 'Notice of Rights and Services',
    description: 'Must have notice of rights and services document. Please carefully review WAC Chapter 388-76 for the comprehensive requirements for this document.',
    wacReference: 'WAC 388-76 Chapter',
    requirements: [
      'Notice of rights and services required',
      'Must meet comprehensive WAC requirements',
      'Must be provided to residents'
    ],
    bestPractices: [
      'Review WAC Chapter 388-76 thoroughly',
      'Include all required elements',
      'Use clear language',
      'Provide to residents',
      'Keep updated'
    ],
    commonMistakes: [
      'Missing required elements',
      'Not reviewing WAC requirements',
      'Not providing to residents',
      'Outdated document'
    ]
  },
  {
    id: 'policy-2',
    category: 'Policies',
    title: 'Disaster Plan',
    description: 'Must have written disaster plan. Please specifically address the actions to be taken during and immediately following a natural or manmade disaster to ensure resident safety.',
    wacReference: 'WAC 388-76-10520',
    requirements: [
      'Written disaster plan required',
      'Must address natural disasters',
      'Must address manmade disasters',
      'Must ensure resident safety',
      'Must address actions during disaster',
      'Must address actions immediately following disaster'
    ],
    bestPractices: [
      'Be specific and detailed',
      'Include evacuation procedures',
      'Address different disaster types',
      'Include communication plans',
      'Test plan regularly',
      'Update as needed'
    ],
    commonMistakes: [
      'Plan too general',
      'Missing disaster types',
      'No immediate post-disaster actions',
      'Not testing plan',
      'Outdated plan'
    ]
  },
  {
    id: 'policy-3',
    category: 'Policies',
    title: 'Medication Disposal Policy',
    description: 'Must have written policy on how the home will dispose of unused, left over, and any remaining medication.',
    wacReference: 'WAC 388-76-10830/10835',
    requirements: [
      'Written policy required',
      'Must address unused medications',
      'Must address leftover medications',
      'Must address remaining medications'
    ],
    bestPractices: [
      'Follow state and federal guidelines',
      'Use approved disposal methods',
      'Document disposal',
      'Train staff on policy',
      'Keep policy current'
    ],
    commonMistakes: [
      'No written policy',
      'Improper disposal methods',
      'Not documenting disposal',
      'Staff not trained'
    ]
  },
  {
    id: 'policy-4',
    category: 'Policies',
    title: 'Emergency Medical Services Policy',
    description: 'Must have policy for contacting emergency medical services.',
    wacReference: 'WAC 388-76-10490',
    requirements: [
      'Policy for contacting EMS required',
      'Must be written',
      'Must be clear and accessible'
    ],
    bestPractices: [
      'Include when to call EMS',
      'Include how to call EMS',
      'Include what information to provide',
      'Post policy visibly',
      'Train staff on policy'
    ]
  },
  {
    id: 'policy-5',
    category: 'Policies',
    title: 'Medicaid Acceptance Policy',
    description: 'Must have policy about accepting Medicaid as a payment source. Please be sure to specifically address your homes policy and process for accepting residents who are funded by Medicaid.',
    wacReference: 'WAC 388-76-10250',
    requirements: [
      'Policy about accepting Medicaid required',
      'Must specifically address policy',
      'Must specifically address process',
      'Must address accepting Medicaid-funded residents'
    ],
    bestPractices: [
      'Be clear about acceptance policy',
      'Document process steps',
      'Include eligibility requirements',
      'Keep policy current',
      'Train staff'
    ],
    commonMistakes: [
      'Policy not specific',
      'Missing process details',
      'Not addressing Medicaid specifically',
      'Outdated policy'
    ]
  },
  {
    id: 'policy-6',
    category: 'Policies',
    title: 'Abuse Prevention Policy',
    description: 'Must have policy that prohibits abandonment, abuse, neglect, and/or exploitation of any resident. Please be sure to address the specific action your home will take to ensure resident safety in the case of alleged abuse by a staff in your home.',
    wacReference: 'WAC 388-76-10522/10675',
    requirements: [
      'Policy prohibiting abandonment required',
      'Policy prohibiting abuse required',
      'Policy prohibiting neglect required',
      'Policy prohibiting exploitation required',
      'Must address specific actions for alleged staff abuse',
      'Must ensure resident safety'
    ],
    bestPractices: [
      'Be specific about prohibited behaviors',
      'Include reporting procedures',
      'Address immediate safety measures',
      'Include investigation procedures',
      'Train all staff',
      'Review regularly'
    ],
    commonMistakes: [
      'Policy too vague',
      'Missing specific actions',
      'Not addressing staff abuse specifically',
      'No safety measures outlined',
      'Staff not trained'
    ]
  },

  // LOGS
  {
    id: 'log-1',
    category: 'Logs',
    title: 'Accident/Incident/Injury Log',
    description: 'Must have accident / Incident / Injury Log.',
    wacReference: 'WAC 388-76-10220',
    requirements: [
      'Log required',
      'Must track accidents',
      'Must track incidents',
      'Must track injuries'
    ],
    bestPractices: [
      'Use consistent format',
      'Document immediately',
      'Include all required information',
      'Review regularly',
      'Maintain confidentiality'
    ],
    commonMistakes: [
      'Missing log',
      'Incomplete entries',
      'Not documenting promptly',
      'Missing required information'
    ]
  },
  {
    id: 'log-2',
    category: 'Logs',
    title: 'Emergency Evacuation Drill Log',
    description: 'Must have emergency Evacuation Drill Log.',
    wacReference: 'WAC 388-76-10900',
    requirements: [
      'Evacuation drill log required',
      'Must document drills',
      'Must meet frequency requirements'
    ],
    bestPractices: [
      'Conduct drills regularly',
      'Document all drills',
      'Include date, time, participants',
      'Note any issues',
      'Follow up on issues'
    ],
    commonMistakes: [
      'Missing log',
      'Not conducting drills',
      'Incomplete documentation',
      'Not addressing issues'
    ]
  },
  {
    id: 'log-3',
    category: 'Logs',
    title: 'Medication Log',
    description: 'Must have medication Log – this log can be a separate log or contained in resident record.',
    wacReference: 'WAC 388-76-10475',
    requirements: [
      'Medication log required',
      'Can be separate or in resident record',
      'Must document all medications'
    ],
    bestPractices: [
      'Use consistent format',
      'Document immediately',
      'Include all required information',
      'Maintain accuracy',
      'Review regularly'
    ],
    commonMistakes: [
      'Missing log',
      'Incomplete entries',
      'Not documenting promptly',
      'Errors in documentation'
    ]
  },

  // MULTIPLE HOME PROVIDERS
  {
    id: 'mhp-1',
    category: 'Multiple Home Providers',
    title: '24/7 Staffing Plan',
    description: 'Multiple Home Providers must have a "24/7" staffing plan, including a resident manager for each home.',
    wacReference: 'WAC 388-76-10036',
    requirements: [
      '24/7 staffing plan required',
      'Resident manager for each home',
      'Must be provided for each home'
    ],
    bestPractices: [
      'Detail staffing for all hours',
      'Include backup plans',
      'Document resident manager for each home',
      'Ensure coverage',
      'Update as needed'
    ]
  },
  {
    id: 'mhp-2',
    category: 'Multiple Home Providers',
    title: 'Daily Operation Plan',
    description: 'Multiple Home Providers must have a daily operation plan for all homes.',
    wacReference: 'WAC 388-76-10035',
    requirements: [
      'Daily operation plan required',
      'Must cover all homes',
      'Must be provided for each home'
    ],
    bestPractices: [
      'Be comprehensive',
      'Address all operational aspects',
      'Include procedures for each home',
      'Update regularly'
    ]
  },
  {
    id: 'mhp-3',
    category: 'Multiple Home Providers',
    title: 'Parking Plan',
    description: 'Multiple Home Providers must have a parking plan for each individual home which includes a plan for accessibility of emergency services.',
    wacReference: 'WAC 388-76-10035',
    requirements: [
      'Parking plan required',
      'Must be for each individual home',
      'Must include emergency services accessibility',
      'Must be provided for each home'
    ],
    bestPractices: [
      'Detail parking arrangements',
      'Ensure emergency access',
      'Document for each home',
      'Consider resident and staff parking',
      'Update as needed'
    ]
  }
]

export const categories = [
  'Postings',
  'Common Areas',
  'Bedrooms',
  'Bathrooms',
  'Exterior',
  'Kitchen and Laundry',
  'Medications',
  'Other Items',
  'Administrative Records',
  'Policies',
  'Logs',
  'Multiple Home Providers'
]


export interface Question {
  id: string
  category: string
  question: string
  options: string[]
  correctAnswer: number
  explanation: string
  wacReference: string
  difficulty: 'easy' | 'medium' | 'hard'
}

export const questions: Question[] = [
  // POSTINGS QUESTIONS
  {
    id: 'q1',
    category: 'Postings',
    question: 'Where must the ALTSA/CRU hotline poster be placed?',
    options: [
      'In the office only',
      'In a visible location for staff, visitors, and residents',
      'In the kitchen',
      'In resident bedrooms only'
    ],
    correctAnswer: 1,
    explanation: 'According to WAC 388-76-10525, the ALTSA/CRU hotline poster must be posted in a visible location for staff, visitors, and residents to view. This ensures everyone can access the abuse/neglect reporting information.',
    wacReference: 'WAC 388-76-10525',
    difficulty: 'easy'
  },
  {
    id: 'q2',
    category: 'Postings',
    question: 'How long must complaint and inspection reports be available in the common area?',
    options: [
      'Last 6 months',
      'Last 12 months',
      'Last 18 months',
      'Last 24 months'
    ],
    correctAnswer: 1,
    explanation: 'WAC 388-76-10585 requires that all complaint and inspection reports from the last 12 months be placed in a visible location in the common use area.',
    wacReference: 'WAC 388-76-10585',
    difficulty: 'easy'
  },
  {
    id: 'q3',
    category: 'Postings',
    question: 'What information must be included on the emergency evacuation floor plan?',
    options: [
      'Only exit doors',
      'Route from each bedroom, location of doors/windows, and outdoor meeting place',
      'Only the main exit',
      'Fire extinguisher locations only'
    ],
    correctAnswer: 1,
    explanation: 'WAC 388-76-10885/10890 requires that the floor plan indicate the route from each bedroom out of the home, the location of doors and windows, and the outdoor meeting place. The floor plan must be specific to each level.',
    wacReference: 'WAC 388-76-10885/10890',
    difficulty: 'medium'
  },
  {
    id: 'q4',
    category: 'Postings',
    question: 'How many years of annual inspection and complaint reports must be available upon request?',
    options: [
      '1 year',
      '2 years',
      '3 years',
      '5 years'
    ],
    correctAnswer: 2,
    explanation: 'WAC 388-76-10585 requires posting a statement that the past three years of annual inspection and complaint reports are available upon request.',
    wacReference: 'WAC 388-76-10585',
    difficulty: 'easy'
  },
  {
    id: 'q5',
    category: 'Postings',
    question: 'On how many levels of the home must emergency evacuation floor plans be posted?',
    options: [
      'Only the main level',
      'Only levels with bedrooms',
      'Each level of the house',
      'Only near exits'
    ],
    correctAnswer: 2,
    explanation: 'WAC 388-76-10885/10890 requires posting the emergency evacuation floor plan on each level of the house, and each floor plan must be specific to that level.',
    wacReference: 'WAC 388-76-10885/10890',
    difficulty: 'easy'
  },

  // COMMON AREAS QUESTIONS
  {
    id: 'q6',
    category: 'Common Areas',
    question: 'What is the minimum requirement for common area size?',
    options: [
      'Large enough for half the residents',
      'Large enough for all residents to use at the same time',
      'Large enough for residents and one staff member',
      'No minimum size requirement'
    ],
    correctAnswer: 1,
    explanation: 'WAC 388-76-10705 requires that common areas be large enough for all residents to use at the same time, be homelike, and have furnishings that each resident may use.',
    wacReference: 'WAC 388-76-10705',
    difficulty: 'easy'
  },
  {
    id: 'q7',
    category: 'Common Areas',
    question: 'Can a common area be used as a bedroom or sleeping area?',
    options: [
      'Yes, if it\'s large enough',
      'Yes, temporarily',
      'No, common areas must not be used as bedrooms or sleeping areas',
      'Yes, if no one is using it'
    ],
    correctAnswer: 2,
    explanation: 'WAC 388-76-10705 explicitly states that common areas must not be used as a bedroom or sleeping area.',
    wacReference: 'WAC 388-76-10705',
    difficulty: 'easy'
  },
  {
    id: 'q8',
    category: 'Common Areas',
    question: 'If a fireplace will be used, what safety requirement must be met?',
    options: [
      'A screen is sufficient',
      'A sturdy flame resistant barrier preventing access to all hot surfaces',
      'No special requirements',
      'Only use during winter months'
    ],
    correctAnswer: 1,
    explanation: 'WAC 388-76-10825/10750 requires that if a fireplace will be used, a sturdy flame resistant barrier must be installed that prevents all access points to any hot surface of the fireplace.',
    wacReference: 'WAC 388-76-10825/10750',
    difficulty: 'medium'
  },
  {
    id: 'q9',
    category: 'Common Areas',
    question: 'What is required for lighting in common areas?',
    options: [
      'Natural light only',
      'Adequate lighting for each task a resident or staff does',
      'One overhead light is sufficient',
      'Lighting is optional'
    ],
    correctAnswer: 1,
    explanation: 'WAC 388-76-10740 requires that lighting must be adequate for each task a resident or staff does in common areas.',
    wacReference: 'WAC 388-76-10740',
    difficulty: 'easy'
  },

  // BEDROOMS QUESTIONS
  {
    id: 'q10',
    category: 'Bedrooms',
    question: 'What is the minimum usable floor space required for a single-resident bedroom?',
    options: [
      '60 square feet',
      '80 square feet',
      '100 square feet',
      '120 square feet'
    ],
    correctAnswer: 1,
    explanation: 'WAC 388-76-10685/10690 requires a minimum of 80 usable square feet for one resident. Note that "usable floor space" has a specific definition in WAC that excludes certain areas.',
    wacReference: 'WAC 388-76-10685/10690',
    difficulty: 'medium'
  },
  {
    id: 'q11',
    category: 'Bedrooms',
    question: 'What is the minimum usable floor space required for a two-resident bedroom?',
    options: [
      '100 square feet',
      '120 square feet',
      '140 square feet',
      '160 square feet'
    ],
    correctAnswer: 1,
    explanation: 'WAC 388-76-10685/10690 requires at least 120 usable square feet for two residents sharing a bedroom.',
    wacReference: 'WAC 388-76-10685/10690',
    difficulty: 'medium'
  },
  {
    id: 'q12',
    category: 'Bedrooms',
    question: 'What is the minimum door width opening required for resident bedrooms?',
    options: [
      '24 inches',
      '27 inches',
      '30 inches',
      '32 inches'
    ],
    correctAnswer: 1,
    explanation: 'WAC 388-76-10575 requires a minimum door width opening of 27 inches for resident bedrooms. Acceptable door types include pocket, bi-fold, side hinged, and barn style doors.',
    wacReference: 'WAC 388-76-10575',
    difficulty: 'medium'
  },
  {
    id: 'q13',
    category: 'Bedrooms',
    question: 'What is required for resident bedroom windows regarding egress?',
    options: [
      'Windows must be locked',
      'Minimum opening area of 5.7 sq ft (5.0 sq ft for grade level), minimum height 24 inches, minimum width 20 inches',
      'Windows must be sealed shut',
      'No specific requirements'
    ],
    correctAnswer: 1,
    explanation: 'WAC 388-76-10795/10685/10750 requires resident bedroom windows to have a minimum opening area of 5.7 sq ft (5.0 sq ft for grade level), minimum opening height of 24 inches, minimum opening width of 20 inches, and window sills cannot exceed 44 inches from the bedroom floor.',
    wacReference: 'WAC 388-76-10795/10685/10750',
    difficulty: 'hard'
  },
  {
    id: 'q14',
    category: 'Bedrooms',
    question: 'What is required if a resident bedroom uses an armoire or dresser instead of a closet?',
    options: [
      'Nothing special',
      'The armoire/dresser must be in the bedroom at time of inspection and its measurements are subtracted from usable floor space',
      'A closet must still be provided',
      'The armoire/dresser doesn\'t count toward storage'
    ],
    correctAnswer: 1,
    explanation: 'WAC 388-76-10765 states that if using an armoire, dresser, or similar item in lieu of a closet, it must be in the resident bedroom at the time of inspection, and its measurements will be subtracted from the usable floor space of the bedroom.',
    wacReference: 'WAC 388-76-10765',
    difficulty: 'hard'
  },
  {
    id: 'q15',
    category: 'Bedrooms',
    question: 'Are locks required on resident bedroom doors for initial inspection?',
    options: [
      'Yes, locks are required',
      'No, locks are not required for initial inspection',
      'Locks are optional',
      'Only for private rooms'
    ],
    correctAnswer: 1,
    explanation: 'WAC 388-76-10750 notes that locks are not required on resident bedroom and bathroom doors for initial inspection. However, if locks are present, staff must have means of rapid access.',
    wacReference: 'WAC 388-76-10750',
    difficulty: 'medium'
  },
  {
    id: 'q16',
    category: 'Bedrooms',
    question: 'What is required for slider-style closet doors?',
    options: [
      'Nothing special',
      'A floor guide must be installed at the bottom',
      'They must be replaced with regular doors',
      'They are not allowed'
    ],
    correctAnswer: 1,
    explanation: 'WAC 388-76-10750 requires that slider style closet doors must have a floor guide installed at the bottom to ensure the slider doors stay securely in place while sliding each direction.',
    wacReference: 'WAC 388-76-10750',
    difficulty: 'medium'
  },
  {
    id: 'q17',
    category: 'Bedrooms',
    question: 'What is the maximum height for a resident bedroom window sill from the bedroom floor?',
    options: [
      '36 inches',
      '40 inches',
      '44 inches',
      '48 inches'
    ],
    correctAnswer: 2,
    explanation: 'WAC 388-76-10795 requires that resident bedroom window sills cannot exceed 44 inches from the bedroom floor to ensure proper egress.',
    wacReference: 'WAC 388-76-10795',
    difficulty: 'hard'
  },

  // BATHROOMS QUESTIONS
  {
    id: 'q18',
    category: 'Bathrooms',
    question: 'Where must grab bars be installed in bathrooms?',
    options: [
      'Only at the toilet',
      'Only in showers/tubs',
      'At the toilet and in bathing facilities (tubs and showers)',
      'Grab bars are optional'
    ],
    correctAnswer: 2,
    explanation: 'WAC 388-76-10695 requires securely fastened grab bars at the toilet and in bathing facilities such as tubs and showers to be utilized by residents. See WAC 51-51-0330 for specific grab bar requirements.',
    wacReference: 'WAC 388-76-10695, WAC 51-51-0330',
    difficulty: 'easy'
  },
  {
    id: 'q19',
    category: 'Bathrooms',
    question: 'What is the maximum water temperature allowed at resident-use sinks and bathing facilities?',
    options: [
      '110°F',
      '115°F',
      '120°F',
      '125°F'
    ],
    correctAnswer: 2,
    explanation: 'WAC 388-76-10750 requires that bathroom water temperature and water at resident-use sinks must not exceed 120 degrees Fahrenheit.',
    wacReference: 'WAC 388-76-10750',
    difficulty: 'easy'
  },
  {
    id: 'q20',
    category: 'Bathrooms',
    question: 'What is the required toilet-to-person ratio?',
    options: [
      '1 toilet per 3 persons',
      '1 toilet per 4 persons',
      '1 toilet per 5 persons',
      '1 toilet per 6 persons'
    ],
    correctAnswer: 2,
    explanation: 'WAC 388-76-10780 requires 1 flushing toilet per 5 persons. When calculating, count all persons living in the home including residents, applicant, caregiver, etc.',
    wacReference: 'WAC 388-76-10780',
    difficulty: 'medium'
  },
  {
    id: 'q21',
    category: 'Bathrooms',
    question: 'When calculating the toilet-to-person ratio, who must be counted?',
    options: [
      'Only residents',
      'Only residents and staff',
      'All persons living in the home including residents, applicant, caregiver, etc.',
      'Only residents and the applicant'
    ],
    correctAnswer: 2,
    explanation: 'WAC 388-76-10780 specifies that when calculating toilet to people ratio, any person living in the home to include residents, applicant, caregiver, etc. will be counted.',
    wacReference: 'WAC 388-76-10780',
    difficulty: 'medium'
  },
  {
    id: 'q22',
    category: 'Bathrooms',
    question: 'What is required for bathroom vanity drawers regarding door access?',
    options: [
      'Nothing special',
      'They must be removed',
      'They must not block the door when open',
      'They must be locked'
    ],
    correctAnswer: 2,
    explanation: 'WAC 388-76-10750 requires that bathroom vanity drawers must not block the door when they are open to ensure rapid access.',
    wacReference: 'WAC 388-76-10750',
    difficulty: 'medium'
  },
  {
    id: 'q23',
    category: 'Bathrooms',
    question: 'Are grab bars required in bathrooms not intended for resident use?',
    options: [
      'Yes, all bathrooms need grab bars',
      'No, but you must demonstrate plan to prevent resident access',
      'Only if the bathroom is accessible',
      'Grab bars are optional'
    ],
    correctAnswer: 1,
    explanation: 'WAC 388-76-10695 states that bathrooms not intended for resident use will not be required to meet the toilet and bathing unit grab bar requirements. However, applicants must demonstrate during initial inspection the plan to ensure residents do not access bathrooms not meeting requirements.',
    wacReference: 'WAC 388-76-10695',
    difficulty: 'medium'
  },

  // EXTERIOR QUESTIONS
  {
    id: 'q24',
    category: 'Exterior',
    question: 'What type of handle is required on the main entrance/exit door?',
    options: [
      'Knob handle',
      'Lever handle',
      'Push bar',
      'Any type is acceptable'
    ],
    correctAnswer: 1,
    explanation: 'WAC 388-76-10695 and WAC 51-51-330.4 require that the main entrance/exit door must have a lever handle (not a knob) that unlocks inside and outside mechanisms and opens with a single press from inside.',
    wacReference: 'WAC 388-76-10695, WAC 51-51-330.4',
    difficulty: 'easy'
  },
  {
    id: 'q25',
    category: 'Exterior',
    question: 'What is the maximum safe slope for ramps?',
    options: [
      '5%',
      '8.3%',
      '10%',
      '12%'
    ],
    correctAnswer: 1,
    explanation: 'WAC 388-76-10695/10730/10745 and WAC 51-51-330.9 require that ramps must have a safe slope of 8.3% or less. All ramps must be inspected by a building official.',
    wacReference: 'WAC 388-76-10695/10730/10745, WAC 51-51-330.9',
    difficulty: 'medium'
  },
  {
    id: 'q26',
    category: 'Exterior',
    question: 'What is required for ramp landings?',
    options: [
      '2x2 ft landings',
      '3x3 ft landings at top, bottom, and changes in direction',
      '4x4 ft landings',
      'No landings required'
    ],
    correctAnswer: 1,
    explanation: 'WAC 388-76-10730/10745 requires 3x3 ft. landings at top, bottom, and any change in direction. The landing average measurements may not exceed 2% in slope.',
    wacReference: 'WAC 388-76-10730/10745',
    difficulty: 'hard'
  },
  {
    id: 'q27',
    category: 'Exterior',
    question: 'What is required for steps or stairs utilized by residents?',
    options: [
      'Handrail on one side',
      'Handrails on both sides extending the full length',
      'No handrails required',
      'Handrails only if more than 3 steps'
    ],
    correctAnswer: 1,
    explanation: 'WAC 388-76-10695 and WAC 51-51-330.10 require that steps or stairs to be utilized by residents must have handrails on both sides extending the full length of the step or stairs.',
    wacReference: 'WAC 388-76-10695, WAC 51-51-330.10',
    difficulty: 'easy'
  },
  {
    id: 'q28',
    category: 'Exterior',
    question: 'What is required for the outdoor resident area?',
    options: [
      'Must be furnished',
      'Must be safe, usable, accessible, and large enough for all residents simultaneously',
      'Must be fenced',
      'No specific requirements'
    ],
    correctAnswer: 1,
    explanation: 'WAC 388-76-10750 requires that an outdoor resident area must be safe (from hazards), usable and accessible to residents, and large enough to accommodate all AFH residents at the same time. Note: This area does not have to be furnished on day of inspection.',
    wacReference: 'WAC 388-76-10750',
    difficulty: 'medium'
  },
  {
    id: 'q29',
    category: 'Exterior',
    question: 'What must be done if stairs will not be utilized by residents?',
    options: [
      'Nothing',
      'Remove the stairs',
      'Show on day of inspection how you plan to make the steps inaccessible to residents',
      'Post a warning sign'
    ],
    correctAnswer: 2,
    explanation: 'WAC 388-76-10695 states that if stairs will not be utilized by residents, the applicant must show on day of inspection how they plan to make the steps inaccessible to residents.',
    wacReference: 'WAC 388-76-10695',
    difficulty: 'medium'
  },
  {
    id: 'q30',
    category: 'Exterior',
    question: 'What is the maximum slope allowed for ramp landings?',
    options: [
      '1%',
      '2%',
      '3%',
      '5%'
    ],
    correctAnswer: 1,
    explanation: 'WAC 388-76-10730/10745 specifies that required ramp landing average measurements may not exceed 2% in slope.',
    wacReference: 'WAC 388-76-10730/10745',
    difficulty: 'hard'
  },

  // KITCHEN AND LAUNDRY QUESTIONS
  {
    id: 'q31',
    category: 'Kitchen and Laundry',
    question: 'What is required if laundry passes through the kitchen?',
    options: [
      'Nothing special',
      'A written infection control plan outlining how to prevent cross contamination',
      'Separate laundry room required',
      'Laundry cannot pass through kitchen'
    ],
    correctAnswer: 1,
    explanation: 'WAC 388-76-10410 requires that if laundry passes through kitchen, there must be a written infection control plan outlining how the home will prevent cross contamination.',
    wacReference: 'WAC 388-76-10410',
    difficulty: 'medium'
  },
  {
    id: 'q32',
    category: 'Kitchen and Laundry',
    question: 'How should the kitchen be stocked for initial inspection?',
    options: [
      'Minimally stocked',
      'Stocked as if residents were moving in on inspection day',
      'Only dishes required',
      'No specific requirements'
    ],
    correctAnswer: 1,
    explanation: 'WAC 388-76-10750 requires that the kitchen must be stocked with pots/pans, dishes, silverware, and glasses, and should be stocked as if residents were moving in on inspection day.',
    wacReference: 'WAC 388-76-10750',
    difficulty: 'easy'
  },
  {
    id: 'q33',
    category: 'Kitchen and Laundry',
    question: 'What is the maximum water temperature allowed at resident-use kitchen sinks?',
    options: [
      '110°F',
      '115°F',
      '120°F',
      '125°F'
    ],
    correctAnswer: 2,
    explanation: 'WAC 388-76-10750 requires that water temperature at resident-use sink(s) must not exceed 120° Fahrenheit (applies to bathrooms and kitchen).',
    wacReference: 'WAC 388-76-10750',
    difficulty: 'easy'
  },
  {
    id: 'q34',
    category: 'Kitchen and Laundry',
    question: 'What condition must the kitchen and equipment be in?',
    options: [
      'Reasonably clean',
      'Clean and sanitary state',
      'No specific requirements',
      'Only equipment needs to be clean'
    ],
    correctAnswer: 1,
    explanation: 'WAC 388-76-10735 requires that kitchen and equipment must be maintained in a clean and sanitary state.',
    wacReference: 'WAC 388-76-10735',
    difficulty: 'easy'
  },

  // MEDICATIONS QUESTIONS
  {
    id: 'q35',
    category: 'Medications',
    question: 'What types of medications must be kept in locked storage?',
    options: [
      'Only prescribed medications',
      'Prescribed and over-the-counter medications',
      'All prescribed, over-the-counter, and refrigerated medications',
      'Only controlled substances'
    ],
    correctAnswer: 2,
    explanation: 'WAC 388-76-10485 requires that all prescribed, over the counter, and refrigerated medications must be kept in locked storage.',
    wacReference: 'WAC 388-76-10485',
    difficulty: 'easy'
  },
  {
    id: 'q36',
    category: 'Medications',
    question: 'Do over-the-counter medications need to be locked?',
    options: [
      'No, only prescribed medications',
      'Yes, all medications including over-the-counter',
      'Only if they are controlled',
      'Optional'
    ],
    correctAnswer: 1,
    explanation: 'WAC 388-76-10485 explicitly requires that all prescribed, over the counter, and refrigerated medications must be kept in locked storage.',
    wacReference: 'WAC 388-76-10485',
    difficulty: 'easy'
  },

  // OTHER ITEMS QUESTIONS
  {
    id: 'q37',
    category: 'Other Items',
    question: 'Where can security cameras be placed?',
    options: [
      'Anywhere in the home',
      'Only at entrances and exits, but may not show resident gathering areas',
      'Only outside',
      'Cameras are not allowed'
    ],
    correctAnswer: 1,
    explanation: 'WAC 388-76-10720/10725 states that security style cameras can be utilized at entrances and exits of the home, but may not show the view of any resident gathering area at the time of initial inspection.',
    wacReference: 'WAC 388-76-10720/10725',
    difficulty: 'medium'
  },
  {
    id: 'q38',
    category: 'Other Items',
    question: 'When is a call bell system required?',
    options: [
      'Always required',
      'Only if requested by residents',
      'IF caregiver\'s bedroom not within hearing distance',
      'Never required'
    ],
    correctAnswer: 2,
    explanation: 'WAC 388-76-10400/10685 requires a call bell system for residents to acquire care & services IF caregiver\'s bedroom is not within hearing distance.',
    wacReference: 'WAC 388-76-10400/10685',
    difficulty: 'medium'
  },
  {
    id: 'q39',
    category: 'Other Items',
    question: 'What is required for smoke detectors?',
    options: [
      'One per floor',
      'On each level, in each resident bedroom, near staff sleeping areas, and must be interconnected',
      'Only in bedrooms',
      'Only on main level'
    ],
    correctAnswer: 1,
    explanation: 'WAC 388-76-10805 requires working smoke detectors on each level of the home, in each resident bedroom, and in proximity to where staff sleep. Smoke detectors MUST be interconnected per the International Residential Code.',
    wacReference: 'WAC 388-76-10805',
    difficulty: 'medium'
  },
  {
    id: 'q40',
    category: 'Other Items',
    question: 'What rating must space heaters have?',
    options: [
      'Energy Star rating',
      'Underwriters Laboratories (UL) rating',
      'No rating required',
      'Any safety rating'
    ],
    correctAnswer: 1,
    explanation: 'WAC 388-76-10825 requires that space heaters must have an Underwriters Laboratories (UL) rating.',
    wacReference: 'WAC 388-76-10825',
    difficulty: 'easy'
  },
  {
    id: 'q41',
    category: 'Other Items',
    question: 'What must be done if wall-mounted heaters are hot to the touch?',
    options: [
      'Nothing',
      'Replace them',
      'Make them inaccessible',
      'Lower the temperature'
    ],
    correctAnswer: 2,
    explanation: 'WAC 388-76-10750 requires that if individual wall mounted (cadet) heaters are hot to the touch, the hot surface will be required to be made inaccessible.',
    wacReference: 'WAC 388-76-10750',
    difficulty: 'medium'
  },
  {
    id: 'q42',
    category: 'Other Items',
    question: 'What is the minimum room temperature during waking hours?',
    options: [
      '65°F',
      '68°F',
      '70°F',
      '72°F'
    ],
    correctAnswer: 1,
    explanation: 'WAC 388-76-10775 requires that room temperature must be at least 68°F during waking hours and not less than 60°F at night.',
    wacReference: 'WAC 388-76-10775',
    difficulty: 'easy'
  },
  {
    id: 'q43',
    category: 'Other Items',
    question: 'What is the minimum room temperature at night?',
    options: [
      '55°F',
      '60°F',
      '65°F',
      '68°F'
    ],
    correctAnswer: 1,
    explanation: 'WAC 388-76-10775 requires that room temperature must be at least 68°F during waking hours and not less than 60°F at night.',
    wacReference: 'WAC 388-76-10775',
    difficulty: 'easy'
  },
  {
    id: 'q44',
    category: 'Other Items',
    question: 'What type of telephone is required for residents?',
    options: [
      'Landline only',
      'Cell phone only',
      'Landline or cell phone (does not have to be a landline)',
      'No telephone required'
    ],
    correctAnswer: 2,
    explanation: 'WAC 388-76-10770 requires a telephone for resident(s) to use in private that must be activated and in service at time of inspection. This does not have to be a landline.',
    wacReference: 'WAC 388-76-10770',
    difficulty: 'easy'
  },
  {
    id: 'q45',
    category: 'Other Items',
    question: 'How must toxic substances be stored?',
    options: [
      'In original containers',
      'In locked cabinet',
      'Only accessible to residents under direct supervision',
      'Anywhere out of reach'
    ],
    correctAnswer: 2,
    explanation: 'WAC 388-76-10750 requires providing storage for toxic substances that is only accessible to residents under direct supervision.',
    wacReference: 'WAC 388-76-10750',
    difficulty: 'easy'
  },
  {
    id: 'q46',
    category: 'Other Items',
    question: 'What is required for windows that can be opened?',
    options: [
      'Nothing',
      'Screens to prevent insect entry',
      'Locks',
      'Curtains only'
    ],
    correctAnswer: 1,
    explanation: 'WAC 388-76-10750 requires that all windows that can be opened must have screens to prevent flies and/or bugs from entering the home when the window is open.',
    wacReference: 'WAC 388-76-10750',
    difficulty: 'easy'
  },
  {
    id: 'q47',
    category: 'Other Items',
    question: 'What must be done if the garage contains hazards?',
    options: [
      'Nothing',
      'Remove all hazards',
      'Have a plan as to how you will keep residents safe from these hazards',
      'Lock the garage'
    ],
    correctAnswer: 2,
    explanation: 'WAC 388-76-10750 requires that if the garage contains hazards to the residents, you must have a plan as to how you will keep residents safe from these hazards.',
    wacReference: 'WAC 388-76-10750',
    difficulty: 'medium'
  },
  {
    id: 'q48',
    category: 'Other Items',
    question: 'What code must smoke detectors comply with regarding interconnection?',
    options: [
      'National Fire Protection Association',
      'International Residential Code',
      'Local building code only',
      'No specific code'
    ],
    correctAnswer: 1,
    explanation: 'WAC 388-76-10805 requires that smoke detectors MUST be interconnected per the International Residential Code.',
    wacReference: 'WAC 388-76-10805',
    difficulty: 'hard'
  },
  {
    id: 'q49',
    category: 'Other Items',
    question: 'Will smoke detectors be tested during initial inspection?',
    options: [
      'No',
      'Yes, each resident bedroom smoke detector will be tested',
      'Only if requested',
      'Only main level detectors'
    ],
    correctAnswer: 1,
    explanation: 'WAC 388-76-10805 states that each resident bedroom smoke detector will be tested during initial inspection to ensure the detector is working properly and interconnected.',
    wacReference: 'WAC 388-76-10805',
    difficulty: 'medium'
  },

  // ADMINISTRATIVE RECORDS QUESTIONS
  {
    id: 'q50',
    category: 'Administrative Records',
    question: 'What is required for staff orientation?',
    options: [
      'Oral orientation only',
      'A staff orientation checklist',
      'No specific requirements',
      'Only for new staff'
    ],
    correctAnswer: 1,
    explanation: 'WAC 388-112A-0240 requires providing a staff orientation checklist. This is the checklist the home will use to orient new staff to specific processes and requirements for the home.',
    wacReference: 'WAC 388-112A-0240',
    difficulty: 'easy'
  },
  {
    id: 'q51',
    category: 'Administrative Records',
    question: 'What qualifications must be verified for employees?',
    options: [
      'Only First Aid',
      'Only CPR',
      'Caregiver qualifications including First Aid/CPR',
      'No verification required'
    ],
    correctAnswer: 2,
    explanation: 'WAC 388-76-10130/10135 and WAC 388-112A require having a process and system to ensure employees meet caregiver qualifications, including First Aid/CPR.',
    wacReference: 'WAC 388-76-10130/10135, WAC 388-112A',
    difficulty: 'easy'
  },
  {
    id: 'q52',
    category: 'Administrative Records',
    question: 'When must the Disclosure of Charges form be provided?',
    options: [
      'At admission',
      'Within 30 days',
      'Only if requested',
      'Not required'
    ],
    correctAnswer: 0,
    explanation: 'WAC 388-76-10540 requires that the adult family home must complete the department\'s disclosure of charges form and provide a copy to each resident admitted to the home.',
    wacReference: 'WAC 388-76-10540',
    difficulty: 'easy'
  },
  {
    id: 'q53',
    category: 'Administrative Records',
    question: 'What is required for pets in the home?',
    options: [
      'No pets allowed',
      'Proof of updated rabies vaccination is REQUIRED',
      'Only for dogs',
      'No requirements'
    ],
    correctAnswer: 1,
    explanation: 'WAC 388-76-10230 requires that for any pets, living or visiting, in the home: proof of updated rabies vaccination is REQUIRED.',
    wacReference: 'WAC 388-76-10230',
    difficulty: 'easy'
  },
  {
    id: 'q54',
    category: 'Administrative Records',
    question: 'What must be provided for sewage disposal system?',
    options: [
      'Nothing',
      'Proof of type and if septic, inspection document showing approval and capacity',
      'Only for septic systems',
      'Only type of system'
    ],
    correctAnswer: 1,
    explanation: 'WAC 388-76-10755 requires providing proof of type of sewage disposal system. If you have a septic system, you must obtain a document from your local health/inspecting authority showing the system has been inspected, approved, and how many people can be accommodated.',
    wacReference: 'WAC 388-76-10755',
    difficulty: 'medium'
  },
  {
    id: 'q55',
    category: 'Administrative Records',
    question: 'What must be provided for water system?',
    options: [
      'Nothing',
      'Proof of type and if private well, inspection document showing approval and water rating',
      'Only for wells',
      'Only type of system'
    ],
    correctAnswer: 1,
    explanation: 'WAC 388-76-10790 requires providing proof of your water system. If you have a private well, you must obtain a document from your local health/inspecting authority showing the system has been inspected, approved, and what type water rating the well has.',
    wacReference: 'WAC 388-76-10790',
    difficulty: 'medium'
  },
  {
    id: 'q56',
    category: 'Administrative Records',
    question: 'What is required for resident records?',
    options: [
      'No specific system',
      'A system to maintain confidential resident records',
      'Only paper records',
      'Only electronic records'
    ],
    correctAnswer: 1,
    explanation: 'WAC 388-76-10315 requires having a system to maintain confidential resident records so you can provide the needed care to the residents.',
    wacReference: 'WAC 388-76-10315',
    difficulty: 'easy'
  },
  {
    id: 'q57',
    category: 'Administrative Records',
    question: 'Which of the following must be included in resident records?',
    options: [
      'Only medication log',
      'Medication Log, Resident Information Sheet, Financial Records, Personal Inventory, Medical Orders, Legal Documents, Resident Assessment, Service Plans, Nurse Delegation, Disclosure of Charges',
      'Only medical records',
      'Only financial records'
    ],
    correctAnswer: 1,
    explanation: 'WAC 388-76-10320/10325/10335/10355/10475/10540 requires that the system must be organized so there is a place for: Medication Log, Resident Information Sheet, Financial Record Keeping, Personal Inventory Sheet, Medical Professional Orders, Legal Documents, Resident Assessment, Preliminary Service Plan, Negotiated Care Plan, Nurse Delegation, and Disclosure of Charges.',
    wacReference: 'WAC 388-76-10320/10325/10335/10355/10475/10540',
    difficulty: 'hard'
  },

  // POLICIES QUESTIONS
  {
    id: 'q58',
    category: 'Policies',
    question: 'What must the disaster plan address?',
    options: [
      'Only natural disasters',
      'Only manmade disasters',
      'Actions during and immediately following natural or manmade disasters to ensure resident safety',
      'Only evacuation procedures'
    ],
    correctAnswer: 2,
    explanation: 'WAC 388-76-10520 requires a written disaster plan that specifically addresses the actions to be taken during and immediately following a natural or manmade disaster to ensure resident safety.',
    wacReference: 'WAC 388-76-10520',
    difficulty: 'medium'
  },
  {
    id: 'q59',
    category: 'Policies',
    question: 'What must the medication disposal policy address?',
    options: [
      'Only unused medications',
      'Only leftover medications',
      'How the home will dispose of unused, leftover, and any remaining medication',
      'Only controlled substances'
    ],
    correctAnswer: 2,
    explanation: 'WAC 388-76-10830/10835 requires a written policy on how the home will dispose of unused, left over, and any remaining medication.',
    wacReference: 'WAC 388-76-10830/10835',
    difficulty: 'easy'
  },
  {
    id: 'q60',
    category: 'Policies',
    question: 'What must the abuse prevention policy address regarding alleged staff abuse?',
    options: [
      'Nothing specific',
      'General prohibition',
      'The specific action your home will take to ensure resident safety in the case of alleged abuse by a staff',
      'Only reporting procedures'
    ],
    correctAnswer: 2,
    explanation: 'WAC 388-76-10522/10675 requires a policy that prohibits abandonment, abuse, neglect, and/or exploitation, and must address the specific action your home will take to ensure resident safety in the case of alleged abuse by a staff in your home.',
    wacReference: 'WAC 388-76-10522/10675',
    difficulty: 'hard'
  },
  {
    id: 'q61',
    category: 'Policies',
    question: 'What must the Medicaid acceptance policy specifically address?',
    options: [
      'General acceptance',
      'Your home\'s policy and process for accepting residents who are funded by Medicaid',
      'Only eligibility',
      'Only payment procedures'
    ],
    correctAnswer: 1,
    explanation: 'WAC 388-76-10250 requires a policy about accepting Medicaid as a payment source that specifically addresses your home\'s policy and process for accepting residents who are funded by Medicaid.',
    wacReference: 'WAC 388-76-10250',
    difficulty: 'medium'
  },
  {
    id: 'q62',
    category: 'Policies',
    question: 'What must the Notice of Rights and Services document include?',
    options: [
      'Only basic rights',
      'Comprehensive requirements per WAC Chapter 388-76',
      'Only resident rights',
      'Only service information'
    ],
    correctAnswer: 1,
    explanation: 'WAC Chapter 388-76 requires a notice of rights and services document. You must carefully review WAC Chapter 388-76 for the comprehensive requirements for this document.',
    wacReference: 'WAC Chapter 388-76',
    difficulty: 'hard'
  },
  {
    id: 'q63',
    category: 'Policies',
    question: 'What must the emergency medical services policy include?',
    options: [
      'Only phone numbers',
      'Policy for contacting emergency medical services',
      'Only when to call',
      'No specific requirements'
    ],
    correctAnswer: 1,
    explanation: 'WAC 388-76-10490 requires a policy for contacting emergency medical services.',
    wacReference: 'WAC 388-76-10490',
    difficulty: 'easy'
  },

  // LOGS QUESTIONS
  {
    id: 'q64',
    category: 'Logs',
    question: 'What must be logged in the Accident/Incident/Injury Log?',
    options: [
      'Only accidents',
      'Only injuries',
      'Accidents, incidents, and injuries',
      'Only serious incidents'
    ],
    correctAnswer: 2,
    explanation: 'WAC 388-76-10220 requires an accident / Incident / Injury Log that tracks accidents, incidents, and injuries.',
    wacReference: 'WAC 388-76-10220',
    difficulty: 'easy'
  },
  {
    id: 'q65',
    category: 'Logs',
    question: 'What is required for the Emergency Evacuation Drill Log?',
    options: [
      'No log required',
      'Must have emergency Evacuation Drill Log',
      'Only if drills are conducted',
      'Optional'
    ],
    correctAnswer: 1,
    explanation: 'WAC 388-76-10900 requires an emergency Evacuation Drill Log.',
    wacReference: 'WAC 388-76-10900',
    difficulty: 'easy'
  },
  {
    id: 'q66',
    category: 'Logs',
    question: 'Where can the Medication Log be kept?',
    options: [
      'Only as separate log',
      'Only in resident record',
      'Can be a separate log or contained in resident record',
      'Only in medication room'
    ],
    correctAnswer: 2,
    explanation: 'WAC 388-76-10475 states that the medication log can be a separate log or contained in resident record.',
    wacReference: 'WAC 388-76-10475',
    difficulty: 'easy'
  },

  // MULTIPLE HOME PROVIDERS QUESTIONS
  {
    id: 'q67',
    category: 'Multiple Home Providers',
    question: 'What must Multiple Home Providers have for staffing?',
    options: [
      'Only a general plan',
      'A "24/7" staffing plan, including a resident manager for each home',
      'Only for weekdays',
      'No specific plan'
    ],
    correctAnswer: 1,
    explanation: 'WAC 388-76-10036 requires that Multiple Home Providers must have a "24/7" staffing plan, including a resident manager for each home. These plans must be provided for each home under MHP management.',
    wacReference: 'WAC 388-76-10036',
    difficulty: 'medium'
  },
  {
    id: 'q68',
    category: 'Multiple Home Providers',
    question: 'What must Multiple Home Providers have for daily operations?',
    options: [
      'No specific plan',
      'A daily operation plan for all homes',
      'Only for one home',
      'Optional plan'
    ],
    correctAnswer: 1,
    explanation: 'WAC 388-76-10035 requires that Multiple Home Providers must have a daily operation plan for all homes. These plans must be provided for each home under MHP management.',
    wacReference: 'WAC 388-76-10035',
    difficulty: 'medium'
  },
  {
    id: 'q69',
    category: 'Multiple Home Providers',
    question: 'What must the parking plan include?',
    options: [
      'Only parking spaces',
      'A plan for each individual home which includes a plan for accessibility of emergency services',
      'Only resident parking',
      'No specific requirements'
    ],
    correctAnswer: 1,
    explanation: 'WAC 388-76-10035 requires that Multiple Home Providers must have a parking plan for each individual home which includes a plan for accessibility of emergency services.',
    wacReference: 'WAC 388-76-10035',
    difficulty: 'medium'
  },

  // COMPREHENSIVE/SCENARIO QUESTIONS
  {
    id: 'q70',
    category: 'Comprehensive',
    question: 'A home has 4 residents, 1 applicant/provider, and 2 caregivers. How many toilets are required?',
    options: [
      '1 toilet',
      '2 toilets',
      '3 toilets',
      '4 toilets'
    ],
    correctAnswer: 1,
    explanation: 'WAC 388-76-10780 requires 1 flushing toilet per 5 persons. Total persons: 4 residents + 1 applicant + 2 caregivers = 7 persons. 7 ÷ 5 = 1.4, which rounds up to 2 toilets required.',
    wacReference: 'WAC 388-76-10780',
    difficulty: 'hard'
  },
  {
    id: 'q71',
    category: 'Comprehensive',
    question: 'A bedroom measures 10 feet by 8 feet but has a built-in bookshelf taking up 2 square feet. Does it meet the minimum usable floor space for one resident?',
    options: [
      'Yes, 80 sq ft total',
      'No, usable floor space is 78 sq ft',
      'Yes, built-ins don\'t count',
      'Cannot determine'
    ],
    correctAnswer: 1,
    explanation: 'WAC 388-76-10685/10690 requires 80 usable square feet for one resident. Total area: 10 x 8 = 80 sq ft. Usable floor space excludes built-ins, so 80 - 2 = 78 sq ft usable, which is less than the 80 sq ft minimum.',
    wacReference: 'WAC 388-76-10685/10690',
    difficulty: 'hard'
  },
  {
    id: 'q72',
    category: 'Comprehensive',
    question: 'During initial inspection, what happens if a required poster is missing?',
    options: [
      'Minor violation, can fix later',
      'Major violation, inspection may fail',
      'No issue, can be added later',
      'Only warning given'
    ],
    correctAnswer: 1,
    explanation: 'WAC 388-76-10525 and related sections require all postings to be in place at initial inspection. Missing required postings are violations that can result in inspection failure. The home should be move-in ready on inspection day.',
    wacReference: 'WAC 388-76-10525',
    difficulty: 'medium'
  },
  {
    id: 'q73',
    category: 'Comprehensive',
    question: 'A home has a two-story structure. Where must smoke detectors be located?',
    options: [
      'Only main level',
      'On each level, in each resident bedroom, and near staff sleeping areas',
      'Only in bedrooms',
      'One per floor'
    ],
    correctAnswer: 1,
    explanation: 'WAC 388-76-10805 requires working smoke detectors on each level of the home, in each resident bedroom, and in proximity to where staff sleep. All must be interconnected.',
    wacReference: 'WAC 388-76-10805',
    difficulty: 'medium'
  },
  {
    id: 'q74',
    category: 'Comprehensive',
    question: 'What is the best practice for preparing for initial inspection?',
    options: [
      'Schedule inspection first, then prepare',
      'Only prepare what\'s easy',
      'Confirm home meets all minimum licensing requirements before scheduling',
      'Prepare during inspection'
    ],
    correctAnswer: 2,
    explanation: 'The checklist states: "Please only schedule your initial inspection when you have confirmed your home meets all minimum licensing requirements." The home should be move-in ready on inspection day.',
    wacReference: 'Initial Inspection Preparation Checklist',
    difficulty: 'easy'
  },
  {
    id: 'q75',
    category: 'Comprehensive',
    question: 'How long does the initial inspection typically take?',
    options: [
      '1-2 hours',
      '3-5 hours',
      '6-8 hours',
      'All day'
    ],
    correctAnswer: 1,
    explanation: 'The checklist states: "The onsite initial inspection usually takes between three and five hours depending on the size of the home, the organization of the applicant and any unforeseen onsite environmental challenges."',
    wacReference: 'Initial Inspection Preparation Checklist',
    difficulty: 'easy'
  },
  {
    id: 'q76',
    category: 'Comprehensive',
    question: 'A resident bedroom window opens to 24 inches high and 30 inches wide. Does it meet egress requirements?',
    options: [
      'Yes, meets all requirements',
      'No, opening area is 5.0 sq ft, needs 5.7 sq ft minimum',
      'Yes, if it\'s grade level',
      'Cannot determine without more info'
    ],
    correctAnswer: 1,
    explanation: 'WAC 388-76-10795 requires minimum opening area of 5.7 sq ft (5.0 sq ft for grade level). 24" x 30" = 720 sq inches = 5.0 sq ft. This meets grade level requirement but not standard requirement. Also need to verify window sill height (max 44 inches) and that it opens easily.',
    wacReference: 'WAC 388-76-10795',
    difficulty: 'hard'
  },
  {
    id: 'q77',
    category: 'Comprehensive',
    question: 'What must be demonstrated if a bathroom does not have grab bars?',
    options: [
      'Nothing',
      'That it won\'t be used',
      'The plan to ensure residents do not access bathrooms not meeting grab bar requirements',
      'That grab bars will be added later'
    ],
    correctAnswer: 2,
    explanation: 'WAC 388-76-10695 states that bathrooms not intended for resident use will not be required to meet grab bar requirements, but applicants must demonstrate during initial inspection the plan to ensure residents do not access bathrooms not meeting requirements.',
    wacReference: 'WAC 388-76-10695',
    difficulty: 'medium'
  },
  {
    id: 'q78',
    category: 'Comprehensive',
    question: 'What happens if a ramp has a 10% slope?',
    options: [
      'Acceptable',
      'Violation - maximum is 8.3%',
      'Acceptable if inspected',
      'Only needs handrails'
    ],
    correctAnswer: 1,
    explanation: 'WAC 388-76-10695/10730/10745 and WAC 51-51-330.9 require ramps to have a safe slope of 8.3% or less. A 10% slope exceeds the maximum and would be a violation.',
    wacReference: 'WAC 388-76-10695/10730/10745, WAC 51-51-330.9',
    difficulty: 'hard'
  },
  {
    id: 'q79',
    category: 'Comprehensive',
    question: 'A home has 6 residents. How large must the outdoor resident area be?',
    options: [
      'Large enough for 3 residents',
      'Large enough for all 6 residents at the same time',
      'No minimum size',
      'Large enough for half the residents'
    ],
    correctAnswer: 1,
    explanation: 'WAC 388-76-10750 requires that the outdoor resident area must be large enough to accommodate all AFH residents at the same time. For 6 residents, it must accommodate all 6 simultaneously.',
    wacReference: 'WAC 388-76-10750',
    difficulty: 'easy'
  },
  {
    id: 'q80',
    category: 'Comprehensive',
    question: 'What is required if a home uses electronic monitoring equipment?',
    options: [
      'Nothing special',
      'Review WAC section carefully - cameras at entrances/exits allowed but cannot show resident gathering areas',
      'All cameras prohibited',
      'Only audio monitoring allowed'
    ],
    correctAnswer: 1,
    explanation: 'WAC 388-76-10720/10725 requires reviewing the WAC section carefully. Security cameras can be utilized at entrances and exits but may not show the view of any resident gathering area at the time of initial inspection.',
    wacReference: 'WAC 388-76-10720/10725',
    difficulty: 'medium'
  },
  {
    id: 'q81',
    category: 'Comprehensive',
    question: 'What must be included in the resident record system organization?',
    options: [
      'Only medical records',
      'A place for Medication Log, Resident Information Sheet, Financial Records, Personal Inventory, Medical Orders, Legal Documents, Resident Assessment, Service Plans, Nurse Delegation, and Disclosure of Charges',
      'Only financial records',
      'Only medication records'
    ],
    correctAnswer: 1,
    explanation: 'WAC 388-76-10320 requires that the system must be organized so there is a place for all listed documents: Medication Log, Resident Information Sheet, Financial Record Keeping, Personal Inventory Sheet, Medical Professional Orders, Legal Documents, Resident Assessment, Preliminary Service Plan, Negotiated Care Plan, Nurse Delegation, and Disclosure of Charges.',
    wacReference: 'WAC 388-76-10320',
    difficulty: 'hard'
  },
  {
    id: 'q82',
    category: 'Comprehensive',
    question: 'What must the disaster plan specifically address?',
    options: [
      'Only evacuation',
      'Actions during and immediately following natural or manmade disasters to ensure resident safety',
      'Only natural disasters',
      'Only fire procedures'
    ],
    correctAnswer: 1,
    explanation: 'WAC 388-76-10520 requires a written disaster plan that specifically addresses the actions to be taken during and immediately following a natural or manmade disaster to ensure resident safety.',
    wacReference: 'WAC 388-76-10520',
    difficulty: 'medium'
  },
  {
    id: 'q83',
    category: 'Comprehensive',
    question: 'If a home has a septic system, what documentation is required?',
    options: [
      'Only proof of type',
      'Document from local health authority showing inspection, approval, and how many people can be accommodated',
      'Only inspection document',
      'No documentation needed'
    ],
    correctAnswer: 1,
    explanation: 'WAC 388-76-10755 requires proof of type of sewage disposal system. If you have a septic system, you must obtain a document from your local health/inspecting authority showing the system has been inspected, approved, will be utilized in an AFH, and how many people can be accommodated.',
    wacReference: 'WAC 388-76-10755',
    difficulty: 'hard'
  },
  {
    id: 'q84',
    category: 'Comprehensive',
    question: 'What must be done if baseboard heaters are hot to the touch?',
    options: [
      'Nothing',
      'Lower the temperature',
      'Make them inaccessible if they pose a burn risk',
      'Replace them'
    ],
    correctAnswer: 2,
    explanation: 'WAC 388-76-10750 requires that baseboard heaters must be made inaccessible if unit is hot to the touch and poses a burn risk to residents.',
    wacReference: 'WAC 388-76-10750',
    difficulty: 'medium'
  },
  {
    id: 'q85',
    category: 'Comprehensive',
    question: 'What is the requirement for resident bedroom doors?',
    options: [
      'Must have locks',
      'Must close securely and allow privacy, minimum 27 inch opening',
      'No specific requirements',
      'Must be solid wood'
    ],
    correctAnswer: 1,
    explanation: 'WAC 388-76-10575 requires that resident privacy must be maintained with a bedroom door that closes securely. The door must have a minimum width opening of 27 inches and allow visual and auditory privacy.',
    wacReference: 'WAC 388-76-10575',
    difficulty: 'medium'
  },
  {
    id: 'q86',
    category: 'Comprehensive',
    question: 'What must be posted regarding inspection and complaint reports?',
    options: [
      'Nothing',
      'All reports from last 12 months in common area, plus statement that past 3 years available upon request',
      'Only current year',
      'Only if requested'
    ],
    correctAnswer: 1,
    explanation: 'WAC 388-76-10585 requires placing all complaint and inspection reports from the last 12 months in a visible location in common use area, and posting a statement that the past three years of annual inspection and complaint reports are available upon request.',
    wacReference: 'WAC 388-76-10585',
    difficulty: 'medium'
  },
  {
    id: 'q87',
    category: 'Comprehensive',
    question: 'What is required for the main entrance door regarding reentry?',
    options: [
      'Must require key',
      'Must allow reentry without key, tool, or special knowledge',
      'Can require special knowledge',
      'No specific requirement'
    ],
    correctAnswer: 1,
    explanation: 'WAC 388-76-10695 and WAC 51-51-330.4 require that the main entrance/exit door must allow reentry without the use of a key, tool, or special knowledge, and must open from inside with a single press of the lever handle.',
    wacReference: 'WAC 388-76-10695, WAC 51-51-330.4',
    difficulty: 'medium'
  },
  {
    id: 'q88',
    category: 'Comprehensive',
    question: 'What must be included in each resident bedroom for storage?',
    options: [
      'Nothing required',
      'A closet or place to store resident clothing',
      'Only a closet',
      'Only a dresser'
    ],
    correctAnswer: 1,
    explanation: 'WAC 388-76-10715 requires that every bedroom must have a closet or place to store resident clothing. If using armoire/dresser instead of closet, it must be in bedroom at inspection and measurements subtracted from usable floor space.',
    wacReference: 'WAC 388-76-10715',
    difficulty: 'easy'
  },
  {
    id: 'q89',
    category: 'Comprehensive',
    question: 'What is required if laundry service passes through the kitchen?',
    options: [
      'Nothing',
      'Written infection control plan outlining how to prevent cross contamination',
      'Separate laundry room required',
      'Only oral procedures'
    ],
    correctAnswer: 1,
    explanation: 'WAC 388-76-10410 requires that if laundry passes through kitchen, there must be a written infection control plan outlining how the home will prevent cross contamination.',
    wacReference: 'WAC 388-76-10410',
    difficulty: 'medium'
  },
  {
    id: 'q90',
    category: 'Comprehensive',
    question: 'What must the abuse prevention policy specifically address?',
    options: [
      'Only general prohibition',
      'Prohibits abandonment, abuse, neglect, exploitation, and addresses specific actions for alleged staff abuse',
      'Only resident abuse',
      'Only reporting'
    ],
    correctAnswer: 1,
    explanation: 'WAC 388-76-10522/10675 requires a policy that prohibits abandonment, abuse, neglect, and/or exploitation of any resident, and must address the specific action your home will take to ensure resident safety in the case of alleged abuse by a staff in your home.',
    wacReference: 'WAC 388-76-10522/10675',
    difficulty: 'hard'
  },
  {
    id: 'q91',
    category: 'Comprehensive',
    question: 'What is required for windows in resident bedrooms regarding screens?',
    options: [
      'Screens optional',
      'Screens must be intact and securely installed to prevent insect entry',
      'Only if windows are opened',
      'No screens needed'
    ],
    correctAnswer: 1,
    explanation: 'WAC 388-76-10750 and 10685/10750 require that screens must be intact on doors and windows and installed securely in a way that will not allow the entry of insects. Window glass, tracks, and sills must be clean.',
    wacReference: 'WAC 388-76-10750, 10685/10750',
    difficulty: 'easy'
  },
  {
    id: 'q92',
    category: 'Comprehensive',
    question: 'What must be demonstrated if a fireplace will not be used?',
    options: [
      'Nothing',
      'How you plan to prevent usage of the fireplace',
      'That it\'s sealed',
      'Only a notice'
    ],
    correctAnswer: 1,
    explanation: 'WAC 388-76-10825/10750 states that if fireplace will not be used, you must provide residents with notice that the home does not plan to utilize the fireplace, and demonstrate for the Licensor how you plan to prevent usage of the fireplace.',
    wacReference: 'WAC 388-76-10825/10750',
    difficulty: 'medium'
  },
  {
    id: 'q93',
    category: 'Comprehensive',
    question: 'What is required for Multiple Home Providers regarding resident managers?',
    options: [
      'One manager for all homes',
      'A resident manager for each home',
      'Manager only if needed',
      'No specific requirement'
    ],
    correctAnswer: 1,
    explanation: 'WAC 388-76-10036 requires that Multiple Home Providers must have a "24/7" staffing plan, including a resident manager for each home. These plans must be provided for each home under MHP management.',
    wacReference: 'WAC 388-76-10036',
    difficulty: 'medium'
  },
  {
    id: 'q94',
    category: 'Comprehensive',
    question: 'What must be tested during initial inspection regarding smoke detectors?',
    options: [
      'All detectors',
      'Each resident bedroom smoke detector',
      'Only main level',
      'No testing required'
    ],
    correctAnswer: 1,
    explanation: 'WAC 388-76-10805 states that each resident bedroom smoke detector will be tested during initial inspection to ensure the detector is working properly and interconnected.',
    wacReference: 'WAC 388-76-10805',
    difficulty: 'medium'
  },
  {
    id: 'q95',
    category: 'Comprehensive',
    question: 'What is required for resident bedroom windows regarding opening?',
    options: [
      'Can be locked',
      'Must open easily and without a key or tool',
      'Can require a tool',
      'No specific requirement'
    ],
    correctAnswer: 1,
    explanation: 'WAC 388-76-10795 requires that windows must open easily and without a key or tool. Window egress must not be blocked from inside or outside.',
    wacReference: 'WAC 388-76-10795',
    difficulty: 'easy'
  },
  {
    id: 'q96',
    category: 'Comprehensive',
    question: 'What must be provided if a home has a private well?',
    options: [
      'Only proof of type',
      'Document from local health authority showing inspection, approval, and water rating',
      'Only inspection',
      'No documentation'
    ],
    correctAnswer: 1,
    explanation: 'WAC 388-76-10790 requires proof of water system type. If you have a private well, you must obtain a document from your local health/inspecting authority showing the system has been inspected, approved, and what type water rating the well has.',
    wacReference: 'WAC 388-76-10790',
    difficulty: 'hard'
  },
  {
    id: 'q97',
    category: 'Comprehensive',
    question: 'What is required for slider-style closet doors?',
    options: [
      'Nothing special',
      'A floor guide installed at the bottom',
      'Must be replaced',
      'Only if residents request'
    ],
    correctAnswer: 1,
    explanation: 'WAC 388-76-10750 requires that bedroom sliding closet doors must have a workable floor guide to ensure safety and rapid access. The floor guide ensures slider doors stay securely in place while sliding each direction.',
    wacReference: 'WAC 388-76-10750',
    difficulty: 'medium'
  },
  {
    id: 'q98',
    category: 'Comprehensive',
    question: 'What must the common area provide?',
    options: [
      'Only seating',
      'Homelike environment with furnishings each resident may use, large enough for all residents simultaneously',
      'Only tables',
      'No specific requirements'
    ],
    correctAnswer: 1,
    explanation: 'WAC 388-76-10705 requires that common areas must be homelike, with furnishings that each resident may use and large enough for all residents to use at the same time. Common areas must not be used as bedrooms or sleeping areas.',
    wacReference: 'WAC 388-76-10705',
    difficulty: 'easy'
  },
  {
    id: 'q99',
    category: 'Comprehensive',
    question: 'What must be included in the staff orientation checklist?',
    options: [
      'Only general information',
      'Specific processes and requirements for the home',
      'Only safety information',
      'Optional items'
    ],
    correctAnswer: 1,
    explanation: 'WAC 388-112A-0240 requires providing a staff orientation checklist that the home will use to orient new staff to specific processes and requirements for the home.',
    wacReference: 'WAC 388-112A-0240',
    difficulty: 'easy'
  },
  {
    id: 'q100',
    category: 'Comprehensive',
    question: 'What is the key principle for preparing for initial inspection?',
    options: [
      'Prepare as you go',
      'The home should be move-in ready on the day of initial inspection',
      'Fix issues during inspection',
      'Only prepare what\'s visible'
    ],
    correctAnswer: 1,
    explanation: 'The checklist emphasizes: "The home should be move in ready on the day of initial inspection. Please only schedule your initial inspection when you have confirmed your home meets all minimum licensing requirements."',
    wacReference: 'Initial Inspection Preparation Checklist',
    difficulty: 'easy'
  }
]

export const questionCategories = [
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
  'Multiple Home Providers',
  'Comprehensive'
]


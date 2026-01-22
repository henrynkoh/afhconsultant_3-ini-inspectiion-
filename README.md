# AFH Consultant Training Curriculum

A comprehensive Next.js web application designed to train prospective consultants, advisors, and concierges who will guide clients through the complete process of preparing and operating an Adult Family Home (AFH) in compliance with Washington Administrative Code (WAC) regulations.

## Features

### 📚 Complete Curriculum
- Detailed coverage of all AFH Initial Inspection Preparation Checklist items
- Organized by categories: Postings, Common Areas, Bedrooms, Bathrooms, Exterior, Kitchen/Laundry, Medications, Administrative Records, Policies, Logs, and Multiple Home Providers
- Each item includes:
  - WAC references
  - Detailed requirements
  - Best practices
  - Common mistakes to avoid

### ✅ Interactive Checklist
- Track preparation progress
- Category-based filtering
- Progress tracking with visual indicators
- Check off items as you complete them

### ❓ Top 100 Questions
- Comprehensive question bank covering all aspects of AFH compliance
- Questions organized by category and difficulty level
- Detailed explanations with WAC references
- Answers based on WAC, RCW, and best practices

### 📝 Practice Quiz
- Interactive quiz system with 20 randomly selected questions
- Real-time scoring and progress tracking
- Detailed answer explanations
- Review mode to see all answers after completion

## Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

### Build for Production

```bash
npm run build
npm start
```

## Project Structure

```
├── app/
│   ├── curriculum/      # Full curriculum with detailed explanations
│   ├── checklist/       # Interactive checklist tracker
│   ├── questions/       # Top 100 questions with answers
│   ├── quiz/            # Practice quiz system
│   ├── layout.tsx       # Root layout with navigation
│   ├── page.tsx         # Home page
│   └── globals.css      # Global styles
├── components/
│   └── Navigation.tsx   # Main navigation component
├── data/
│   ├── checklist.ts     # Checklist data structure
│   └── questions.ts     # Question bank data
└── public/              # Static assets
```

## Key Learning Objectives

This curriculum helps consultants:

1. **Understand WAC Requirements**: Master all WAC 388-76 requirements for AFH initial inspection
2. **Interpret Regulations**: Learn how to interpret and apply regulations in practical scenarios
3. **Select Correct Answers**: Master selecting correct answers based on WAC, RCW, and best practices
4. **Guide Clients**: Develop expertise in guiding clients through compliance preparation
5. **Explain Logically**: Gain confidence in explaining regulations logically and reasonably

## Content Coverage

### Interior Physical Environment
- Postings (7 items)
- Common Areas (3 items)
- Bedrooms (7 items)
- Bathrooms (7 items)
- Kitchen and Laundry (4 items)
- Medications (1 item)
- Other Items (11 items)

### Exterior Physical Environment
- Main entrance requirements
- Stairs and ramps
- Outdoor resident areas
- Safety requirements

### Administrative Records
- Staff orientation
- Employee qualifications
- Resident records system
- Required documentation

### Policies
- Notice of rights and services
- Disaster plan
- Medication disposal
- Emergency medical services
- Medicaid acceptance
- Abuse prevention

### Logs
- Accident/Incident/Injury Log
- Emergency Evacuation Drill Log
- Medication Log

### Multiple Home Providers
- 24/7 staffing plan
- Daily operation plan
- Parking plan

## Question Bank

The application includes 100+ questions covering:
- Easy, Medium, and Hard difficulty levels
- All checklist categories
- Comprehensive scenarios
- WAC and RCW references
- Detailed explanations

## Technologies Used

- **Next.js 14** - React framework with App Router
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **React Hooks** - State management

## Resources Referenced

- WAC Chapter 388-76 - AFH Minimum Licensing Requirements
- WAC Chapter 388-112A - Training Requirements
- WAC Chapter 246-840 - Nurse Delegation
- RCW Chapter 70.128 - Adult Family Homes
- RCW Chapter 70.129 - Resident Rights
- RCW Chapter 74.34 - Abuse of Vulnerable Adults

## License

This project is designed for educational purposes to train AFH consultants and advisors.

## Documentation

### User Guides
- **README.md** (this file) - Project overview and quick start
- **QUICKSTART.md** - Get started in 5 minutes
- **TUTORIAL.md** - Step-by-step tutorial guide
- **MANUAL.md** - Complete user manual and reference

### Marketing Materials
All marketing templates and ad materials are available in the `/marketing` directory:
- Facebook, Instagram, Threads ads
- Blogger, Naver Blog, Tistory, WordPress posts
- Newsletter and email templates
- See `/marketing/README.md` for complete list

## Support

For questions about WAC regulations, refer to:
- [DSHS AFH Information](https://www.dshs.wa.gov/altsa/residential-care-services/information-afh-prospective-providers)
- [DSHS Training Requirements](https://www.dshs.wa.gov/altsa/home-and-community-services/training-requirements-and-classes)


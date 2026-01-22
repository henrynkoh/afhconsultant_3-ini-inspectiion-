# AFH Consultant Training Curriculum - Complete Manual

## Table of Contents
1. [Introduction](#introduction)
2. [System Requirements](#system-requirements)
3. [Installation Guide](#installation-guide)
4. [User Guide](#user-guide)
5. [Features Overview](#features-overview)
6. [Navigation Guide](#navigation-guide)
7. [Content Structure](#content-structure)
8. [Best Practices](#best-practices)
9. [Troubleshooting](#troubleshooting)
10. [FAQ](#faq)

## Introduction

The AFH Consultant Training Curriculum is a comprehensive web-based training platform designed specifically for prospective consultants, advisors, and concierges who will guide clients through the complete process of preparing and operating an Adult Family Home (AFH) in compliance with Washington Administrative Code (WAC) regulations.

### Purpose

This platform provides:
- **Complete Coverage**: Every item from the AFH Initial Inspection Preparation Checklist
- **Practical Guidance**: Cookbook-like instructions for real-world application
- **Regulatory Compliance**: Based on WAC 388-76, RCW, and industry best practices
- **Interactive Learning**: Quizzes, checklists, and question banks for comprehensive understanding

### Target Audience

- Prospective AFH consultants
- AFH advisors and concierges
- Training coordinators
- Compliance specialists
- Anyone preparing for AFH operations

## System Requirements

### Minimum Requirements
- **Operating System**: Windows 10+, macOS 10.15+, or Linux
- **Browser**: Chrome 90+, Firefox 88+, Safari 14+, or Edge 90+
- **Internet Connection**: Stable connection for initial setup
- **Node.js**: Version 18.0.0 or higher
- **npm**: Version 8.0.0 or higher (comes with Node.js)

### Recommended Requirements
- **RAM**: 8GB or more
- **Storage**: 500MB free space
- **Processor**: Modern multi-core processor
- **Screen Resolution**: 1280x720 or higher

## Installation Guide

### Step 1: Install Node.js

1. Visit [nodejs.org](https://nodejs.org/)
2. Download the LTS (Long Term Support) version
3. Run the installer and follow the prompts
4. Verify installation:
   ```bash
   node --version
   npm --version
   ```

### Step 2: Clone or Download the Project

If using Git:
```bash
git clone [repository-url]
cd AFHconsultant_3
```

Or download and extract the ZIP file to your desired location.

### Step 3: Install Dependencies

Navigate to the project directory:
```bash
cd AFHconsultant_3
npm install
```

This will install all required packages including:
- Next.js 14
- React 18
- TypeScript
- Tailwind CSS
- And other dependencies

### Step 4: Run the Development Server

```bash
npm run dev
```

The application will be available at: `http://localhost:3000`

### Step 5: Build for Production (Optional)

To create an optimized production build:
```bash
npm run build
npm start
```

## User Guide

### Getting Started

1. **Access the Application**
   - Open your browser
   - Navigate to `http://localhost:3000` (development) or your production URL
   - You'll see the home page with an overview

2. **Explore the Sections**
   - Click on any navigation item to explore different sections
   - Each section is designed for specific learning objectives

3. **Start Learning**
   - Begin with the Curriculum section for comprehensive learning
   - Use the Checklist to track your progress
   - Test your knowledge with the Quiz

### Home Page

The home page provides:
- **Overview**: Introduction to the curriculum
- **Quick Links**: Direct access to all major sections
- **Learning Objectives**: What you'll achieve
- **Navigation**: Easy access to all features

## Features Overview

### 1. Complete Curriculum

**Location**: `/curriculum`

**Purpose**: Comprehensive learning resource covering all checklist items

**How to Use**:
- Browse by category using the filter buttons
- Click on any item to expand and see details
- Review requirements, best practices, and common mistakes
- Note WAC references for further research

**Key Features**:
- Category filtering
- Expandable sections
- WAC reference links
- Best practices highlighted
- Common mistakes identified

### 2. Interactive Checklist

**Location**: `/checklist`

**Purpose**: Track your preparation progress

**How to Use**:
1. Review each checklist item
2. Check off items as you complete them
3. Monitor progress with visual indicators
4. Filter by category to focus on specific areas
5. Use progress bars to see completion status

**Key Features**:
- Real-time progress tracking
- Category-based filtering
- Visual progress indicators
- Persistent state (refresh to reset)
- Overall and category-specific progress

### 3. Top 100 Questions

**Location**: `/questions`

**Purpose**: Comprehensive question bank for exam preparation

**How to Use**:
1. Browse questions by category
2. Click on any question to see the answer
3. Review explanations and WAC references
4. Study by difficulty level (Easy/Medium/Hard)
5. Use for self-assessment

**Key Features**:
- 100+ questions
- Category filtering
- Difficulty levels
- Detailed explanations
- WAC references for each answer

### 4. Practice Quiz

**Location**: `/quiz`

**Purpose**: Test your knowledge with interactive quizzes

**How to Use**:
1. Click "Start Quiz" to begin
2. Read each question carefully
3. Select your answer
4. Click "Submit Answer" to see results
5. Review explanations
6. Continue to next question
7. View final score and review all answers

**Key Features**:
- 20 randomly selected questions per quiz
- Real-time scoring
- Immediate feedback
- Detailed explanations
- Complete answer review
- Retake capability

## Navigation Guide

### Main Navigation Bar

Located at the top of every page:
- **Home**: Return to main page
- **Curriculum**: Full learning content
- **Checklist**: Progress tracker
- **Questions**: Question bank
- **Quiz**: Practice tests

### Page Navigation

- Use browser back/forward buttons
- Click navigation items in the header
- Use category filters within pages
- Scroll to see all content

## Content Structure

### Categories Covered

1. **Postings** (7 items)
   - Required posters and notices
   - Inspection reports
   - License display

2. **Common Areas** (3 items)
   - Living spaces
   - Lighting requirements
   - Fireplace safety

3. **Bedrooms** (7 items)
   - Size requirements
   - Privacy requirements
   - Window egress
   - Storage

4. **Bathrooms** (7 items)
   - Grab bars
   - Toilet ratios
   - Water temperature
   - Privacy

5. **Exterior** (7 items)
   - Entrance doors
   - Ramps and stairs
   - Outdoor areas
   - Safety features

6. **Kitchen and Laundry** (4 items)
   - Stocking requirements
   - Laundry procedures
   - Cleanliness standards

7. **Medications** (1 item)
   - Locked storage requirements

8. **Other Items** (11 items)
   - Smoke detectors
   - Call systems
   - Temperature controls
   - Safety equipment

9. **Administrative Records** (8 items)
   - Staff documentation
   - Resident records
   - Required forms

10. **Policies** (6 items)
    - Disaster plans
    - Abuse prevention
    - Medication disposal
    - Rights and services

11. **Logs** (3 items)
    - Incident logs
    - Evacuation drills
    - Medication logs

12. **Multiple Home Providers** (3 items)
    - Staffing plans
    - Operation plans
    - Parking plans

## Best Practices

### For Learning

1. **Start with Curriculum**: Get comprehensive understanding first
2. **Use Checklist**: Track what you've learned
3. **Practice Regularly**: Take quizzes frequently
4. **Review Questions**: Study the question bank thoroughly
5. **Focus on Weak Areas**: Use category filters to target specific topics

### For Teaching

1. **Follow the Structure**: Use the curriculum order
2. **Encourage Practice**: Have students take quizzes
3. **Track Progress**: Use checklist for accountability
4. **Review Together**: Go through questions as a group
5. **Reference WAC**: Always refer back to regulations

### For Consulting

1. **Use as Reference**: Quick lookup for requirements
2. **Share with Clients**: Show them the checklist
3. **Track Progress**: Use checklist with clients
4. **Test Knowledge**: Use quiz to assess understanding
5. **Stay Updated**: Check for WAC changes

## Troubleshooting

### Common Issues

**Problem**: Application won't start
- **Solution**: Check Node.js version (must be 18+)
- **Solution**: Delete `node_modules` and run `npm install` again
- **Solution**: Check if port 3000 is available

**Problem**: Styles not loading
- **Solution**: Run `npm install` to ensure Tailwind is installed
- **Solution**: Check that `postcss.config.js` exists
- **Solution**: Restart the development server

**Problem**: Build errors
- **Solution**: Check TypeScript errors with `npm run lint`
- **Solution**: Ensure all dependencies are installed
- **Solution**: Clear `.next` folder and rebuild

**Problem**: Questions not displaying
- **Solution**: Check browser console for errors
- **Solution**: Verify `data/questions.ts` file exists
- **Solution**: Clear browser cache

### Getting Help

1. Check this manual first
2. Review the FAQ section
3. Check browser console for errors
4. Verify all installation steps
5. Contact support if issues persist

## FAQ

### General Questions

**Q: Do I need internet to use this?**
A: Only for initial setup. Once running locally, no internet needed.

**Q: Can I use this offline?**
A: Yes, after initial installation, the app runs locally.

**Q: Is this free to use?**
A: Yes, this is an educational tool.

**Q: Can I modify the content?**
A: Yes, all content is in the `data/` folder and can be edited.

### Technical Questions

**Q: What if I don't have Node.js?**
A: You must install Node.js 18+ to run this application.

**Q: Can I deploy this online?**
A: Yes, you can deploy to Vercel, Netlify, or any Node.js hosting.

**Q: How do I update the content?**
A: Edit files in the `data/` folder and restart the server.

**Q: Can I add more questions?**
A: Yes, add questions to `data/questions.ts` following the existing format.

### Learning Questions

**Q: How long does it take to complete?**
A: Depends on your pace. Full curriculum: 20-40 hours. Quiz: 30-60 minutes.

**Q: Should I study in order?**
A: Recommended, but you can jump to specific categories.

**Q: How many times can I take the quiz?**
A: Unlimited times. Questions are randomized each time.

**Q: Are the questions from actual exams?**
A: They're based on WAC regulations and best practices.

### Content Questions

**Q: Is this up to date with current WAC?**
A: Content is based on the checklist provided. Always verify with current WAC.

**Q: Can I print the checklist?**
A: Yes, use browser print function on the checklist page.

**Q: Are WAC references accurate?**
A: They're based on the provided checklist. Verify with official sources.

**Q: Can I export my progress?**
A: Currently no, but you can take screenshots of progress bars.

## Additional Resources

### Official Resources
- [DSHS AFH Information](https://www.dshs.wa.gov/altsa/residential-care-services/information-afh-prospective-providers)
- [DSHS Training Requirements](https://www.dshs.wa.gov/altsa/home-and-community-services/training-requirements-and-classes)
- [WAC Chapter 388-76](https://apps.leg.wa.gov/wac/default.aspx?cite=388-76)

### Support
- Check the README.md for basic information
- Review the Tutorial.md for step-by-step guidance
- Consult QuickStart.md for rapid setup

---

**Version**: 1.0.0  
**Last Updated**: 2024  
**Maintained by**: AFH Training Team


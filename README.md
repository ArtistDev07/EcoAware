# Carbon Footprint Awareness Platform

An intelligent, interactive web application designed to help users calculate, track, and reduce their carbon footprint using AI-driven insights and gamification.

## Project Overview

The Carbon Footprint Awareness Platform is a comprehensive sustainability tracking tool that empowers individuals to measure their environmental impact across multiple domains (transportation, energy, food, etc.). By integrating advanced AI recommendations, interactive analytics, and a gamified achievement system, the platform transforms the daunting task of carbon reduction into an engaging and achievable daily habit.

## Features

- **Carbon Assessment Wizard**: Intuitive, multi-step questionnaire to calculate monthly carbon footprints across distinct categories.
- **AI Sustainability Assistant**: Context-aware chatbot powered by Google Gemini, offering real-time, actionable advice based on the user's specific lifestyle and past assessments.
- **Interactive Analytics Dashboard**: Beautiful charts and visualizations summarizing historical carbon emissions and progress.
- **Gamification Engine**: Earn XP, level up, and unlock achievements and badges for completing sustainable challenges and reaching goals.
- **Goal Management**: Set, track, and fulfill personalized sustainability targets.
- **Comprehensive Reports**: Generate downloadable PDF and CSV reports of your carbon activity data.
- **Modern UI/UX**: A sleek, dark-mode focused aesthetic with glassmorphism, responsive micro-animations, and smooth transitions.

## Architecture

The platform utilizes a modern Monorepo structure, strictly separating frontend and backend logic while enabling shared tooling.

- **Frontend**: React 18, Vite, React Router, Tailwind CSS (for structure) combined with custom advanced Vanilla CSS (for styling, gradients, animations), Chart.js, and Lucide React icons.
- **Backend**: Node.js, Express 5, TypeScript, RESTful API architecture.
- **Database**: SQLite (via Prisma ORM) for robust, standalone local data storage.
- **AI Integration**: `@google/genai` SDK interfacing with the Gemini models.
- **Security**: JWT Authentication, Bcrypt password hashing, Helmet, and Express Rate Limiting.
- **Deployment**: Express is configured to serve the statically built React single-page application from the frontend distribution directory, creating a unified production endpoint.

## Tech Stack

**Frontend:**
- React (v18.3)
- Vite
- React Router DOM
- Chart.js / React-Chartjs-2
- Axios

**Backend:**
- Node.js
- Express
- TypeScript
- Prisma ORM
- SQLite
- Google GenAI SDK
- JSONWebToken
- Bcrypt
- PDFKit / JSON2CSV

## Installation Steps

### Prerequisites
- Node.js (v18+ recommended)
- npm or yarn

### 1. Clone the repository
```bash
git clone https://github.com/yourusername/Carbon-Footprint-Awareness-Platform.git
cd Carbon-Footprint-Awareness-Platform
```

### 2. Setup Backend
```bash
cd backend
npm install

# Setup environment variables
cp .env.example .env
# Open .env and add your GEMINI_API_KEY

# Initialize database
npx prisma generate
npx prisma db push
```

### 3. Setup Frontend
```bash
cd ../frontend
npm install

# Build the frontend for production serving
npm run build
```

### 4. Run the Application
```bash
cd ../backend
npm start
```
The unified application will be available at `http://localhost:5000`.

## Challenge Solution Explanation

This project was built to address the critical need for accessible, actionable climate awareness. The solution moves beyond static calculators by introducing:
1. **Dynamic Gamification**: Retains users through psychological motivation (XP, streaks, badges).
2. **AI Personalization**: Translates raw emission numbers into practical, lifestyle-specific changes.
3. **Continuous Tracking**: Enables longitudinal analysis of personal climate impact.

By combining robust data engineering (Prisma, Express) with a beautiful, highly interactive interface (React, custom CSS animations), the application ensures users remain engaged in their sustainability journey.

## License
MIT License. See [LICENSE](LICENSE) for details.

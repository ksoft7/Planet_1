# Planetarium - 3D Educational Solar System Website

## Overview
An immersive 3D educational website that allows users to explore all planets in our solar system. Features stunning 3D planet models, animated cosmic backgrounds, educational content, and an interactive quiz system with 200+ questions.

## Current State
- Fully functional educational website with all 9 planets (including Pluto)
- 3D GLB models for each planet with rotation animations
- Interactive quiz system with 15-question sessions from 200+ question pool
- Responsive design with cosmic theme

## Architecture

### Frontend (`client/`)
- **React** with TypeScript
- **Three.js** via React Three Fiber for 3D rendering
- **React Three Drei** for 3D helpers and GLB loading
- **Framer Motion** for page transitions and animations
- **Tailwind CSS** for styling
- **React Router** for navigation

### Backend (`server/`)
- **Express.js** serving static files and API
- Simple server setup for development and production

### Key Files
```
client/
├── src/
│   ├── components/
│   │   ├── Navigation.tsx       # Glass-morphism nav header
│   │   ├── PlanetModel.tsx      # 3D GLB model loader component
│   │   └── Starfield.tsx        # Animated star background
│   ├── data/
│   │   ├── planets.ts           # Planet data (9 planets with facts)
│   │   └── quizQuestions.ts     # 200+ quiz questions
│   ├── pages/
│   │   ├── HomePage.tsx         # Solar system overview with orbiting planets
│   │   ├── PlanetsPage.tsx      # Grid view of all planets
│   │   ├── PlanetDetailPage.tsx # Individual planet with 3D model
│   │   ├── QuizPage.tsx         # Interactive quiz system
│   │   └── AboutPage.tsx        # About the project
│   └── App.tsx                  # Main app with routing
├── public/
│   └── models/                  # Planet GLB files
│       ├── mercury.glb
│       ├── venus.glb
│       ├── earth.glb
│       ├── mars.glb
│       ├── jupiter.glb
│       ├── saturn.glb
│       ├── uranus.glb
│       ├── neptune.glb
│       └── pluto.glb
```

## Features

### 3D Planet Models
- Custom GLB files for all 9 planets
- Auto-rotation animations
- Interactive OrbitControls for zoom and rotate
- Suspense loading with fallback spheres

### Quiz System
- 200+ educational questions covering all planets
- Random shuffle for each quiz session
- 15 questions per session
- Instant feedback with explanations
- Score tracking and results summary

### Visual Design
- Dark cosmic theme with glassmorphism UI
- Animated starfield backgrounds
- Planet-specific color gradients
- Smooth page transitions

## Running the Project
```bash
npm run dev   # Development mode
npm run build # Production build
npm start     # Run production server
```

## User Preferences
- Focus on educational content and visual immersion
- 3D animations should be smooth and engaging
- Quiz should be challenging with variety

## Recent Changes
- December 2024: Initial implementation with all planets and quiz system
- Added 200+ quiz questions covering all aspects of the solar system
- Implemented 3D planet models with custom GLB files

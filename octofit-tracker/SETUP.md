# OctoFit Tracker - Multi-Tier Application Setup

## Project Structure

```
octofit-tracker/
├── frontend/           # React 19 + Vite + TypeScript
│   ├── src/
│   ├── package.json
│   ├── vite.config.ts
│   └── tsconfig.json
│
└── backend/            # Node.js + Express + TypeScript + Mongoose
    ├── src/
    │   └── server.ts   # Express server entry point
    ├── package.json
    ├── tsconfig.json
    └── dist/           # Compiled JavaScript output
```

## Services Configuration

### Frontend
- **Framework**: React 19 with Vite
- **Port**: 5173
- **Development**: `npm run dev`
- **Build**: `npm run build`

### Backend
- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB (Mongoose ODM)
- **Language**: TypeScript
- **Port**: 8000
- **Development**: `npm run dev` (with nodemon for auto-reload)
- **Build**: `npm run build`
- **Production**: `npm start`

### Database
- **Type**: MongoDB
- **Port**: 27017
- **Default Connection String**: `mongodb://localhost:27017/octofit-tracker`

## Quick Start

### Frontend
```bash
cd frontend
npm install
npm run dev
# Runs on http://localhost:5173
```

### Backend
```bash
cd backend
npm install
npm run dev
# Runs on http://localhost:8000
# Requires MongoDB running on port 27017
```

### MongoDB
Ensure MongoDB is running:
```bash
mongod --dbpath /path/to/data --port 27017
```

## Environment Variables

Create a `.env` file in the backend directory:
```
PORT=8000
MONGODB_URI=mongodb://localhost:27017/octofit-tracker
NODE_ENV=development
```

## Available Scripts

### Frontend
- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build locally
- `npm run lint` - Run Oxlint

### Backend
- `npm run dev` - Start development server with auto-reload
- `npm run build` - Compile TypeScript to JavaScript
- `npm start` - Run compiled application
- `npm test` - Run tests

## Architecture Overview

This is a modern three-tier application:

1. **Presentation Tier (Frontend)**
   - React 19 with Vite
   - TypeScript for type safety
   - Component-based UI
   - Port 5173

2. **Application Tier (Backend)**
   - Express.js REST API
   - TypeScript for type safety
   - Node.js runtime
   - Port 8000

3. **Data Tier (Database)**
   - MongoDB NoSQL database
   - Mongoose ODM for data modeling
   - Port 27017

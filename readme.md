
## Overview

This is a full-stack decentralized lottery application built with a React frontend and Express backend. The application simulates a blockchain-based lottery system with features like lottery rounds, player management, winner tracking, and a modern crypto-themed UI.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Routing**: Wouter for client-side routing
- **UI Framework**: Radix UI components with shadcn/ui styling
- **Styling**: Tailwind CSS with custom crypto-themed color variables
- **State Management**: Zustand for client-side state (wallet and lottery state)
- **Data Fetching**: TanStack Query (React Query) for server state management
- **Build Tool**: Vite with React plugin

### Backend Architecture
- **Framework**: Express.js with TypeScript
- **Runtime**: Node.js with ES modules
- **Data Storage**: In-memory storage (MemStorage class) with PostgreSQL schema definitions
- **Database ORM**: Drizzle ORM configured for PostgreSQL
- **API Design**: RESTful API endpoints for lottery operations

### Development Setup
- **Package Manager**: npm
- **Type Checking**: TypeScript with strict mode enabled
- **Development Server**: Vite dev server with Express backend
- **Hot Reload**: Vite HMR for frontend, tsx for backend development

## Key Components

### Database Schema (Drizzle)
- **lottery_rounds**: Manages lottery rounds with prize pools, winners, and status
- **players**: Tracks player entries and wallet addresses
- **winners**: Historical record of lottery winners and prizes
- Uses PostgreSQL with decimal precision for crypto amounts

### Storage Layer
- **IStorage Interface**: Defines contract for data operations
- **MemStorage Implementation**: In-memory storage for development/demo
- Designed to be easily replaceable with actual database implementation

### API Endpoints
- `GET /api/lottery/current`: Fetch current lottery round data
- `GET /api/lottery/winners`: Retrieve recent winners
- `POST /api/lottery/enter`: Enter current lottery round

### Frontend Features
- **Wallet Simulation**: Mock wallet connection and disconnection
- **Real-time Updates**: Auto-refreshing lottery data and player counts
- **Responsive Design**: Mobile-first approach with Tailwind CSS
- **Toast Notifications**: User feedback for actions and errors
- **Loading States**: Skeleton components and loading indicators

## Data Flow

1. **Initial Load**: Frontend fetches current lottery data and recent winners
2. **Wallet Connection**: User connects simulated wallet to enable lottery entry
3. **Lottery Entry**: POST request to enter lottery, updates player count
4. **Real-time Updates**: Periodic polling to update lottery statistics
5. **State Management**: Zustand stores wallet state, React Query caches server data

## External Dependencies

### Core Dependencies
- **React Ecosystem**: React, React DOM, React Query
- **UI Components**: Radix UI primitives, Lucide React icons
- **Styling**: Tailwind CSS, class-variance-authority for component variants
- **Backend**: Express, Drizzle ORM, Neon Database driver
- **Development**: Vite, TypeScript, tsx for development server

### Database Integration
- **Drizzle Kit**: Database migrations and schema management
- **PostgreSQL**: Configured for Neon Database (serverless Postgres)
- **Connection**: Environment variable based database URL

## Deployment Strategy

### Build Process
1. **Frontend Build**: Vite builds React app to `dist/public`
2. **Backend Build**: esbuild bundles Express server to `dist/index.js`
3. **Type Checking**: TypeScript compilation check before build

### Environment Configuration
- **Development**: Separate Vite dev server and Express server
- **Production**: Express serves built React app as static files
- **Database**: PostgreSQL connection via DATABASE_URL environment variable

## Integration
- **Runtime Error Overlay**: Development error modal for debugging
- **File System Security**: Restricted file access in production
- **Banner Integration**: Development mode banner for external access

The application is designed to be easily extensible from a demo/simulation to a real blockchain-integrated lottery system by replacing the storage layer and adding actual Web3 wallet integration.
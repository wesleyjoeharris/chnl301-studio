# chnl301 Music Collective Website

## Overview

This is a full-stack web application for chnl301, a music collective that showcases artists, songs, beats, and subscription plans. The application is built with React on the frontend, Express.js on the backend, and uses PostgreSQL with Drizzle ORM for data management.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Routing**: Wouter for client-side routing
- **State Management**: TanStack Query (React Query) for server state management
- **UI Components**: Shadcn/ui component library built on Radix UI primitives
- **Styling**: Tailwind CSS with custom design tokens for music-themed colors
- **Build Tool**: Vite for development and production builds

### Backend Architecture  
- **Framework**: Express.js with TypeScript
- **Runtime**: Node.js 20
- **Database ORM**: Drizzle ORM for type-safe database operations
- **Database**: PostgreSQL (configured for Neon database)
- **API Design**: RESTful API endpoints for CRUD operations
- **Development**: Hot reloading with Vite middleware integration

### Data Storage Solutions
- **Primary Database**: PostgreSQL with Neon serverless hosting
- **ORM**: Drizzle ORM for schema definition and query building
- **Migrations**: Drizzle Kit for database schema migrations
- **Development Storage**: In-memory storage implementation for development/testing

## Key Components

### Database Schema
The application defines four main entities:
- **Artists**: Music artists with profiles, bios, and social media links
- **Songs**: Music tracks associated with artists, including Spotify integration
- **Beats**: Instrumental tracks with pricing and exclusivity options
- **Subscription Plans**: Tiered pricing plans for beat access

### Frontend Components
- **Navigation**: Fixed header with smooth scrolling navigation
- **Hero Section**: Animated landing section with music visualization
- **Artist Cards**: Profile cards with social media integration
- **Song Cards**: Music player cards with Spotify links
- **Beat Cards**: Interactive beat preview cards with pricing
- **Subscription Plans**: Pricing tier cards with feature comparisons

### API Endpoints
- `GET /api/artists` - Retrieve all artists
- `GET /api/artists/:id` - Retrieve specific artist
- `POST /api/artists` - Create new artist
- `GET /api/songs` - Retrieve all songs
- `GET /api/beats` - Retrieve all beats
- `GET /api/beats/featured` - Retrieve featured beats
- `GET /api/subscription-plans` - Retrieve subscription plans

## Data Flow

1. **Client Requests**: Frontend components use React Query to fetch data from API endpoints
2. **API Processing**: Express.js routes handle requests and validate data using Zod schemas
3. **Database Operations**: Drizzle ORM executes type-safe database queries
4. **Response Handling**: API responses are cached by React Query for optimal performance
5. **UI Updates**: Components re-render automatically when data changes

## External Dependencies

### Core Dependencies
- **React Ecosystem**: React, React DOM, React Query for frontend
- **UI Libraries**: Radix UI primitives, Lucide React icons, React Icons
- **Database**: Neon serverless PostgreSQL, Drizzle ORM
- **Development**: Vite, TypeScript, ESBuild for build tooling
- **Styling**: Tailwind CSS, class-variance-authority for component variants

### Music Integration
- **Spotify**: Direct links to songs and artist profiles
- **Social Media**: Instagram, Twitter, SoundCloud profile integration
- **Audio Visualization**: CSS animations for music-themed UI elements

## Deployment Strategy

### Development Environment
- **Local Development**: Vite dev server with hot module replacement
- **Database**: PostgreSQL connection via DATABASE_URL environment variable
- **Port Configuration**: Development server runs on port 5000

### Production Deployment
- **Platform**: Replit with autoscale deployment target
- **Build Process**: Vite builds frontend assets, ESBuild bundles server code
- **Static Assets**: Frontend assets served from dist/public directory
- **Environment**: Node.js production environment with optimizations

### Build Configuration
- **Frontend Build**: `vite build` compiles React app to static assets
- **Backend Build**: `esbuild` bundles Express server with external dependencies
- **Output**: Unified distribution directory structure

## Changelog

Changelog:
- June 16, 2025. Initial setup
- June 17, 2025. Updated Ronnie Quest's profile with new photo and Lyrical Lemonade quote, linked YouTube to @chnl301
- June 18, 2025. Added Spotify playlist section under "Our Music" with centered layout, linked to official chnl301 playlist
- June 18, 2025. Changed artist layout to 3 columns, reverted bios to original versions, added YouTube video integration with hover-to-play functionality, renamed song to "Coffee In The Hills" with album cover integration
- June 22, 2025. Added fourth artist "Colocho" with detailed multicultural bio, expanded to 4-column artist layout, updated Isaiah's bio with genre-blending artist description, replaced beats section with comprehensive About section highlighting collective's mission and values
- January 15, 2026. Added Event Recap section with 4 video spaces for showcasing performances, studio sessions, and community events with hover effects and video thumbnails
- January 15, 2026. Restructured Artists section to magazine-style layout inspired by Salt Lick Incubator's design - horizontal layout with image on left, bio on right, artist names linked to Spotify, integrated Instagram handles
- January 15, 2026. Restructured "Our Music" section to unified content layout inspired by Salt Lick Sessions - integrated all videos/shorts/Spotify profiles together instead of artist-separated sections, added artist attribution to each track, included compact artist profile cards with social links
- January 15, 2026. Reorganized "Our Music" section into separate YouTube Videos and Spotify Playlists sections with consistent video sizing, fixed Coffee In The Hills aspect ratio to match other videos, improved spacing and visual hierarchy with section headers
- January 16, 2026. Implemented complete old TV aesthetic with animated scan lines, static overlay, TV bezel frame, and "chnl301" branding on the television set
- January 16, 2026. Added retro channel switching transition animations with authentic TV channel-changing effects, including static overlay, brightness/contrast transitions, channel number display, and section-based channel mapping
- January 16, 2026. Changed "Event Recap" section to "Press" and updated navigation button accordingly
- January 16, 2026. Converted single-page application to multi-page application with separate routes for each section (Home, Artists, Music, Press, About) while maintaining all TV transition animations
- July 28, 2025. Updated branding from "Chnl301/CHNL301" to lowercase "chnl301" throughout application including TV display, footer, headers, and all text references

## User Preferences

Preferred communication style: Simple, everyday language.
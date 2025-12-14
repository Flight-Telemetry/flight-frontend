# Flight Telemetry System - Frontend

React + TypeScript frontend application for displaying real-time flight telemetry data.

## 1. Setup Instructions (How to Run Locally)

### Option A: Using Docker (Development Only)

   - git clone <repository-url>
   - cd flight-frontend
   - cp .env.example .env

   * Update `.env` with your backend configuration:
        VITE_API_URL=http://localhost:8001
        VITE_WS_HOST=localhost
        VITE_WS_PORT=8080
        VITE_WS_KEY=reverb-key-from-backend-api
        VITE_WS_CLUSTER=
        VITE_WS_FORCE_TLS=false

   * docker compose up -d --build

   * Access
      - Frontend: http://localhost:5173
      - API: http://localhost:8001/api/flights
      - WebSocket: ws://localhost:8080

### Option B: Without Docker

   You need Node.js 20+, npm, and other dependencies installed locally.

   - git clone <repository-url>
   - cd flight-frontend
   - cp .env.example .env
   - Update `.env` with your backend configuration (same as above)
   - npm install
   - npm run dev

   * Access
      - Frontend: http://localhost:5173
      - API: http://localhost:8001/api/flights
      - WebSocket: ws://localhost:8080

   * Build for Production
      ```bash
      npm run build
      ```
      Output will be in the `dist/` directory.

## 2. Tech Stack

   * **Core Framework**
      - React 19.2.0 - UI library with hooks and context API
      - TypeScript 5.9.3 - Type-safe JavaScript
      - Vite 7.2.4 - Build tool and dev server

   * **Styling**
      - Tailwind CSS 4.1.18 - Utility-first CSS framework
      - PostCSS 8.5.6 - CSS processing
      - Autoprefixer 10.4.22 - CSS vendor prefixing

   * **State Management**
      - React Context API - Global state management
      - React Hooks (useReducer, useEffect, useState) - State and side effects

   * **HTTP Client**
      - Axios - Promise-based HTTP client with interceptors

   * **WebSocket**
      - Laravel Echo 2.2.6 - Laravel WebSocket client
      - Pusher JS 8.4.0 - WebSocket library (used by Laravel Echo)

   * **Utilities**
      - date-fns 4.1.0 - Date formatting utilities
      - Lucide React 0.561.0 - Icon library

   * **Development Tools**
      - ESLint 9.39.1 - Code linting
      - TypeScript ESLint 8.46.4 - TypeScript-specific linting rules
      - Vite Plugin React 5.1.1 - React plugin for Vite

## 3. Project Structure

```
flight-frontend/
├── public/                 # Static assets
│   └── vite.svg
├── src/
│   ├── components/         # React components
│   │   ├── common/         # Reusable UI components
│   │   │   ├── ErrorMessage.tsx      # Error message display
│   │   │   ├── LoadingSpinner.tsx    # Loading indicator
│   │   │   └── StatusBadge.tsx       # Connection status badge
│   │   ├── flight/         # Flight-specific components
│   │   │   ├── FlightCard.tsx        # Individual flight telemetry card
│   │   │   └── FlightList.tsx         # Flight list grid container
│   │   └── layout/         # Layout components
│   │       └── Layout.tsx             # Main layout wrapper
│   ├── context/            # React Context providers
│   │   ├── FlightContext.tsx          # Context definition
│   │   └── FlightProvider.tsx         # Global state provider
│   ├── hooks/              # Custom React hooks
│   │   ├── useFlights.ts              # Hook for flights data
│   │   └── useTelemetry.ts            # Hook for telemetry data
│   ├── services/           # External service integrations
│   │   ├── api.ts                     # HTTP API service (Axios)
│   │   ├── config.ts                 # Configuration service
│   │   └── websocket.ts              # WebSocket service (Laravel Echo)
│   ├── types/              # TypeScript type definitions
│   │   ├── api.ts                    # API-related types
│   │   ├── context.ts                 # Context types
│   │   ├── flight.ts                 # Flight data types
│   │   ├── telemetry.ts              # Telemetry data types
│   │   └── websocket.ts              # WebSocket event types
│   ├── utils/              # Utility functions
│   │   ├── constants.ts             # Application constants
│   │   ├── formatters.ts            # Data formatting utilities
│   │   └── statusColors.ts          # Status color mappings
│   ├── App.tsx             # Root component
│   ├── App.css             # App-specific styles
│   ├── main.tsx            # Application entry point
│   ├── index.css           # Global styles (Tailwind imports)
│   └── vite-env.d.ts       # Vite environment types
├── .dockerignore           # Docker ignore patterns
├── .env.example            # Environment variables template
├── docker-compose.yml      # Docker Compose configuration
├── Dockerfile              # Docker image definition
├── eslint.config.js        # ESLint configuration
├── index.html              # HTML entry point
├── package.json            # NPM dependencies and scripts
├── postcss.config.js       # PostCSS configuration
├── tailwind.config.js      # Tailwind CSS configuration
├── tsconfig.json           # TypeScript configuration
├── tsconfig.app.json       # TypeScript app config
├── tsconfig.node.json      # TypeScript node config
└── vite.config.ts         # Vite configuration
```

## 4. Features

   * Real-time flight telemetry display
      - Live updates via WebSocket connections
      - Multiple flight cards with individual telemetry data
      - Connection status indicators (WAITING, VALID, CORRUPTED, ERROR, CLOSED)

   * Data Display
      - Telemetry values formatted to 2 decimal places
      - Timestamps with milliseconds (HH:mm:ss.SSS)
      - Error messages from backend validation
      - Packet numbers for tracking

   * User Experience
      - Responsive design (mobile, tablet, desktop)
      - Loading states during data fetching
      - Error handling with retry functionality
      - Dark theme UI

   * Type Safety
      - Full TypeScript coverage
      - Type-safe API calls and WebSocket events
      - Type definitions for all data structures

## 5. Integration with Laravel Backend

   * **API Endpoint**
      - `GET /api/flights` - Fetches list of available flights
      - Returns array of flight objects with `id`, `flightNumber`, `model`, `origin`, `destination`, `telemetryPort`

   * **WebSocket Channels**
      - Channel pattern: `telemetry.flight.{flightId}`
      - One channel per flight for isolated telemetry streams

   * **WebSocket Events**
      - Event name: `.telemetry.received`
      - Payload structure:
        ```typescript
        {
          flightId: number;
          flightNumber: string;
          status: 'WAITING' | 'VALID' | 'CORRUPTED' | 'ERROR' | 'CLOSED';
          data: {
            altitude: number;
            speed: number;
            acceleration: number;
            thrust: number;
            temperature: number;
          };
          packetNumber: number;
          timestamp: string; // ISO 8601
          errors?: string[];
        }
        ```

   * **Configuration**
      - WebSocket connection configured via environment variables
      - Supports both Laravel Reverb and Pusher
      - Automatic reconnection on connection loss

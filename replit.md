# Kanban Board Application

## Overview
A complete Kanban board project management system built with React, TypeScript, Vite, and shadcn/ui components. Features include customizable cards, labels, checklists, attachments, custom fields, and more.

## Project Architecture
- **Frontend**: React 18 + TypeScript + Vite
- **UI Framework**: shadcn/ui with Radix UI components
- **Styling**: Tailwind CSS
- **Routing**: React Router DOM
- **State Management**: TanStack React Query
- **Form Handling**: React Hook Form with Zod validation

## Tech Stack
- React 18.3.1
- TypeScript 5.8.3
- Vite 5.4.19
- Tailwind CSS 3.4.17
- shadcn/ui components
- React Router DOM 6.30.1
- TanStack React Query 5.83.0
- Lucide React icons

## Development Setup
The project is configured to run on Replit with the following settings:
- **Dev Server**: Port 5000
- **Host**: 0.0.0.0 (configured for Replit's proxy environment)
- **Workflow**: `npm run dev` starts the Vite development server

## Key Configuration
- Vite configured for Replit environment (port 5000, HMR enabled)
- Uses `--legacy-peer-deps` for npm install due to date-fns version conflicts

## Project Structure
```
src/
├── components/
│   ├── ui/              # shadcn/ui components
│   ├── card/            # Kanban card components
│   └── card-detail/     # Card detail modal sections
├── pages/
│   ├── Index.tsx        # Main Kanban board page
│   └── NotFound.tsx     # 404 page
├── data/
│   └── mockData.ts      # Mock data for demo
├── types/
│   └── kanban.ts        # TypeScript type definitions
├── hooks/               # Custom React hooks
├── lib/                 # Utility functions
├── App.tsx              # Main app component
└── main.tsx             # Entry point
```

## Features
- Drag-and-drop Kanban board interface
- Customizable cards with covers, labels, and avatars
- Card detail modals with sections for:
  - Attachments
  - Checklists
  - Custom fields
  - Due dates
  - Activity tracking
  - Member assignments
- Responsive design
- Portuguese language interface

## Recent Changes
- 2025-10-01: GitHub import successfully configured for Replit
  - Installed dependencies with `npm install --legacy-peer-deps` (381 packages)
  - Vite config already properly configured (port 5000, host 0.0.0.0, allowedHosts: true)
  - Set up "Start application" workflow running `npm run dev`
  - Added `start` and updated `preview` scripts with proper host/port configuration
  - Configured autoscale deployment
  - Application tested and verified working correctly

## Deployment
Configured for Replit Autoscale deployment:
- Build command: `npm run build`
- Run command: `npm run start`
- Preview command: `npm run preview` (also configured for host 0.0.0.0:5000)

# VitaPulse - Heart Rate Monitor App

## Overview
VitaPulse is a comprehensive heart rate monitoring application that helps users track their heart health, set up alerts, and monitor their fitness journey with real-time data and insights.

## Recent Changes
- **2025-09-06**: Created full-stack JavaScript application with React frontend and Express backend
- **2025-09-06**: Implemented heart rate monitoring features with charts and analytics
- **2025-09-06**: Added user profiles, alerts system, and emergency contacts management
- **2025-09-06**: Created responsive mobile-first UI with dark mode support

## User Preferences
- Modern, clean interface with green primary color scheme
- Mobile-first responsive design
- Real-time heart rate monitoring capabilities
- Comprehensive health data tracking and analytics

## Project Architecture

### Frontend (React + TypeScript)
- **Framework**: React 19 with TypeScript and Vite
- **Styling**: Tailwind CSS with custom VitaPulse color palette
- **Routing**: Wouter for client-side routing
- **State Management**: TanStack React Query for server state
- **Charts**: Recharts for heart rate data visualization
- **Icons**: Lucide React for consistent iconography

### Backend (Express + TypeScript)
- **Framework**: Express.js with TypeScript
- **Storage**: In-memory storage with full CRUD operations
- **API**: RESTful API for heart rate data, alerts, users, and emergency contacts
- **Validation**: Zod schemas for request/response validation

### Database Schema
- **Users**: Personal information, physical stats, activity levels
- **Heart Rate Readings**: Timestamped heart rate data with activity context
- **Heart Rate Alerts**: Configurable thresholds and notifications
- **Emergency Contacts**: Emergency contact management
- **Heart Rate Zones**: Customizable training zones (Recovery, Fat Burn, Cardio, Peak)

### Key Features Implemented
1. **Welcome/Onboarding Screen**: Introduction to VitaPulse features
2. **Dashboard**: Real-time heart rate monitoring with charts and statistics
3. **Alerts Management**: Configurable heart rate thresholds and notifications
4. **Settings**: App preferences and heart rate zone configuration
5. **Profile Management**: User information and health statistics
6. **Navigation**: Bottom tab navigation for mobile experience

### File Structure
```
client/
├── src/
│   ├── components/
│   │   ├── HeartRateChart.tsx    # Heart rate data visualization
│   │   ├── HeartRateCard.tsx     # Real-time heart rate display
│   │   └── Navigation.tsx        # Bottom tab navigation
│   ├── pages/
│   │   ├── WelcomePage.tsx       # App introduction/onboarding
│   │   ├── DashboardPage.tsx     # Main monitoring dashboard
│   │   ├── AlertsPage.tsx        # Alert management
│   │   ├── SettingsPage.tsx      # App configuration
│   │   └── ProfilePage.tsx       # User profile and stats
│   ├── App.tsx                   # Main app component with routing
│   ├── main.tsx                  # App entry point
│   └── index.css                 # Global styles and color variables
server/
├── index.ts                      # Server entry point with demo data
├── routes.ts                     # API route definitions
└── storage.ts                    # In-memory storage implementation
shared/
└── schema.ts                     # Database schema and validation
```

### Color Palette
- **Primary**: Green (#059669) - Associated with health and vitality
- **Heart Rate Zones**: 
  - Recovery: Light green (#10b981)
  - Fat Burn: Orange (#f59e0b)
  - Cardio: Red-orange (#ef4444)
  - Peak: Red (#dc2626)

### Development Status
- ✅ Backend API with full CRUD operations
- ✅ Frontend components and pages
- ✅ Heart rate data visualization
- ✅ Alert system implementation
- ✅ User profile management
- ✅ Mobile-responsive design
- 🔄 Server startup and testing in progress

### Next Steps
- Test application functionality
- Fix any runtime issues
- Verify all features work as expected
- Add real-time heart rate simulation
- Enhance mobile experience
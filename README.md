# VitaPulse - Heart Rate Monitor App

A comprehensive heart rate monitoring application built with React and Express.

## Features

- 💓 Real-time heart rate monitoring
- 📊 Interactive charts and analytics
- 🚨 Customizable heart rate alerts
- ⚙️ Settings and preferences
- 👤 User profile management
- 📱 Mobile-responsive design

## Quick Start in VS Code

### Prerequisites
- Node.js 18+ installed
- VS Code with recommended extensions

### Installation & Setup

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Start the Application**
   
   **Option 1: Using VS Code Tasks (Recommended)**
   - Open Command Palette (`Ctrl+Shift+P`)
   - Run "Tasks: Run Task"
   - Select "Install Dependencies" first
   - Then run "Start Backend Server" and "Start Frontend Dev Server"

   **Option 2: Manual Commands**
   ```bash
   # Terminal 1 - Backend Server
   npx tsx server/index.ts
   
   # Terminal 2 - Frontend Dev Server
   cd client && npx vite --host 0.0.0.0 --port 3000
   ```

### Access the Application

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:5000
- **Health Check**: http://localhost:5000/health

## Project Structure

```
├── client/                 # React frontend
│   ├── src/
│   │   ├── components/     # Reusable components
│   │   ├── pages/         # App pages
│   │   ├── App.tsx        # Main app component
│   │   └── main.tsx       # Entry point
├── server/                # Express backend
│   ├── index.ts          # Server entry point
│   ├── routes.ts         # API routes
│   └── storage.ts        # Data storage
├── shared/               # Shared types & schemas
│   └── schema.ts
└── README.md
```

## Development

### VS Code Integration

- **Debugging**: Use F5 to start the backend server with debugger
- **Tasks**: Access pre-configured tasks via Command Palette
- **TypeScript**: Full IntelliSense support across the project

### API Endpoints

- `GET /health` - Health check
- `GET /api/users/:id` - Get user profile
- `POST /api/heart-rate-readings` - Add heart rate reading
- `GET /api/heart-rate-alerts/:userId` - Get user alerts
- More endpoints in `server/routes.ts`

## Technology Stack

- **Frontend**: React 19, TypeScript, Tailwind CSS, Vite
- **Backend**: Express.js, TypeScript
- **Charts**: Recharts
- **Icons**: Lucide React
- **Routing**: Wouter
- **State**: TanStack React Query

## Build for Production

```bash
# Build frontend
cd client && npx vite build

# Start production server
NODE_ENV=production npx tsx server/index.ts
```

---

Built with ❤️ for health monitoring
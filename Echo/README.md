# Healthcare Credentialing & Management Platform

A modern, responsive web application for managing healthcare professional credentials and verification processes. Built with React, React Router, and Tailwind CSS.

## 🎯 Features

### Client Dashboard
- **Tickets**: Kanban board view of credential requirements with SLA tracking
- **Apply**: Browse hospital job openings and apply with one click
- **Account**: Manage profile and view document verification status
- **Chat**: Real-time communication with admin staff

### Admin Dashboard
- **Review**: Verification queue with SLA status tracking and approval actions
- **Tickets**: Create and manage document requests with deadline scheduling
- **Reports**: Comprehensive analytics and compliance metrics
- **Chat**: Manage conversations with healthcare professionals

### Design System
- **Modern UI**: Clean, professional interface with rounded corners and soft shadows
- **Color Coding**: Intelligent SLA status visualization
  - 🟢 Green: Healthy (>72 hours)
  - 🟡 Amber: Warning (24-72 hours)
  - 🔴 Red: Critical (<24 hours or overdue)
- **Responsive Layout**: Works seamlessly on desktop screens

## 🚀 Quick Start

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

1. **Navigate to the project directory**
   ```bash
   cd Echo
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   The application will automatically open at `http://localhost:3000`

### Login Credentials

**Healthcare Professional**
- Email: john.martinez@email.com (or any email)
- Password: (any password)
- Role: Client

**Admin**
- Email: sarah.johnson@hospital.com (or any email)
- Password: (any password)
- Role: Admin

> Demo mode: Accept any credentials for login

## 📁 Project Structure

```
Echo/
├── src/
│   ├── components/          # Shared UI components
│   │   ├── SharedLayout.jsx # Main layout wrapper
│   │   ├── Sidebar.jsx      # Navigation sidebar
│   │   └── Header.jsx       # Top header with search and notifications
│   │
│   ├── pages/              # Page components
│   │   ├── LoginPage.jsx    # Authentication page
│   │   ├── client/
│   │   │   ├── Tickets.jsx  # Kanban board
│   │   │   ├── Apply.jsx    # Hospital job listings
│   │   │   ├── Account.jsx  # Profile management
│   │   │   └── Chat.jsx     # Messaging interface
│   │   └── admin/
│   │       ├── Tickets.jsx  # Request management
│   │       ├── Review.jsx   # Verification queue
│   │       ├── Reports.jsx  # Analytics dashboard
│   │       └── Chat.jsx     # Client communication
│   │
│   ├── data/               # Mock data
│   │   └── mockData.js      # Sample tickets, hospitals, users
│   │
│   ├── utils/              # Utility functions
│   │   └── slaUtils.js      # SLA status calculation
│   │
│   ├── App.jsx             # Main app with routing
│   ├── main.jsx            # React entry point
│   └── index.css           # Global styles
│
├── index.html              # HTML template
├── vite.config.js          # Vite configuration
├── tailwind.config.js       # Tailwind CSS configuration
├── postcss.config.js        # PostCSS configuration
└── package.json            # Dependencies
```

## 🎨 Design Highlights

### Color Palette
- **Primary**: Emerald Green (`emerald-700`)
- **Background**: Light Gray (`bg-slate-50`)
- **Cards**: Pure White with subtle shadows
- **Text**: Dark Gray (`text-gray-900`)

### Typography
- Clean sans-serif font
- Bold headers (`font-bold`)
- Muted secondary text (`text-gray-500`)

### Components
- **Cards**: Rounded corners (`rounded-2xl`), soft shadows (`shadow-sm`)
- **Buttons**: Full-width with hover effects
- **Forms**: Clean inputs with focus ring effects
- **Tables**: Striped rows with hover states

## 📊 SLA Logic

The platform automatically calculates and displays SLA status:

```javascript
- Overdue: Red badge with warning icon
- Critical (< 24h): Red badge with warning icon  
- Warning (24-72h): Amber badge with clock icon
- Healthy (> 72h): Green badge with check icon
```

## 🔄 Routing Structure

```
/                          → Login Page
/client/tickets           → Client Kanban Board
/client/apply             → Hospital Job Listings
/client/account           → Profile Management
/client/chat              → Client Messaging
/admin/review             → Verification Queue
/admin/tickets            → Request Management
/admin/reports            → Analytics
/admin/chat               → Admin Messaging
```

## 🛠️ Available Scripts

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Lint code (if configured)
npm run lint
```

## 📦 Dependencies

- **react** ^18.2.0 - UI framework
- **react-dom** ^18.2.0 - React DOM utilities
- **react-router-dom** ^6.22.0 - Client-side routing
- **lucide-react** ^0.344.0 - Icon library
- **tailwindcss** ^3.4.0 - Utility CSS framework
- **vite** ^5.0.0 - Build tool

## 🎯 Key Features Implemented

✅ Responsive grid layouts
✅ Kanban board interface
✅ Real-time SLA status tracking
✅ Form validation and submission
✅ Data tables with sorting
✅ Chat interface
✅ Notification system
✅ Search functionality
✅ Role-based access control
✅ Professional UI/UX design

## 🌟 Demo Data

The application includes comprehensive mock data:
- 5 sample tickets with varying SLA statuses
- 6 hospital profiles with application readiness
- 5 documents in verification queue
- Realistic user profiles and notifications

All data is hardcoded for demo purposes. In production, integrate with your backend API.

## 📝 Notes

- This is a frontend-only demo application
- All data is client-side (no backend integration)
- Login accepts any credentials
- Components are fully styled and interactive
- Navigation between pages is fully functional

## 🚀 Production Deployment

To build for production:

```bash
npm run build
```

Output files will be in the `dist/` directory, ready for deployment.

## 📞 Support

For issues or questions, refer to the component documentation or modify the mock data in `src/data/mockData.js`.

---

**Created with ❤️ - Healthcare Credentialing Platform**

# React Quest - Authentication App

A modern authentication application built with Next.js, TypeScript, Tailwind CSS, and PocketBase. This project demonstrates a complete authentication flow with login, registration, and protected dashboard functionality.

## Features

- 🔐 **Complete Authentication Flow**: Login, registration, and logout functionality
- 🛡️ **Route Protection**: Protected routes for authenticated users only
- 🎨 **Modern UI**: Clean, responsive design with Tailwind CSS
- 📱 **Mobile Responsive**: Optimized for all device sizes
- 🔄 **State Management**: React Context for global state management
- 🎯 **Toast Notifications**: User feedback with react-hot-toast
- 🔒 **Session Persistence**: Users stay logged in across page reloads
- ⚡ **TypeScript**: Full type safety throughout the application

## Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **State Management**: React Context
- **Backend**: PocketBase
- **Icons**: React Icon
- **Notifications**: React Hot Toast

## Prerequisites

- Node.js 18+
- npm or yarn

## Installation

1. **Clone the repository**

   ```bash
   git clone https://github.com/Gourav01dev/ReactQuest
   cd react-quest-auth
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
   Navigate to [http://localhost:3000](http://localhost:3000)

## Project Structure

```
src/
├── app/
│   ├── (auth)/                   # Open routes (login/register)
│   │   ├── layout.tsx            # AuthGuard redirects authenticated users
│   │   ├── login/page.tsx        # Login page
│   │   └── register/page.tsx     # Register page
│   ├── api/auth/                 # API routes
│   │   ├── login/route.ts
│   │   ├── register/route.ts
│   │   ├── logout/route.ts
│   │   └── profile/route.ts
│   └── page.tsx                  # Dashboard - redirects based on auth status
├── components/
│   └── AuthGuard.tsx             # Route protection component
├── contexts/
│   └── AuthContext.tsx           # Authentication context
└── lib/
    ├── api-client.ts             # Axios-based API client
    ├── api-config.ts             # API endpoints configuration
    ├── auth-service.ts           # Authentication service
    ├── pocketbase.ts             # PocketBase singleton instance
    └── validation.ts             # Zod schema validation
```

## Authentication Flow

### Login

- Users can log in with email and password
- Form validation and error handling
- Redirects to dashboard on success
- Toast notifications for feedback

### Registration

- New user registration with email, password, and name
- Password confirmation validation
- Terms and conditions acceptance
- Redirects to login on successful registration

### Dashboard

- Protected route accessible only to authenticated users
- Displays user information and welcome message
- Sidebar navigation with various sections
- Logout functionality

## PocketBase Integration

The app integrates with a PocketBase instance

### Test Credentials

- **Email**: test6@gmail.com
- **Password**: test6@gmail.com

## Key Features

### Route Protection

- `AuthGuard` component ensures only authenticated users can access protected pages
- Layout-based authentication with automatic redirects
- Loading states during authentication checks

### State Management

- React Context for authentication state
- Persistent authentication across page reloads
- Centralized auth logic with custom hooks

### UI/UX

- Modern, clean design inspired by the provided screenshots
- Responsive layout for all screen sizes
- Smooth transitions and hover effects
- Loading states and error handling
- Toast notifications for user feedback

## Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

### Environment Variables

POCKETBASE_URL=your-pocketbase-url
# Philips Piano Official Website - Frontend

Frontend for the Philips Piano Academy website built with React, Vite, and Tailwind CSS.

## Features

- Responsive design for all device sizes
- Modern UI with Tailwind CSS
- Interactive components
- Admin panel for content management
- Image gallery with animated transitions
- Contact forms with validation

## Technologies Used

- React 18
- Vite
- Tailwind CSS
- React Router v6
- Lucide React icons

## Getting Started

### Prerequisites

- Node.js (version 16 or higher)
- npm or yarn

### Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   ```

2. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```

3. Install dependencies:
   ```bash
   npm install
   ```

### Configuration

Create a `.env` file in the frontend root directory based on `.env.example`:
```bash
cp .env.example .env
```

Update the `VITE_API_BASE_URL` variable to match your backend URL:
```
VITE_API_BASE_URL=http://localhost:5000
```

### Development

Start the development server:
```bash
npm run dev
```

The application will be available at `http://localhost:5173`.

### Build

Create a production build:
```bash
npm run build
```

### Preview

Preview the production build locally:
```bash
npm run preview
```

## Project Structure

- `src/` - Main source code
  - `admin/` - Admin panel components
  - `components/` - Reusable UI components
  - `layout/` - Layout components (header, footer, etc.)
  - `lib/` - Utility functions and helpers
  - `pages/` - Page components
  - `App.jsx` - Main application component
  - `main.jsx` - Application entry point

## Environment Variables

- `VITE_API_BASE_URL` - Base URL for the backend API (default: http://localhost:5000)

## Deployment

The frontend can be deployed to any static hosting service that supports SPA routing.

For production deployment, make sure to:
1. Set the correct `VITE_API_BASE_URL` in your environment variables
2. Build the application with `npm run build`
3. Deploy the `dist/` folder to your hosting service

## Troubleshooting

### Images Not Loading

If images are not displaying properly:
1. Check that `VITE_API_BASE_URL` in your `.env` file matches your backend URL
2. Verify that the backend server is running and accessible
3. Check the browser console for any network errors

### API Connection Issues

If the frontend cannot connect to the backend:
1. Ensure the backend server is running
2. Verify that `VITE_API_BASE_URL` is correctly set in your `.env` file
3. Check that CORS is properly configured on the backend
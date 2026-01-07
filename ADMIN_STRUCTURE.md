# Admin Panel Structure Reorganization

This document explains the reorganization of the admin panel components into a separate directory structure.

## Overview

The admin panel components have been moved from the general `pages` directory to a dedicated `admin` directory to better organize the codebase and separate administrative functionality from user-facing pages.

## New Structure

```
frontend/src/
├── admin/
│   ├── AdminLogin.jsx
│   ├── AdminPanel.jsx
│   └── index.js
├── pages/
│   ├── Careers.jsx
│   ├── Gallery.jsx
│   ├── Online_class.jsx
│   ├── Program_page/
│   ├── index.jsx
│   └── landing_sections/
├── Layout/
├── assets/
├── components/
├── lib/
├── App.jsx
├── App.css
├── index.css
└── main.jsx
```

## Changes Made

### 1. Directory Creation
- Created `frontend/src/admin/` directory for all admin-related components

### 2. File Movement
- Moved `AdminPanel.jsx` from `pages/` to `admin/`
- Moved `AdminLogin.jsx` from `pages/` to `admin/`

### 3. Index File
- Created `admin/index.js` for cleaner imports

### 4. Updated Imports
- Modified `App.jsx` to import admin components from the new location
- Updated import paths to use the new structure

## Benefits

1. **Better Organization**: Admin functionality is now clearly separated from user-facing pages
2. **Scalability**: Makes it easier to add more admin components in the future
3. **Maintainability**: Clear separation of concerns between user and admin interfaces
4. **Code Clarity**: Easier to locate admin-specific components

## Usage

The admin panel is still accessed the same way:
1. Navigate to `http://localhost:5173/admin`
2. Login with username: `admin`, password: `password`

All functionality remains the same, only the file structure has been improved.

## Importing Admin Components

To import admin components in other files:
```javascript
import { AdminPanel, AdminLogin } from "@/admin";
```

Or import individual components:
```javascript
import AdminPanel from "@/admin/AdminPanel";
import AdminLogin from "@/admin/AdminLogin";
```
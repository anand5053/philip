# Admin Panel Documentation

This document explains how to use the admin panel for managing contact form submissions.

## Overview

The admin panel provides a comprehensive interface for viewing, filtering, and managing all contact form submissions from the website. It includes statistics, filtering options, and bulk management capabilities.

## Features

### 1. Dashboard Statistics
- Total contact submissions
- Status breakdown (New, In Progress, Resolved)
- Recent submissions

### 2. Contact Management
- View all contact submissions in a sortable table
- Filter contacts by status (New, In Progress, Resolved)
- Search contacts by name, email, or subject
- Update contact status directly from the table
- Delete contacts

### 3. Pagination
- Navigate through large datasets with pagination controls
- Adjustable page size

## API Endpoints

The admin panel uses the following API endpoints:

### Contact Management
- `GET /api/admin/contacts` - Get all contacts with filtering and pagination
- `GET /api/admin/contacts/:id` - Get a specific contact by ID
- `PUT /api/admin/contacts/:id` - Update contact details
- `PUT /api/admin/contacts/:id/status` - Update contact status
- `DELETE /api/admin/contacts/:id` - Delete a contact

### Statistics
- `GET /api/admin/stats` - Get contact statistics

## Frontend Implementation

The admin panel is implemented as a React component located at `src/pages/AdminPanel.jsx`. It includes:

1. **Data Fetching** - Uses useEffect to fetch contacts and stats on component mount and when filters change
2. **State Management** - Manages loading states, filters, pagination, and UI interactions
3. **Responsive Design** - Works on desktop and mobile devices
4. **User Feedback** - Provides loading indicators and error handling

## Usage

To access the admin panel:
1. Start both the frontend and backend servers
2. Navigate to `http://localhost:5173/admin` (or your frontend URL + /admin)
3. The dashboard will load with statistics and contact data

## Filtering and Search

- **Status Filter** - Filter contacts by their current status (New, In Progress, Resolved)
- **Search** - Search across name, email, and subject fields
- **Pagination** - Navigate through pages of results

## Actions

- **Update Status** - Change the status of any contact directly from the table
- **Delete** - Remove contacts with confirmation dialog

## Security Note

In a production environment, you should implement proper authentication and authorization for the admin panel to prevent unauthorized access.
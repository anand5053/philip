# Program Page Contact Forms Integration

This document explains how the contact forms across all program pages (except Professional) have been integrated with the backend API.

## Overview

All program pages except the Professional page now use the same contact API endpoint for form submissions. This ensures consistency in data collection and storage while maintaining the specialized requirements of the Professional page.

## Implementation Details

### 1. Reusable Popup Contact Form Component

A new reusable component `PopupContactForm.jsx` was created that:
- Contains all the common form fields needed for program inquiries
- Integrates directly with the backend API endpoint (`/api/contact`)
- Provides consistent styling and user experience
- Handles form validation and submission feedback
- Can be customized with different program names

### 2. Updated Program Pages

The following program pages were updated to use the new reusable component:
- Adult Piano Program
- Kids & Teens Program
- Preschool Piano Program

Each page now imports and uses the `PopupContactForm` component instead of having its own form implementation.

### 3. Professional Page Exception

The Professional page retains its specialized form with unique questions:
- Course fee investment question
- Full-time role commitment question
- Relocation/commuting question

This form is not changed to maintain its specialized functionality.

## Form Fields

The unified contact form collects the following information:
- Full Name
- Contact Number
- WhatsApp Number
- Whom are you seeking piano lessons for?
- What is your current piano experience level?
- What is your preferred mode of classes?

## Backend Integration

All form submissions are sent to the same backend endpoint:
```
POST http://localhost:5000/api/contact
```

The backend stores each field in its dedicated database column, ensuring proper data organization and retrieval.

## Benefits

1. **Consistency**: All program pages (except Professional) now have identical contact forms
2. **Maintainability**: Changes to the contact form only need to be made in one place
3. **Data Integrity**: All submissions are stored consistently in the database
4. **User Experience**: Provides a uniform experience across all program pages
5. **Backend Efficiency**: Single API endpoint handles all program page submissions

## Testing

A test script verifies that all program page forms correctly submit data to the backend and that the data is properly stored in the database.
# Legal Services Mobile App

A React Native mobile application for legal services, built with Expo.

## Features

- **User Authentication**: Login/Logout functionality
- **Home Screen**: Browse services by categories (Registrations & Licenses, Trademark & IPR, Start Business, Tax & Compliances)
- **Service Details**: View detailed information about each service with tabs for service details and required documents
- **Profile Management**: View and edit user profile information
- **Search**: Search for services across all categories
- **My Services**: Track your applied services and their status
- **Help & Support**: Contact support via phone, email, or WhatsApp

## Tech Stack

- React Native (Expo)
- React Navigation (Stack & Bottom Tabs)
- Expo Vector Icons

## Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm start
```

3. Run on your device:
- Install the Expo Go app on your iOS or Android device
- Scan the QR code shown in the terminal

Or run on emulator:
```bash
npm run ios     # for iOS
npm run android # for Android
```

## Project Structure

```
/
├── App.js                          # Main app entry with navigation setup
├── src/
│   ├── screens/
│   │   ├── LoginScreen.js          # Login screen
│   │   ├── HomeScreen.js           # Home with service categories
│   │   ├── ServiceDetailScreen.js  # Individual service details
│   │   ├── ProfileScreen.js        # User profile
│   │   ├── SearchScreen.js         # Search services
│   │   ├── MyServicesScreen.js     # User's applied services
│   │   └── HelpScreen.js           # Help & support
│   └── data/
│       └── servicesData.js         # Mock service data
├── package.json
└── app.json
```

## Demo Credentials

For testing the login screen, enter any email and password (frontend only, no backend validation).

## Screenshots Reference

The app is designed based on the "Online Legal India" app layout with:
- Category-based service browsing
- Expandable/collapsible categories
- Bottom tab navigation
- Service detail pages with pricing and benefits
- User profile with editable fields

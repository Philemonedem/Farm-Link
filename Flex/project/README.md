# FarmLink GH - Agricultural Marketplace

A React-based agricultural marketplace connecting farmers and buyers in Ghana, powered by Firebase.

## Features

- **Authentication**: Firebase Auth with email/password
- **Real-time Database**: Firestore for products, orders, and user data
- **File Storage**: Firebase Storage for product images
- **Responsive Design**: Mobile-first design with Tailwind CSS

## Setup

1. Install dependencies:
```bash
npm install
```

2. Create a Firebase project at [Firebase Console](https://console.firebase.google.com)

3. Enable Authentication (Email/Password) and Firestore Database

4. Copy your Firebase config and update `.env`:
```bash
cp .env.example .env
# Edit .env with your Firebase credentials
```

5. Start development server:
```bash
npm run dev
```

## Firebase Setup

1. **Authentication**: Enable Email/Password provider
2. **Firestore**: Create database with these collections:
   - `users` - User profiles
   - `products` - Product listings
   - `orders` - Order transactions
3. **Storage**: Enable for product images

## Environment Variables

Create `.env` file with your Firebase configuration:

```
VITE_FIREBASE_API_KEY=your_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
VITE_FIREBASE_APP_ID=your_app_id
```

## Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run lint` - Run ESLint
- `npm run type-check` - Run TypeScript checks
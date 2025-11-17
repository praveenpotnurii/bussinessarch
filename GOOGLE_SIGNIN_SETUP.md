# Google Sign-In Setup Instructions

## ✅ What's Already Done

- ✅ Installed React Native Google Sign-In packages
- ✅ Created backend API endpoint for Google authentication
- ✅ Added Google Sign-In button to LoginScreen
- ✅ Configured app.json for Android/iOS

## 🔧 What YOU Need to Do

### Step 1: Enable Google Sign-In in Firebase Console

1. Go to: https://console.firebase.google.com/project/bussinessarch/authentication
2. Click **"Sign-in method"** tab
3. Click **"Google"** provider
4. Toggle **"Enable"**
5. Set **Support email** to your email
6. Click **"Save"**

### Step 2: Get Your Web Client ID

After enabling Google:
1. You'll see **"Web SDK configuration"** section
2. Copy the **Web client ID** (looks like: `123456789-abc.apps.googleusercontent.com`)
3. **IMPORTANT:** This is different from Android/iOS client IDs!

### Step 3: Update the Config File

Open: `src/config/googleSignIn.js`

Replace this line:
```javascript
const WEB_CLIENT_ID = 'YOUR_WEB_CLIENT_ID_HERE.apps.googleusercontent.com';
```

With your actual Web Client ID:
```javascript
const WEB_CLIENT_ID = '123456789-abc.apps.googleusercontent.com'; // Your actual ID
```

### Step 4: Download Firebase Config Files

#### For Android:
1. Go to **Project Settings** (gear icon) → **Your apps**
2. Find or add **Android app**:
   - Package name: `com.bussinessarch`
3. Download **`google-services.json`**
4. Place it in your project root (same folder as app.json)

#### For iOS:
1. In **Project Settings** → **Your apps**
2. Find or add **iOS app**:
   - Bundle ID: `com.bussinessarch`
3. Download **`GoogleService-Info.plist`**
4. Place it in your project root (same folder as app.json)

### Step 5: Restart Backend Server

If backend was running, restart it:
```bash
# Stop current server (Ctrl+C)
cd backend
npm start
```

Backend should be running on: http://localhost:5000

### Step 6: Test the App

```bash
npm start
```

Then on your phone:
1. Open Expo Go app
2. Scan QR code
3. Click **"Continue with Google"** button
4. Select your Google account
5. You should be logged in!

## 🔍 How It Works

```
┌─────────────────┐
│  React Native   │
│   (Your Phone)  │
└────────┬────────┘
         │ 1. User clicks "Continue with Google"
         ▼
┌─────────────────┐
│  Google OAuth   │
│   (Google)      │
└────────┬────────┘
         │ 2. Returns ID Token
         ▼
┌─────────────────┐
│  React Native   │
│   Send token    │
└────────┬────────┘
         │ 3. POST /api/auth/google
         ▼
┌─────────────────┐
│  Your Backend   │
│  (localhost)    │
└────────┬────────┘
         │ 4. Verify token with Firebase
         │ 5. Check/Create user in Firestore
         │ 6. Return JWT token
         ▼
┌─────────────────┐
│  React Native   │
│  Logged in! 🎉  │
└─────────────────┘
```

## 📋 Checklist

Before testing, make sure:

- [ ] Google Sign-In enabled in Firebase Console
- [ ] Web Client ID copied from Firebase
- [ ] Web Client ID pasted in `src/config/googleSignIn.js`
- [ ] `google-services.json` downloaded (Android)
- [ ] `GoogleService-Info.plist` downloaded (iOS)
- [ ] Files placed in project root
- [ ] Backend server is running (http://localhost:5000)
- [ ] Expo app is running

## 🐛 Troubleshooting

### Error: "Developer Error" (Android)
**Fix:** Make sure `google-services.json` is in the project root folder

### Error: "Sign in failed"
**Fix:**
1. Check Web Client ID is correct in `googleSignIn.js`
2. Make sure Google Sign-In is enabled in Firebase Console

### Error: "Network request failed"
**Fix:**
1. Make sure backend is running on http://localhost:5000
2. Check if phone and computer are on same WiFi

### Backend not starting
**Fix:**
```bash
cd backend
node server.js
```

Should see: "🚀 bussinessarch API Server"

## 🎯 API Endpoints

The backend now has:

**New:**
- `POST /api/auth/google` - Google Sign-In

**Existing:**
- `POST /api/auth/register` - Email/Password Register
- `POST /api/auth/login` - Email/Password Login
- `POST /api/auth/logout` - Logout
- `GET /api/auth/me` - Get current user

## 📱 Testing on Physical Device

1. Make sure phone and computer on same WiFi
2. Start backend: `cd backend && npm start`
3. Start Expo: `npm start`
4. Scan QR code with Expo Go
5. Click "Continue with Google"
6. Select Google account
7. Check console for login success!

## ✅ Success Indicators

When working correctly:
- ✅ Google sign-in popup appears
- ✅ You select your Google account
- ✅ Alert shows "Logged in with Google!"
- ✅ You see the home screen with services
- ✅ Backend console shows: "Google sign-in successful"

## 🔐 Security Note

**Important for Production:**
- Change JWT_SECRET in backend/.env to a strong random value
- Use HTTPS (not http) for backend API
- Enable Firestore security rules
- Add email verification
- Set up proper CORS in backend

## 📝 Next Steps

After Google Sign-In works:
1. Add AsyncStorage to persist login
2. Add email/password login integration
3. Add user profile management
4. Connect services to real backend
5. Implement order creation with backend

## 🆘 Need Help?

Check backend logs:
```bash
cd backend
npm start
# Watch for errors in console
```

Check app logs:
- Expo Go → Shake phone → Show developer menu → Remote debugging
- Or check terminal where `npm start` is running

---

**Files Modified:**
- ✅ `src/screens/LoginScreen.js` - Added Google button
- ✅ `src/config/googleSignIn.js` - Google config (needs Web Client ID)
- ✅ `backend/controllers/googleAuthController.js` - Backend logic
- ✅ `backend/routes/auth.js` - Added /google route
- ✅ `app.json` - Android/iOS config

**Next Manual Steps:**
1. Enable Google in Firebase Console
2. Get Web Client ID
3. Update googleSignIn.js
4. Download google-services.json
5. Download GoogleService-Info.plist
6. Test!

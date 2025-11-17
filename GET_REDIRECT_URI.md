# Get Your Expo Redirect URI

## Quick Method:

Run this command in your terminal:

```bash
npx expo start
```

Then press **'i'** or **'a'** to see the scheme, OR run:

```bash
node -e "console.log('Redirect URI:', 'https://auth.expo.io/@anonymous/' + require('./app.json').expo.slug)"
```

Your redirect URI should be:
```
https://auth.expo.io/@anonymous/bussinessarch
```

## But for Expo Go Development:

The easier way is to use **Expo's development client** or just skip Google Sign-In for now.

## Recommended: Simplify for Development

Instead of fighting with Google OAuth in development, let's:

### Option 1: Use Email/Password Only (Simple)
- Works immediately
- No Google OAuth setup needed
- Good for development

### Option 2: Build Development Build (Complex but works)
```bash
npx expo install expo-dev-client
eas build --profile development --platform android
```

### Option 3: Test on Real Backend (After Deploy)
- Deploy backend to Heroku/Railway
- Use production redirect URIs
- Works perfectly

## My Recommendation:

**For now, let's disable Google Sign-In** and use email/password login.

We can add Google Sign-In later when you:
1. Deploy the backend
2. Build a standalone app
3. Or use EAS Build

Would you like me to temporarily disable the Google button and just use email/password login for development?

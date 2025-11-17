import * as Google from 'expo-auth-session/providers/google';
import * as WebBrowser from 'expo-web-browser';

WebBrowser.maybeCompleteAuthSession();

// Web Client ID from Firebase Console
const WEB_CLIENT_ID = '1025367035673-ekocnvn34sb7bnlmpissvi3hdmtvoo65.apps.googleusercontent.com';

// iOS Client ID (get from Firebase Console if you have iOS app)
const IOS_CLIENT_ID = 'YOUR_IOS_CLIENT_ID.apps.googleusercontent.com';

// Android Client ID (get from Firebase Console if you have Android app)
const ANDROID_CLIENT_ID = 'YOUR_ANDROID_CLIENT_ID.apps.googleusercontent.com';

// Expo Client ID (generated automatically)
const EXPO_CLIENT_ID = '1025367035673-ekocnvn34sb7bnlmpissvi3hdmtvoo65.apps.googleusercontent.com';

export const useGoogleAuth = () => {
  const [request, response, promptAsync] = Google.useAuthRequest({
    expoClientId: EXPO_CLIENT_ID,
    iosClientId: IOS_CLIENT_ID,
    androidClientId: ANDROID_CLIENT_ID,
    webClientId: WEB_CLIENT_ID,
  });

  return { request, response, promptAsync };
};

export const configureGoogleSignIn = () => {
  // Configuration is handled by useGoogleAuth hook
  console.log('Google Sign-In configured for Expo');
};

export const signOutFromGoogle = async () => {
  try {
    // With Expo auth, sign out is handled on backend
    return { success: true };
  } catch (error) {
    console.error('Google Sign-Out Error:', error);
    return { success: false, error: error.message };
  }
};

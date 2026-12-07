import { getApp, getApps, initializeApp, type FirebaseApp } from "firebase/app";
import { initializeAppCheck, ReCaptchaV3Provider } from "firebase/app-check";
import { getFirestore, type Firestore } from "firebase/firestore";

/**
 * Browser-only Firebase client. Configure it with NEXT_PUBLIC_FIREBASE_* env
 * vars (see .env.example). Without them, `getDb()` returns null and callers
 * fall back to a local preview.
 */
const config = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
};
const appCheckKey = process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY;

export const isFirebaseConfigured = Boolean(config.apiKey && config.projectId);

let db: Firestore | null = null;

function initApp(): FirebaseApp {
  if (getApps().length) return getApp();
  const app = initializeApp(config);
  if (appCheckKey) {
    // reCAPTCHA doesn't trust localhost. In development, App Check uses a
    // debug token instead: the browser console prints one on first run;
    // register it in Firebase console → App Check → Manage debug tokens.
    if (process.env.NODE_ENV === "development") {
      (
        self as unknown as { FIREBASE_APPCHECK_DEBUG_TOKEN?: string | boolean }
      ).FIREBASE_APPCHECK_DEBUG_TOKEN =
        process.env.NEXT_PUBLIC_APPCHECK_DEBUG_TOKEN || true;
    }
    initializeAppCheck(app, {
      provider: new ReCaptchaV3Provider(appCheckKey),
      isTokenAutoRefreshEnabled: true,
    });
  }
  return app;
}

export function getDb(): Firestore | null {
  if (!isFirebaseConfigured || typeof window === "undefined") return null;
  db ??= getFirestore(initApp());
  return db;
}

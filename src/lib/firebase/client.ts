import { getApp, getApps, initializeApp } from "firebase/app";
import { getAuth, setPersistence, browserLocalPersistence, signInAnonymously, type User, type Auth } from "firebase/auth";
import { initializeFirestore, persistentLocalCache, persistentMultipleTabManager, type Firestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY || "AIzaSyBl1GcuNDTZbCRkSmMgLwcbS_PZL8vMGUY",
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN || "",
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID || "",
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET || "",
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID || "",
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID || "",
  measurementId: process.env.NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID || "",
};

export const hasFirebaseWebConfig = Boolean(firebaseConfig.apiKey && firebaseConfig.authDomain && firebaseConfig.projectId && firebaseConfig.appId);
if (!hasFirebaseWebConfig) console.warn("Kavon Firebase web configuration is incomplete. Add the NEXT_PUBLIC_FIREBASE_* values before using customer accounts.");
export const app = getApps().length ? getApp() : initializeApp(firebaseConfig);
let authInstance: Auth | undefined;
let firestoreInstance: Firestore | undefined;

export function getKavonAuth() {
  if (typeof window === "undefined") throw new Error("Firebase Auth is available in the browser only.");
  authInstance ||= getAuth(app);
  return authInstance;
}

export function getKavonDb() {
  if (typeof window === "undefined") throw new Error("Firestore is available in the browser only.");
  firestoreInstance ||= initializeFirestore(app, {
    localCache: persistentLocalCache({ tabManager: persistentMultipleTabManager() }),
  });
  return firestoreInstance;
}

// Compatibility aliases for inherited account components.
export const getProspecAuth = getKavonAuth;
export const getProspecDb = getKavonDb;

/** Persistent passwordless customer identity with multi-tab offline persistence. */
let customerAuthPromise: Promise<User> | null = null;
export function ensureCustomerAuth(): Promise<User> {
  const auth = getKavonAuth();
  if (auth.currentUser) return Promise.resolve(auth.currentUser);
  if (!customerAuthPromise) {
    customerAuthPromise = (async () => {
      await auth.authStateReady();
      if (auth.currentUser) return auth.currentUser;
      await setPersistence(auth, browserLocalPersistence);
      if (auth.currentUser) return auth.currentUser;
      const result = await signInAnonymously(auth);
      return result.user;
    })().catch(error => {
      customerAuthPromise = null;
      throw error;
    });
  }
  return customerAuthPromise;
}

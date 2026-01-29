import { initializeApp, getApps } from "firebase/app";
import { getAuth } from "firebase/auth";

export function firebaseClientEnabled() {
  // NOTE: In Next.js client bundles, env vars must be referenced statically
  // (process.env.NEXT_PUBLIC_*) so they can be inlined at build time.
  return Boolean(process.env.NEXT_PUBLIC_FIREBASE_API_KEY && process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN);
}

export function getFirebaseAuth() {
  const apiKey = process.env.NEXT_PUBLIC_FIREBASE_API_KEY;
  const authDomain = process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN;
  const projectId = process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID;
  const appId = process.env.NEXT_PUBLIC_FIREBASE_APP_ID;

  if (!apiKey) throw new Error("Missing NEXT_PUBLIC_FIREBASE_API_KEY in environment.");
  if (!authDomain) throw new Error("Missing NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN in environment.");
  if (!projectId) throw new Error("Missing NEXT_PUBLIC_FIREBASE_PROJECT_ID in environment.");
  if (!appId) throw new Error("Missing NEXT_PUBLIC_FIREBASE_APP_ID in environment.");

  if (!getApps().length) {
    initializeApp({
      apiKey,
      authDomain,
      projectId,
      appId
    });
  }

  return getAuth();
}

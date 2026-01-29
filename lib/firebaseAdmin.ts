import admin from "firebase-admin";

function requiredEnv(name: string) {
  const v = process.env[name];
  if (!v) throw new Error(`Missing ${name} in environment.`);
  return v;
}

function getPrivateKey() {
  const raw = requiredEnv("FIREBASE_ADMIN_PRIVATE_KEY");
  return raw.includes("\\n") ? raw.replace(/\\n/g, "\n") : raw;
}

export function firebaseAdminEnabled() {
  return Boolean(
    process.env.FIREBASE_ADMIN_PROJECT_ID &&
      process.env.FIREBASE_ADMIN_CLIENT_EMAIL &&
      process.env.FIREBASE_ADMIN_PRIVATE_KEY
  );
}

export function getAdminAuth() {
  if (!firebaseAdminEnabled()) {
    throw new Error("Firebase Admin is not configured. Set FIREBASE_ADMIN_* env vars.");
  }

  if (!admin.apps.length) {
    admin.initializeApp({
      credential: admin.credential.cert({
        projectId: requiredEnv("FIREBASE_ADMIN_PROJECT_ID"),
        clientEmail: requiredEnv("FIREBASE_ADMIN_CLIENT_EMAIL"),
        privateKey: getPrivateKey()
      })
    });
  }

  return admin.auth();
}


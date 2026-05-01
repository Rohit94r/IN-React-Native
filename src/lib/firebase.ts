import admin from "firebase-admin";
import { env } from "../config/env";

let initialized = false;

export function getFirebaseAdmin() {
  if (!initialized && admin.apps.length === 0) {
    if (env.FIREBASE_PROJECT_ID && env.FIREBASE_CLIENT_EMAIL && env.FIREBASE_PRIVATE_KEY) {
      admin.initializeApp({
        credential: admin.credential.cert({
          projectId: env.FIREBASE_PROJECT_ID,
          clientEmail: env.FIREBASE_CLIENT_EMAIL,
          privateKey: env.FIREBASE_PRIVATE_KEY.replace(/\\n/g, "\n")
        })
      });
    } else {
      admin.initializeApp();
    }
    initialized = true;
  }
  return admin;
}

export async function verifyFirebaseToken(idToken: string) {
  return getFirebaseAdmin().auth().verifyIdToken(idToken);
}

export async function sendFcm(tokens: string[], payload: admin.messaging.MessagingPayload) {
  if (!tokens.length) return { successCount: 0, failureCount: 0 };
  return getFirebaseAdmin().messaging().sendEachForMulticast({
    tokens,
    notification: payload.notification,
    data: payload.data
  });
}

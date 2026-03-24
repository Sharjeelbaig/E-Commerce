import * as admin from 'firebase-admin';

// Check if already initialized to prevent errors in hot-reloading
if (!admin.apps.length) {
  admin.initializeApp({
    projectId: process.env.FIREBASE_PROJECT_ID,
  });
}

export const firebaseAdmin = admin;

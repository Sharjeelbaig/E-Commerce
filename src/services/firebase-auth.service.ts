import { 
  signInWithPopup, 
  GoogleAuthProvider, 
  createUserWithEmailAndPassword, 
  signInWithEmailAndPassword, 
  signOut 
} from 'firebase/auth';
import { auth } from '../config/firebase';

const googleProvider = new GoogleAuthProvider();

export const firebaseAuthService = {
  async signInWithGoogle() {
    if (!auth) throw new Error("Firebase Auth is not initialized. Check API keys.");
    const result = await signInWithPopup(auth, googleProvider);
    const idToken = await result.user.getIdToken(true);
    return {
      idToken,
      user: result.user
    };
  },
  
  async signUpWithEmail(email: string, password: string) {
    if (!auth) throw new Error("Firebase Auth is not initialized. Check API keys.");
    const result = await createUserWithEmailAndPassword(auth, email, password);
    const idToken = await result.user.getIdToken(true);
    return {
      idToken,
      user: result.user
    };
  },
  
  async signInWithEmail(email: string, password: string) {
    if (!auth) throw new Error("Firebase Auth is not initialized. Check API keys.");
    const result = await signInWithEmailAndPassword(auth, email, password);
    const idToken = await result.user.getIdToken(true);
    return {
      idToken,
      user: result.user
    };
  },

  async logout() {
    if (!auth) return;
    await signOut(auth);
  }
};

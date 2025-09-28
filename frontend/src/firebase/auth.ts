import { auth } from "./firebase";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  sendPasswordResetEmail,
  sendEmailVerification,
  updatePassword,
  signInWithPopup,
  GoogleAuthProvider,
  UserCredential,
  User,
} from "firebase/auth";

// Create a new user with email and password
export const doCreateUserWithEmailAndPassword = async (
  email: string,
  password: string
): Promise<UserCredential> => {
  return createUserWithEmailAndPassword(auth, email, password);
};

// Sign in user with email and password
export const doSignInWithEmailAndPassword = (
  email: string,
  password: string
): Promise<UserCredential> => {
  return signInWithEmailAndPassword(auth, email, password);
};

// Sign in with Google provider
export const doSignInWithGoogle = async (): Promise<User> => {
  const provider = new GoogleAuthProvider();
  const result = await signInWithPopup(auth, provider);
  const user = result.user;

  // TODO: Add user to Firestore if needed
  return user;
};

// Sign out
export const doSignOut = (): Promise<void> => {
  return auth.signOut();
};

// Reset password
export const doPasswordReset = (email: string): Promise<void> => {
  return sendPasswordResetEmail(auth, email);
};

// Change current user's password
export const doPasswordChange = (password: string): Promise<void> => {
  if (!auth.currentUser) {
    return Promise.reject(new Error("No authenticated user"));
  }
  return updatePassword(auth.currentUser, password);
};

// Send email verification
export const doSendEmailVerification = (): Promise<void> => {
  if (!auth.currentUser) {
    return Promise.reject(new Error("No authenticated user"));
  }
  return sendEmailVerification(auth.currentUser, {
    url: `${window.location.origin}/home`,
  });
};

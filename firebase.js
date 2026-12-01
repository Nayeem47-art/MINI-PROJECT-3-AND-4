
import { initializeApp } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-app.js";

import {
  getAuth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/13.4.0/firebase-auth.js";

// Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAFGEyhEMEZKnmYcojJLyLUzd-JDF1tYGc",
  authDomain: "space-new-explore.firebaseapp.com",
  projectId: "space-new-explore",
  storageBucket: "space-new-explore.firebasestorage.app",
  messagingSenderId: "251303789483",
  appId: "1:251303789483:web:6577cf828cce80130ec8ee"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Authentication
const auth = getAuth(app);

// Register user
function registerUser(email, password) {
  return createUserWithEmailAndPassword(auth, email, password);
}

// Login user
function loginUser(email, password) {
  return signInWithEmailAndPassword(auth, email, password);
}

// Logout user
function logoutUser() {
  return signOut(auth);
}

// Check authentication status
function checkAuthState(callback) {
  return onAuthStateChanged(auth, callback);
}

// Export functions
export {
  auth,
  registerUser,
  loginUser,
  logoutUser,
  checkAuthState
};

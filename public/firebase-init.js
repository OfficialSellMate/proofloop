// ProofLoop Firebase setup
// Public web-app configuration. Access control is enforced by Firebase rules,
// not by hiding this configuration.
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.5/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.12.5/firebase-auth.js";

const firebaseConfig = {
  apiKey: "AIzaSyAB3vxsgGbenrfgobbUxqO0tWBzwRmpCzI",
  authDomain: "proofloop1.firebaseapp.com",
  projectId: "proofloop1",
  storageBucket: "proofloop1.firebasestorage.app",
  messagingSenderId: "645768734563",
  appId: "1:645768734563:web:586699986a60764ab15556"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);

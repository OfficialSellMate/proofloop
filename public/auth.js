// Shared ProofLoop authentication for the login and registration pages.
import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  updateProfile
} from "https://www.gstatic.com/firebasejs/10.12.5/firebase-auth.js";
import { auth } from "./firebase-init.js";

const form = document.querySelector("[data-auth-form]");
const message = document.querySelector("#auth-message");
const submitButton = form?.querySelector('button[type="submit"]');

function showMessage(text) {
  if (!message) return;
  message.textContent = text;
  message.hidden = !text;
}

function friendlyError(error) {
  const messages = {
    "auth/email-already-in-use": "An account already exists with this email. Try logging in.",
    "auth/invalid-email": "Enter a valid email address.",
    "auth/weak-password": "Choose a stronger password with at least 8 characters.",
    "auth/user-not-found": "No account was found with that email.",
    "auth/wrong-password": "The password is incorrect. Try again.",
    "auth/invalid-credential": "Email or password is incorrect. Check your details and try again.",
    "auth/too-many-requests": "Too many attempts. Wait a little and try again.",
    "auth/network-request-failed": "Network error. Check your internet connection and try again."
  };
  return messages[error.code] || "Something went wrong. Please try again.";
}

onAuthStateChanged(auth, (user) => {
  if (user) window.location.replace("dashboard.html");
});

if (form) {
  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    showMessage("");

    if (!form.reportValidity()) return;

    const email = form.elements.email.value.trim();
    const password = form.elements.password.value;

    if (submitButton) {
      submitButton.disabled = true;
      submitButton.textContent = "Please wait…";
    }

    try {
      if (form.dataset.authForm === "register") {
        const name = form.elements.name.value.trim();
        const credential = await createUserWithEmailAndPassword(auth, email, password);
        await updateProfile(credential.user, { displayName: name });
      } else {
        await signInWithEmailAndPassword(auth, email, password);
      }
      window.location.replace("dashboard.html");
    } catch (error) {
      showMessage(friendlyError(error));
      if (submitButton) {
        submitButton.disabled = false;
        submitButton.textContent = form.dataset.authForm === "register"
          ? "Create account"
          : "Log in";
      }
    }
  });
}

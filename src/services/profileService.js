import { auth, db } from "../firebase";
import {
  doc,
  getDoc,
  setDoc,
  serverTimestamp,
} from "firebase/firestore";

const API_KEY = import.meta.env.VITE_FIREBASE_API_KEY;

const FIREBASE_AUTH_URL =
  "https://identitytoolkit.googleapis.com/v1";

// Get Firebase ID token
const getIdToken = async () => {
  const currentUser = auth.currentUser;

  if (!currentUser) {
    throw new Error("User is not authenticated.");
  }

  return await currentUser.getIdToken();
};

// GET account information from Firebase Authentication
export const getUserProfile = async () => {
  const idToken = await getIdToken();

  const response = await fetch(
    `${FIREBASE_AUTH_URL}/accounts:lookup?key=${API_KEY}`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ idToken }),
    }
  );

  const data = await response.json();

  if (!response.ok) {
    throw new Error(
      data.error?.message || "Unable to retrieve account information."
    );
  }

  if (!data.users || data.users.length === 0) {
    throw new Error("User information not found.");
  }

  return data.users[0];
};

// GET additional profile information from Firestore
export const getAdditionalProfile = async (uid) => {
  const profileRef = doc(db, "users", uid);

  const profileSnap = await getDoc(profileRef);

  if (profileSnap.exists()) {
    return profileSnap.data();
  }

  return {};
};

// UPDATE Firebase Authentication profile
export const updateAuthProfile = async (fullName, photoUrl) => {
  const idToken = await getIdToken();

  const response = await fetch(
    `${FIREBASE_AUTH_URL}/accounts:update?key=${API_KEY}`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        idToken,
        displayName: fullName,
        photoUrl,
        returnSecureToken: true,
      }),
    }
  );

  const data = await response.json();

  if (!response.ok) {
    throw new Error(
      data.error?.message || "Unable to update authentication profile."
    );
  }

  await auth.currentUser.reload();

  return data;
};

// UPDATE additional profile information in Firestore
export const updateAdditionalProfile = async (
  uid,
  email,
  profileData
) => {
  const profileRef = doc(db, "users", uid);

    const profileComplete = Boolean(
    profileData.fullName?.trim() &&
    profileData.phone?.trim() &&
    profileData.address?.trim()
  );

  await setDoc(
    profileRef,
    {
      fullName: profileData.fullName,
      phone: profileData.phone,
      address: profileData.address,
      email,
      profileComplete, // Mandatory-field completion status
      updatedAt: serverTimestamp(),
    },
    { merge: true }
  );
};


// SEND EMAIL VERIFICATION LINK
export const sendEmailVerificationLink = async () => {
  const idToken = await getIdToken();

  const response = await fetch(
    `${FIREBASE_AUTH_URL}/accounts:sendOobCode?key=${API_KEY}`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        requestType: "VERIFY_EMAIL",
        idToken,
      }),
    }
  );

  const data = await response.json();

  if (!response.ok) {
    const errorCode = data.error?.message || "";

    switch (errorCode) {
      case "INVALID_ID_TOKEN":
        throw new Error(
          "Your login session has expired. Please log in again."
        );

      case "USER_NOT_FOUND":
        throw new Error(
          "User account not found. Please log in again."
        );

      case "EMAIL_NOT_FOUND":
        throw new Error(
          "No email address is associated with this account."
        );

      case "OPERATION_NOT_ALLOWED":
        throw new Error(
          "Email verification is not enabled for this Firebase project."
        );

      default:
        throw new Error(
          "Unable to send verification email. Please try again."
        );
    }
  }

  return data.email;
};


export const sendPasswordResetEmail = async (email) => {
  const response = await fetch(
    `${FIREBASE_AUTH_URL}/accounts:sendOobCode?key=${API_KEY}`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        requestType: "PASSWORD_RESET",
        email: email.trim(),
      }),
    }
  );

  const data = await response.json();

  if (!response.ok) {
    const errorCode = data.error?.message || "";

    switch (errorCode) {
      case "EMAIL_NOT_FOUND":
        throw new Error("No account found with this email address.");

      case "INVALID_EMAIL":
        throw new Error("Please enter a valid email address.");

      case "OPERATION_NOT_ALLOWED":
        throw new Error("Password reset is not enabled for this Firebase project.");

      case "TOO_MANY_ATTEMPTS_TRY_LATER":
        throw new Error("Too many attempts. Please try again later.");

      default:
        throw new Error("Unable to send password reset email. Please try again.");
    }
  }

  return data.email;
};

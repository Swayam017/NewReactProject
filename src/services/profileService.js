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

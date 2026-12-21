
import { useState } from "react";
import { useNavigate } from "react-router-dom";

import { doc, setDoc, serverTimestamp } from "firebase/firestore";

import { auth, db } from "../firebase";
import { useAuth } from "../context/AuthContext";

function CompleteProfile() {
  const navigate = useNavigate();
  const { user } = useAuth();

  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleUpdate = async (e) => {
    e.preventDefault();
    setError("");

    if (
      !fullName.trim() ||
      !phone.trim() ||
      !address.trim()
    ) {
      setError("Please fill in all fields.");
      return;
    }

    if (!/^\+?[0-9\s-]{10,15}$/.test(phone.trim())) {
      setError("Please enter a valid phone number.");
      return;
    }

    try {
      setLoading(true);

      // Get the logged-in user's ID token
      const idToken = await auth.currentUser.getIdToken();

      // Call Firebase Authentication REST API
      const response = await fetch(
        `https://identitytoolkit.googleapis.com/v1/accounts:update?key=${import.meta.env.VITE_FIREBASE_API_KEY}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            idToken,
            displayName: fullName.trim(),
            returnSecureToken: true,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.error?.message || "Failed to update profile."
        );
      }

      // Save additional profile details in Firestore
      await setDoc(
        doc(db, "users", user.uid),
        {
          fullName: fullName.trim(),
          phone: phone.trim(),
          address: address.trim(),
          email: user.email,
          profileComplete: true,
          updatedAt: serverTimestamp(),
        },
        { merge: true }
      );

      // Refresh current Firebase user
      await auth.currentUser.reload();

      alert("Profile updated successfully!");

      navigate("/welcome");

    } catch (err) {
      console.error("Update profile error:", err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-5">

      <div className="bg-white rounded-2xl shadow-lg p-8 w-full max-w-xl">

        <h1 className="text-3xl font-bold text-gray-800">
          Complete Your Profile
        </h1>

        <p className="text-gray-500 mt-2 mb-6">
          Please enter your details below.
        </p>

        {error && (
          <div className="bg-red-100 text-red-600 p-3 rounded-lg mb-5">
            {error}
          </div>
        )}

        <form onSubmit={handleUpdate} className="space-y-5">

          <div>
            <label className="block font-medium mb-2">
              Full Name
            </label>

            <input
              type="text"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="Enter your full name"
              required
              className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block font-medium mb-2">
              Phone Number
            </label>

            <input
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="Enter your phone number"
              required
              className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block font-medium mb-2">
              Address
            </label>

            <textarea
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              placeholder="Enter your address"
              rows={4}
              required
              className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 text-white font-semibold p-3 rounded-lg hover:bg-blue-700 disabled:opacity-50"
          >
            {loading ? "Updating..." : "Update"}
          </button>

        </form>

      </div>
    </div>
  );
}

export default CompleteProfile;


import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { signOut } from "firebase/auth";
import { doc, getDoc } from "firebase/firestore";

import { useAuth } from "../context/AuthContext";
import { auth, db } from "../firebase";

function Welcome() {
  const navigate = useNavigate();
  const { user } = useAuth();

  const [profileComplete, setProfileComplete] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const checkProfile = async () => {
      try {
        const profileRef = doc(db, "users", user.uid);
        const profileSnap = await getDoc(profileRef);

        if (profileSnap.exists()) {
          setProfileComplete(
            profileSnap.data().profileComplete === true
          );
        } else {
          setProfileComplete(false);
        }
      } catch (err) {
        console.error(err);
        setError("Unable to load your profile. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    checkProfile();
  }, [user]);

  const handleLogout = async () => {
    await signOut(auth);
    navigate("/login");
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        Loading profile...
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-5">
      <div className="bg-white rounded-2xl shadow-lg p-8 w-full max-w-lg text-center">

        <div className="text-5xl text-green-500 mb-4">
          ✓
        </div>

        <h1 className="text-3xl font-bold">
          Welcome!
        </h1>

        <p className="text-gray-600 mt-3">
          You have successfully logged in.
          We're glad to have you here!
        </p>

        <p className="mt-4 font-medium">
          {user.email}
        </p>

        {error && (
          <p className="text-red-600 mt-4">{error}</p>
        )}

        {!error && !profileComplete && (
          <div className="mt-6 bg-yellow-50 border border-yellow-300 rounded-xl p-5">

            <h2 className="text-xl font-semibold text-yellow-800">
              Your profile is incomplete!
            </h2>

            <p className="text-gray-600 mt-2">
              Please complete your profile to provide
              all the required information.
            </p>

            <button
              onClick={() => navigate("/complete-profile")}
              className="mt-5 bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700"
            >
              Complete Profile
            </button>

          </div>
        )}

        {!error && profileComplete && (
          <div className="mt-6 bg-green-50 text-green-700 p-4 rounded-lg">
            Your profile is complete!
          </div>
        )}

        <button
          onClick={handleLogout}
          className="mt-6 bg-gray-800 text-white px-6 py-3 rounded-lg hover:bg-gray-900"
        >
          Logout
        </button>

      </div>
    </div>
  );
}

export default Welcome;

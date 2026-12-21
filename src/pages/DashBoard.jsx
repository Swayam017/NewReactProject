
import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import { db } from "../firebase";
import { doc, getDoc } from "firebase/firestore";
import { useNavigate } from "react-router-dom";

const Dashboard = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  const [profileComplete, setProfileComplete] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const checkProfile = async () => {
      try {
        const profileRef = doc(db, "users", user.uid);
        const profileSnap = await getDoc(profileRef);

        if (profileSnap.exists()) {
          setProfileComplete(
            profileSnap.data().profileComplete === true
          );
        }
      } catch (error) {
        console.error("Error checking profile:", error);
      } finally {
        setLoading(false);
      }
    };

    checkProfile();
  }, [user]);

  if (loading) {
    return <p className="text-center mt-20">Loading profile...</p>;
  }

  return (
    <div className="min-h-screen p-8">
      <div className="max-w-3xl mx-auto bg-white shadow rounded-xl p-8">

        <h1 className="text-2xl font-bold mb-4">
          Welcome, {user.displayName || user.email}
        </h1>

        {!profileComplete && (
          <div className="bg-yellow-50 border border-yellow-300
                          rounded-lg p-6 mt-6">

            <h2 className="text-xl font-semibold text-yellow-800">
              Your profile is incomplete!
            </h2>

            <p className="text-gray-600 mt-2">
              Please complete your profile to provide all
              the required information.
            </p>

            <button
              onClick={() => navigate("/complete-profile")}
              className="mt-5 bg-blue-600 text-white px-6 py-3
                         rounded-lg hover:bg-blue-700"
            >
              Complete Profile
            </button>
          </div>
        )}

        {profileComplete && (
          <p className="text-green-600 mt-6">
            Your profile is complete.
          </p>
        )}

      </div>
    </div>
  );
};

export default Dashboard;

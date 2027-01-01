
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import { useAuth } from "../context/AuthContext";

import {
  getUserProfile,
  getAdditionalProfile,
  updateAuthProfile,
  updateAdditionalProfile,
} from "../services/profileService";

function CompleteProfile() {
  const navigate = useNavigate();
  const { user } = useAuth();

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    address: "",
    photoUrl: "",
  });

  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // Fetch previously saved profile information
  useEffect(() => {
    if (!user) return;

    const fetchProfile = async () => {
      try {
        setLoading(true);
        setError("");

        const [authProfile, additionalProfile] =
          await Promise.all([
            getUserProfile(),
            getAdditionalProfile(user.uid),
          ]);

        setFormData({
          fullName:
            additionalProfile.fullName ||
            authProfile.displayName ||
            "",

          email: authProfile.email || user.email || "",

          phone: additionalProfile.phone || "",

          address: additionalProfile.address || "",

          photoUrl: authProfile.photoUrl || "",
        });

      } catch (err) {
        console.error("Profile fetch error:", err);
        setError(
          err.message || "Unable to load your profile."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, [user]);

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Calculate profile completion percentage
  const completedFields = [
    formData.fullName,
    formData.email,
    formData.phone,
    formData.address,
    formData.photoUrl,
  ].filter((value) => value.trim() !== "").length;

  const progress = Math.round(
    (completedFields / 5) * 100
  );

  // Update profile
  const handleUpdate = async (e) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    if (
      !formData.fullName.trim() ||
      !formData.phone.trim() ||
      !formData.address.trim()
    ) {
      setError("Please fill in all required fields.");
      return;
    }

    if (!/^\+?[0-9\s-]{10,15}$/.test(formData.phone.trim())) {
      setError("Please enter a valid phone number.");
      return;
    }

    if (!user) {
      setError("Please login again.");
      return;
    }

    try {
      setUpdating(true);

      // Update Firebase Authentication
      await updateAuthProfile(
        formData.fullName.trim(),
        formData.photoUrl.trim()
      );

      // Update Firestore
      await updateAdditionalProfile(
        user.uid,
        formData.email,
        {
          fullName: formData.fullName.trim(),
          phone: formData.phone.trim(),
          address: formData.address.trim(),
        }
      );

      setSuccess("Your profile has been updated successfully!");

      setTimeout(() => {
        navigate("/welcome");
      }, 1200);

    } catch (err) {
      console.error("Update profile error:", err);
      setError(
        err.message || "Unable to update your profile."
      );
    } finally {
      setUpdating(false);
    }
  };

  // Loading screen
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="text-center">
          <div className="w-10 h-10 border-4 border-blue-100 border-t-blue-600 rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-slate-500 font-medium">
            Loading your profile...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50">

      {/* HEADER */}
      <header className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">

          <h2 className="text-sm sm:text-base italic font-medium text-slate-700">
            Winners never quit, Quitters never win.
          </h2>

          {/* Profile progress */}
          <div className="bg-blue-50 border border-blue-100 rounded-xl px-4 py-3 w-full sm:w-auto">

            <div className="flex items-center justify-between gap-5 mb-2">
              <span className="text-xs font-medium text-slate-700">
                Profile Score
              </span>

              <span
                className={`text-xs font-bold ${
                  progress === 100
                    ? "text-green-700"
                    : "text-blue-700"
                }`}
              >
                {progress}%
              </span>
            </div>

            <div className="w-full sm:w-48 h-1.5 bg-white rounded-full overflow-hidden">
              <div
                className={`h-full rounded-full transition-all duration-500 ${
                  progress === 100
                    ? "bg-green-500"
                    : "bg-blue-600"
                }`}
                style={{ width: `${progress}%` }}
              />
            </div>

            <p className="text-xs text-slate-500 mt-2">
              {progress === 100
                ? "Your profile is fully completed!"
                : "A complete profile helps us know you better."}
            </p>

          </div>
        </div>
      </header>

      {/* MAIN CONTENT */}
      <main className="max-w-7xl mx-auto px-5 sm:px-8 py-10">

        {/* Page heading */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">

          <div>
            <p className="text-sm font-semibold text-blue-600 uppercase tracking-wider mb-2">
              Account Settings
            </p>

            <h1 className="text-3xl font-bold text-slate-800">
              Complete Your Profile
            </h1>

            <p className="text-slate-500 mt-2">
              Keep your personal information up to date.
            </p>
          </div>

          <button
            type="button"
            onClick={() => navigate("/welcome")}
            className="px-5 py-2 border border-blue-200 text-blue-600 rounded-lg hover:bg-blue-50 transition font-medium text-sm"
          >
            Cancel
          </button>

        </div>

        {/* FORM CARD */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm shadow-slate-200/50 overflow-hidden">

          <div className="px-6 sm:px-8 py-5 border-b border-slate-200">

            <h2 className="text-lg font-semibold text-slate-800">
              Contact Details
            </h2>

            <p className="text-sm text-slate-500 mt-1">
              Enter your details below to complete your profile.
            </p>

          </div>

          <form
            onSubmit={handleUpdate}
            className="p-6 sm:p-8"
          >

            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-7">

              {/* FULL NAME */}
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  <span className="mr-2">👤</span>
                  Full Name
                  <span className="text-red-500 ml-1">*</span>
                </label>

                <input
                  type="text"
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleChange}
                  placeholder="Enter your full name"
                  required
                  className="w-full px-4 py-3 border border-slate-300 rounded-lg text-slate-700 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                />
              </div>

              {/* PROFILE PHOTO URL */}
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  <span className="mr-2">🌐</span>
                  Profile Photo URL
                </label>

                <input
                  type="url"
                  name="photoUrl"
                  value={formData.photoUrl}
                  onChange={handleChange}
                  placeholder="Enter your profile photo URL"
                  className="w-full px-4 py-3 border border-slate-300 rounded-lg text-slate-700 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                />
              </div>

              {/* EMAIL */}
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  <span className="mr-2">✉️</span>
                  Email Address
                </label>

                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  readOnly
                  className="w-full px-4 py-3 border border-slate-200 rounded-lg bg-slate-50 text-slate-500 cursor-not-allowed"
                />

                <p className="text-xs text-slate-400 mt-1">
                  Email is managed by Firebase Authentication.
                </p>
              </div>

              {/* PHONE */}
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  <span className="mr-2">📞</span>
                  Phone Number
                  <span className="text-red-500 ml-1">*</span>
                </label>

                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="Enter your phone number"
                  required
                  className="w-full px-4 py-3 border border-slate-300 rounded-lg text-slate-700 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                />
              </div>

              {/* ADDRESS */}
              <div className="md:col-span-2">
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  <span className="mr-2">📍</span>
                  Address
                  <span className="text-red-500 ml-1">*</span>
                </label>

                <textarea
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  placeholder="Enter your complete address"
                  rows={3}
                  required
                  className="w-full px-4 py-3 border border-slate-300 rounded-lg text-slate-700 outline-none transition resize-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                />
              </div>

            </div>

            {/* ERROR MESSAGE */}
            {error && (
              <div className="mt-6 bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-lg text-sm">
                {error}
              </div>
            )}

            {/* SUCCESS MESSAGE */}
            {success && (
              <div className="mt-6 bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-lg text-sm">
                {success}
              </div>
            )}

            {/* BUTTONS */}
            <div className="mt-8 pt-6 border-t border-slate-200 flex flex-col-reverse sm:flex-row justify-between gap-3">

              <p className="text-xs text-slate-400 self-center">
                * Required fields
              </p>

              <button
                type="submit"
                disabled={updating}
                className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-8 py-3 rounded-lg transition disabled:opacity-50 disabled:cursor-not-allowed shadow-sm shadow-blue-200"
              >
                {updating ? "Updating..." : "Update Profile"}
              </button>

            </div>

          </form>
        </div>

      </main>

      {/* FOOTER */}
      <footer className="text-center text-xs text-slate-400 py-6">
        © 2026 MyWebLink. All rights reserved.
      </footer>

    </div>
  );
}

export default CompleteProfile;

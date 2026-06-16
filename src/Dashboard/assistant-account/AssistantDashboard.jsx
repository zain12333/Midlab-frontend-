import React, { useContext, useState } from "react";
import { authContext } from "../../context/AuthContext.jsx";
import useFetchData from "../../hooks/useFetchData.jsx";
import { BASE_URL } from "../../config.js";
import Loading from "../../components/Loader/Loading.jsx";
import Error from "../../components/Error/Error.jsx";
import Profile from "../user-account/Profile.jsx";
import { FaFlask, FaUserMd, FaClipboardList, FaHeartbeat } from "react-icons/fa";
import { Link } from "react-router-dom";

const quickLinks = [
  { icon: <FaHeartbeat size={28} />, label: "Symptom Checker", path: "/symptomchk", color: "bg-rose-50 text-rose-500" },
  { icon: <FaFlask size={28} />, label: "Disease Tests", path: "/services", color: "bg-blue-50 text-blue-500" },
  { icon: <FaUserMd size={28} />, label: "Find a Doctor", path: "/doctors", color: "bg-green-50 text-green-500" },
  { icon: <FaClipboardList size={28} />, label: "View Bookings", path: "/doctors", color: "bg-purple-50 text-purple-500" },
];

const AssistantDashboard = () => {
  const { dispatch } = useContext(authContext);
  const [tab, setTab] = useState("overview");

  const {
    data: userData,
    loading,
    error,
    setData: setUserData,
  } = useFetchData(`${BASE_URL}/users/profile/me`);

  const handleLogout = () => dispatch({ type: "LOGOUT" });

  return (
    <section className="min-h-screen bg-gray-50">
      <div className="max-w-[1170px] px-5 mx-auto py-10">
        {loading && !error && <Loading />}
        {error && !loading && <Error errMessage={error} />}

        {!loading && !error && (
          <div className="grid md:grid-cols-4 gap-8">
            {/* ── Sidebar ── */}
            <div className="md:col-span-1">
              <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 flex flex-col items-center text-center">
                {/* Avatar */}
                <div className="w-24 h-24 rounded-full border-4 border-primaryColor overflow-hidden mb-4">
                  {userData?.photo ? (
                    <img src={userData.photo} alt={userData.name} className="w-full h-full object-cover" />
                  ) : (
                    <div className="w-full h-full bg-primaryColor flex items-center justify-center text-white text-3xl font-bold">
                      {userData?.name?.charAt(0)?.toUpperCase() || "A"}
                    </div>
                  )}
                </div>

                <h3 className="text-lg font-bold text-headingColor">{userData?.name}</h3>
                <p className="text-sm text-textColor mt-1">{userData?.email}</p>

                {/* Role badge */}
                <span className="mt-3 inline-block bg-blue-100 text-blue-700 text-xs font-semibold px-3 py-1 rounded-full uppercase tracking-wide">
                  Lab Assistant
                </span>

                {/* Nav tabs */}
                <div className="w-full mt-6 space-y-2">
                  {[
                    { key: "overview", label: "Overview" },
                    { key: "settings", label: "Profile Settings" },
                  ].map(({ key, label }) => (
                    <button
                      key={key}
                      onClick={() => setTab(key)}
                      className={`w-full py-2 px-4 rounded-lg text-sm font-medium transition-colors ${
                        tab === key
                          ? "bg-primaryColor text-white"
                          : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                      }`}
                    >
                      {label}
                    </button>
                  ))}
                </div>

                {/* Logout */}
                <div className="w-full mt-6 space-y-2">
                  <button
                    onClick={handleLogout}
                    className="w-full bg-gray-800 text-white py-2 rounded-lg text-sm font-medium hover:bg-gray-900 transition"
                  >
                    Logout
                  </button>
                </div>
              </div>
            </div>

            {/* ── Main content ── */}
            <div className="md:col-span-3">
              {tab === "overview" && (
                <div className="space-y-6">
                  {/* Welcome banner */}
                  <div className="bg-gradient-to-r from-primaryColor to-blue-600 rounded-2xl p-6 text-white">
                    <h2 className="text-2xl font-bold">Welcome back, {userData?.name?.split(" ")[0]}! 👋</h2>
                    <p className="mt-1 text-blue-100 text-sm">
                      You're logged in as a Lab Assistant. Use the tools below to assist patients.
                    </p>
                  </div>

                  {/* Info card */}
                  <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
                    <h3 className="text-lg font-bold text-headingColor mb-4">Your Information</h3>
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <p className="text-textColor font-medium">Full Name</p>
                        <p className="text-headingColor font-semibold mt-1">{userData?.name || "—"}</p>
                      </div>
                      <div>
                        <p className="text-textColor font-medium">Email</p>
                        <p className="text-headingColor font-semibold mt-1">{userData?.email || "—"}</p>
                      </div>
                      <div>
                        <p className="text-textColor font-medium">Gender</p>
                        <p className="text-headingColor font-semibold mt-1 capitalize">{userData?.gender || "—"}</p>
                      </div>
                      <div>
                        <p className="text-textColor font-medium">Role</p>
                        <p className="text-headingColor font-semibold mt-1">Lab Assistant</p>
                      </div>
                    </div>
                  </div>

                  {/* Quick access */}
                  <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
                    <h3 className="text-lg font-bold text-headingColor mb-4">Quick Access</h3>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      {quickLinks.map(({ icon, label, path, color }) => (
                        <Link
                          key={label}
                          to={path}
                          className={`flex flex-col items-center justify-center rounded-xl p-5 gap-3 hover:shadow-md transition-shadow ${color}`}
                        >
                          {icon}
                          <span className="text-xs font-semibold text-center">{label}</span>
                        </Link>
                      ))}
                    </div>
                  </div>

                  {/* Role guide */}
                  <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
                    <h3 className="text-lg font-bold text-headingColor mb-3">Lab Assistant Role Guide</h3>
                    <ul className="space-y-3 text-sm text-textColor">
                      <li className="flex gap-3 items-start">
                        <span className="mt-0.5 w-5 h-5 rounded-full bg-green-100 text-green-600 flex items-center justify-center flex-shrink-0">✓</span>
                        <span>Run AI-powered disease prediction tests (Diabetes, Heart, Kidney, Liver, Breast Cancer, Malaria, Pneumonia) and record results.</span>
                      </li>
                      <li className="flex gap-3 items-start">
                        <span className="mt-0.5 w-5 h-5 rounded-full bg-green-100 text-green-600 flex items-center justify-center flex-shrink-0">✓</span>
                        <span>Use the Symptom Checker to assist patients who describe their symptoms and need a preliminary assessment.</span>
                      </li>
                      <li className="flex gap-3 items-start">
                        <span className="mt-0.5 w-5 h-5 rounded-full bg-green-100 text-green-600 flex items-center justify-center flex-shrink-0">✓</span>
                        <span>Help patients book appointments with the appropriate specialist doctor based on test results.</span>
                      </li>
                      <li className="flex gap-3 items-start">
                        <span className="mt-0.5 w-5 h-5 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center flex-shrink-0">ℹ</span>
                        <span>You do not have administrative privileges. Contact an admin for user or doctor management tasks.</span>
                      </li>
                    </ul>
                  </div>
                </div>
              )}

              {tab === "settings" && (
                <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
                  <h3 className="text-lg font-bold text-headingColor mb-2">Profile Settings</h3>
                  <p className="text-sm text-textColor mb-6">Update your account details below.</p>
                  <Profile user={userData} onProfileUpdated={setUserData} />
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default AssistantDashboard;

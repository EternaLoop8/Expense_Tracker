// client/src/pages/ProfilePage.jsx
import { useState, useEffect } from "react";
import { apiRequest } from "../api.js";

const ProfilePage = () => {
  const [details, setDetails] = useState({
    avatar: "",
    dob: "",
    location: "",
    gender: "",
  });
  const [creds, setCreds] = useState({
    name: "",
    email: "",
    currentPassword: "",
    newPassword: "",
  });
  const [status, setStatus] = useState("");

  useEffect(() => {
    apiRequest("/profile")
      .then((res) => {
        const u = res.data || {};
        setDetails({
          avatar: u.avatar || "",
          dob: u.dob ? u.dob.slice(0, 10) : "",
          location: u.location || "",
          gender: u.gender || "",
        });
        setCreds((c) => ({ ...c, name: u.name || "", email: u.email || "" }));
      })
      .catch(() => {});
  }, []);

  const saveDetails = async (e) => {
    e.preventDefault();
    await apiRequest("/profile", {
      method: "POST",
      body: JSON.stringify(details),
    });
    setStatus("Profile details saved.");
  };

  const saveCredentials = async (e) => {
    e.preventDefault();
    await apiRequest("/profile", {
      method: "PATCH",
      body: JSON.stringify(creds),
    });
    setStatus("Credentials updated.");
  };

  return (
    <div className="min-h-screen bg-white text-black max-w-xl mx-auto p-6 space-y-6">
      <h1 className="text-xl font-bold">Profile</h1>
      {status && <p className="text-xs border border-black p-2">{status}</p>}

      <form onSubmit={saveDetails} className="border border-black p-4 space-y-3">
        <h2 className="text-sm font-bold">Details</h2>
        <input
          placeholder="DP / Avatar URL"
          value={details.avatar}
          onChange={(e) => setDetails({ ...details, avatar: e.target.value })}
          className="w-full border border-black px-3 py-2 text-sm"
        />
        <input
          type="date"
          value={details.dob}
          onChange={(e) => setDetails({ ...details, dob: e.target.value })}
          className="w-full border border-black px-3 py-2 text-sm"
        />
        <input
          placeholder="Location"
          value={details.location}
          onChange={(e) => setDetails({ ...details, location: e.target.value })}
          className="w-full border border-black px-3 py-2 text-sm"
        />
        <select
          value={details.gender}
          onChange={(e) => setDetails({ ...details, gender: e.target.value })}
          className="w-full border border-black px-3 py-2 text-sm bg-white"
        >
          <option value="">Select gender</option>
          <option value="male">male</option>
          <option value="female">female</option>
          <option value="other">other</option>
          <option value="prefer_not_to_say">prefer_not_to_say</option>
        </select>
        <button className="bg-black text-white px-4 py-2 text-sm font-bold">
          Save Details
        </button>
      </form>

      <form onSubmit={saveCredentials} className="border border-black p-4 space-y-3">
        <h2 className="text-sm font-bold">Credentials</h2>
        <input
          placeholder="Name"
          value={creds.name}
          onChange={(e) => setCreds({ ...creds, name: e.target.value })}
          className="w-full border border-black px-3 py-2 text-sm"
        />
        <input
          type="email"
          placeholder="Email"
          value={creds.email}
          onChange={(e) => setCreds({ ...creds, email: e.target.value })}
          className="w-full border border-black px-3 py-2 text-sm"
        />
        <input
          type="password"
          placeholder="Current password"
          value={creds.currentPassword}
          onChange={(e) => setCreds({ ...creds, currentPassword: e.target.value })}
          className="w-full border border-black px-3 py-2 text-sm"
        />
        <input
          type="password"
          placeholder="New password"
          value={creds.newPassword}
          onChange={(e) => setCreds({ ...creds, newPassword: e.target.value })}
          className="w-full border border-black px-3 py-2 text-sm"
        />
        <button className="bg-black text-white px-4 py-2 text-sm font-bold">
          Update Credentials
        </button>
      </form>
    </div>
  );
};

export default ProfilePage;

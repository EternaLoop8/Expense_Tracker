// client/src/pages/SettingsPage.jsx
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { apiRequest } from "../api.js";

const SettingsPage = () => {
  const navigate = useNavigate();
  const [settings, setSettings] = useState({
    theme: "light",
    language: "en-IN",
    timeZone: "Asia/Kolkata",
  });

  useEffect(() => {
    apiRequest("/settings")
      .then((res) => {
        if (res?.data) {
          setSettings({
            theme: res.data.theme || "light",
            language: res.data.language || "en-IN",
            timeZone: res.data.timeZone || "Asia/Kolkata",
          });
        }
      })
      .catch(() => {});
  }, []);

  const save = async (e) => {
    e.preventDefault();
    await apiRequest("/settings", {
      method: "PATCH",
      body: JSON.stringify(settings),
    });
  };

  const handleLogout = async () => {
    await apiRequest("/settings/logout", { method: "POST" }).catch(() => {});
    localStorage.removeItem("token");
    navigate("/auth");
  };

  const handleDeleteAccount = async () => {
    await apiRequest("/settings/account", { method: "DELETE" });
    localStorage.removeItem("token");
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-white text-black max-w-xl mx-auto p-6 space-y-6">
      <h1 className="text-xl font-bold">Settings</h1>

      <form onSubmit={save} className="border border-black p-4 space-y-3">
        <select
          value={settings.theme}
          onChange={(e) => setSettings({ ...settings, theme: e.target.value })}
          className="w-full border border-black px-3 py-2 text-sm bg-white"
        >
          <option value="light">light</option>
          <option value="dark">dark</option>
          <option value="system">system</option>
        </select>
        <input
          value={settings.language}
          onChange={(e) => setSettings({ ...settings, language: e.target.value })}
          placeholder="Language"
          className="w-full border border-black px-3 py-2 text-sm"
        />
        <input
          value={settings.timeZone}
          onChange={(e) => setSettings({ ...settings, timeZone: e.target.value })}
          placeholder="Time zone"
          className="w-full border border-black px-3 py-2 text-sm"
        />
        <button className="bg-black text-white px-4 py-2 text-sm font-bold">
          Save Settings
        </button>
      </form>

      <div className="flex gap-3">
        <button
          onClick={handleLogout}
          className="border border-black px-4 py-2 text-sm font-bold hover:bg-neutral-100"
        >
          Logout
        </button>
        <button
          onClick={handleDeleteAccount}
          className="bg-black text-white px-4 py-2 text-sm font-bold hover:bg-neutral-800"
        >
          Delete Account
        </button>
      </div>
    </div>
  );
};

export default SettingsPage;

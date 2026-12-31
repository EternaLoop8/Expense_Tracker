import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { User } from "lucide-react";
import { apiRequest } from "../../api.js";

const Profile = () => {
  const navigate = useNavigate();
  const [dp, setDp] = useState("");

  useEffect(() => {
    apiRequest("/dashboard")
      .then((res) => {
        if (res?.data?.dp) setDp(res.data.dp);
      })
      .catch(() => {});
  }, []);

  return (
    <button
      type="button"
      onClick={() => navigate("/profile")}
      className="w-9 h-9 rounded-full border border-black bg-white text-black flex items-center justify-center overflow-hidden hover:bg-neutral-100 cursor-pointer"
      aria-label="Open profile"
    >
      {dp ? (
        <img src={dp} alt="Profile" className="w-full h-full object-cover" />
      ) : (
        <User className="w-4 h-4" />
      )}
    </button>
  );
};

export default Profile;

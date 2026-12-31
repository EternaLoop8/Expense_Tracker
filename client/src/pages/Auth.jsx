import { useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { apiRequest } from "../api.js";

const Auth = () => {
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const [isRegister, setIsRegister] = useState(params.get("mode") === "register");
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [message, setMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    try {
      const endpoint = isRegister ? "/auth/register" : "/auth/login";
      const payload = isRegister
        ? form
        : { email: form.email, password: form.password };
      const res = await apiRequest(endpoint, {
        method: "POST",
        body: JSON.stringify(payload),
      });

      const token = res.token || res.data?.token;
      if (token) {
        localStorage.setItem("token", token);
        navigate("/Dashboard");
      } else {
        setIsRegister(false);
        setMessage("Account created. Please log in.");
      }
    } catch (err) {
      setMessage(err.message);
    }
  };

  return (
    <div className="min-h-screen bg-white text-black flex items-center justify-center px-4">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-sm border border-black p-6 space-y-4"
      >
        <h1 className="text-xl font-bold">
          {isRegister ? "Register" : "Login"}
        </h1>

        {isRegister && (
          <input
            type="text"
            placeholder="Name"
            required
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            className="w-full border border-black px-3 py-2 text-sm"
          />
        )}

        <input
          type="email"
          placeholder="Email"
          required
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          className="w-full border border-black px-3 py-2 text-sm"
        />

        <input
          type="password"
          placeholder="Password"
          required
          value={form.password}
          onChange={(e) => setForm({ ...form, password: e.target.value })}
          className="w-full border border-black px-3 py-2 text-sm"
        />

        {message && <p className="text-xs text-neutral-700">{message}</p>}

        <button
          type="submit"
          className="w-full bg-black text-white py-2 text-sm font-bold hover:bg-neutral-800"
        >
          {isRegister ? "Create Account" : "Sign In"}
        </button>

        <button
          type="button"
          onClick={() => setIsRegister((prev) => !prev)}
          className="w-full text-xs underline text-neutral-600 hover:text-black"
        >
          {isRegister ? "Already have an account? Login" : "Need an account? Register"}
        </button>
      </form>
    </div>
  );
};

export default Auth;

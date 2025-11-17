import { useState } from "react";
import { useNavigate } from "react-router-dom";
import * as authApi from "../api/auth";

export default function Register() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      localStorage.clear();
      await authApi.register({ name, username, password });
      navigate("/login");
    } catch (err) {}
  };

  return (
    <div className="min-h-screen flex items-center justify-center">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-md p-8 rounded bg-white shadow"
      >
        <h2 className="text-2xl font-semibold mb-6">Create account</h2>

        <input
          className="w-full border rounded px-3 py-2 mb-3"
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <input
          className="w-full border rounded px-3 py-2 mb-3"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />
        <input
          className="w-full border rounded px-3 py-2 mb-4"
          placeholder="Password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button className="w-full py-2 bg-blue-600 text-white rounded">
          Create account
        </button>
      </form>
    </div>
  );
}

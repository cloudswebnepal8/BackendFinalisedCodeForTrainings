import { useState } from "react";
import { signupUser } from "../api";
import { Link } from "react-router-dom";

export default function Signup() {
  const [form, setForm] = useState({ name: "", email: "", password: "" });

  const submit = async (e) => {
    e.preventDefault();
    await signupUser(form);
    alert("Check email to verify");
  };

  return (
    <div className="h-screen flex items-center justify-center">
      <form onSubmit={submit} className="p-6 shadow w-80">
        <input className="border p-2 w-full mb-2" placeholder="Name"
          onChange={(e) => setForm({ ...form, name: e.target.value })} />

        <input className="border p-2 w-full mb-2" placeholder="Email"
          onChange={(e) => setForm({ ...form, email: e.target.value })} />

        <input className="border p-2 w-full mb-2" placeholder="Password"
          type="password"
          onChange={(e) => setForm({ ...form, password: e.target.value })} />

        <button className="bg-blue-500 text-white w-full p-2">Signup</button>

        <p className="text-center mt-4">
          Already have an account? <Link to="/login" className="text-blue-500">Login</Link>
        </p>
      </form>
    </div>
  );
}
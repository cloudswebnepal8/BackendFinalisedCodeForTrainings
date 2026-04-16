import { useState } from "react";
import { loginUser } from "../api";

export default function Login() {
  const [form, setForm] = useState({ email: "", password: "" });

  const submit = async (e) => {
    e.preventDefault();
    const res = await loginUser(form);
    localStorage.setItem("token", res.data.token);
    alert("Login success");
  };

  return (
    <div className="h-screen flex items-center justify-center">
      <form onSubmit={submit} className="p-6 shadow w-80">
        <input className="border p-2 w-full mb-2" placeholder="Email"
          onChange={(e) => setForm({ ...form, email: e.target.value })} />

        <input className="border p-2 w-full mb-2" type="password" placeholder="Password"
          onChange={(e) => setForm({ ...form, password: e.target.value })} />

        <button className="bg-green-500 text-white w-full p-2">Login</button>
      </form>
    </div>
  );
}
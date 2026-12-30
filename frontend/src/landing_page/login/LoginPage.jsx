import { useState } from "react";
import axios from "axios";

function LoginPage() {
  const [form, setForm] = useState({ username: "", password: "" });
  const [error, setError] = useState("");

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      await axios.post("http://localhost:3002/auth/login", form, { withCredentials: true });
      window.location.href = "http://localhost:5174";
    } catch (err) {
      setError(err.response?.data?.message || "Cannot reach the server");
    }
  };

  return (
    <div className="container">
      <h2 className="text-muted text-center my-5 fs-2">Already have an account?</h2>
      <h2 className="text-center mb-5">Login</h2>

      {error && (
        <div className="alert alert-danger error-alert mb-5">
          {error}
        </div>
      )}
      <form onSubmit={handleSubmit} className="LoginForm">
        <input className="form-control mb-4" name="username" placeholder="Username"
          value={form.username} onChange={handleChange} required />
        <input className="form-control mb-4" name="password" type="password" placeholder="Password"
          value={form.password} onChange={handleChange} required />
        <button className="btn btn-primary w-100">Log in</button>
      </form>
    </div>
  );
}

export default LoginPage;
import { useState } from "react";
import axios from "axios";

function Signup() {
  const [form, setForm] = useState({ username: "", email: "", password: "" });
  const [error, setError] = useState("");

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      await axios.post("http://localhost:3002/auth/signup", form, { withCredentials: true });
      window.location.href = "http://localhost:5174"; // open dashboard
    } catch (err) {
      setError(err.response?.data?.message || "Cannot reach the server");
    }
  };

  return (
    <div className="container" >
      <h2 className="text-muted text-center my-5 fs-2">Open a free demat and trading account</h2>
      <h2 className="text-center mb-5">Sign up</h2>
      
      {error && (
        <div className="alert alert-danger error-alert">
          {error}
        </div>
      )}
      <form onSubmit={handleSubmit} className="SignupForm">
        <input className="form-control mb-4" name="username" placeholder="Username"
          value={form.username} onChange={handleChange} required />
        <input className="form-control mb-4" name="email" type="email" placeholder="Email"
          value={form.email} onChange={handleChange} required />
        <input className="form-control mb-4" name="password" type="password" placeholder="Password (min 8)"
          minLength={8} value={form.password} onChange={handleChange} required />
        <button className="btn btn-primary w-100">Sign up</button>
      </form>
    </div>
  );
}

export default Signup;
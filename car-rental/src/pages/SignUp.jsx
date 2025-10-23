import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { register } from "../api/Authentication";

export default function SignUp() {
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    confirmPassword: "",
    phoneNumber: "",
    addressLine1: "",
    addressLine2: "",
    city: "",
    country: "",
    driversLicenseNumber: "",
    dateOfBirth: "",
  });
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    if (form.password !== form.confirmPassword) {
      setError("Passwords do not match");
      return;
    }
    const res = await register(form);
    console.log(res.status)
    if (res.status === 201) navigate("/signin");
    else setError(res.message || "Registration failed");
  };

  return (
    <div className="card">
      <h2>Sign Up</h2>
      {error && <div className="error">{error}</div>}
      <form onSubmit={handleSubmit}>
        <input
          name="firstName"
          placeholder="First Name"
          onChange={handleChange}
          required
        />
        <input
          name="lastName"
          placeholder="Last Name"
          onChange={handleChange}
          required
        />
        <input
          name="email"
          type="email"
          placeholder="Email"
          onChange={handleChange}
          required
        />
        <input
          name="password"
          type="password"
          placeholder="Password"
          onChange={handleChange}
          required
        />
        <input
          name="confirmPassword"
          type="password"
          placeholder="Confirm Password"
          onChange={handleChange}
          required
        />
        <input
          name="phoneNumber"
          placeholder="Phone Number"
          onChange={handleChange}
          required
        />
        <input
          name="addressLine1"
          placeholder="Address Line 1"
          onChange={handleChange}
          required
        />
        <input
          name="addressLine2"
          placeholder="Address Line 2"
          onChange={handleChange}
          required
        />
        <input
          name="city"
          placeholder="City"
          onChange={handleChange}
          required
        />
        <input
          name="country"
          placeholder="Country"
          onChange={handleChange}
          required
        />
        <input
          name="driversLicenseNumber"
          placeholder="Driver's License"
          onChange={handleChange}
          required
        />
        <input
          name="dateOfBirth"
          type="date"
          onChange={(e) => setForm({ ...form, dateOfBirth: e.target.value })}
          required
        />
        <button type="submit">Register</button>
      </form>
    </div>
  );
}

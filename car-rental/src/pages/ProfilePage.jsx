import React, { useState, useEffect, useContext } from "react";
import { AuthContext } from "../contexts/AuthContext";
import handleSave from "../api/Profile"

export default function ProfilePage() {
  const { token } = useContext(AuthContext);
  const [profile, setProfile] = useState({
    firstName: "",
    lastName: "",
    phoneNumber: "",
    dateOfBirth: "",
    addressLine1: "",
    addressLine2: "",
    city: "",
    country: ""
  });

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await fetch(`${API_URL}/users/me`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        const data = await res.json();
        console.log(data);
        setProfile(data);
      } catch (err) {
        console.error("Failed to fetch profile:", err);
      }
    };
    fetchProfile();
  }, []);

  const handleChange = (e) => {
    setProfile({ ...profile, [e.target.name]: e.target.value });
  };


return (
  <div>
    <h1>My Profile</h1>
    <div className="profile-form">
      <label>
        First Name:
        <input name="firstName" value={profile.firstName} onChange={handleChange} placeholder="First Name" />
      </label>

      <label>
        Last Name:
        <input name="lastName" value={profile.lastName} onChange={handleChange} placeholder="Last Name" />
      </label>

      <label>
        Phone Number:
        <input name="phoneNumber" value={profile.phoneNumber} onChange={handleChange} placeholder="Phone Number" />
      </label>

      <label>
        Date of Birth:
        <input type="date" name="dateOfBirth" value={profile.dateOfBirth?.split("T")[0]} onChange={handleChange} />
      </label>

      <label>
        Address Line 1:
        <input name="addressLine1" value={profile.addressLine1} onChange={handleChange} placeholder="Address Line 1" />
      </label>

      <label>
        Address Line 2:
        <input name="addressLine2" value={profile.addressLine2} onChange={handleChange} placeholder="Address Line 2" />
      </label>

      <label>
        City:
        <input name="city" value={profile.city} onChange={handleChange} placeholder="City" />
      </label>

      <label>
        Country:
        <input name="country" value={profile.country} onChange={handleChange} placeholder="Country" />
      </label>

      <button onClick={handleSave}>Save</button>
    </div>
  </div>
);
}
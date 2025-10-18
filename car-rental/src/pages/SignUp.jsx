import React, { useState } from 'react';
import { register } from '../api/api';
import { useNavigate } from 'react-router-dom';


export default function SignUp(){
const [form,setForm] = useState({ firstName:'', lastName:'', email:'', password:'', confirmPassword:'', phoneNumber:'', addressLine1:'', city:'', country:'', driversLicenseNumber:'' });
const [error,setError] = useState(null);
const [success,setSuccess] = useState(null);
const navigate = useNavigate();


const handleChange = e => setForm({...form,[e.target.name]:e.target.value});


const submit = async e => {
e.preventDefault();
setError(null);
if(form.password !== form.confirmPassword){ setError('Passwords do not match'); return; }
const res = await register(form);
if(res?.message){ setSuccess(res.message); navigate('/signin'); }
else setError(JSON.stringify(res));
};


return (
<div className="card">
<h2>Sign Up</h2>
{error && <div className="error">{error}</div>}
{success && <div className="success">{success}</div>}
<form onSubmit={submit}>
<input name="firstName" placeholder="First Name" onChange={handleChange} required />
<input name="lastName" placeholder="Last Name" onChange={handleChange} required />
<input name="email" type="email" placeholder="Email" onChange={handleChange} required />
<input name="password" type="password" placeholder="Password" onChange={handleChange} required />
<input name="confirmPassword" type="password" placeholder="Confirm Password" onChange={handleChange} required />
<input name="phoneNumber" placeholder="Phone Number" onChange={handleChange} required />
<input name="addressLine1" placeholder="Address Line 1" onChange={handleChange} required />
<input name="city" placeholder="City" onChange={handleChange} required />
<input name="country" placeholder="Country" onChange={handleChange} required />
<input name="driversLicenseNumber" placeholder="Driver's License" onChange={handleChange} required />
<button type="submit">Register</button>
</form>
</div>
);
}
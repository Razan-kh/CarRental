import React, { useContext, useEffect, useState } from 'react';
import { AuthContext } from '../contexts/AuthContext';
import { getBookings } from '../api/api';


export default function MyBookings(){
const { token } = useContext(AuthContext);
const [bookings, setBookings] = useState([]);


useEffect(()=>{
(async ()=>{
const data = await getBookings(token);
setBookings(data);
})();
},[token]);


return (
<div>
<h1>My Bookings</h1>
<div className="grid">
{bookings.map(b=>(
<div key={b.id} className="card">
<p>Car: {b.car.make} {b.car.model}</p>
<p>From: {new Date(b.fromDate).toLocaleDateString()}</p>
<p>To: {new Date(b.toDate).toLocaleDateString()}</p>
</div>
))}
</div>
</div>
);
}
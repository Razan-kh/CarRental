import React, { useContext, useEffect, useState } from 'react';
import { AuthContext } from '../contexts/AuthContext';
import { getCars, createBooking } from '../api/api';


export default function MainPage(){
const { token } = useContext(AuthContext);
const [cars,setCars] = useState([]);


useEffect(()=>{
(async ()=>{
const data = await getCars(token);
setCars(data);
})();
},[token]);


const reserveCar = async (carId) => {
const fromDate = new Date().toISOString();
const toDate = new Date(Date.now()+2*24*60*60*1000).toISOString();
const res = await createBooking({ carId, fromDate, toDate }, token);
alert(res?.message || 'Booking created');
};


return (
<div>
<h1>Available Cars</h1>
<div className="grid">
{cars.map(c=>(
<div key={c.id} className="card">
<h3>{c.make} {c.model}</h3>
<p>Year: {c.year}</p>
<p>Price/day: ${c.pricePerDay}</p>
<button onClick={()=>reserveCar(c.id)}>Reserve</button>
</div>
))}
</div>
</div>
);
}
import * as jwt_decode from "jwt-decode";

const API_URL = "http://localhost:5107/api";

export const bookCar = async (booking, token) => {
  const res = await fetch(`${API_URL}/cars/book`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
    body: JSON.stringify(booking)
  });
  return res.json();
};

const reserve = async (carId) => {
  if (!filters.fromDate || !filters.toDate) {
    alert("Please select both From and To dates");
    return;
  }

if (token)
   { 
    const decoded = jwt_decode.default ? jwt_decode.default(token) : jwt_decode(token);
     const userId = decoded.userId; console.log("User ID:", userId);
    
  const booking = {
    carId,
    userId,
    fromDate: filters.fromDate,
    toDate: filters.toDate,
  };
   }

  try {
    const res = await bookCar(booking, token);
    alert(res.message);
  } catch (err) {
    console.error("Booking failed:", err);
    alert("Booking failed: " + err.message);
  }
};

export const getCars = async () => {
  const res = await fetch(`${API_URL}/cars`);
  return res.json();
};

export const searchCars = async (filters, token) => {
  const res = await fetch(`${API_URL}/cars/search`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(filters),
  });

  if (!res.ok) {
    throw new Error(`Search failed: ${res.status}`);
  }

  return res.json();
};
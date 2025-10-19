const API_URL = "https://localhost:5001/api";

export const getCars = async (location) => {
  const res = await fetch(`${API_URL}/cars?location=${location}`);
  return res.json();
};

export const bookCar = async (booking, token) => {
  const res = await fetch(`${API_URL}/cars/book`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
    body: JSON.stringify(booking)
  });
  return res.json();
};
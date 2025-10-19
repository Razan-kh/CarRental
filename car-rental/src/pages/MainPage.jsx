import { useState, useEffect, useContext } from "react";
import { AuthContext } from "../contexts/AuthContext";
import { getCars, bookCar } from "../api/Cars";

export default function MainPage() {
  const { token } = useContext(AuthContext);
  const [cars, setCars] = useState([]);
  const [location, setLocation] = useState("");

  const fetchCars = async () => {
    const data = await getCars(location);
    setCars(data);
  };

  useEffect(() => {
    fetchCars();
  }, [location]); // re-fetch on location change

  const reserve = async (carId) => {
    const booking = {
      carId,
      userId: 1,
      fromDate: new Date(),
      toDate: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000), // +2 days
    };
    const res = await bookCar(booking, token);
    alert(res.message);
  };

  return (
    <div>
      <h1>Available Cars</h1>

      <input
        placeholder="Search location"
        value={location}
        onChange={(e) => setLocation(e.target.value)}
      />

      <div className="grid">
        {cars.map((c) => (
          <div key={c.id} className="card">
            <h3>{c.make} {c.model}</h3>
            <p>Year: {c.year}</p>
            <p>Price/day: ${c.pricePerDay}</p>
            <p>Location: {c.location}</p>
            <button onClick={() => reserve(c.id)}>Reserve</button>
          </div>
        ))}
      </div>
    </div>
  );
}
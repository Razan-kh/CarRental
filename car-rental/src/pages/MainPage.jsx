import React, { useState, useEffect, useContext } from "react";
import { AuthContext } from "../contexts/AuthContext";
import { getCars, searchCars, bookCar } from "../api/Cars";
import  Sidebar  from "../Components/Sidebar";

export default function MainPage() {
  const { token } = useContext(AuthContext);
  const [cars, setCars] = useState([]);
  const [filters, setFilters] = useState({
    location: "",
    fromDate: "",
    toDate: "",
    carType: "",
    minPrice: "",
    maxPrice: "",
  });

  // Fetch all cars initially
  useEffect(() => {
    const fetchAllCars = async () => {
      try {
        const data = await getCars(""); // all cars
        setCars(data);
      } catch (err) {
        console.error("Failed to fetch cars:", err);
      }
    };
    fetchAllCars();
  }, []);

const handleSearch = async () => {
  try {
    const payload = {
      location: filters.location || null,
      carType: filters.carType || null,
      minPrice: filters.minPrice ? Number(filters.minPrice) : null,
      maxPrice: filters.maxPrice ? Number(filters.maxPrice) : null,
      fromDate: filters.fromDate ? new Date(filters.fromDate) : null,
      toDate: filters.toDate ? new Date(filters.toDate) : null,
    };

    const data = await searchCars(payload, token);
    setCars(data);
  } catch (err) {
    console.error("Search failed:", err);
  }
};


  const reserve = async (carId) => {
    const booking = {
      carId,
      fromDate: new Date(filters.fromDate),
      toDate: new Date(filters.toDate),
    };
    const res = await bookCar(booking, token);
    alert(res.message);
  };

  return (
    <div style={{ display: "flex" }}>
      <Sidebar />

      <div style={{ marginLeft: "220px", padding: "20px", flex: 1 }}>
        <h1>Available Cars</h1>

        <div className="search-form">
          <input
            placeholder="Location"
            value={filters.location}
            onChange={(e) =>
              setFilters({ ...filters, location: e.target.value })
            }
          />
          <input
            type="date"
            value={filters.fromDate}
            onChange={(e) => setFilters({ ...filters, fromDate: e.target.value })}
          />
          <input
            type="date"
            value={filters.toDate}
            onChange={(e) => setFilters({ ...filters, toDate: e.target.value })}
          />
          <input
            placeholder="Car type"
            value={filters.carType}
            onChange={(e) => setFilters({ ...filters, carType: e.target.value })}
          />
          <input
            type="number"
            placeholder="Min price"
            value={filters.minPrice}
            onChange={(e) => setFilters({ ...filters, minPrice: e.target.value })}
          />
          <input
            type="number"
            placeholder="Max price"
            value={filters.maxPrice}
            onChange={(e) => setFilters({ ...filters, maxPrice: e.target.value })}
          />
          <button onClick={handleSearch}>Search</button>
        </div>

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
    </div>
  );
}
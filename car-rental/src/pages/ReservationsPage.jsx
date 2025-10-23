import React, { useEffect, useState, useContext } from "react";
import { AuthContext } from "../contexts/AuthContext";

const API_URL = "http://localhost:5107/api";

export default function MyReservationsPage() {
  const { token } = useContext(AuthContext);
  const [reservations, setReservations] = useState([]);

  useEffect(() => {
    fetchReservations();
  }, []);

  const fetchReservations = async () => {
    try {
      const res = await fetch(`${API_URL}/reservations/my-reservations`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      setReservations(data);
    } catch (err) {
      console.error("Failed to fetch reservations:", err);
    }
  };

  const cancelReservation = async (bookingId) => {
    if (!window.confirm("Are you sure you want to cancel this reservation?")) return;

    try {
      const res = await fetch(`${API_URL}/Reservations/cancel-booking/${bookingId}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      alert(data.message);
      fetchReservations(); // refresh
    } catch (err) {
      console.error("Failed to cancel reservation:", err);
    }
  };

  const calculateTotalPrice = (pricePerDay, fromDate, toDate) => {
    const start = new Date(fromDate);
    const end = new Date(toDate);
    const diffDays = Math.ceil((end - start) / (1000 * 60 * 60 * 24));
    return diffDays * pricePerDay;
  };

  return (
    <div>
      <h1>My Reservations</h1>
      <table border="1" cellPadding="8">
        <thead>
          <tr>
            <th>Car</th>
            <th>From</th>
            <th>To</th>
            <th>Location</th>
            <th>Price/Day</th>
            <th>Total Price</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {reservations.map((r) => {
            const isUpcoming = new Date(r.fromDate) > new Date();
            return (
              <tr key={r.id}>
                <td>{r.car.make} {r.car.model}</td>
                <td>{new Date(r.fromDate).toLocaleDateString()}</td>
                <td>{new Date(r.toDate).toLocaleDateString()}</td>
                <td>{r.car.location}</td>
                <td>${r.car.pricePerDay}</td>
                <td>${calculateTotalPrice(r.car.pricePerDay, r.fromDate, r.toDate)}</td>
                <td>{isUpcoming ? "Upcoming" : "Past"}</td>
                <td>
                  {isUpcoming && (
                    <button onClick={() => cancelReservation(r.id)}>Cancel</button>
                  )}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
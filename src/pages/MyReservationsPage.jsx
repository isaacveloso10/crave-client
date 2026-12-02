import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { getMyReservations } from "../services/reservation.service";

function MyReservationsPage() {
  const [reservations, setReservations] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");

  async function fetchReservations() {
    const token = localStorage.getItem("authToken");
    try {
      const response = await getMyReservations(token);
      setReservations(response.data);
    } catch (error) {
      setErrorMessage(
        error.response?.data?.message || "Failed to fetch reservations",
      );
    } finally {
      setIsLoading(false);
    }
  }
  useEffect(() => {
    fetchReservations();
  }, []);

  if (isLoading) {
    return <p>Loading reservations...</p>;
  }

  if (errorMessage) {
    return <p>{errorMessage}</p>;
  }

  if (reservations.length === 0) {
    return <p>You have no reservations yet.</p>;
  }

  return (
    <div>
      <h1>My Reservations</h1>
      {reservations.map((reservation) => (
        <div key={reservation._id}>
          <p>Date: {reservation.date.split("T")[0]}</p>
          <p>Time: {reservation.time}</p>
          <p>Number of guests: {reservation.guests}</p>
          <p>Table number: {reservation.table.number} </p>
          <p>Reservation status: {reservation.status}</p>
           <Link to={`/reservations/${reservation._id}`}>View Details</Link>
        </div>
      ))}
     
    </div>
  );
}

export default MyReservationsPage;

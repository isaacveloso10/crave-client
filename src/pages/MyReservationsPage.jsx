import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { getMyReservations } from "../services/reservation.service";

function MyReservationsPage() {
  const [reservations, setReservations] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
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
    fetchReservations();
  }, []);

 if (isLoading) {
  return (
    <main className="page-state">
      <p>Loading reservations...</p>
    </main>
  );
}

if (errorMessage) {
  return (
    <main className="page-state">
      <p>{errorMessage}</p>
    </main>
  );
}

if (reservations.length === 0) {
  return (
    <main className="page-state">
      <h2>No reservations yet.</h2>
      <p>You haven't made any reservations.</p>

      <Link to="/book-table" className="booking-button">
        Book a Table
      </Link>
    </main>
  );
}

  return (
  <main className="reservations-page">
    <h1>My Reservations.</h1>

    <div className="reservations-list">
      {reservations.map((reservation) => (
        <div className="reservation-card" key={reservation._id}>

          <div className="reservation-card-header">
            <h2>{reservation.date.split("T")[0]}</h2>

            <span className={`reservation-status ${reservation.status}`}>
              {reservation.status}
            </span>
          </div>

          <div className="reservation-card-info">

            <div>
              <span>Time</span>
              <h3>{reservation.time}</h3>
            </div>

            <div>
              <span>Guests</span>
              <h3>{reservation.guests}</h3>
            </div>

            <div>
              <span>Table</span>
              <h3>{reservation.table.number}</h3>
            </div>

          </div>

          <div className="reservation-card-actions">
            <Link
              to={`/reservations/${reservation._id}`}
              className="outline-button"
            >
              View Details ↗
            </Link>
          </div>

        </div>
      ))}
    </div>
  </main>
);
}

export default MyReservationsPage;

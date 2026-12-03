import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { getReservation } from "../services/reservation.service";

function BookingConfirmationPage() {
  const [reservation, setReservation] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");
  const { id } = useParams();

  useEffect(() => {

      async function fetchReservation() {
    const token = localStorage.getItem("authToken");
    try {
      const response = await getReservation(id, token);
      setReservation(response.data);
    } catch (error) {
      setErrorMessage(
        error.response?.data?.message || "Failed to fetch reservation",
      );
    } finally {
      setIsLoading(false);
    }
  }
    fetchReservation();
    
  }, [id]);

if (isLoading) {
  return (
    <main className="page-state">
      <p>Loading reservation...</p>
    </main>
  );
}

if (errorMessage) {
  return (
    <main className="page-state">
      <h2>Something went wrong.</h2>
      <p>{errorMessage}</p>

      <Link to="/" className="booking-button">
        Back to Home
      </Link>
    </main>
  );
}

if (!reservation) {
  return (
    <main className="page-state">
      <h2>Reservation not found.</h2>

      <Link to="/" className="booking-button">
        Back to Home
      </Link>
    </main>
  );
}

  return (
  <main className="form-page">
    <div className="form-container booking-container">

      <h1>
        {reservation.status === "confirmed"
          ? "Reservation confirmed"
          : "Reservation cancelled"}
      </h1>

      <div className="reservation-summary">

        <div className="reservation-row">
          <span>Date</span>
          <strong>{reservation.date.split("T")[0]}</strong>
        </div>

        <div className="reservation-row">
          <span>Time</span>
          <strong>{reservation.time}</strong>
        </div>

        <div className="reservation-row">
          <span>Number of guests</span>
          <strong>{reservation.guests}</strong>
        </div>

        <div className="reservation-row">
          <span>Table number</span>
          <strong>{reservation.table.number}</strong>
        </div>

        <div className="reservation-row">
          <span>Status</span>
          <strong>{reservation.status}</strong>
        </div>

      </div>

      <div className="reservation-actions">
        <Link to="/" className="form-button">
          Back to Home
        </Link>

        <Link to="/book-table" className="outline-button">
          Book Another Table
        </Link>
      </div>

    </div>
  </main>
);
}

export default BookingConfirmationPage;

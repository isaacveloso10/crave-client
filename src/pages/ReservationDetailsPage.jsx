import { useState, useEffect, useContext } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import {
  getReservation,
  updateReservation,
  deleteReservation
} from "../services/reservation.service";
import { AuthContext } from "../context/auth.context";

function ReservationDetailsPage() {
  const [reservation, setReservation] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");
  const [isCancelling, setIsCancelling] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useContext(AuthContext);
  const isStaff = user?.role === "staff";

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
  useEffect(() => {
  // Fetch reservation details when the ID changes.
  // eslint-disable-next-line react-hooks/set-state-in-effect
    fetchReservation();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  async function handleCancelReservation() {
    if (!window.confirm("Are you sure you want to cancel this reservation?")) {
      return;
    }
    setIsCancelling(true);
    setErrorMessage("");
    const token = localStorage.getItem("authToken");
    const requestBody = {
      status: "cancelled",
    };
    try {
      await updateReservation(id, requestBody, token);
      setIsLoading(true);
      await fetchReservation();
    } catch (error) {
      setErrorMessage(
        error.response?.data?.message || "Failed to cancel reservation",
      );
    } finally {
      setIsCancelling(false);
    }
  }

  async function handleDeleteReservation() {
    if (!window.confirm("Are you sure you want to delete this reservation? This action cannot be undone.")) {
  return;
}
    setIsDeleting(true);
    setErrorMessage("");
    const token = localStorage.getItem("authToken");
    try {
      await deleteReservation(id, token);
      navigate("/dashboard");
    } catch (error) {
      setErrorMessage(
        error.response?.data?.message || "Failed to delete reservation",
      );
    } finally {
      setIsDeleting(false);
    }
}

  if (isLoading) {
  return (
    <main className="page-state">
      <p>Loading reservation...</p>
    </main>
  );
}

if (errorMessage && !reservation) {
  return (
    <main className="page-state">
      <h2>Something went wrong.</h2>
      <p>{errorMessage}</p>

      <Link
        to={isStaff ? "/dashboard" : "/my-reservations"}
        className="booking-button"
      >
        {isStaff ? "Back to Dashboard" : "Back to My Reservations"}
      </Link>
    </main>
  );
}

if (!reservation) {
  return (
    <main className="page-state">
      <h2>Reservation not found.</h2>

      <Link
        to={isStaff ? "/dashboard" : "/my-reservations"}
        className="booking-button"
      >
        {isStaff ? "Back to Dashboard" : "Back to My Reservations"}
      </Link>
    </main>
  );
}

  return (
  <main className="form-page">
    <div className="form-container booking-container">

      <h1>Reservation Details.</h1>

      <div className="reservation-summary">

        {isStaff && (
          <>
            <div className="reservation-row">
              <span>Customer</span>
              <strong>{reservation.user.name}</strong>
            </div>

            <div className="reservation-row">
              <span>Email</span>
              <strong>{reservation.user.email}</strong>
            </div>
          </>
        )}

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
          <strong className={`reservation-status ${reservation.status}`}>
            {reservation.status}
          </strong>
        </div>

      </div>

      <div className="reservation-actions">

        {reservation.status === "confirmed" && (
          <>
            <Link
              to={`/reservations/${reservation._id}/edit`}
              className="form-button"
            >
              Edit Reservation
            </Link>

            <button
              className="outline-button"
              type="button"
              onClick={handleCancelReservation}
              disabled={isCancelling}
            >
              {isCancelling ? "Cancelling..." : "Cancel Reservation"}
            </button>
          </>
        )}

        {isStaff && reservation.status === "cancelled" && (
          <button
            className="outline-button"
            type="button"
            onClick={handleDeleteReservation}
            disabled={isDeleting}
          >
            {isDeleting ? "Deleting..." : "Delete Reservation"}
          </button>
        )}

        {errorMessage && (
          <p className="form-error">{errorMessage}</p>
        )}

      </div>

      <p className="form-footer">
        <Link to={isStaff ? "/dashboard" : "/my-reservations"}>
          {isStaff ? "← Back to Dashboard" : "← Back to My Reservations"}
        </Link>
      </p>

    </div>
  </main>
);
}


export default ReservationDetailsPage;

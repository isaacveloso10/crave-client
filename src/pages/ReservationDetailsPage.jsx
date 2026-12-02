import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import {
  getReservation,
  updateReservation,
} from "../services/reservation.service";

function ReservationDetailsPage() {
  const [reservation, setReservation] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");
  const [isCancelling, setIsCancelling] = useState(false);
  const { id } = useParams();

  async function fetchReservation() {
    setIsLoading(true);
    setErrorMessage("");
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
    fetchReservation();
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
      await fetchReservation();
    } catch (error) {
      setErrorMessage(
        error.response?.data?.message || "Failed to cancel reservation",
      );
    } finally {
      setIsCancelling(false);
    }
  }

  if (isLoading) {
    return <p>Loading reservation...</p>;
  }

  if (errorMessage && !reservation) {
    return <p>{errorMessage}</p>;
  }

  if (!reservation) {
    return <p>Reservation not found</p>;
  }

  return (
    <div>
      <h1>Reservation Details</h1>
      <p>Date: {reservation.date.split("T")[0]}</p>
      <p>Time: {reservation.time}</p>
      <p>Number of guests: {reservation.guests}</p>
      <p>Table number: {reservation.table.number} </p>
      <p>Reservation status: {reservation.status}</p>
      {reservation.status === "confirmed" && (
        <Link to={`/reservations/${reservation._id}/edit`}>
          Edit Reservation
        </Link>
      )}
      {reservation.status === "confirmed" && (
        <button
          type="button"
          onClick={handleCancelReservation}
          disabled={isCancelling}
        >
          {isCancelling ? "Cancelling..." : "Cancel Reservation"}
        </button>
      )}
      {errorMessage && <p>{errorMessage}</p>}
    </div>
  );
}
export default ReservationDetailsPage;

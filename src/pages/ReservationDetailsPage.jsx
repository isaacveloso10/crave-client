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
      {isStaff && (
  <div>
    <p>Customer: {reservation.user.name}</p>
    <p>Email: {reservation.user.email}</p>
  </div>
)}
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

      {isStaff && reservation.status === "cancelled" && (
        <button
        type="button"
        onClick={handleDeleteReservation}
        disabled={isDeleting}
        >
        {isDeleting ? "Deleting..." : "Delete Reservation"}
        </button>
      )}

      <Link to={isStaff ? "/dashboard" : "/my-reservations"}>
  {isStaff ? "Back to Dashboard" : "Back to My Reservations"}
</Link>
    </div>
  );
}


export default ReservationDetailsPage;

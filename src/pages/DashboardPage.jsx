import { useState, useEffect } from "react";
import { getReservations } from "../services/reservation.service";
import Calendar from "../components/Calendar";

function DashboardPage() {
  const [reservations, setReservations] = useState([]);
  const [date, setDate] = useState(new Date().toISOString().split("T")[0]);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    async function fetchReservations() {
      const token = localStorage.getItem("authToken");

      try {
        const reservations = await getReservations(date, token);
        setReservations(reservations.data);
      } catch (error) {
        setErrorMessage(
          error.response?.data?.message || "Failed to fetch reservations",
        );
      } finally {
        setIsLoading(false);
      }
    }

    fetchReservations();
  }, [date]);

  return (
    <main className="dashboard-page">
      <div className="dashboard-header">
        <h1>Dashboard.</h1>

        <div className="form-group dashboard-date">
          <label htmlFor="date">Reservation date</label>
          <input
            id="date"
            type="date"
            value={date}
            onChange={(e) => {
              if (e.target.value && e.target.value !== date) {
                setIsLoading(true);
                setErrorMessage("");
                setDate(e.target.value);
              }
            }}
            required
          />
        </div>
      </div>

      {isLoading && <p className="form-message">Loading reservations...</p>}

      {errorMessage && <p className="form-error">{errorMessage}</p>}

      {!isLoading && !errorMessage && <Calendar reservations={reservations} />}
    </main>
  );
}

export default DashboardPage;

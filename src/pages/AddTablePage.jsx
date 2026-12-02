import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { createTable } from "../services/table.service";

function AddTablePage() {
  const [number, setNumber] = useState("");
  const [capacity, setCapacity] = useState("");
  const [active, setActive] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMessage("");

    const token = localStorage.getItem("authToken");

    const requestBody = {
      number,
      capacity,
      active
    };
    
       try {
      await createTable(requestBody, token);
      navigate("/dashboard/tables");

    } catch (error) {
      setErrorMessage(error.response?.data?.message || "Failed to create table");
    }
    finally {
    setIsSubmitting(false);
}
  }
return (
  <main className="form-page">
    <div className="form-container">

      <h1>Add Table.</h1>

      <form onSubmit={handleSubmit}>

        <div className="form-group">
          <label htmlFor="number">Table number</label>
          <input
            id="number"
            type="number"
            value={number}
            onChange={(e) => setNumber(Number(e.target.value))}
            min={1}
            placeholder="Enter table number"
            required
            disabled={isSubmitting}
          />
        </div>

        <div className="form-group">
          <label htmlFor="capacity">Capacity</label>
          <input
            id="capacity"
            type="number"
            value={capacity}
            onChange={(e) => setCapacity(Number(e.target.value))}
            min={1}
            placeholder="Enter number of guests"
            required
            disabled={isSubmitting}
          />
        </div>

        <div className="checkbox-group">
          <input
            id="active"
            type="checkbox"
            checked={active}
            onChange={(e) => setActive(e.target.checked)}
            disabled={isSubmitting}
          />
          <label htmlFor="active">Active table</label>
        </div>

        {errorMessage && (
          <p className="form-error">{errorMessage}</p>
        )}

        <button
          className="form-button"
          type="submit"
          disabled={isSubmitting}
        >
          {isSubmitting ? "Adding table..." : "Add Table"}
        </button>

      </form>

      <p className="form-footer">
        <Link to="/dashboard/tables">
          ← Back to Manage Tables
        </Link>
      </p>

    </div>
  </main>
);
}

export default AddTablePage;

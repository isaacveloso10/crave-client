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
    <div>
      <h1>Add Table</h1>
      <form onSubmit={handleSubmit}>
        <label>Number</label>
        <input
          type="number"
          value={number}
          onChange={(e) => {
            setNumber(Number(e.target.value));
          }}
          min={1}
          required
          disabled={isSubmitting}
        />
        <label>Capacity</label>
        <input
          type="number"
          value={capacity}
          onChange={(e) => {
            setCapacity(Number(e.target.value));
          }}
          min={1}
          required
          disabled={isSubmitting}
        />
        <label>Active</label>
        <input
          type="checkbox"
          checked={active}
          onChange={(e) => setActive(e.target.checked)}
          disabled={isSubmitting}
        />
        <button type="submit" disabled={isSubmitting}>
          {isSubmitting ? "Adding table..." : "Add Table"}
        </button>
        {errorMessage && <p>{errorMessage}</p>}
        <Link to="/dashboard/tables">Back to Manage Tables</Link>
      </form>
    </div>
  );
}

export default AddTablePage;

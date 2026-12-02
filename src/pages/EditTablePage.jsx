import { useState, useEffect } from "react";
import { useNavigate, Link, useParams } from "react-router-dom";
import { getTable, updateTable } from "../services/table.service";

function EditTablePage() {
  const [number, setNumber] = useState("");
  const [capacity, setCapacity] = useState("");
  const [active, setActive] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const navigate = useNavigate();

  const { id } = useParams();
  const [isLoading, setIsLoading] = useState(true);

  async function fetchTable() {
    setIsLoading(true);
    setErrorMessage("");
    const token = localStorage.getItem("authToken");
    try {
      const response = await getTable(id, token);
      setNumber(response.data.number);
      setCapacity(response.data.capacity);
      setActive(response.data.active);
    } catch (error) {
      setErrorMessage(
        error.response?.data?.message || "Failed to fetch table",
      );
    } finally {
      setIsLoading(false);
    }
  }
  useEffect(() => {
    fetchTable();
  }, [id]);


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
      await updateTable(id, requestBody, token);
      navigate("/dashboard/tables");

    } catch (error) {
      setErrorMessage(error.response?.data?.message || "Failed to update table");
    }
    finally {
    setIsSubmitting(false);
}
  }

  if (isLoading) {
  return <p>Loading table...</p>;
}

if (errorMessage && number === "") {
  return <p>{errorMessage}</p>;
}

  return (
    <div>
      <h1>Edit Table</h1>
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
          {isSubmitting ? "Saving changes..." : "Save Changes"}
        </button>
        {errorMessage && <p>{errorMessage}</p>}
        <Link to="/dashboard/tables">Back to Manage Tables</Link>
      </form>
    </div>
  );
}

export default EditTablePage;

import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { getTables, deleteTable } from "../services/table.service";

function ManageTablesPage() {
  const [tables, setTables] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");
  const [deletingId, setDeletingId] = useState(null);

  async function fetchTables() {
    setIsLoading(true);
    setErrorMessage("");
    const token = localStorage.getItem("authToken");
    try {
      const tables = await getTables(token);
      setTables(tables.data);
    } catch (error) {
      setErrorMessage(
        error.response?.data?.message || "Failed to fetch tables",
      );
    } finally {
      setIsLoading(false);
    }
  }
  useEffect(() => {
    fetchTables();
  }, []);

  async function handleDeleteTable(id) {
    if (!window.confirm("Are you sure you want to delete this table?")) {
      return;
    }
    setDeletingId(id);
    setErrorMessage("");
    const token = localStorage.getItem("authToken");

    try {
      await deleteTable(id, token);
      await fetchTables();
    } catch (error) {
      setErrorMessage(
        error.response?.data?.message || "Failed to delete table",
      );
    } finally {
      setDeletingId(null);
    }
  }

  if (isLoading) {
    return <p>Loading tables...</p>;
  }

  if (errorMessage && tables.length === 0) {
  return <p>{errorMessage}</p>;
}

  if (tables.length === 0) {
    return <p>No tables found</p>;
  }

  return (
    <div>
      <h1>Manage Tables</h1>
      {errorMessage && <p>{errorMessage}</p>}
      <Link to="/dashboard/tables/add">Add Table</Link>
      {tables.map((table) => (
        <div key={table._id}>
          <p>Table number: {table.number} </p>
          <p>Capacity: {table.capacity} </p>
          <p>Status: {table.active ? "Active" : "Inactive"}</p>
          <Link to={`/dashboard/tables/${table._id}/edit`}>Edit Table</Link>
          <button
            type="button"
            onClick={() => handleDeleteTable(table._id)}
            disabled={deletingId !== null}
          >
            {deletingId === table._id ? "Deleting..." : "Delete Table"}{" "}
          </button>
        </div>
      ))}
    </div>
  );
}

export default ManageTablesPage;

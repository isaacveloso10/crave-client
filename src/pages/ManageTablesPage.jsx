import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { getTables, deleteTable } from "../services/table.service";

function ManageTablesPage() {
  const [tables, setTables] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");
  const [deletingId, setDeletingId] = useState(null);

  async function fetchTables() {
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
  // Fetch tables on initial page load.
  // eslint-disable-next-line react-hooks/set-state-in-effect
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
      setIsLoading(true);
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
    return (
      <main className="page-state">
        <p>Loading tables...</p>
      </main>
    );
  }

  if (errorMessage && tables.length === 0) {
    return (
      <main className="page-state">
        <h2>Something went wrong.</h2>
        <p>{errorMessage}</p>

        <Link to="/dashboard" className="booking-button">
          Back to Dashboard
        </Link>
      </main>
    );
  }

  return (
    <main className="dashboard-page">
      <div className="dashboard-header">
        <h1>Manage Tables.</h1>

        <Link to="/dashboard/tables/add" className="booking-button">
          + Add Table
        </Link>
      </div>

      {errorMessage && <p className="form-error">{errorMessage}</p>}

      {tables.length === 0 ? (
        <p className="form-message">
          No tables yet. Add a table to get started.
        </p>
      ) : (
        <div className="tables-wrapper">
          <table className="management-table">
            <thead>
              <tr>
                <th>Table number</th>
                <th>Capacity</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {tables.map((table) => (
                <tr key={table._id}>
                  <td className="table-number">{table.number}</td>

                  <td>{table.capacity} guests</td>

                  <td>
                    <span
                      className={`table-status ${table.active ? "active" : "inactive"}`}
                    >
                      {table.active ? "Active" : "Inactive"}
                    </span>
                  </td>

                  <td>
                    <div className="table-actions">
                      <Link to={`/dashboard/tables/${table._id}/edit`}>
                        Edit
                      </Link>

                      <button
                        type="button"
                        onClick={() => handleDeleteTable(table._id)}
                        disabled={deletingId !== null}
                      >
                        {deletingId === table._id ? "Deleting..." : "Delete"}
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </main>
  );
}

export default ManageTablesPage;

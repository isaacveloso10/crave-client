import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { getTables } from "../services/table.service";

function ManageTablesPage() {
  const [tables, setTables] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");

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

  if (isLoading) {
    return <p>Loading tables...</p>;
  }

  if (errorMessage) {
    return <p>{errorMessage}</p>;
  }

  if (tables.length === 0) {
    return <p>No tables found</p>;
  }

  return (
    <div>
      <h1>Manage Tables</h1>
      <Link to="/dashboard/tables/add">Add Table</Link>
      {tables.map((table) => (
        <div key={table._id}>
          <p>Table number: {table.number} </p>
          <p>Capacity: {table.capacity} </p>
          <p>Status: {table.active ? "Active" : "Inactive"}</p>
        </div>
      ))}
    </div>
  );
}

export default ManageTablesPage;

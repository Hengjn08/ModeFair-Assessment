import React, { useState, useEffect } from "react";
import { tableAPI } from "../services/tableService";
import "../styles/TableGrid.css";

const TableGrid = ({ refreshTrigger, onTableClick }) => {
  const [tables, setTables] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchTables();
  }, []);

  useEffect(() => {
    if (refreshTrigger) {
      fetchTables();
    }
  }, [refreshTrigger]);

  const fetchTables = async () => {
    try {
      setLoading(true);
      const data = await tableAPI.getAllTables();
      setTables(data.sort((a, b) => a.tableNumber - b.tableNumber));
    } catch (err) {
      setError("Error loading tables");
    } finally {
      setLoading(false);
    }
  };

  const getStatusClass = (status) => {
    switch (status) {
      case "VACANT":
        return "status-vacant";
      case "OCCUPIED":
        return "status-occupied";
      case "PENDING_PAYMENT":
        return "status-pending";
      default:
        return "";
    }
  };

  if (loading) return <div>Loading tables...</div>;
  if (error) return <div className="error-message">{error}</div>;

  return (
    <div className="table-grid">
      <h2>Restaurant Tables</h2>
      {tables.length === 0 ? (
        <p>No tables found</p>
      ) : (
        <div className="grid-container">
          {tables.map((table) => (
            <div
              key={table.id}
              className={`table-card ${getStatusClass(table.status)}`}
              onClick={() => onTableClick(table)}
            >
              <div className="table-number">Table {table.tableNumber}</div>
              <div className="table-capacity">Seats: {table.capacity}</div>
              <div className="table-status">{table.status}</div>
              {table.assignedServer && (
                <div className="table-server">
                  Server: {table.assignedServer}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default TableGrid;

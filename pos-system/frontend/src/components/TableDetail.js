import React, { useState, useEffect } from "react";
import { tableAPI } from "../services/tableService";
import "../styles/TableDetail.css";

const TableDetail = ({ table, onClose, onStatusChange }) => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [history, setHistory] = useState([]);
  const [serverName, setServerName] = useState(table?.assignedServer || "");

  useEffect(() => {
    if (table?.id) {
      fetchTableHistory();
    }
  }, [table?.id]);

  const fetchTableHistory = async () => {
    try {
      const historyData = await tableAPI.getTableHistory(table.id);
      setHistory(historyData);
    } catch (err) {
      console.error("Error loading history:", err);
    }
  };

  const handleStatusChange = async (newStatus) => {
    setError("");
    setLoading(true);
    try {
      await tableAPI.updateTableStatus(table.id, newStatus, "staff");
      onStatusChange();
      onClose();
    } catch (err) {
      setError("Error updating table status");
    } finally {
      setLoading(false);
    }
  };

  const handleAssignServer = async () => {
    if (!serverName.trim()) {
      setError("Server name required");
      return;
    }
    setError("");
    setLoading(true);
    try {
      await tableAPI.assignServer(table.id, serverName);
      onStatusChange();
    } catch (err) {
      setError("Error assigning server");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="table-detail-modal">
      <div className="modal-content">
        <div className="modal-header">
          <h2>Table {table.tableNumber}</h2>
          <button className="close-btn" onClick={onClose}>
            ×
          </button>
        </div>

        {error && <div className="error-message">{error}</div>}

        <div className="modal-body">
          <div className="table-info">
            <div className="info-row">
              <label>Status:</label>
              <span
                className={`status-badge status-${table.status.toLowerCase()}`}
              >
                {table.status}
              </span>
            </div>
            <div className="info-row">
              <label>Capacity:</label>
              <span>{table.capacity} seats</span>
            </div>
            <div className="info-row">
              <label>Assigned Server:</label>
              <span>{table.assignedServer || "Unassigned"}</span>
            </div>
          </div>

          <div className="server-section">
            <label htmlFor="serverInput">Assign Server:</label>
            <div className="server-input-group">
              <input
                id="serverInput"
                type="text"
                value={serverName}
                onChange={(e) => setServerName(e.target.value)}
                placeholder="Server name"
              />
              <button onClick={handleAssignServer} disabled={loading}>
                Assign
              </button>
            </div>
          </div>

          <div className="status-actions">
            <h4>Change Status:</h4>
            <div className="button-group">
              {table.status !== "VACANT" && (
                <button
                  onClick={() => handleStatusChange("VACANT")}
                  disabled={loading}
                  className="btn-vacant"
                >
                  Mark Vacant
                </button>
              )}
              {table.status !== "OCCUPIED" && (
                <button
                  onClick={() => handleStatusChange("OCCUPIED")}
                  disabled={loading}
                  className="btn-occupied"
                >
                  Mark Occupied
                </button>
              )}
              {table.status !== "PENDING_PAYMENT" && (
                <button
                  onClick={() => handleStatusChange("PENDING_PAYMENT")}
                  disabled={loading}
                  className="btn-pending"
                >
                  Pending Payment
                </button>
              )}
            </div>
          </div>

          {history.length > 0 && (
            <div className="history-section">
              <h4>Recent Changes:</h4>
              <div className="history-list">
                {history.slice(0, 5).map((item) => (
                  <div key={item.id} className="history-item">
                    <span className="history-time">
                      {new Date(item.timestamp).toLocaleTimeString()}
                    </span>
                    <span>
                      {item.oldStatus} → {item.newStatus}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default TableDetail;

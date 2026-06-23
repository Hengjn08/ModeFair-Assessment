import React, { useState } from "react";
import TableGrid from "../components/TableGrid";
import TableForm from "../components/TableForm";
import TableDetail from "../components/TableDetail";
import "../styles/TableManagement.css";

const TableManagement = () => {
  const [selectedTable, setSelectedTable] = useState(null);
  const [refreshTables, setRefreshTables] = useState(0);

  const handleTableCreated = () => {
    setRefreshTables((prev) => prev + 1);
  };

  const handleTableClick = (table) => {
    setSelectedTable(table);
  };

  const handleCloseDetail = () => {
    setSelectedTable(null);
  };

  const handleStatusChange = () => {
    setRefreshTables((prev) => prev + 1);
    setSelectedTable(null);
  };

  return (
    <div className="table-management">
      <div className="header">
        <h1>Table Management</h1>
        <p>Create and manage restaurant tables</p>
      </div>

      <div className="content">
        <div className="left-panel">
          <TableForm onSave={handleTableCreated} onCancel={() => {}} />
        </div>

        <div className="right-panel">
          <TableGrid
            refreshTrigger={refreshTables}
            onTableClick={handleTableClick}
          />
        </div>
      </div>

      {selectedTable && (
        <TableDetail
          table={selectedTable}
          onClose={handleCloseDetail}
          onStatusChange={handleStatusChange}
        />
      )}
    </div>
  );
};

export default TableManagement;

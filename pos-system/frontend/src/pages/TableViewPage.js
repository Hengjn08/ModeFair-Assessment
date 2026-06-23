import React, { useState } from "react";
import TableGrid from "../components/TableGrid";
import "../styles/TableViewPage.css";

const TableViewPage = () => {
  const [refreshTables, setRefreshTables] = useState(0);

  const handleTableStatusChange = () => {
    setRefreshTables((prev) => prev + 1);
  };

  return (
    <div className="table-view-page">
      <div className="header">
        <h1>Floor Plan</h1>
        <p>View and manage table status</p>
      </div>
      <TableGrid refreshTrigger={refreshTables} onTableClick={() => {}} />
    </div>
  );
};

export default TableViewPage;

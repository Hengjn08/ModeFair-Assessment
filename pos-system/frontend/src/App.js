import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import "./App.css";
import Dashboard from "./pages/Dashboard";
import MenuManagement from "./pages/MenuManagement";
import MenuBrowserPage from "./pages/MenuBrowserPage";
import TableManagement from "./pages/TableManagement";
import TableViewPage from "./pages/TableViewPage";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/menu" element={<MenuBrowserPage />} />
        <Route path="/menu/manage" element={<MenuManagement />} />
        <Route path="/tables" element={<TableViewPage />} />
        <Route path="/tables/manage" element={<TableManagement />} />
      </Routes>
    </Router>
  );
}

export default App;

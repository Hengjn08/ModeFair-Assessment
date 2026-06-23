import React, { useState, useEffect } from "react";
import { menuItemAPI } from "../services/menuService";
import "../styles/MenuItemList.css";

const MenuItemList = ({ refreshTrigger, onEdit, onDelete }) => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchMenuItems();
  }, []);

  useEffect(() => {
    if (refreshTrigger) {
      fetchMenuItems();
    }
  }, [refreshTrigger]);

  const fetchMenuItems = async () => {
    try {
      setLoading(true);
      const data = await menuItemAPI.getAllMenuItems();
      setItems(data);
    } catch (err) {
      setError("Error loading menu items");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this menu item?")) {
      try {
        await menuItemAPI.deleteMenuItem(id);
        fetchMenuItems();
        if (onDelete) onDelete();
      } catch (err) {
        setError("Error deleting menu item");
      }
    }
  };

  if (loading) return <div>Loading menu items...</div>;
  if (error) return <div className="error-message">{error}</div>;

  return (
    <div className="menu-item-list">
      <h3>Menu Items</h3>
      {items.length === 0 ? (
        <p>No menu items found</p>
      ) : (
        <table className="list-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Category</th>
              <th>Price</th>
              <th>Prep Type</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {items.map((item) => (
              <tr key={item.id}>
                <td>{item.name}</td>
                <td>{item.categoryId}</td>
                <td>${item.price}</td>
                <td>{item.prepType}</td>
                <td>{item.isActive ? "Active" : "Inactive"}</td>
                <td>
                  <button onClick={() => onEdit(item)} className="btn-edit">
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(item.id)}
                    className="btn-delete"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default MenuItemList;

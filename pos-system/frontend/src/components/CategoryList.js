import React, { useState, useEffect } from "react";
import { categoryAPI } from "../services/menuService";
import "../styles/CategoryList.css";

const CategoryList = ({ onEdit, onDelete, onRefresh }) => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchCategories();
  }, []);

  useEffect(() => {
    if (onRefresh) {
      fetchCategories();
    }
  }, [onRefresh]);

  const fetchCategories = async () => {
    try {
      setLoading(true);
      const data = await categoryAPI.getAllCategories();
      setCategories(data);
    } catch (err) {
      setError("Error loading categories");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this category?")) {
      try {
        await categoryAPI.deleteCategory(id);
        fetchCategories();
        if (onDelete) onDelete();
      } catch (err) {
        setError("Error deleting category");
      }
    }
  };

  if (loading) return <div>Loading categories...</div>;
  if (error) return <div className="error-message">{error}</div>;

  return (
    <div className="category-list">
      <h3>Categories</h3>
      {categories.length === 0 ? (
        <p>No categories found</p>
      ) : (
        <table className="list-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Order</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {categories.map((cat) => (
              <tr key={cat.id}>
                <td>{cat.name}</td>
                <td>{cat.displayOrder}</td>
                <td>{cat.isActive ? "Active" : "Inactive"}</td>
                <td>
                  <button onClick={() => onEdit(cat)} className="btn-edit">
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(cat.id)}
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

export default CategoryList;

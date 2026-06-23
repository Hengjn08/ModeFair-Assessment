import React, { useState, useEffect } from "react";
import { categoryAPI } from "../services/menuService";
import "../styles/CategoryForm.css";

const CategoryForm = ({ category = null, onSave, onCancel }) => {
  const [formData, setFormData] = useState({
    name: "",
    displayOrder: 0,
    isActive: true,
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (category) {
      setFormData({
        name: category.name || "",
        displayOrder: category.displayOrder || 0,
        isActive: category.isActive !== false,
      });
    }
  }, [category]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      if (category) {
        await categoryAPI.updateCategory(category.id, formData);
      } else {
        await categoryAPI.createCategory(formData);
      }
      onSave();
      setFormData({ name: "", displayOrder: 0, isActive: true });
    } catch (err) {
      setError(err.response?.data?.message || "Error saving category");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="category-form">
      <h3>{category ? "Edit Category" : "Create Category"}</h3>
      {error && <div className="error-message">{error}</div>}
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="name">Category Name *</label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
            placeholder="e.g., Main Course, Beverages"
          />
        </div>

        <div className="form-group">
          <label htmlFor="displayOrder">Display Order</label>
          <input
            type="number"
            id="displayOrder"
            name="displayOrder"
            value={formData.displayOrder}
            onChange={handleChange}
            min="0"
          />
        </div>

        <div className="form-group checkbox">
          <label htmlFor="isActive">
            <input
              type="checkbox"
              id="isActive"
              name="isActive"
              checked={formData.isActive}
              onChange={handleChange}
            />
            Active
          </label>
        </div>

        <div className="form-actions">
          <button type="submit" disabled={loading}>
            {loading ? "Saving..." : category ? "Update" : "Create"}
          </button>
          <button type="button" onClick={onCancel}>
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
};

export default CategoryForm;

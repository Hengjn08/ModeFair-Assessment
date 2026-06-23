import React, { useState, useEffect } from "react";
import { menuItemAPI, categoryAPI } from "../services/menuService";
import "../styles/MenuItemForm.css";

const MenuItemForm = ({ menuItem = null, onSave, onCancel }) => {
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    price: "",
    categoryId: "",
    prepType: "PREP",
    isActive: true,
  });

  const [categories, setCategories] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [loadingCategories, setLoadingCategories] = useState(true);

  useEffect(() => {
    fetchCategories();
  }, []);

  useEffect(() => {
    if (menuItem) {
      setFormData({
        name: menuItem.name || "",
        description: menuItem.description || "",
        price: menuItem.price || "",
        categoryId: menuItem.categoryId || "",
        prepType: menuItem.prepType || "PREP",
        isActive: menuItem.isActive !== false,
      });
    }
  }, [menuItem]);

  const fetchCategories = async () => {
    try {
      const data = await categoryAPI.getAllCategories();
      setCategories(data);
      if (data.length > 0 && !menuItem) {
        setFormData((prev) => ({ ...prev, categoryId: data[0].id }));
      }
    } catch (err) {
      setError("Error loading categories");
    } finally {
      setLoadingCategories(false);
    }
  };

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
      const submitData = {
        ...formData,
        categoryId: parseInt(formData.categoryId),
        price: parseFloat(formData.price),
      };

      if (menuItem) {
        await menuItemAPI.updateMenuItem(menuItem.id, submitData);
      } else {
        await menuItemAPI.createMenuItem(submitData);
      }
      onSave();
      setFormData({
        name: "",
        description: "",
        price: "",
        categoryId: categories.length > 0 ? categories[0].id : "",
        prepType: "PREP",
        isActive: true,
      });
    } catch (err) {
      setError(err.response?.data?.message || "Error saving menu item");
    } finally {
      setLoading(false);
    }
  };

  if (loadingCategories) {
    return <div>Loading categories...</div>;
  }

  return (
    <div className="menu-item-form">
      <h3>{menuItem ? "Edit Menu Item" : "Create Menu Item"}</h3>
      {error && <div className="error-message">{error}</div>}
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="name">Item Name *</label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
            placeholder="e.g., Grilled Chicken"
          />
        </div>

        <div className="form-group">
          <label htmlFor="categoryId">Category *</label>
          <select
            id="categoryId"
            name="categoryId"
            value={formData.categoryId}
            onChange={handleChange}
            required
          >
            <option value="">Select a category</option>
            {categories.map((cat) => (
              <option key={cat.id} value={cat.id}>
                {cat.name}
              </option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="description">Description</label>
          <textarea
            id="description"
            name="description"
            value={formData.description}
            onChange={handleChange}
            placeholder="Item description"
            rows="3"
          />
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="price">Price *</label>
            <input
              type="number"
              id="price"
              name="price"
              value={formData.price}
              onChange={handleChange}
              required
              step="0.01"
              min="0"
              placeholder="0.00"
            />
          </div>

          <div className="form-group">
            <label htmlFor="prepType">Prep Type</label>
            <select
              id="prepType"
              name="prepType"
              value={formData.prepType}
              onChange={handleChange}
            >
              <option value="PREP">Prep</option>
              <option value="GRILL">Grill</option>
              <option value="FRYER">Fryer</option>
              <option value="DRINKS">Drinks</option>
            </select>
          </div>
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
            {loading ? "Saving..." : menuItem ? "Update" : "Create"}
          </button>
          <button type="button" onClick={onCancel}>
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
};

export default MenuItemForm;

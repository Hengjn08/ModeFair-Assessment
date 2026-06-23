import React, { useState, useEffect } from "react";
import { categoryAPI, menuItemAPI } from "../services/menuService";
import "../styles/MenuBrowser.css";

const MenuBrowser = () => {
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [menuItems, setMenuItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchCategories();
  }, []);

  const fetchCategories = async () => {
    try {
      setLoading(true);
      const data = await categoryAPI.getActiveCategories();
      setCategories(data);
      if (data.length > 0) {
        selectCategory(data[0]);
      }
    } catch (err) {
      setError("Error loading categories");
    } finally {
      setLoading(false);
    }
  };

  const selectCategory = async (category) => {
    setSelectedCategory(category);
    try {
      const items = await menuItemAPI.getMenuItemsByCategory(category.id);
      setMenuItems(items);
    } catch (err) {
      setError("Error loading menu items");
    }
  };

  if (loading) return <div>Loading menu...</div>;
  if (error) return <div className="error-message">{error}</div>;

  return (
    <div className="menu-browser">
      <div className="categories-sidebar">
        <h3>Categories</h3>
        {categories.length === 0 ? (
          <p>No categories available</p>
        ) : (
          <div className="categories-list">
            {categories.map((cat) => (
              <button
                key={cat.id}
                className={`category-button ${selectedCategory?.id === cat.id ? "active" : ""}`}
                onClick={() => selectCategory(cat)}
              >
                {cat.name}
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="items-main">
        {selectedCategory ? (
          <>
            <h2>{selectedCategory.name}</h2>
            {menuItems.length === 0 ? (
              <p>No items in this category</p>
            ) : (
              <div className="items-grid">
                {menuItems.map((item) => (
                  <div key={item.id} className="menu-item-card">
                    <h4>{item.name}</h4>
                    <p className="description">{item.description}</p>
                    <div className="item-footer">
                      <span className="price">${item.price}</span>
                      <span className="prep-type">{item.prepType}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </>
        ) : (
          <p>Select a category</p>
        )}
      </div>
    </div>
  );
};

export default MenuBrowser;

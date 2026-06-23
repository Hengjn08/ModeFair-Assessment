import React, { useState } from "react";
import CategoryForm from "../components/CategoryForm";
import CategoryList from "../components/CategoryList";
import MenuItemForm from "../components/MenuItemForm";
import MenuItemList from "../components/MenuItemList";
import "../styles/MenuManagement.css";

const MenuManagement = () => {
  const [activeTab, setActiveTab] = useState("categories");
  const [editingCategory, setEditingCategory] = useState(null);
  const [editingMenuItem, setEditingMenuItem] = useState(null);
  const [refreshCategories, setRefreshCategories] = useState(0);
  const [refreshMenuItems, setRefreshMenuItems] = useState(0);

  const handleCategorySaved = () => {
    setEditingCategory(null);
    setRefreshCategories((prev) => prev + 1);
  };

  const handleMenuItemSaved = () => {
    setEditingMenuItem(null);
    setRefreshMenuItems((prev) => prev + 1);
  };

  const handleCategoryCancel = () => {
    setEditingCategory(null);
  };

  const handleMenuItemCancel = () => {
    setEditingMenuItem(null);
  };

  return (
    <div className="menu-management">
      <div className="header">
        <h1>Menu Management</h1>
        <p>Manage menu categories and items</p>
      </div>

      <div className="tabs">
        <button
          className={`tab-button ${activeTab === "categories" ? "active" : ""}`}
          onClick={() => setActiveTab("categories")}
        >
          Categories
        </button>
        <button
          className={`tab-button ${activeTab === "items" ? "active" : ""}`}
          onClick={() => setActiveTab("items")}
        >
          Menu Items
        </button>
      </div>

      <div className="tab-content">
        {activeTab === "categories" && (
          <div className="categories-tab">
            <div className="form-section">
              <CategoryForm
                category={editingCategory}
                onSave={handleCategorySaved}
                onCancel={handleCategoryCancel}
              />
            </div>
            <div className="list-section">
              <CategoryList
                onEdit={setEditingCategory}
                onDelete={() => setRefreshCategories((prev) => prev + 1)}
                onRefresh={refreshCategories}
              />
            </div>
          </div>
        )}

        {activeTab === "items" && (
          <div className="items-tab">
            <div className="form-section">
              <MenuItemForm
                menuItem={editingMenuItem}
                onSave={handleMenuItemSaved}
                onCancel={handleMenuItemCancel}
              />
            </div>
            <div className="list-section">
              <MenuItemList
                refreshTrigger={refreshMenuItems}
                onEdit={setEditingMenuItem}
                onDelete={() => setRefreshMenuItems((prev) => prev + 1)}
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default MenuManagement;

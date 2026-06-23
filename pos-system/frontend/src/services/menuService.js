import apiClient from "./api";

// ==================== CATEGORY API CALLS ====================

export const categoryAPI = {
  // Get all categories
  getAllCategories: async () => {
    try {
      const response = await apiClient.get("/menu/categories");
      return response.data;
    } catch (error) {
      console.error("Error fetching categories:", error);
      throw error;
    }
  },

  // Get active categories
  getActiveCategories: async () => {
    try {
      const response = await apiClient.get("/menu/categories/active");
      return response.data;
    } catch (error) {
      console.error("Error fetching active categories:", error);
      throw error;
    }
  },

  // Get category by ID
  getCategoryById: async (id) => {
    try {
      const response = await apiClient.get(`/menu/categories/${id}`);
      return response.data;
    } catch (error) {
      console.error(`Error fetching category ${id}:`, error);
      throw error;
    }
  },

  // Create category
  createCategory: async (data) => {
    try {
      const response = await apiClient.post("/menu/categories", data);
      return response.data;
    } catch (error) {
      console.error("Error creating category:", error);
      throw error;
    }
  },

  // Update category
  updateCategory: async (id, data) => {
    try {
      const response = await apiClient.put(`/menu/categories/${id}`, data);
      return response.data;
    } catch (error) {
      console.error(`Error updating category ${id}:`, error);
      throw error;
    }
  },

  // Delete category
  deleteCategory: async (id) => {
    try {
      await apiClient.delete(`/menu/categories/${id}`);
      return true;
    } catch (error) {
      console.error(`Error deleting category ${id}:`, error);
      throw error;
    }
  },
};

// ==================== MENU ITEM API CALLS ====================

export const menuItemAPI = {
  // Get all menu items
  getAllMenuItems: async () => {
    try {
      const response = await apiClient.get("/menu/items");
      return response.data;
    } catch (error) {
      console.error("Error fetching menu items:", error);
      throw error;
    }
  },

  // Get active menu items
  getActiveMenuItems: async () => {
    try {
      const response = await apiClient.get("/menu/items/active");
      return response.data;
    } catch (error) {
      console.error("Error fetching active menu items:", error);
      throw error;
    }
  },

  // Get menu item by ID
  getMenuItemById: async (id) => {
    try {
      const response = await apiClient.get(`/menu/items/${id}`);
      return response.data;
    } catch (error) {
      console.error(`Error fetching menu item ${id}:`, error);
      throw error;
    }
  },

  // Get menu items by category
  getMenuItemsByCategory: async (categoryId) => {
    try {
      const response = await apiClient.get(
        `/menu/items/category/${categoryId}`,
      );
      return response.data;
    } catch (error) {
      console.error(`Error fetching items for category ${categoryId}:`, error);
      throw error;
    }
  },

  // Create menu item
  createMenuItem: async (data) => {
    try {
      const response = await apiClient.post("/menu/items", data);
      return response.data;
    } catch (error) {
      console.error("Error creating menu item:", error);
      throw error;
    }
  },

  // Update menu item
  updateMenuItem: async (id, data) => {
    try {
      const response = await apiClient.put(`/menu/items/${id}`, data);
      return response.data;
    } catch (error) {
      console.error(`Error updating menu item ${id}:`, error);
      throw error;
    }
  },

  // Delete menu item
  deleteMenuItem: async (id) => {
    try {
      await apiClient.delete(`/menu/items/${id}`);
      return true;
    } catch (error) {
      console.error(`Error deleting menu item ${id}:`, error);
      throw error;
    }
  },
};

import apiClient from './api';

export const tableAPI = {
  // Get all tables
  getAllTables: async () => {
    try {
      const response = await apiClient.get('/tables');
      return response.data;
    } catch (error) {
      console.error('Error fetching tables:', error);
      throw error;
    }
  },

  // Get table by ID
  getTableById: async (id) => {
    try {
      const response = await apiClient.get(`/tables/${id}`);
      return response.data;
    } catch (error) {
      console.error(`Error fetching table ${id}:`, error);
      throw error;
    }
  },

  // Get table by table number
  getTableByNumber: async (tableNumber) => {
    try {
      const response = await apiClient.get(`/tables/number/${tableNumber}`);
      return response.data;
    } catch (error) {
      console.error(`Error fetching table number ${tableNumber}:`, error);
      throw error;
    }
  },

  // Get tables by status
  getTablesByStatus: async (status) => {
    try {
      const response = await apiClient.get(`/tables/status/${status}`);
      return response.data;
    } catch (error) {
      console.error(`Error fetching tables with status ${status}:`, error);
      throw error;
    }
  },

  // Create table
  createTable: async (data) => {
    try {
      const response = await apiClient.post('/tables', data);
      return response.data;
    } catch (error) {
      console.error('Error creating table:', error);
      throw error;
    }
  },

  // Update table status
  updateTableStatus: async (id, status, changedBy = 'system') => {
    try {
      const response = await apiClient.put(`/tables/${id}/status`, {
        status,
        changedBy,
      });
      return response.data;
    } catch (error) {
      console.error(`Error updating table ${id} status:`, error);
      throw error;
    }
  },

  // Assign server to table
  assignServer: async (id, serverName) => {
    try {
      const response = await apiClient.put(`/tables/${id}/assign-server`, {
        serverName,
      });
      return response.data;
    } catch (error) {
      console.error(`Error assigning server to table ${id}:`, error);
      throw error;
    }
  },

  // Get table history
  getTableHistory: async (id) => {
    try {
      const response = await apiClient.get(`/tables/${id}/history`);
      return response.data;
    } catch (error) {
      console.error(`Error fetching table ${id} history:`, error);
      throw error;
    }
  },

  // Delete table
  deleteTable: async (id) => {
    try {
      await apiClient.delete(`/tables/${id}`);
      return true;
    } catch (error) {
      console.error(`Error deleting table ${id}:`, error);
      throw error;
    }
  },
};

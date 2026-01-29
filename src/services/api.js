import axios from 'axios';

// API Base URL dari API Gateway kamu
const API_BASE_URL = 'https://3xrqv3gxti.execute-api.us-east-1.amazonaws.com/prod';

// Create axios instance
const api = axios.create({
    baseURL: API_BASE_URL,
    timeout: 10000, // 10 seconds
    headers: {
        'Content-Type': 'application/json'
    }
});

// Employee API Service
export const employeeAPI = {
    
    // ====================
    // GET Operations
    // ====================
    
    /**
     * Get all employees
     * @returns {Promise<Array>} List of employees
     */
    getAllEmployees: async () => {
        try {
            console.log('📡 Fetching all employees...');
            const response = await api.get('/employees/*');
            console.log('✅ Employees fetched:', response.data.employees?.length);
            return response.data.employees || [];
        } catch (error) {
            console.error('❌ Error fetching employees:', error);
            throw new Error(`Failed to fetch employees: ${error.message}`);
        }
    },

    /**
     * Get single employee by ID
     * @param {number} id - Employee ID
     * @returns {Promise<Object>} Employee object
     */
    getEmployee: async (id) => {
        try {
            console.log(`📡 Fetching employee ${id}...`);
            const response = await api.get(`/employees/${id}`);
            console.log('✅ Employee fetched:', response.data.employee?.name);
            return response.data.employee;
        } catch (error) {
            console.error(`❌ Error fetching employee ${id}:`, error);
            throw new Error(`Failed to fetch employee: ${error.message}`);
        }
    },

    // ====================
    // POST Operations
    // ====================
    
    /**
     * Create new employee
     * @param {Object} employeeData - Employee data
     * @returns {Promise<Object>} Created employee
     */
    createEmployee: async (employeeData) => {
        try {
            console.log('📡 Creating new employee...', employeeData);
            
            // Validate required fields
            if (!employeeData.name || !employeeData.position || !employeeData.department) {
                throw new Error('Name, position, and department are required');
            }
            
            const response = await api.post('/employees/*', employeeData);
            console.log('✅ Employee created:', response.data);
            return response.data;
        } catch (error) {
            console.error('❌ Error creating employee:', error);
            throw new Error(`Failed to create employee: ${error.message}`);
        }
    },

    // ====================
    // PUT Operations
    // ====================
    
    /**
     * Update existing employee
     * @param {number} id - Employee ID
     * @param {Object} employeeData - Updated data
     * @returns {Promise<Object>} Updated employee
     */
    updateEmployee: async (id, employeeData) => {
        try {
            console.log(`📡 Updating employee ${id}...`, employeeData);
            const response = await api.put(`/employees/${id}`, employeeData);
            console.log('✅ Employee updated:', response.data);
            return response.data;
        } catch (error) {
            console.error(`❌ Error updating employee ${id}:`, error);
            throw new Error(`Failed to update employee: ${error.message}`);
        }
    },

    // ====================
    // DELETE Operations
    // ====================
    
    /**
     * Delete employee by ID
     * @param {number} id - Employee ID
     * @returns {Promise<Object>} Success message
     */
    deleteEmployee: async (id) => {
        try {
            console.log(`📡 Deleting employee ${id}...`);
            const response = await api.delete(`/employees/${id}`);
            console.log('✅ Employee deleted:', response.data);
            return response.data;
        } catch (error) {
            console.error(`❌ Error deleting employee ${id}:`, error);
            throw new Error(`Failed to delete employee: ${error.message}`);
        }
    },

    // ====================
    // Health Check
    // ====================
    
    /**
     * Check API health
     * @returns {Promise<Object>} Health status
     */
    healthCheck: async () => {
        try {
            console.log('🩺 Checking API health...');
            const response = await api.get('/employees/*');
            return {
                status: 'healthy',
                count: response.data.employees?.length || 0,
                timestamp: new Date().toISOString()
            };
        } catch (error) {
            console.error('❌ API health check failed:', error);
            return {
                status: 'unhealthy',
                error: error.message,
                timestamp: new Date().toISOString()
            };
        }
    }
};

// Export default
export default employeeAPI;
import React, { useState, useEffect } from 'react';
import { employeeAPI } from './services/api';
import EmployeeForm from './components/EmployeeForm';
import './App.css';

function App() {
    const [employees, setEmployees] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [editingEmployee, setEditingEmployee] = useState(null);
    const [healthStatus, setHealthStatus] = useState({ status: 'checking' });

    // Load employees on component mount
    useEffect(() => {
        checkHealth();
        fetchEmployees();
    }, []);

    const checkHealth = async () => {
        const status = await employeeAPI.healthCheck();
        setHealthStatus(status);
    };

    const fetchEmployees = async () => {
        setLoading(true);
        setError('');
        try {
            const data = await employeeAPI.getAllEmployees();
            setEmployees(data);
        } catch (err) {
            setError('Failed to load employees: ' + err.message);
        } finally {
            setLoading(false);
        }
    };

    const handleCreateEmployee = async (employeeData) => {
        try {
            await employeeAPI.createEmployee(employeeData);
            await fetchEmployees(); // Refresh list
            setError('');
            alert('✅ Employee created successfully!');
        } catch (err) {
            setError('Create failed: ' + err.message);
        }
    };

    const handleUpdateEmployee = async (employeeData) => {
        if (!editingEmployee) return;
        
        try {
            await employeeAPI.updateEmployee(editingEmployee.id, employeeData);
            await fetchEmployees(); // Refresh list
            setEditingEmployee(null);
            setError('');
            alert('✅ Employee updated successfully!');
        } catch (err) {
            setError('Update failed: ' + err.message);
        }
    };

    const handleDeleteEmployee = async (id) => {
        if (!window.confirm('Are you sure you want to delete this employee?')) {
            return;
        }

        try {
            await employeeAPI.deleteEmployee(id);
            await fetchEmployees(); // Refresh list
            alert('✅ Employee deleted successfully!');
        } catch (err) {
            setError('Delete failed: ' + err.message);
        }
    };

    const handleEdit = (employee) => {
        setEditingEmployee(employee);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const handleCancelEdit = () => {
        setEditingEmployee(null);
    };

    const getDepartmentColor = (dept) => {
        const colors = {
            'IT': '#10b981',
            'HR': '#3b82f6',
            'Sales': '#ef4444',
            'Marketing': '#8b5cf6',
            'Finance': '#f59e0b',
            'Product': '#ec4899',
            'Management': '#6366f1',
            'QA': '#14b8a6'
        };
        return colors[dept] || '#6b7280';
    };

    return (
        <div className="app">
            {/* Header */}
            <header className="app-header">
                <h1>👨‍💼 Employee Management System</h1>
                <div className="health-status">
                    <span className={`status-dot ${healthStatus.status}`}></span>
                    API Status: {healthStatus.status}
                    {healthStatus.count !== undefined && ` (${healthStatus.count} employees)`}
                </div>
            </header>

            <main className="app-main">
                {/* Error Display */}
                {error && (
                    <div className="error-alert">
                        ⚠️ {error}
                        <button onClick={() => setError('')} className="close-error">×</button>
                    </div>
                )}

                {/* Employee Form */}
                <div className="form-section">
                    <EmployeeForm
                        employee={editingEmployee}
                        onSubmit={editingEmployee ? handleUpdateEmployee : handleCreateEmployee}
                        onCancel={handleCancelEdit}
                    />
                </div>

                {/* Employee List */}
                <div className="list-section">
                    <div className="section-header">
                        <h2>📋 Employee List ({employees.length})</h2>
                        <div className="list-actions">
                            <button 
                                onClick={fetchEmployees} 
                                disabled={loading}
                                className="btn-refresh"
                            >
                                {loading ? '🔄 Loading...' : '🔄 Refresh'}
                            </button>
                            <button 
                                onClick={checkHealth}
                                className="btn-health"
                            >
                                🩺 Check Health
                            </button>
                        </div>
                    </div>

                    {loading ? (
                        <div className="loading-state">
                            <div className="spinner"></div>
                            <p>Loading employees...</p>
                        </div>
                    ) : employees.length === 0 ? (
                        <div className="empty-state">
                            <p>📭 No employees found.</p>
                            <p>Add your first employee using the form above!</p>
                        </div>
                    ) : (
                        <div className="table-container">
                            <table className="employee-table">
                                <thead>
                                    <tr>
                                        <th>ID</th>
                                        <th>Name</th>
                                        <th>Position</th>
                                        <th>Department</th>
                                        <th>Salary</th>
                                        <th>Email</th>
                                        <th>Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {employees.map(employee => (
                                        <tr key={employee.id}>
                                            <td>{employee.id}</td>
                                            <td>
                                                <div className="employee-name">
                                                    <strong>{employee.name}</strong>
                                                    {employee.hire_date && (
                                                        <small>Hired: {new Date(employee.hire_date).toLocaleDateString()}</small>
                                                    )}
                                                </div>
                                            </td>
                                            <td>{employee.position}</td>
                                            <td>
                                                <span 
                                                    className="dept-badge"
                                                    style={{ 
                                                        backgroundColor: getDepartmentColor(employee.department),
                                                        color: 'white'
                                                    }}
                                                >
                                                    {employee.department}
                                                </span>
                                            </td>
                                            <td>
                                                {employee.salary ? 
                                                    `$${parseFloat(employee.salary).toLocaleString()}` : 
                                                    'N/A'}
                                            </td>
                                            <td>
                                                {employee.email ? (
                                                    <a href={`mailto:${employee.email}`} className="email-link">
                                                        {employee.email}
                                                    </a>
                                                ) : 'N/A'}
                                            </td>
                                            <td>
                                                <div className="action-buttons">
                                                    <button 
                                                        onClick={() => handleEdit(employee)}
                                                        className="btn-edit"
                                                    >
                                                        Edit
                                                    </button>
                                                    <button 
                                                        onClick={() => handleDeleteEmployee(employee.id)}
                                                        className="btn-delete"
                                                    >
                                                        Delete
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}
                </div>

                {/* Statistics */}
                <div className="stats-section">
                    <h2>📊 Statistics</h2>
                    <div className="stats-grid">
                        <div className="stat-card">
                            <div className="stat-number">{employees.length}</div>
                            <div className="stat-label">Total Employees</div>
                        </div>
                        <div className="stat-card">
                            <div className="stat-number">
                                {[...new Set(employees.map(e => e.department))].length}
                            </div>
                            <div className="stat-label">Departments</div>
                        </div>
                        <div className="stat-card">
                            <div className="stat-number">
                                ${employees.length > 0 
                                    ? Math.round(
                                        employees.reduce((sum, e) => sum + (parseFloat(e.salary) || 0), 0) / 
                                        employees.length
                                    ).toLocaleString() 
                                    : '0'}
                            </div>
                            <div className="stat-label">Average Salary</div>
                        </div>
                        <div className="stat-card">
                            <div className="stat-number">
                                ${employees.length > 0 
                                    ? employees
                                        .reduce((sum, e) => sum + (parseFloat(e.salary) || 0), 0)
                                        .toLocaleString()
                                    : '0'}
                            </div>
                            <div className="stat-label">Total Salary</div>
                        </div>
                    </div>
                </div>
            </main>

            <footer className="app-footer">
                <p>
                    🚀 Employee Management System • 
                    Powered by AWS (RDS MySQL, Lambda, API Gateway) • 
                    {new Date().getFullYear()}
                </p>
            </footer>
        </div>
    );
}

export default App;
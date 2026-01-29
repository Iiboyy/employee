import React, { useState, useEffect } from 'react';
import { getDepartmentColor } from '../utils/helpers';

const EmployeeForm = ({ employee, onSubmit, onCancel }) => {
    const [formData, setFormData] = useState({
        name: '',
        position: '',
        department: 'IT',
        salary: '',
        email: '',
        phone: ''
    });
    
    const [errors, setErrors] = useState({});
    const [isSubmitting, setIsSubmitting] = useState(false);

    // Departments list
    const departments = [
        'Information Technology',
        'Human Resources',
        'Sales',
        'Marketing',
        'Finance',
        'Product',
        'Management',
        'Quality Assurance',
        'Engineering',
        'Operations',
        'Customer Support'
    ];

    // Load employee data if editing
    useEffect(() => {
        if (employee) {
            setFormData({
                name: employee.name || '',
                position: employee.position || '',
                department: employee.department || 'IT',
                salary: employee.salary || '',
                email: employee.email || '',
                phone: employee.phone || ''
            });
        }
    }, [employee]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
        
        // Clear error for this field
        if (errors[name]) {
            setErrors(prev => ({
                ...prev,
                [name]: ''
            }));
        }
    };

    const validateForm = () => {
        const newErrors = {};
        
        if (!formData.name.trim()) {
            newErrors.name = 'Name is required';
        }
        
        if (!formData.position.trim()) {
            newErrors.position = 'Position is required';
        }
        
        if (!formData.department) {
            newErrors.department = 'Department is required';
        }
        
        if (formData.salary && (isNaN(formData.salary) || formData.salary < 0)) {
            newErrors.salary = 'Salary must be a positive number';
        }
        
        if (formData.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
            newErrors.email = 'Invalid email format';
        }
        
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        
        if (!validateForm()) {
            return;
        }
        
        setIsSubmitting(true);
        
        try {
            // Prepare data
            const submitData = {
                ...formData,
                salary: formData.salary ? parseFloat(formData.salary) : null,
                phone: formData.phone || null,
                email: formData.email || null
            };
            
            await onSubmit(submitData);
            
            // Reset form if not editing
            if (!employee) {
                setFormData({
                    name: '',
                    position: '',
                    department: 'IT',
                    salary: '',
                    email: '',
                    phone: ''
                });
            }
        } catch (error) {
            console.error('Form submission error:', error);
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="employee-form-container">
            <h2 className="form-title">
                {employee ? '✏️ Edit Employee' : '➕ Add New Employee'}
            </h2>
            
            <form onSubmit={handleSubmit} className="employee-form">
                <div className="form-grid">
                    {/* Name Field */}
                    <div className="form-group">
                        <label htmlFor="name" className="form-label">
                            Full Name *
                        </label>
                        <input
                            type="text"
                            id="name"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            placeholder="Enter full name"
                            className={`form-input ${errors.name ? 'error' : ''}`}
                            disabled={isSubmitting}
                        />
                        {errors.name && <span className="error-message">{errors.name}</span>}
                    </div>

                    {/* Position Field */}
                    <div className="form-group">
                        <label htmlFor="position" className="form-label">
                            Position *
                        </label>
                        <input
                            type="text"
                            id="position"
                            name="position"
                            value={formData.position}
                            onChange={handleChange}
                            placeholder="Enter job position"
                            className={`form-input ${errors.position ? 'error' : ''}`}
                            disabled={isSubmitting}
                        />
                        {errors.position && <span className="error-message">{errors.position}</span>}
                    </div>

                    {/* Department Field */}
                    <div className="form-group">
                        <label htmlFor="department" className="form-label">
                            Department *
                        </label>
                        <select
                            id="department"
                            name="department"
                            value={formData.department}
                            onChange={handleChange}
                            className={`form-select ${errors.department ? 'error' : ''}`}
                            disabled={isSubmitting}
                            style={{
                                borderLeft: `4px solid ${getDepartmentColor(formData.department)}`
                            }}
                        >
                            {departments.map(dept => (
                                <option key={dept} value={dept}>
                                    {dept}
                                </option>
                            ))}
                        </select>
                        {errors.department && <span className="error-message">{errors.department}</span>}
                    </div>

                    {/* Salary Field */}
                    <div className="form-group">
                        <label htmlFor="salary" className="form-label">
                            Salary
                        </label>
                        <div className="input-with-icon">
                            <span className="input-icon">$</span>
                            <input
                                type="number"
                                id="salary"
                                name="salary"
                                value={formData.salary}
                                onChange={handleChange}
                                placeholder="Enter salary"
                                className={`form-input ${errors.salary ? 'error' : ''}`}
                                disabled={isSubmitting}
                                min="0"
                                step="1000"
                            />
                        </div>
                        {errors.salary && <span className="error-message">{errors.salary}</span>}
                    </div>

                    {/* Email Field */}
                    <div className="form-group">
                        <label htmlFor="email" className="form-label">
                            Email
                        </label>
                        <input
                            type="email"
                            id="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            placeholder="Enter email address"
                            className={`form-input ${errors.email ? 'error' : ''}`}
                            disabled={isSubmitting}
                        />
                        {errors.email && <span className="error-message">{errors.email}</span>}
                    </div>

                    {/* Phone Field */}
                    <div className="form-group">
                        <label htmlFor="phone" className="form-label">
                            Phone
                        </label>
                        <input
                            type="tel"
                            id="phone"
                            name="phone"
                            value={formData.phone}
                            onChange={handleChange}
                            placeholder="Enter phone number"
                            className={`form-input ${errors.phone ? 'error' : ''}`}
                            disabled={isSubmitting}
                        />
                        {errors.phone && <span className="error-message">{errors.phone}</span>}
                    </div>
                </div>

                <div className="form-actions">
                    <button
                        type="submit"
                        className="btn btn-primary"
                        disabled={isSubmitting}
                    >
                        {isSubmitting ? (
                            <>
                                <span className="spinner"></span>
                                Processing...
                            </>
                        ) : (
                            employee ? 'Update Employee' : 'Add Employee'
                        )}
                    </button>
                    
                    {employee && (
                        <button
                            type="button"
                            onClick={onCancel}
                            className="btn btn-secondary"
                            disabled={isSubmitting}
                        >
                            Cancel
                        </button>
                    )}
                </div>
            </form>
        </div>
    );
};

export default EmployeeForm;
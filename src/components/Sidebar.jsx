import React, { useState } from 'react';
import { UserPlus } from 'lucide-react';

const Sidebar = ({ onAddUser }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    role: 'Member',
    department: 'Engineering',
    phone: '',
    isActive: true,
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'radio' ? value === 'true' : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email) {
      alert('Name and Email are required.');
      return;
    }
    
    // Create new user object with unique ID
    const newUser = {
      ...formData,
      id: Date.now(),
      avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(formData.name)}&background=random&color=fff`
    };

    onAddUser(newUser);

    // Reset form
    setFormData({
      name: '',
      email: '',
      role: 'Member',
      department: 'Engineering',
      phone: '',
      isActive: true,
    });
  };

  return (
    <aside className="sidebar-container glass-card">
      <div className="sidebar-header">
        <div className="icon-wrapper">
          <UserPlus size={24} color="var(--primary-color)" />
        </div>
        <h2>Add New User</h2>
      </div>

      <form className="add-user-form" onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Full Name</label>
          <input
            type="text"
            name="name"
            placeholder="e.g. Jane Doe"
            value={formData.name}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label>Email Address</label>
          <input
            type="email"
            name="email"
            placeholder="e.g. jane@company.com"
            value={formData.email}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-row">
          <div className="form-group half">
            <label>Role</label>
            <select name="role" value={formData.role} onChange={handleChange}>
              <option value="Admin">Admin</option>
              <option value="Manager">Manager</option>
              <option value="Member">Member</option>
              <option value="Guest">Guest</option>
            </select>
          </div>

          <div className="form-group half">
            <label>Department</label>
            <select name="department" value={formData.department} onChange={handleChange}>
              <option value="Engineering">Engineering</option>
              <option value="Design">Design</option>
              <option value="Marketing">Marketing</option>
              <option value="Sales">Sales</option>
              <option value="HR">HR</option>
            </select>
          </div>
        </div>

        <div className="form-group">
          <label>Phone Number</label>
          <input
            type="tel"
            name="phone"
            placeholder="e.g. +1 234 567 8900"
            value={formData.phone}
            onChange={handleChange}
          />
        </div>

        <div className="form-group radio-group">
          <label>Status</label>
          <div className="radio-options">
            <label className="radio-label">
              <input
                type="radio"
                name="isActive"
                value="true"
                checked={formData.isActive === true}
                onChange={handleChange}
              />
              <span className="radio-custom"></span>
              Active
            </label>
            <label className="radio-label">
              <input
                type="radio"
                name="isActive"
                value="false"
                checked={formData.isActive === false}
                onChange={handleChange}
              />
              <span className="radio-custom"></span>
              Inactive
            </label>
          </div>
        </div>

        <button type="submit" className="btn-primary full-width">
          Add User
        </button>
      </form>
    </aside>
  );
};

export default Sidebar;

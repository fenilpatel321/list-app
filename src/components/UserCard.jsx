import React from 'react';
import { Mail, Phone, Building2, Briefcase, Trash2, Power } from 'lucide-react';

const UserCard = ({ user, onToggleStatus, onDelete }) => {
  return (
    <div className="user-card glass-card">
      <div className="card-header">
        <img src={user.avatar} alt={user.name} className="user-avatar" />
        <div className="status-badge-container">
          <span className={`status-badge ${user.isActive ? 'active' : 'inactive'}`}>
            {user.isActive ? 'Active' : 'Inactive'}
          </span>
        </div>
      </div>

      <div className="card-body">
        <h3 className="user-name">{user.name}</h3>
        <p className="user-role-dept">
          <Briefcase size={14} /> {user.role} &bull; <Building2 size={14} /> {user.department}
        </p>

        <div className="contact-info">
          <div className="info-row">
            <Mail size={16} className="icon" />
            <span className="truncate">{user.email}</span>
          </div>
          <div className="info-row">
            <Phone size={16} className="icon" />
            <span>{user.phone || 'N/A'}</span>
          </div>
        </div>
      </div>

      <div className="card-actions">
        <button 
          className={`btn-action toggle ${user.isActive ? 'btn-warning' : 'btn-success'}`}
          onClick={() => onToggleStatus(user.id)}
          title={user.isActive ? "Deactivate User" : "Activate User"}
        >
          <Power size={18} />
          {user.isActive ? 'Deactivate' : 'Activate'}
        </button>
        <button 
          className="btn-action delete btn-danger"
          onClick={() => onDelete(user.id)}
          title="Delete User"
        >
          <Trash2 size={18} />
        </button>
      </div>
    </div>
  );
};

export default UserCard;

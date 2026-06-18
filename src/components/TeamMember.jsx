import React from 'react';

const TeamMember = ({ member, onToggleStatus, onDelete }) => {
  return (
    <div className={`member-card ${member.isActive ? 'active-member' : 'inactive-member'}`}>
      <div className="member-info">
        <h3 className="member-name">{member.name}</h3>
        <p className="member-email"><strong>Email:</strong> {member.email}</p>
        <p className="member-status">
          <strong>Status:</strong> {member.isActive ? 'Active' : 'Inactive'}
        </p>
      </div>
      <div className="member-actions">
        <button 
          className="btn-toggle" 
          onClick={() => onToggleStatus(member.id)}
        >
          {member.isActive ? 'Set Inactive' : 'Set Active'}
        </button>
        <button 
          className="btn-delete" 
          onClick={() => onDelete(member.id)}
        >
          Delete
        </button>
      </div>
    </div>
  );
};

export default TeamMember;

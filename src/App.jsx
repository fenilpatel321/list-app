import React, { useState, useEffect } from 'react';
import { Users, UserCheck, UserMinus, Network, Moon, Sun } from 'lucide-react';
import Sidebar from './components/Sidebar';
import SearchBar from './components/SearchBar';
import UserCard from './components/UserCard';
import './index.css';

function App() {
  // Initial dummy data
  const [users, setUsers] = useState([
    {
      id: 1,
      name: 'Alice Freeman',
      email: 'alice.f@example.com',
      role: 'Admin',
      department: 'Engineering',
      phone: '+1 234-567-8901',
      isActive: true,
      avatar: 'https://ui-avatars.com/api/?name=Alice+Freeman&background=6366f1&color=fff'
    },
    {
      id: 2,
      name: 'Bob Smith',
      email: 'bob.s@example.com',
      role: 'Manager',
      department: 'Sales',
      phone: '+1 234-567-8902',
      isActive: false,
      avatar: 'https://ui-avatars.com/api/?name=Bob+Smith&background=ec4899&color=fff'
    },
    {
      id: 3,
      name: 'Charlie Davis',
      email: 'charlie.d@example.com',
      role: 'Member',
      department: 'Design',
      phone: '+1 234-567-8903',
      isActive: true,
      avatar: 'https://ui-avatars.com/api/?name=Charlie+Davis&background=10b981&color=fff'
    }
  ]);

  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [isDarkMode, setIsDarkMode] = useState(false);

  useEffect(() => {
    if (isDarkMode) {
      document.body.classList.add('dark-mode');
    } else {
      document.body.classList.remove('dark-mode');
    }
  }, [isDarkMode]);

  // Handlers
  const handleAddUser = (newUser) => {
    setUsers([...users, newUser]);
  };

  const handleToggleStatus = (id) => {
    setUsers(users.map(user => 
      user.id === id ? { ...user, isActive: !user.isActive } : user
    ));
  };

  const handleDeleteUser = (id) => {
    setUsers(users.filter(user => user.id !== id));
  };

  // Derived State (Statistics)
  const totalUsers = users.length;
  const activeUsers = users.filter(u => u.isActive).length;
  const inactiveUsers = totalUsers - activeUsers;
  const uniqueDepartments = new Set(users.map(u => u.department)).size;

  // Filtering
  const filteredUsers = users.filter(user => {
    const matchesSearch = user.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = 
      statusFilter === 'All' ? true :
      statusFilter === 'Active' ? user.isActive :
      !user.isActive;
    
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="dashboard-container">
      {/* Top Gradient Header */}
      <div className="gradient-header"></div>
      
      <div className="dashboard-layout">
        {/* Left Sidebar */}
        <Sidebar onAddUser={handleAddUser} />

        {/* Main Content Area */}
        <main className="main-content">
          <header className="page-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <h1>User Management</h1>
              <p>Manage your team members and their account permissions here.</p>
            </div>
            <button 
              onClick={() => setIsDarkMode(!isDarkMode)} 
              className="btn-action glass-card"
              style={{ padding: '0.75rem', borderRadius: '50%', background: 'var(--card-bg)', color: 'var(--text-main)', border: '1px solid var(--card-border)' }}
            >
              {isDarkMode ? <Sun size={24} /> : <Moon size={24} />}
            </button>
          </header>

          {/* Top Statistics Cards */}
          <section className="stats-grid">
            <div className="stat-card glass-card">
              <div className="stat-icon" style={{ background: 'rgba(99, 102, 241, 0.1)', color: '#6366f1' }}>
                <Users size={24} />
              </div>
              <div className="stat-info">
                <h3>Total Users</h3>
                <p className="stat-value">{totalUsers}</p>
              </div>
            </div>
            
            <div className="stat-card glass-card">
              <div className="stat-icon" style={{ background: 'rgba(16, 185, 129, 0.1)', color: '#10b981' }}>
                <UserCheck size={24} />
              </div>
              <div className="stat-info">
                <h3>Active</h3>
                <p className="stat-value">{activeUsers}</p>
              </div>
            </div>
            
            <div className="stat-card glass-card">
              <div className="stat-icon" style={{ background: 'rgba(239, 68, 68, 0.1)', color: '#ef4444' }}>
                <UserMinus size={24} />
              </div>
              <div className="stat-info">
                <h3>Inactive</h3>
                <p className="stat-value">{inactiveUsers}</p>
              </div>
            </div>
            
            <div className="stat-card glass-card">
              <div className="stat-icon" style={{ background: 'rgba(245, 158, 11, 0.1)', color: '#f59e0b' }}>
                <Network size={24} />
              </div>
              <div className="stat-info">
                <h3>Departments</h3>
                <p className="stat-value">{uniqueDepartments}</p>
              </div>
            </div>
          </section>

          {/* Search & Filter Section */}
          <SearchBar 
            searchQuery={searchQuery} 
            setSearchQuery={setSearchQuery} 
            statusFilter={statusFilter}
            setStatusFilter={setStatusFilter}
          />

          {/* Users Grid */}
          <section className="users-section">
            {filteredUsers.length === 0 ? (
              <div className="empty-state glass-card">
                <div className="empty-icon">
                  <Users size={48} />
                </div>
                <h2>No Users Found</h2>
                <p>Try adjusting your search filters or add a new user from the sidebar.</p>
              </div>
            ) : (
              <div className="users-grid">
                {filteredUsers.map(user => (
                  <UserCard 
                    key={user.id} 
                    user={user} 
                    onToggleStatus={handleToggleStatus}
                    onDelete={handleDeleteUser}
                  />
                ))}
              </div>
            )}
          </section>
        </main>
      </div>
    </div>
  );
}

export default App;

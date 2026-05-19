import { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

function Dashboard() {
  const [complaints, setComplaints] = useState([]);
  const [locationSearch, setLocationSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('');

  const fetchComplaints = async () => {
    try {
      const token = localStorage.getItem('token');
      const url = locationSearch ? `/api/complaints/search?location=${locationSearch}` : '/api/complaints';
      const res = await axios.get(url, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setComplaints(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchComplaints();
  }, [locationSearch]);

  const updateStatus = async (id, status) => {
    try {
      const token = localStorage.getItem('token');
      await axios.put(`/api/complaints/${id}`, { status }, {
        headers: { Authorization: `Bearer ${token}` }
      });
      fetchComplaints();
    } catch (err) {
      console.error(err);
    }
  };

  const filteredComplaints = categoryFilter ? complaints.filter(c => c.category === categoryFilter) : complaints;

  return (
    <div>
      <div className="flex justify-between items-center mb-4">
        <h2>Dashboard</h2>
        <Link to="/create" className="btn">Register Complaint</Link>
      </div>

      <div className="glass-panel mb-4">
        <div className="flex gap-2">
          <input 
            type="text" 
            placeholder="Search by Location..." 
            className="form-control" 
            value={locationSearch} 
            onChange={(e) => setLocationSearch(e.target.value)} 
          />
          <select 
            className="form-control" 
            value={categoryFilter} 
            onChange={(e) => setCategoryFilter(e.target.value)}
          >
            <option value="">All Categories</option>
            <option value="Water Supply">Water Supply</option>
            <option value="Electricity">Electricity</option>
            <option value="Sanitation">Sanitation</option>
            <option value="Roads">Roads</option>
          </select>
        </div>
      </div>

      <div className="grid">
        {filteredComplaints.map(c => (
          <div key={c._id} className="card">
            <h3>{c.title}</h3>
            <p className="text-muted mt-2">{c.description}</p>
            <div className="flex justify-between mt-4">
              <span className="badge badge-pending">{c.category}</span>
              <span className="badge badge-resolved">{c.location}</span>
            </div>
            <div className="mt-4 flex items-center justify-between">
              <strong>Status: {c.status}</strong>
              <select 
                className="form-control" 
                style={{ width: 'auto', padding: '0.25rem 0.5rem' }} 
                value={c.status}
                onChange={(e) => updateStatus(c._id, e.target.value)}
              >
                <option value="Pending">Pending</option>
                <option value="In Progress">In Progress</option>
                <option value="Resolved">Resolved</option>
              </select>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Dashboard;

import { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

function CreateComplaint() {
  const [formData, setFormData] = useState({
    name: '', email: '', title: '', description: '', category: 'Water Supply', location: ''
  });
  const [aiAnalysis, setAiAnalysis] = useState(null);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleAnalyze = async () => {
    setLoading(true);
    try {
      const token = localStorage.getItem('token');
      const res = await axios.post('/api/ai/analyze', formData, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setAiAnalysis(res.data);
    } catch (err) {
      console.error(err);
      alert('AI Analysis failed');
    }
    setLoading(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem('token');
      await axios.post('/api/complaints', formData, {
        headers: { Authorization: `Bearer ${token}` }
      });
      navigate('/');
    } catch (err) {
      alert(err.response?.data?.error || 'Failed to submit');
    }
  };

  return (
    <div className="glass-panel" style={{ maxWidth: '800px', margin: '0 auto' }}>
      <h2 className="mb-4">Register New Complaint</h2>
      <div className="grid">
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Name</label>
            <input type="text" name="name" className="form-control" onChange={handleChange} required />
          </div>
          <div className="form-group">
            <label className="form-label">Email</label>
            <input type="email" name="email" className="form-control" onChange={handleChange} required />
          </div>
          <div className="form-group">
            <label className="form-label">Title</label>
            <input type="text" name="title" className="form-control" onChange={handleChange} required />
          </div>
          <div className="form-group">
            <label className="form-label">Category</label>
            <select name="category" className="form-control" onChange={handleChange}>
              <option value="Water Supply">Water Supply</option>
              <option value="Electricity">Electricity</option>
              <option value="Sanitation">Sanitation</option>
              <option value="Roads">Roads</option>
            </select>
          </div>
          <div className="form-group">
            <label className="form-label">Location</label>
            <input type="text" name="location" className="form-control" onChange={handleChange} required />
          </div>
          <div className="form-group">
            <label className="form-label">Description</label>
            <textarea name="description" className="form-control" rows="4" onChange={handleChange} required></textarea>
          </div>
          <div className="flex gap-2">
            <button type="button" className="btn btn-outline" onClick={handleAnalyze} disabled={loading}>
              {loading ? 'Analyzing...' : '✨ AI Analyze'}
            </button>
            <button type="submit" className="btn">Submit Complaint</button>
          </div>
        </form>

        <div>
          {aiAnalysis && (
            <div className="ai-box">
              <h3>✨ AI Analysis Results</h3>
              <p><strong>Priority:</strong> <span className="badge badge-high">{aiAnalysis.priority}</span></p>
              <p className="mt-2"><strong>Suggested Department:</strong> {aiAnalysis.department}</p>
              <p className="mt-2"><strong>Summary:</strong> {aiAnalysis.summary}</p>
              <p className="mt-2"><strong>Auto-Response:</strong> {aiAnalysis.responseMessage}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default CreateComplaint;

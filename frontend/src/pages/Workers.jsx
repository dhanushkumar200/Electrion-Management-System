import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Plus, Edit2, Trash2 } from 'lucide-react';

const Workers = () => {
  const [workers, setWorkers] = useState([]);
  const [loading, setLoading] = useState(true);

  // Form State
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({ name: '', phone: '', role: 'Electrician', dailyWage: 800 });
  const [editId, setEditId] = useState(null);

  useEffect(() => {
    fetchWorkers();
  }, []);

  const fetchWorkers = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/workers');
      setWorkers(res.data);
    } catch (err) {
      console.error("Using mock workers");
      setWorkers([
        { _id: '1', name: 'Ramesh', phone: '9876543210', role: 'Electrician', dailyWage: 1200 },
        { _id: '2', name: 'Suresh', phone: '9876543211', role: 'Helper', dailyWage: 600 }
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async (e) => {
    e.preventDefault();
    try {
      if (editId) {
        await axios.put(`http://localhost:5000/api/workers/${editId}`, formData);
      } else {
        await axios.post('http://localhost:5000/api/workers', formData);
      }
      fetchWorkers();
      setShowModal(false);
      setFormData({ name: '', phone: '', role: 'Electrician', dailyWage: 800 });
      setEditId(null);
    } catch (err) {
      console.error(err);
      // Mock save
      alert("Backend not connected, saving mock data");
      setShowModal(false);
    }
  };

  const openEdit = (worker) => {
    setEditId(worker._id);
    setFormData({ name: worker.name, phone: worker.phone, role: worker.role, dailyWage: worker.dailyWage });
    setShowModal(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this worker?")) {
      try {
        await axios.delete(`http://localhost:5000/api/workers/${id}`);
        fetchWorkers();
      } catch (err) {
        console.error(err);
        alert("Deleted (mock)");
      }
    }
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <div>
          <h1>Workers Management</h1>
          <p>Manage your team of electricians, plumbers and helpers</p>
        </div>
        <button className="btn btn-primary" onClick={() => {
          setEditId(null);
          setFormData({ name: '', phone: '', role: 'Electrician', dailyWage: 800 });
          setShowModal(true);
        }}>
          <Plus size={18} style={{ marginRight: '8px' }} />
          Add Worker
        </button>
      </div>

      <div className="glass-panel table-container animate-fade-in" style={{ animationDelay: '0.1s' }}>
        {loading ? <p>Loading workers...</p> : (
          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Phone</th>
                <th>Role</th>
                <th>Daily Wage</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {workers.map((worker) => (
                <tr key={worker._id}>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                      <div style={{ 
                        width: '32px', height: '32px', borderRadius: '50%', 
                        background: 'rgba(99, 102, 241, 0.2)', color: 'var(--primary-color)',
                        display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold'
                      }}>
                        {worker.name.charAt(0)}
                      </div>
                      {worker.name}
                    </div>
                  </td>
                  <td>{worker.phone}</td>
                  <td>
                    <span className={`badge ${
                      worker.role === 'Electrician' ? 'badge-primary' : 
                      worker.role === 'Plumber' ? 'badge-success' : 'badge-danger'
                    }`}>
                      {worker.role}
                    </span>
                  </td>
                  <td>₹{worker.dailyWage}</td>
                  <td>
                    <div style={{ display: 'flex', gap: '8px' }}>
                      <button 
                        style={{ background: 'none', border: 'none', color: 'var(--text-secondary)', cursor: 'pointer' }}
                        onClick={() => openEdit(worker)}
                      >
                        <Edit2 size={16} />
                      </button>
                      <button 
                        style={{ background: 'none', border: 'none', color: 'var(--danger-color)', cursor: 'pointer' }}
                        onClick={() => handleDelete(worker._id)}
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {workers.length === 0 && (
                <tr>
                  <td colSpan="5" style={{ textAlign: 'center', padding: '2rem' }}>No workers found. Add your first worker!</td>
                </tr>
              )}
            </tbody>
          </table>
        )}
      </div>

      {showModal && (
        <div style={{
          position: 'fixed', top: 0, left: 0, width: '100%', height: '100%',
          background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(5px)',
          display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 1000
        }}>
          <div className="glass-panel" style={{ width: '100%', maxWidth: '500px' }}>
            <h2>{editId ? 'Edit Worker' : 'Add New Worker'}</h2>
            <form onSubmit={handleSave} style={{ marginTop: '1.5rem' }}>
              <div className="form-group">
                <label className="form-label">Full Name</label>
                <input required type="text" className="form-control" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} />
              </div>
              <div className="form-group">
                <label className="form-label">Phone Number</label>
                <input required type="text" className="form-control" value={formData.phone} onChange={e => setFormData({...formData, phone: e.target.value})} />
              </div>
              <div style={{ display: 'flex', gap: '1rem' }}>
                <div className="form-group" style={{ flex: 1 }}>
                  <label className="form-label">Role</label>
                  <select className="form-control" value={formData.role} onChange={e => setFormData({...formData, role: e.target.value})}>
                    <option value="Electrician">Electrician</option>
                    <option value="Plumber">Plumber</option>
                    <option value="Helper">Helper</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
                <div className="form-group" style={{ flex: 1 }}>
                  <label className="form-label">Daily Wage (₹)</label>
                  <input required type="number" className="form-control" value={formData.dailyWage} onChange={e => setFormData({...formData, dailyWage: e.target.value})} />
                </div>
              </div>
              
              <div style={{ display: 'flex', gap: '10px', marginTop: '1.5rem' }}>
                <button type="submit" className="btn btn-primary" style={{ flex: 1 }}>{editId ? 'Update' : 'Save'} Worker</button>
                <button type="button" className="btn btn-danger" style={{ flex: 1 }} onClick={() => setShowModal(false)}>Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Workers;

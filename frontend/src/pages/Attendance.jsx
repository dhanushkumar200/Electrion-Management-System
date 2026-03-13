import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Calendar, CheckCircle, XCircle } from 'lucide-react';

const Attendance = () => {
  const [workers, setWorkers] = useState([]);
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchWorkers();
  }, [date]); // Optionally fetch attendance specific to date, simple version fetches workers then maps

  const fetchWorkers = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/workers');
      // For a real app, we'd also fetch attendance for the selected date and map statuses
      setWorkers(res.data.map(w => ({...w, status: 'Not Marked'})));
    } catch (err) {
      // Mock data
      setWorkers([
        { _id: '1', name: 'Ramesh', role: 'Electrician', status: 'Present' },
        { _id: '2', name: 'Suresh', role: 'Helper', status: 'Absent' }
      ]);
    } finally {
      setLoading(false);
    }
  };

  const markAttendance = async (workerId, status) => {
    try {
      await axios.post('http://localhost:5000/api/attendance', {
        workerId,
        date,
        status
      });
      fetchWorkers();
    } catch (err) {
      console.log("Mock update");
      setWorkers(workers.map(w => w._id === workerId ? { ...w, status } : w));
    }
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <div>
          <h1>Daily Attendance</h1>
          <p>Mark attendance for workers. Colors indicate status.</p>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <Calendar size={20} color="var(--text-muted)" />
          <input 
            type="date" 
            className="form-control" 
            value={date} 
            onChange={(e) => setDate(e.target.value)}
            style={{ width: '180px' }}
          />
        </div>
      </div>

      <div style={{ display: 'flex', gap: '20px', marginBottom: '1.5rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
          <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: 'var(--secondary-color)' }}></div>
          <span style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>Present</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
          <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: 'var(--danger-color)' }}></div>
          <span style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>Absent</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
          <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: 'var(--text-muted)' }}></div>
          <span style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>Not Marked</span>
        </div>
      </div>

      <div className="glass-panel table-container animate-fade-in" style={{ animationDelay: '0.1s' }}>
        {loading ? <p>Loading...</p> : (
          <table>
            <thead>
              <tr>
                <th>Worker</th>
                <th>Role</th>
                <th>Status for {date}</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {workers.map((worker) => (
                <tr key={worker._id}>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                      <div style={{ 
                        width: '8px', height: '40px', borderRadius: '4px',
                        background: worker.status === 'Present' ? 'var(--secondary-color)' : 
                                    worker.status === 'Absent' ? 'var(--danger-color)' : 'var(--text-muted)'
                      }}></div>
                      {worker.name}
                    </div>
                  </td>
                  <td>{worker.role}</td>
                  <td>
                    <span style={{ 
                      color: worker.status === 'Present' ? 'var(--secondary-color)' : 
                             worker.status === 'Absent' ? 'var(--danger-color)' : 'var(--text-muted)',
                      fontWeight: 600
                    }}>
                      {worker.status}
                    </span>
                  </td>
                  <td>
                    <div style={{ display: 'flex', gap: '10px' }}>
                      <button 
                        className={`btn ${worker.status === 'Present' ? 'btn-success' : ''}`}
                        style={{ padding: '0.5rem 1rem', background: worker.status !== 'Present' ? 'rgba(16, 185, 129, 0.2)' : '', color: worker.status !== 'Present' ? '#10b981' : 'white', border: worker.status !== 'Present' ? '1px solid rgba(16, 185, 129, 0.3)' : 'none' }}
                        onClick={() => markAttendance(worker._id, 'Present')}
                      >
                        <CheckCircle size={16} style={{ marginRight: '5px' }} /> Present
                      </button>
                      
                      <button 
                        className={`btn ${worker.status === 'Absent' ? 'btn-danger' : ''}`}
                        style={{ padding: '0.5rem 1rem', background: worker.status !== 'Absent' ? 'rgba(239, 68, 68, 0.2)' : '', color: worker.status !== 'Absent' ? '#ef4444' : 'white', border: worker.status !== 'Absent' ? '1px solid rgba(239, 68, 68, 0.3)' : 'none' }}
                        onClick={() => markAttendance(worker._id, 'Absent')}
                      >
                        <XCircle size={16} style={{ marginRight: '5px' }} /> Absent
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

export default Attendance;

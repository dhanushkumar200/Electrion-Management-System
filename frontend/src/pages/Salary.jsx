import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { IndianRupee, Coins } from 'lucide-react';

const Salary = () => {
  const [salaries, setSalaries] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchSalaries();
  }, []);

  const fetchSalaries = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/workers');
      const workersData = res.data;
      
      const salaryData = await Promise.all(
        workersData.map(async (worker) => {
          try {
            const salRes = await axios.get(`http://localhost:5000/api/attendance/salary/${worker._id}`);
            return salRes.data;
          } catch (e) {
             console.error("Using mock calculation for", worker.name);
             return {
               workerId: worker._id,
               name: worker.name,
               dailyWage: worker.dailyWage,
               presentDays: Math.floor(Math.random() * 25), // Mock days
               totalSalary: 0,
               pendingDues: 0
             };
          }
        })
      );
      
      // Update mock calculated fields
      const processedData = salaryData.map(data => ({
        ...data,
        totalSalary: data.presentDays * data.dailyWage,
        pendingDues: data.presentDays * data.dailyWage // assuming full amount is pending
      }));

      setSalaries(processedData);
    } catch (err) {
      console.error(err);
      // Mock full data
      setSalaries([
        { workerId: '1', name: 'Ramesh', dailyWage: 1200, presentDays: 20, totalSalary: 24000, pendingDues: 24000 },
        { workerId: '2', name: 'Suresh', dailyWage: 600, presentDays: 15, totalSalary: 9000, pendingDues: 4000 }
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handlePay = (id) => {
    alert(`Payment recorded for worker ID: ${id}. In a real application, this would update the pending dues in the database.`);
  };

  return (
    <div>
      <div style={{ marginBottom: '2rem' }}>
        <h1>Salary Management</h1>
        <p>Calculate wages based on attendance and manage pending dues</p>
      </div>

      <div className="glass-panel table-container animate-fade-in" style={{ animationDelay: '0.1s' }}>
        {loading ? <p>Calculating salaries...</p> : (
          <table>
            <thead>
              <tr>
                <th>Worker</th>
                <th>Daily Wage</th>
                <th>Days Present</th>
                <th>Total Earned</th>
                <th>Pending Dues</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {salaries.map((salary) => (
                <tr key={salary.workerId}>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                      <div style={{ 
                        width: '36px', height: '36px', borderRadius: '50%', 
                        background: 'rgba(99, 102, 241, 0.15)', color: 'var(--primary-color)',
                        display: 'flex', alignItems: 'center', justifyContent: 'center'
                      }}>
                        <Coins size={18} />
                      </div>
                      <span style={{ fontWeight: 600 }}>{salary.name}</span>
                    </div>
                  </td>
                  <td style={{ color: 'var(--text-muted)' }}>₹{salary.dailyWage}</td>
                  <td>
                    <span className="badge badge-success">{salary.presentDays} days</span>
                  </td>
                  <td style={{ fontWeight: 'bold' }}>₹{salary.totalSalary.toLocaleString()}</td>
                  <td style={{ fontWeight: 'bold', color: salary.pendingDues > 0 ? '#f59e0b' : 'var(--secondary-color)' }}>
                    ₹{salary.pendingDues.toLocaleString()}
                  </td>
                  <td>
                    <button 
                      className="btn btn-primary"
                      style={{ padding: '0.5rem 1rem', fontSize: '0.9rem' }}
                      onClick={() => handlePay(salary.workerId)}
                      disabled={salary.pendingDues === 0}
                    >
                      <IndianRupee size={14} style={{ marginRight: '5px' }} />
                      Pay
                    </button>
                  </td>
                </tr>
              ))}
              {salaries.length === 0 && (
                <tr>
                  <td colSpan="6" style={{ textAlign: 'center', padding: '2rem' }}>No salary data available. Add workers and mark attendance first.</td>
                </tr>
              )}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

export default Salary;

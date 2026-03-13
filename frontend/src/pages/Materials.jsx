import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Plus, ShoppingCart, Trash2 } from 'lucide-react';

const Materials = () => {
  const [materials, setMaterials] = useState([]);
  const [loading, setLoading] = useState(true);

  // Form State
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({ shopName: '', itemName: '', quantity: 1, price: 0 });

  useEffect(() => {
    fetchMaterials();
  }, []);

  const fetchMaterials = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/materials');
      setMaterials(res.data);
    } catch (err) {
      console.error("Using mock materials");
      setMaterials([
        { _id: '1', shopName: 'MK Electricals', itemName: 'Wires 2.5mm', quantity: 5, price: 850, totalCost: 4250, purchaseDate: new Date().toISOString() },
        { _id: '2', shopName: 'Ravi Hardware', itemName: 'PVC Pipes', quantity: 10, price: 120, totalCost: 1200, purchaseDate: new Date().toISOString() }
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:5000/api/materials', formData);
      fetchMaterials();
      setShowModal(false);
      setFormData({ shopName: '', itemName: '', quantity: 1, price: 0 });
    } catch (err) {
      console.error(err);
      alert("Mock material saved");
      setShowModal(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Delete this material record?")) {
      try {
        await axios.delete(`http://localhost:5000/api/materials/${id}`);
        fetchMaterials();
      } catch (err) {
        console.error(err);
        alert("Deleted (mock)");
      }
    }
  };

  const totalExpense = materials.reduce((sum, item) => sum + (item.totalCost || 0), 0);

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <div>
          <h1>Materials & Expenses</h1>
          <p>Track electrical materials purchased from shops</p>
        </div>
        <div style={{ display: 'flex', gap: '15px', alignItems: 'center' }}>
          <div className="glass-panel" style={{ padding: '0.5rem 1.5rem', display: 'flex', gap: '10px', alignItems: 'center' }}>
            <span style={{ color: 'var(--text-muted)' }}>Total:</span>
            <span style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--danger-color)' }}>₹{totalExpense.toLocaleString()}</span>
          </div>
          <button className="btn btn-primary" onClick={() => setShowModal(true)}>
            <Plus size={18} style={{ marginRight: '8px' }} />
            Add Material
          </button>
        </div>
      </div>

      <div className="glass-panel table-container animate-fade-in" style={{ animationDelay: '0.1s' }}>
        {loading ? <p>Loading materials...</p> : (
          <table>
            <thead>
              <tr>
                <th>Item Details</th>
                <th>Shop Name</th>
                <th>Date</th>
                <th>Qty x Price</th>
                <th>Total Cost</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {materials.map((mat) => (
                <tr key={mat._id}>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                      <div style={{ 
                        width: '36px', height: '36px', borderRadius: '8px', 
                        background: 'rgba(245, 158, 11, 0.15)', color: '#f59e0b',
                        display: 'flex', alignItems: 'center', justifyContent: 'center'
                      }}>
                        <ShoppingCart size={18} />
                      </div>
                      <span style={{ fontWeight: 500 }}>{mat.itemName}</span>
                    </div>
                  </td>
                  <td>{mat.shopName}</td>
                  <td>{new Date(mat.purchaseDate).toLocaleDateString()}</td>
                  <td style={{ color: 'var(--text-muted)' }}>{mat.quantity} x ₹{mat.price}</td>
                  <td style={{ fontWeight: 600, color: 'var(--danger-color)' }}>₹{mat.totalCost.toLocaleString()}</td>
                  <td>
                    <button 
                      style={{ background: 'none', border: 'none', color: 'var(--danger-color)', cursor: 'pointer', padding: '5px' }}
                      onClick={() => handleDelete(mat._id)}
                    >
                      <Trash2 size={16} />
                    </button>
                  </td>
                </tr>
              ))}
              {materials.length === 0 && (
                <tr>
                  <td colSpan="6" style={{ textAlign: 'center', padding: '2rem' }}>No materials track. Start adding your expenses.</td>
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
            <h2>Record Material Purchase</h2>
            <form onSubmit={handleSave} style={{ marginTop: '1.5rem' }}>
              <div className="form-group">
                <label className="form-label">Shop Name</label>
                <input required type="text" className="form-control" placeholder="e.g. MK Electricals" value={formData.shopName} onChange={e => setFormData({...formData, shopName: e.target.value})} />
              </div>
              <div className="form-group">
                <label className="form-label">Item Name</label>
                <input required type="text" className="form-control" placeholder="e.g. Wires (2.5 sqmm)" value={formData.itemName} onChange={e => setFormData({...formData, itemName: e.target.value})} />
              </div>
              <div style={{ display: 'flex', gap: '1rem' }}>
                <div className="form-group" style={{ flex: 1 }}>
                  <label className="form-label">Quantity</label>
                  <input required type="number" min="1" className="form-control" value={formData.quantity} onChange={e => setFormData({...formData, quantity: e.target.value})} />
                </div>
                <div className="form-group" style={{ flex: 1 }}>
                  <label className="form-label">Price per Unit (₹)</label>
                  <input required type="number" min="0" className="form-control" value={formData.price} onChange={e => setFormData({...formData, price: e.target.value})} />
                </div>
              </div>
              
              <div style={{ padding: '1rem', background: 'rgba(255,255,255,0.02)', borderRadius: '8px', marginBottom: '1.5rem', display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: 'var(--text-muted)' }}>Calculated Total:</span>
                <span style={{ fontWeight: 'bold', fontSize: '1.1rem' }}>₹{(formData.quantity * formData.price).toLocaleString()}</span>
              </div>

              <div style={{ display: 'flex', gap: '10px' }}>
                <button type="submit" className="btn btn-primary" style={{ flex: 1 }}>Save Record</button>
                <button type="button" className="btn btn-danger" style={{ flex: 1 }} onClick={() => setShowModal(false)}>Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Materials;

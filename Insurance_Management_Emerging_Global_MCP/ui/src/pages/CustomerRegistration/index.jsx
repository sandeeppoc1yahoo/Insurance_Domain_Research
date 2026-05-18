import { useState } from 'react';

export default function CustomerRegistration() {
  const [formData, setFormData] = useState({
    name: '', email: '', password: '', address: '', contact_number: '', nominee_name: '', relationship: ''
  });
  const [message, setMessage] = useState('');

  const handleChange = (e) => setFormData({...formData, [e.target.name]: e.target.value});

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch('http://localhost:8000/customers/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      const data = await response.json();
      if (response.ok) {
        setMessage(`Success! Customer ID: ${data.id}`);
        setFormData({ name: '', email: '', password: '', address: '', contact_number: '', nominee_name: '', relationship: '' });
      } else {
        setMessage(`Error: ${data.detail}`);
      }
    } catch (error) {
      setMessage('Network error. Is the Python API running?');
    }
  };

  return (
    <div className="animate-fade-in" style={{ maxWidth: '600px', margin: '0 auto', paddingTop: '40px' }}>
      <div className="glass-panel" style={{ padding: '32px' }}>
        <h2 style={{ marginBottom: '24px', fontSize: '1.5rem', color: 'white' }}>Register New Customer</h2>
        {message && <div style={{ padding: '12px', background: message.includes('Success') ? 'rgba(34, 197, 94, 0.2)' : 'rgba(239, 68, 68, 0.2)', color: message.includes('Success') ? '#4ade80' : '#f87171', borderRadius: '8px', marginBottom: '24px' }}>{message}</div>}
        
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div>
            <label>Full Name</label>
            <input type="text" name="name" value={formData.name} onChange={handleChange} required />
          </div>
          <div>
            <label>Email Address</label>
            <input type="email" name="email" value={formData.email} onChange={handleChange} required />
          </div>
          <div>
            <label>Password</label>
            <input type="password" name="password" value={formData.password} onChange={handleChange} required />
          </div>
          <div>
            <label>Address</label>
            <input type="text" name="address" value={formData.address} onChange={handleChange} required />
          </div>
          <div>
            <label>Contact Number</label>
            <input type="text" name="contact_number" value={formData.contact_number} onChange={handleChange} required />
          </div>
          <div>
            <label>Nominee Name</label>
            <input type="text" name="nominee_name" value={formData.nominee_name} onChange={handleChange} required />
          </div>
          <div>
            <label>Relationship with Nominee</label>
            <input type="text" name="relationship" value={formData.relationship} onChange={handleChange} required />
          </div>
          
          <button type="submit" style={{ marginTop: '16px' }}>Register Customer</button>
        </form>
      </div>
    </div>
  );
}

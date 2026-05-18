import { useState } from 'react';

export default function ViewCustomerDetails() {
  const [customerId, setCustomerId] = useState('');
  const [customer, setCustomer] = useState(null);
  const [error, setError] = useState('');

  const handleSearch = async (e) => {
    e.preventDefault();
    setError('');
    setCustomer(null);
    
    if (!customerId) return;

    try {
      const response = await fetch(`http://localhost:8000/customers/${customerId}`);
      const data = await response.json();
      
      if (response.ok) {
        setCustomer(data);
      } else {
        setError(`Error: ${data.detail || 'Customer not found'}`);
      }
    } catch (err) {
      setError('Network error. Is the Python API running?');
    }
  };

  return (
    <div className="animate-fade-in" style={{ maxWidth: '1000px', margin: '0 auto', paddingTop: '40px' }}>
      <div className="glass-panel" style={{ padding: '32px' }}>
        <h2 style={{ marginBottom: '24px', fontSize: '1.5rem', color: 'white' }}>View Customer Details</h2>
        
        <form onSubmit={handleSearch} style={{ display: 'flex', gap: '16px', marginBottom: '32px' }}>
          <div style={{ flex: 1 }}>
            <input 
              type="number" 
              value={customerId} 
              onChange={(e) => setCustomerId(e.target.value)} 
              placeholder="Enter Customer ID..."
              style={{ marginTop: 0 }}
            />
          </div>
          <button type="submit">Search</button>
        </form>

        {error && <div style={{ padding: '12px', background: 'rgba(239, 68, 68, 0.2)', color: '#f87171', borderRadius: '8px' }}>{error}</div>}

        {customer && (
          <div className="animate-fade-in">
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px', marginBottom: '32px' }}>
              <div>
                <h3 style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '4px' }}>Customer Name</h3>
                <p style={{ fontSize: '1.1rem', fontWeight: '500' }}>{customer.name}</p>
              </div>
              <div>
                <h3 style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '4px' }}>Email</h3>
                <p style={{ fontSize: '1.1rem', fontWeight: '500' }}>{customer.email}</p>
              </div>
              <div>
                <h3 style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '4px' }}>Contact Number</h3>
                <p style={{ fontSize: '1.1rem', fontWeight: '500' }}>{customer.contact_number}</p>
              </div>
              <div>
                <h3 style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '4px' }}>Address</h3>
                <p style={{ fontSize: '1.1rem', fontWeight: '500' }}>{customer.address}</p>
              </div>
              <div>
                <h3 style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '4px' }}>Nominee</h3>
                <p style={{ fontSize: '1.1rem', fontWeight: '500' }}>{customer.nominee_name} ({customer.relationship})</p>
              </div>
            </div>

            <h3 style={{ fontSize: '1.25rem', color: 'white', marginBottom: '16px', borderTop: '1px solid var(--card-border)', paddingTop: '24px' }}>Active Policies</h3>
            {customer.policies && customer.policies.length > 0 ? (
              <div style={{ overflowX: 'auto' }}>
                <table>
                  <thead>
                    <tr>
                      <th>Policy No.</th>
                      <th>Type</th>
                      <th>Title</th>
                      <th>Premium</th>
                      <th>Sum Assured</th>
                      <th>Term</th>
                      <th>Next Due</th>
                    </tr>
                  </thead>
                  <tbody>
                    {customer.policies.map(policy => (
                      <tr key={policy.id}>
                        <td>{policy.policy_number}</td>
                        <td>{policy.policy_type}</td>
                        <td>{policy.title}</td>
                        <td>₹{policy.premium}</td>
                        <td>₹{policy.sum_assured}</td>
                        <td>{policy.term} Years</td>
                        <td>{policy.next_due}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <p style={{ color: 'var(--text-secondary)' }}>No policies assigned yet.</p>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

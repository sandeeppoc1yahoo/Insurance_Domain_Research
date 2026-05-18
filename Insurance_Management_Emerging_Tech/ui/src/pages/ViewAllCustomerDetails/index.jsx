import { useState, useEffect } from 'react';

export default function ViewAllCustomerDetails() {
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchCustomers = async () => {
    try {
      const response = await fetch('http://localhost:8000/customers/');
      const data = await response.json();
      if (response.ok) {
        setCustomers(data);
      } else {
        setError(`Error: ${data.detail || 'Could not fetch customers'}`);
      }
    } catch (err) {
      setError('Network error. Is the Python API running?');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCustomers();
  }, []);

  return (
    <div className="animate-fade-in" style={{ maxWidth: '1200px', margin: '0 auto', paddingTop: '40px' }}>
      <div className="glass-panel" style={{ padding: '32px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
          <h2 style={{ fontSize: '1.5rem', color: 'white', margin: 0 }}>All Customer Details</h2>
          <button onClick={fetchCustomers} style={{ padding: '8px 16px' }}>Refresh</button>
        </div>
        
        {error && <div style={{ padding: '12px', background: 'rgba(239, 68, 68, 0.2)', color: '#f87171', borderRadius: '8px', marginBottom: '24px' }}>{error}</div>}

        {loading ? (
          <p style={{ color: 'var(--text-secondary)' }}>Loading customers...</p>
        ) : customers.length === 0 ? (
          <p style={{ color: 'var(--text-secondary)' }}>No customers found in the database.</p>
        ) : (
          <div style={{ overflowX: 'auto' }}>
            <table>
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Phone</th>
                  <th>Policies</th>
                  <th>Nominee</th>
                </tr>
              </thead>
              <tbody>
                {customers.map(customer => (
                  <tr key={customer.id}>
                    <td style={{ fontWeight: '600', color: 'white' }}>{customer.id}</td>
                    <td>{customer.name}</td>
                    <td>{customer.email}</td>
                    <td>{customer.contact_number}</td>
                    <td>
                      {customer.policies && customer.policies.length > 0 
                        ? <span style={{ padding: '4px 8px', background: 'rgba(99, 102, 241, 0.2)', color: '#818cf8', borderRadius: '4px', fontSize: '0.85rem', fontWeight: '500' }}>{customer.policies.length} Active</span>
                        : <span style={{ color: 'var(--text-secondary)' }}>None</span>
                      }
                    </td>
                    <td>{customer.nominee_name}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

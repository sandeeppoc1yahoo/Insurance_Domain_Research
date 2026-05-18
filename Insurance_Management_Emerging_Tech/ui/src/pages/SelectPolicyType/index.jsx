import { useState } from 'react';

const policies = {
  General: [
    { title: "Janand", sum_assured: "300000", premium: "1567", term: "2 Years" },
    { title: "BimaGold", sum_assured: "700000", premium: "3347", term: "3 Years" },
    { title: "ChildCareer", sum_assured: "1200000", premium: "5466", term: "5 Years" }
  ],
  Health: [
    { title: "Janand", sum_assured: "300000", premium: "1567", term: "2 Years" },
    { title: "BimaGold", sum_assured: "700000", premium: "3347", term: "3 Years" },
    { title: "ChildCareer", sum_assured: "1200000", premium: "5466", term: "5 Years" }
  ],
  Motor: [
    { title: "Janand", sum_assured: "300000", premium: "1567", term: "2 Years" },
    { title: "BimaGold", sum_assured: "700000", premium: "3347", term: "3 Years" },
    { title: "ChildCareer", sum_assured: "1200000", premium: "5466", term: "5 Years" }
  ]
};

export default function SelectPolicyType() {
  const [customerId, setCustomerId] = useState('');
  const [selectedType, setSelectedType] = useState('General');
  const [message, setMessage] = useState('');

  const handleAssign = async (policy) => {
    if (!customerId) {
      setMessage('Please enter a Customer ID first.');
      return;
    }
    
    try {
      const response = await fetch(`http://localhost:8000/customers/${customerId}/policies/`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          policy_type: selectedType,
          title: policy.title,
          premium: policy.premium,
          sum_assured: policy.sum_assured,
          term: policy.term
        })
      });
      const data = await response.json();
      if (response.ok) {
        setMessage(`Policy ${data.policy_number} assigned successfully to Customer ${customerId}`);
      } else {
        setMessage(`Error: ${data.detail || 'Could not assign policy. Ensure Customer ID exists.'}`);
      }
    } catch (error) {
      setMessage('Network error. Is the Python API running?');
    }
  };

  return (
    <div className="animate-fade-in" style={{ maxWidth: '800px', margin: '0 auto', paddingTop: '40px' }}>
      <div className="glass-panel" style={{ padding: '32px' }}>
        <h2 style={{ marginBottom: '24px', fontSize: '1.5rem', color: 'white' }}>Select Policy Type</h2>
        
        {message && <div style={{ padding: '12px', background: message.includes('successfully') ? 'rgba(34, 197, 94, 0.2)' : 'rgba(239, 68, 68, 0.2)', color: message.includes('successfully') ? '#4ade80' : '#f87171', borderRadius: '8px', marginBottom: '24px' }}>{message}</div>}

        <div style={{ marginBottom: '32px' }}>
          <label>Target Customer ID</label>
          <input 
            type="number" 
            value={customerId} 
            onChange={(e) => setCustomerId(e.target.value)} 
            placeholder="Enter Customer ID..."
          />
        </div>

        <div style={{ marginBottom: '24px' }}>
          <label>Policy Category</label>
          <select value={selectedType} onChange={(e) => setSelectedType(e.target.value)}>
            <option value="General">General Insurance</option>
            <option value="Health">Health Insurance</option>
            <option value="Motor">Motor Insurance</option>
          </select>
        </div>

        <div style={{ display: 'grid', gap: '16px' }}>
          {policies[selectedType].map((policy, idx) => (
            <div key={idx} style={{ padding: '20px', background: 'rgba(255, 255, 255, 0.05)', borderRadius: '12px', border: '1px solid var(--card-border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <h3 style={{ fontSize: '1.2rem', color: 'white', marginBottom: '8px' }}>{policy.title}</h3>
                <div style={{ display: 'flex', gap: '16px', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                  <span>Sum Assured: ₹{policy.sum_assured}</span>
                  <span>Premium: ₹{policy.premium}</span>
                  <span>Term: {policy.term}</span>
                </div>
              </div>
              <button onClick={() => handleAssign(policy)}>Assign Policy</button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

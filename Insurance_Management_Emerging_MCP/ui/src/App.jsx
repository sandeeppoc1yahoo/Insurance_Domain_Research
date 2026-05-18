import { Routes, Route, Link } from 'react-router-dom';
import CustomerRegistration from './pages/CustomerRegistration/index.jsx';
import SelectPolicyType from './pages/SelectPolicyType/index.jsx';
import ViewCustomerDetails from './pages/ViewCustomerDetails/index.jsx';
import ViewAllCustomerDetails from './pages/ViewAllCustomerDetails/index.jsx';
import { ShieldCheck, UserPlus, FileText, Search, Users } from 'lucide-react';

function App() {
  return (
    <div style={{ display: 'flex', minHeight: '100vh' }}>
      {/* Sidebar Navigation */}
      <nav className="glass-panel" style={{ width: '280px', padding: '24px', margin: '16px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '32px', color: 'var(--primary-color)' }}>
          <ShieldCheck size={32} />
          <h2 style={{ fontSize: '1.25rem', color: 'white' }}>Nexus Insurance</h2>
        </div>
        
        <Link to="/" style={{ textDecoration: 'none' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '12px', color: 'var(--text-secondary)', borderRadius: '8px', transition: 'background 0.2s' }} className="nav-item">
            <UserPlus size={20} />
            <span>Customer Registration</span>
          </div>
        </Link>
        <Link to="/policy" style={{ textDecoration: 'none' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '12px', color: 'var(--text-secondary)', borderRadius: '8px', transition: 'background 0.2s' }} className="nav-item">
            <FileText size={20} />
            <span>Select Policy Type</span>
          </div>
        </Link>
        <Link to="/customer" style={{ textDecoration: 'none' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '12px', color: 'var(--text-secondary)', borderRadius: '8px', transition: 'background 0.2s' }} className="nav-item">
            <Search size={20} />
            <span>View Customer Details</span>
          </div>
        </Link>
        <Link to="/all-customers" style={{ textDecoration: 'none' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '12px', color: 'var(--text-secondary)', borderRadius: '8px', transition: 'background 0.2s' }} className="nav-item">
            <Users size={20} />
            <span>View All Customers</span>
          </div>
        </Link>
      </nav>

      {/* Main Content Area */}
      <main style={{ flex: 1, padding: '16px', overflowY: 'auto' }}>
        <Routes>
          <Route path="/" element={<CustomerRegistration />} />
          <Route path="/policy" element={<SelectPolicyType />} />
          <Route path="/customer" element={<ViewCustomerDetails />} />
          <Route path="/all-customers" element={<ViewAllCustomerDetails />} />
        </Routes>
      </main>

      {/* Inline styles for hover effects since we don't have a complex CSS setup */}
      <style>{`
        .nav-item:hover {
          background: rgba(255, 255, 255, 0.1);
          color: white !important;
        }
      `}</style>
    </div>
  );
}

export default App;

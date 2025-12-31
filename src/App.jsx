import React, { useState, useEffect } from 'react';
import OrderTable from './components/OrderTable';
import FraudAnalysisModal from './components/FraudAnalysisModal';
import { getOrders } from './services/mockData';
import { ShieldAlert } from 'lucide-react';

function App() {
  const [orders, setOrders] = useState([]);
  const [selectedOrderId, setSelectedOrderId] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    // Load initial mock data
    setOrders(getOrders());
  }, []);

  const handleAnalyze = (orderId) => {
    setSelectedOrderId(orderId);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedOrderId(null);
  };

  const updateOrderStatus = (orderId, newStatus) => {
    setOrders(orders.map(o =>
      o.id === orderId ? { ...o, status: newStatus } : o
    ));
    // In a real app, this would call an API
    console.log(`Order ${orderId} marked as ${newStatus}`);
    handleCloseModal();
  };

  const handleMarkFraud = (orderId) => {
    updateOrderStatus(orderId, 'Flagged');
  };

  const handleMarkSafe = (orderId) => {
    updateOrderStatus(orderId, 'Cleared');
  };

  return (
    <div style={{
      minHeight: '100vh',
      padding: '2rem',
      maxWidth: '1200px',
      margin: '0 auto'
    }}>
      <header style={{ marginBottom: '3rem' }}>
        <h1 style={{
          fontSize: '2.5rem',
          fontWeight: '700',
          background: 'linear-gradient(to right, var(--accent-color), #2563eb)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          margin: '0 0 1rem'
        }}>
          Retail Fraud Detection
        </h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem' }}>
          Analyze incoming orders and detect fraud rings using network analysis.
        </p>
      </header>

      <main>
        <section>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
            <h2 style={{ fontSize: '1.5rem', fontWeight: '600' }}>Recent Orders</h2>
            <div style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
              Showing {orders.length} orders
            </div>
          </div>

          <OrderTable orders={orders} onAnalyze={handleAnalyze} />
        </section>
      </main>

      <FraudAnalysisModal
        isOpen={isModalOpen}
        orderId={selectedOrderId}
        onClose={handleCloseModal}
        onMarkFraud={handleMarkFraud}
        onMarkSafe={handleMarkSafe}
      />
    </div>
  );
}

export default App;

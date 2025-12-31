import React from 'react';
import { ShieldAlert, CheckCircle, Search } from 'lucide-react';

const OrderTable = ({ orders, onAnalyze }) => {
    return (
        <div className="glass-panel" style={{ borderRadius: '8px', overflow: 'hidden' }}>
            <table>
                <thead>
                    <tr>
                        <th>Order ID</th>
                        <th>Customer</th>
                        <th>Amount</th>
                        <th>Status</th>
                        <th>Action</th>
                    </tr>
                </thead>
                <tbody>
                    {orders.map(order => (
                        <tr key={order.id}>
                            <td style={{ fontWeight: '500' }}>{order.id}</td>
                            <td style={{ color: 'var(--text-secondary)' }}>{order.customerName}</td>
                            <td>${order.amount.toFixed(2)}</td>
                            <td>
                                <span style={{
                                    display: 'inline-flex',
                                    alignItems: 'center',
                                    gap: '6px',
                                    padding: '4px 8px',
                                    borderRadius: '99px',
                                    backgroundColor: order.status === 'Flagged' ? 'rgba(220, 38, 38, 0.1)' :
                                        order.status === 'Cleared' ? 'rgba(22, 163, 74, 0.1)' : 'var(--bg-surface)',
                                    color: order.status === 'Flagged' ? 'var(--danger-color)' :
                                        order.status === 'Cleared' ? 'var(--success-color)' : 'var(--text-secondary)',
                                    fontSize: '0.75rem'
                                }}>
                                    {order.status === 'Flagged' && <ShieldAlert size={14} />}
                                    {order.status === 'Cleared' && <CheckCircle size={14} />}
                                    {order.status}
                                </span>
                            </td>
                            <td>
                                <button
                                    className="btn btn-primary"
                                    onClick={() => onAnalyze(order.id)}
                                >
                                    <Search size={16} style={{ marginRight: '6px' }} />
                                    Analyze
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default OrderTable;

import React, { useEffect, useState } from 'react';
import { X, ShieldAlert, CheckCircle } from 'lucide-react';
import FraudGraph from './FraudGraph';
import { getOrderGraphData } from '../services/mockData';

const FraudAnalysisModal = ({ orderId, isOpen, onClose, onMarkFraud, onMarkSafe }) => {
    const [graphData, setGraphData] = useState([]);

    useEffect(() => {
        if (isOpen && orderId) {
            const data = getOrderGraphData(orderId);
            setGraphData(data);
        }
    }, [isOpen, orderId]);

    if (!isOpen) return null;

    return (
        <div style={{
            position: 'fixed',
            top: 0, left: 0, right: 0, bottom: 0,
            backgroundColor: 'rgba(0,0,0,0.6)',
            backdropFilter: 'blur(4px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 1000,
            animation: 'fadeIn 0.2s ease-out'
        }}>
            <div className="glass-panel" style={{
                width: '900px',
                height: '80vh',
                borderRadius: '12px',
                display: 'flex',
                flexDirection: 'column',
                animation: 'slideUp 0.3s ease-out'
            }}>
                {/* Header */}
                <div style={{
                    padding: '1.5rem',
                    borderBottom: '1px solid var(--border-color)',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center'
                }}>
                    <div>
                        <h2 style={{ margin: 0, fontSize: '1.5rem', color: 'var(--text-primary)' }}>Fraud Analysis</h2>
                        <p style={{ margin: '4px 0 0', color: 'var(--text-secondary)' }}>Investigating Order: <span style={{ color: 'var(--accent-color)' }}>{orderId}</span></p>
                    </div>
                    <button className="btn btn-ghost" onClick={onClose} aria-label="Close">
                        <X size={24} />
                    </button>
                </div>

                {/* Graph Area */}
                <div style={{ flex: 1, position: 'relative', overflow: 'hidden' }}>
                    {/* Legend Overlay */}
                    <div style={{
                        position: 'absolute',
                        top: 10,
                        left: 10,
                        padding: '10px',
                        backgroundColor: 'var(--bg-secondary)',
                        borderRadius: '8px',
                        border: '1px solid var(--border-color)',
                        boxShadow: 'var(--shadow-md)',
                        fontSize: '0.8rem',
                        zIndex: 10
                    }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                            <span style={{ width: 10, height: 10, backgroundColor: '#10b981', borderRadius: 2 }}></span> Order
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                            <span style={{ width: 10, height: 10, backgroundColor: '#3b82f6', borderRadius: '50%' }}></span> Customer
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                            <span style={{ width: 10, height: 10, backgroundColor: '#f97316', borderRadius: '50%' }}></span> IP Address
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                            <span style={{ width: 10, height: 10, backgroundColor: '#a855f7', transform: 'rotate(45deg)' }}></span> Credit Card
                        </div>
                    </div>
                    <FraudGraph elements={graphData} />
                </div>

                {/* Footer Actions */}
                <div style={{
                    padding: '1.5rem',
                    borderTop: '1px solid var(--border-color)',
                    display: 'flex',
                    justifyContent: 'flex-end',
                    gap: '12px'
                }}>
                    <button className="btn btn-ghost" onClick={onClose}>Cancel</button>

                    <button className="btn btn-success" onClick={() => onMarkSafe(orderId)}>
                        <CheckCircle size={18} style={{ marginRight: '8px' }} />
                        Mark as Legitimate
                    </button>

                    <button className="btn btn-danger" onClick={() => onMarkFraud(orderId)}>
                        <ShieldAlert size={18} style={{ marginRight: '8px' }} />
                        Mark as Fraud
                    </button>
                </div>
            </div>
        </div>
    );
};

export default FraudAnalysisModal;

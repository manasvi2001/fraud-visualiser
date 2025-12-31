
// Mock data service simulating Neo4j backend

const CUSTOMERS = [
  { id: 'C_101', name: 'Alice Smith', ip: '192.168.1.10', cc: 'xxxx-1234' },
  { id: 'C_102', name: 'Bob Jones', ip: '192.168.1.25', cc: 'xxxx-5678' },
  { id: 'C_103', name: 'Charlie Day', ip: '192.168.1.10', cc: 'xxxx-9012' }, // Shares IP with Alice (Potential Fraud)
  { id: 'C_104', name: 'David Lee', ip: '10.0.0.5', cc: 'xxxx-1234' },     // Shares CC with Alice (High Fraud Risk)
  { id: 'C_105', name: 'Eve White', ip: '172.16.0.1', cc: 'xxxx-3333' }
];

const ORDERS = [
  { id: 'ORD-001', customerId: 'C_101', amount: 150.00, status: 'Pending', timestamp: '2023-10-25T10:30:00Z' },
  { id: 'ORD-002', customerId: 'C_102', amount: 45.50, status: 'Cleared', timestamp: '2023-10-25T11:15:00Z' },
  { id: 'ORD-003', customerId: 'C_103', amount: 1200.00, status: 'Pending', timestamp: '2023-10-26T09:00:00Z' },
  { id: 'ORD-004', customerId: 'C_104', amount: 300.25, status: 'Flagged', timestamp: '2023-10-26T14:20:00Z' },
  { id: 'ORD-005', customerId: 'C_105', amount: 55.00, status: 'Cleared', timestamp: '2023-10-27T08:45:00Z' }
];

export const getOrders = () => {
  return ORDERS.map(order => {
    const customer = CUSTOMERS.find(c => c.id === order.customerId);
    return { ...order, customerName: customer.name };
  });
};

export const getOrderGraphData = (orderId) => {
  const order = ORDERS.find(o => o.id === orderId);
  if (!order) return { nodes: [], edges: [] };

  const mainCustomer = CUSTOMERS.find(c => c.id === order.customerId);
  
  // Nodes
  const nodes = [
    { data: { id: order.id, type: 'Order', label: `Order\n${order.id}`, status: order.status } },
    { data: { id: mainCustomer.id, type: 'Customer', label: mainCustomer.name } },
    { data: { id: mainCustomer.ip, type: 'IP', label: mainCustomer.ip } },
    { data: { id: mainCustomer.cc, type: 'CreditCard', label: mainCustomer.cc } }
  ];

  // Edges (Direct relationships)
  const edges = [
    { data: { source: mainCustomer.id, target: order.id, label: 'PLACED' } },
    { data: { source: mainCustomer.id, target: mainCustomer.ip, label: 'USED_IP' } },
    { data: { source: mainCustomer.id, target: mainCustomer.cc, label: 'USED_CC' } }
  ];

  // Find related entities (2nd degree connections) to simulate fraud detection graph
  CUSTOMERS.forEach(otherCustomer => {
    if (otherCustomer.id === mainCustomer.id) return;

    let isLinked = false;
    
    // Shared IP
    if (otherCustomer.ip === mainCustomer.ip) {
      nodes.push({ data: { id: otherCustomer.id, type: 'Customer', label: otherCustomer.name } });
      edges.push({ data: { source: otherCustomer.id, target: mainCustomer.ip, label: 'USED_IP' } });
      isLinked = true;
    }

    // Shared CC
    if (otherCustomer.cc === mainCustomer.cc) {
      if (!nodes.find(n => n.data.id === otherCustomer.id)) {
        nodes.push({ data: { id: otherCustomer.id, type: 'Customer', label: otherCustomer.name } });
      }
      edges.push({ data: { source: otherCustomer.id, target: mainCustomer.cc, label: 'USED_CC' } });
      isLinked = true;
    }

    // If linked, check if this other customer has other suspicious orders placed recently (optional depth)
    if (isLinked) {
      const suspiciousOrders = ORDERS.filter(o => o.customerId === otherCustomer.id);
      suspiciousOrders.forEach(so => {
        nodes.push({ data: { id: so.id, type: 'Order', label: `Order\n${so.id}`, status: so.status } });
        edges.push({ data: { source: otherCustomer.id, target: so.id, label: 'PLACED' } });
      });
    }
  });

  return [...nodes, ...edges];
};
